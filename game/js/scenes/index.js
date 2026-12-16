// scenes/index.js -- every world, in mirror order, and the lookup the game uses.
import bakery from './bakery.js';
import greenhouse from './greenhouse.js';
import cloudlab from './cloudlab.js';
import arcade from './arcade.js';
import library from './library.js';
import desert from './desert.js';
import subway from './subway.js';
import toyfactory from './toyfactory.js';
import bedroom from './bedroom.js';
import spacestation from './spacestation.js';

export const SCENES = [bakery, greenhouse, cloudlab, arcade, library, desert, subway, toyfactory, bedroom, spacestation];

/** The scene with this id, or null. */
export function sceneById(id) {
  return SCENES.find((scene) => scene.id === id) ?? null;
}
