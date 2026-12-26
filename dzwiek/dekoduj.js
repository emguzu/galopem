 
import {LEKKO} from '../gra/oszczedny.js';
let maly = null;
export const dekoduj = (ctx, ab) => { let k = ctx; if (LEKKO) try { const K = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext; k = maly ||= new K(1, 1, 24000); } catch { k = ctx; } return new Promise((t, n) => { const q = k.decodeAudioData(ab, t, n); q?.catch?.(n); }); };
