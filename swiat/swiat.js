 
import * as T from '../lib/three.module.js';
import {Budynek} from './kit.js';
export const MODULY = ['dom', 'dwor', 'taras', 'pierzeje', 'silosy', 'poludnie', 'teren'];
const OPCJE = {dwor: {taras: false}};  
export async function buduj(scena, bledy = []) { for (const n of MODULY) { try { const w = (await import(`./budynki/${n}.js`)).default(OPCJE[n]); for (const q of [w].flat()) scena.add(q instanceof Budynek ? q.siatka() : q); } catch (e) { bledy.push(n + ': ' + e.message); } } return scena; }
