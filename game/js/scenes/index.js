// scenes/index.js -- every world, in mirror order, and the lookup the game uses.
import bakery from './bakery.js';
import greenhouse from './greenhouse.js';
import cloudlab from './cloudlab.js';
import arcade from './arcade.js';

export const SCENES = [bakery, greenhouse, cloudlab, arcade];

/** The scene with this id, or null. */
export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) ?? null;
}
