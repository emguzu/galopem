 
import {T, konczyna} from '../../postacie/rdzen.js';
const {max, min} = Math, STR = [['L', -1], ['P', 1]], v = new T.Vector3(), b = new T.Vector3(), q0 = new T.Quaternion(), q1 = new T.Quaternion(), PAM = new WeakMap();
function uklad(M) { let k = PAM.get(M); if (k) return k; k = {}; for (const [n] of STR) { const r = (a, c) => { a = M.R.get(a + n); c = M.R.get(c + n); return new T.Vector3(c[0] - a[0], c[1] - a[1], c[2] - a[2]); }, r1 = r('ra', 'pr'), r2 = r('pr', 'dl'); k[n] = {r1, r2, p: new T.Vector3(-1, 0, 0), L1: r1.length(), L2: r2.length()}; } PAM.set(M, k); return k; }
 
export function pozuj(J, co, w) {
  const M = J?.model, K = M?.K; if (!K?.raL || !K.glowa || w < .01) return; const U = uklad(M), gl = K.glowa, S = gl.scale.x; J.grupa.updateMatrixWorld(true);
  for (const [n, s] of STR) { if (co === 'szsz' && s < 0) continue; const ra = K['ra' + n], pr = K['pr' + n], dl = K['dl' + n];
    co === 'szsz' ? v.set(.235, -.01, .05) : v.set(.185, .015, s * .115); v.x /= S; v.y /= S; gl.localToWorld(v); ra.parent.worldToLocal(v); b.set(-.25, -.8, s * .75); const A = q0.copy(ra.quaternion).clone(), B = q1.copy(pr.quaternion).clone(); konczyna(ra, pr, U[n], v, b); ra.quaternion.slerpQuaternions(A, ra.quaternion.clone(), w); pr.quaternion.slerpQuaternions(B, pr.quaternion.clone(), w);
    const D = dl.quaternion.clone(); dl.rotation.set(co === 'szsz' ? 0 : s * .5, 0, co === 'szsz' ? .5 : .35); dl.quaternion.slerpQuaternions(D, dl.quaternion.clone(), w); if (co === 'szsz' && K['pa' + n]) { K['pa' + n].rotation.x *= 1 - w; K['pb' + n].rotation.x *= 1 - w; } }
}
