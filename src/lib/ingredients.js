import { Box3, DirectionalLight, Group, HemisphereLight, Vector3 } from 'three';
import { loadModel } from './polyhaven.js';
import { createStage } from './stage.js';

// Position is in canvas units: the visible area runs from -1 to 1 on both axes.
const INGREDIENTS = [
  { id: 'food_lime_01', size: 0.27, x: 0.7, y: -0.66, spin: 0.35, phase: 0 },
  { id: 'yellow_onion', size: 0.36, x: -0.72, y: 0.62, spin: -0.22, phase: 2 },
];

export async function createIngredients(canvas) {
  const models = await Promise.all(INGREDIENTS.map(({ id }) => loadModel(id)));
  const stage = createStage(canvas, { fov: 20 });
  stage.camera.position.z = 1 / Math.tan((10 * Math.PI) / 180);

  const sun = new DirectionalLight(0xfff1e0, 3.2);
  sun.position.set(-2, 3, 4);
  stage.scene.add(sun, new HemisphereLight(0xffffff, 0xffc48a, 2.2));

  const groups = models.map((model, index) => {
    const { size, x, y } = INGREDIENTS[index];
    const box = new Box3().setFromObject(model);
    model.position.sub(box.getCenter(new Vector3()));
    const group = new Group();
    group.add(model);
    group.scale.setScalar(size / Math.max(...box.getSize(new Vector3()).toArray()));
    group.position.set(x, y, 0);
    group.rotation.set(0.5, 0, 0.3);
    stage.scene.add(group);
    return group;
  });

  stage.onUpdate((time) => {
    groups.forEach((group, index) => {
      const { y, spin, phase } = INGREDIENTS[index];
      group.rotation.y = time * spin;
      group.position.y = y + Math.sin(time * 0.8 + phase) * 0.025;
    });
  });

  return stage;
}
