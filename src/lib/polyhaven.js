// Loads Poly Haven files that `npm run assets -- get …` saved in public/.
// The site never calls the Poly Haven API at runtime.
import {
  EquirectangularReflectionMapping,
  RepeatWrapping,
  SRGBColorSpace,
  TextureLoader,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

const assetUrl = (id, file) => `${import.meta.env.BASE_URL}assets/polyhaven/${id}/${file}`;

// Use as `stage.scene.environment = await loadHdri('studio_small_09')`.
export async function loadHdri(id, resolution = '1k') {
  const texture = await new HDRLoader().loadAsync(assetUrl(id, `${id}_${resolution}.hdr`));
  texture.mapping = EquirectangularReflectionMapping;
  return texture;
}

export async function loadModel(id, resolution = '1k') {
  const gltf = await new GLTFLoader().loadAsync(assetUrl(id, `${id}_${resolution}.gltf`));
  return gltf.scene;
}

// Returns maps for MeshStandardMaterial. Only colour is sRGB; the rest is data.
export async function loadTextureSet(id, resolution = '1k', repeat = 1) {
  const loader = new TextureLoader();
  const load = async (map) => {
    const texture = await loader.loadAsync(assetUrl(id, `${id}_${map}_${resolution}.jpg`));
    texture.wrapS = texture.wrapT = RepeatWrapping;
    texture.repeat.set(repeat, repeat);
    return texture;
  };
  const [map, normalMap, arm] = await Promise.all(['diff', 'nor_gl', 'arm'].map(load));
  map.colorSpace = SRGBColorSpace;
  // "arm" packs ambient occlusion, roughness and metalness into R, G and B.
  return { map, normalMap, aoMap: arm, roughnessMap: arm, metalnessMap: arm, metalness: 1 };
}
