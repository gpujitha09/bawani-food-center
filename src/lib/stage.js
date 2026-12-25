import {
  NeutralToneMapping,
  PerspectiveCamera,
  Scene,
  WebGLRenderer,
} from 'three';
import { gsap } from './gsap.js';

// A transparent Three.js stage that fills its canvas's CSS box and renders on
// GSAP's ticker, only while the canvas is on screen.
// Throws when WebGL is unavailable: catch it and show a still image instead.
export function createStage(canvas, { fov = 35, maxPixelRatio = 2 } = {}) {
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.toneMapping = NeutralToneMapping; // keeps food colours true

  const scene = new Scene();
  const camera = new PerspectiveCamera(fov, 1, 0.01, 100);
  const updates = new Set();
  let visible = true;

  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas;
    if (!width || !height) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, maxPixelRatio));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }

  function render(time, deltaMs) {
    if (!visible) return;
    for (const update of updates) update(time, deltaMs / 1000);
    renderer.render(scene, camera);
  }

  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver((entries) => {
    visible = entries.at(-1).isIntersecting;
  });
  resizeObserver.observe(canvas);
  visibilityObserver.observe(canvas);
  resize();
  gsap.ticker.add(render);

  return {
    scene,
    camera,
    renderer,
    // callback(timeSeconds, deltaSeconds); returns a function that removes it.
    onUpdate(callback) {
      updates.add(callback);
      return () => updates.delete(callback);
    },
    destroy() {
      gsap.ticker.remove(render);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      updates.clear();
      disposeObject(scene);
      scene.environment?.dispose();
      renderer.dispose();
    },
  };
}

// Three.js never frees GPU memory on its own, so call this on anything removed.
export function disposeObject(root) {
  root.traverse((object) => {
    object.geometry?.dispose();
    for (const material of [object.material ?? []].flat()) {
      for (const value of Object.values(material)) {
        if (value?.isTexture) value.dispose();
      }
      material.dispose();
    }
  });
}
