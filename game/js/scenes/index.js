// scenes/index.js -- every world, in mirror order, and the lookup the game uses.
import bakery from './bakery.js';

export const SCENES = [bakery];

/** The scene with this id, or null. */
export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) ?? null;
}
