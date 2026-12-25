// Finds and downloads CC0 assets from Poly Haven. API: https://api.polyhaven.com
import { createHash } from 'node:crypto';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const API = 'https://api.polyhaven.com';
const FILE_HOST = 'dl.polyhaven.org';
const OUTPUT = fileURLToPath(new URL('../public/assets/polyhaven/', import.meta.url));
// The API requires a User-Agent; its terms ask for one that names your app.
const HEADERS = { 'User-Agent': process.env.POLYHAVEN_USER_AGENT ?? 'asset-fetch-script/1.0' };
const TEXTURE_MAPS = { Diffuse: 'diff', nor_gl: 'nor_gl', arm: 'arm' };

const USAGE = `Usage:
  npm run assets -- search <word> [--type models|hdris|textures]
  npm run assets -- get <id> [--res 1k|2k|4k] [--dry-run]`;

async function request(url) {
  const response = await fetch(url, { headers: HEADERS, signal: AbortSignal.timeout(60_000) });
  if (!response.ok) throw new Error(`${response.status} ${response.statusText}: ${url}`);
  return response;
}

async function search(word, type) {
  const assets = await (await request(`${API}/assets?type=${encodeURIComponent(type)}`)).json();
  const needle = word.toLowerCase();
  const matches = Object.entries(assets).filter(([id, asset]) =>
    [id, asset.name, ...(asset.tags ?? []), ...(asset.categories ?? [])]
      .some((text) => text?.toLowerCase().includes(needle)));
  for (const [id, asset] of matches) console.log(`${id}  (${asset.name})  https://polyhaven.com/a/${id}`);
  console.log(`${matches.length} of ${Object.keys(assets).length} ${type} match "${word}"`);
}

// Returns [{ name, url, size, md5 }], named the way src/lib/polyhaven.js expects.
function pickFiles(id, files, res) {
  const missing = (what) => new Error(`${id} has no ${what} at ${res}`);

  if (files.hdri) {
    const hdr = files.hdri[res]?.hdr;
    if (!hdr) throw missing('HDR file');
    return [{ name: `${id}_${res}.hdr`, ...hdr }];
  }
  // Models and textures both offer glTF. Only textures offer MaterialX.
  if (files.gltf && !files.mtlx) {
    const gltf = files.gltf[res]?.gltf;
    if (!gltf) throw missing('glTF model');
    const { include = {}, ...main } = gltf;
    return [
      { name: `${id}_${res}.gltf`, ...main },
      ...Object.entries(include).map(([name, file]) => ({ name, ...file })),
    ];
  }
  return Object.entries(TEXTURE_MAPS).map(([map, suffix]) => {
    const jpg = files[map]?.[res]?.jpg;
    if (!jpg) throw missing(`${map} map`);
    return { name: `${id}_${suffix}_${res}.jpg`, ...jpg };
  });
}

async function get(id, res, dryRun) {
  if (!/^[\w-]+$/.test(id)) throw new Error(`Not a Poly Haven asset id: ${id}`);
  const files = pickFiles(id, await (await request(`${API}/files/${id}`)).json(), res);
  const folder = path.join(OUTPUT, id);

  for (const file of files) {
    file.target = path.resolve(folder, file.name);
    if (!file.target.startsWith(folder + path.sep)) throw new Error(`Unsafe file name: ${file.name}`);
    const { protocol, hostname } = new URL(file.url);
    if (protocol !== 'https:' || hostname !== FILE_HOST) throw new Error(`Unexpected host: ${file.url}`);
    console.log(`${(file.size / 1e6).toFixed(2).padStart(7)} MB  ${file.name}`);
  }
  const total = files.reduce((sum, file) => sum + file.size, 0);
  console.log(`${(total / 1e6).toFixed(2).padStart(7)} MB  total`);
  if (dryRun) return;

  await Promise.all(files.map(async (file) => {
    const data = Buffer.from(await (await request(file.url)).arrayBuffer());
    const md5 = createHash('md5').update(data).digest('hex');
    if (md5 !== file.md5) throw new Error(`Checksum mismatch: ${file.name}`);
    await mkdir(path.dirname(file.target), { recursive: true });
    await writeFile(file.target, data);
  }));
  console.log(`Saved to ${folder}`);
}

try {
  const { values, positionals: [command, subject] } = parseArgs({
    allowPositionals: true,
    options: {
      type: { type: 'string', default: 'models' },
      res: { type: 'string', default: '1k' },
      'dry-run': { type: 'boolean', default: false },
    },
  });
  if (command === 'search' && subject) await search(subject, values.type);
  else if (command === 'get' && subject) await get(subject, values.res, values['dry-run']);
  else throw new Error(USAGE);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
