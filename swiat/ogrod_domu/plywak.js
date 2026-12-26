 
 
import {Quaternion, Euler} from '../../lib/three.module.js';
import {createRider} from '../../postacie/jezdziec.js';
import {wczytajWyglad, opcjeJezdzca} from '../../gra/wyglad.js';
const {sin, cos, PI, max, min, exp} = Math, mix = (a, b, t) => a + (b - a) * t, q = new Quaternion(), e = new Euler();
export class Plywak {
  constructor() { this.J = null; this.dla = null; this.t = 0; this.w = 0; this.faza = 0; }
  przygotuj(G) {
    if (this.J && this.dla === G) return true; this.schowaj(); this.J?.zniszcz?.(); const W = wczytajWyglad(), o = opcjeJezdzca(W), t0 = performance.now();
    this.J = createRider({...o, kroj: undefined, wzor: 'paski', wstawka: '#f3ead4', bluza: W.bluza === '#f0e2c4' ? '#3f7f78' : W.bluza, spodnie: '#2f4a78', but: 'trzewik', buty: '#3f8f96', nakrycie: 'brak', szalik: null, rekawice: null, poza: 0}); this.dla = G; this.ms = performance.now() - t0; this.J.grupa.visible = false; G.grupa.add(this.J.grupa); return true;
  }
  schowaj() { if (this.J) this.J.grupa.visible = false; if (this.dla?.jezdziec) this.dla.jezdziec.grupa.visible = true; }
  get wl() { return !!this.J?.grupa.visible; }
   
  get biodra() { const c = this.J.grupa.children[0]; return c.position.y + c.scale.y * .62; }
  klatka(dt, G, s) {
    this.przygotuj(G); const J = this.J, K = J.model.K, g = J.grupa; if (G.jezdziec) G.jezdziec.grupa.visible = false; g.visible = true; this.t += dt; const t = this.t;
    if (s.co === 'stoi' || s.co === 'brzeg') { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); J.update(dt, {mode: s.co === 'brzeg' ? 'sit' : undefined, seat: s.sie, speed: s.v || 0, mood: s.co === 'brzeg' ? 'radosc' : undefined}); if (s.co === 'brzeg') for (const [n, f] of [['L', 0], ['P', 2.2]]) K['ly' + n].quaternion.multiply(q.setFromEuler(e.set(0, 0, .28 * sin(t * 3 + f) + .12))); return; }
    J.update(dt, {speed: 0, mood: s.co === 'lezy' ? 'spokoj' : 'radosc'}); const ust = (n, x, y, z, or = 'ZXY') => { K[n].quaternion.setFromEuler(e.set(x, y, z, or)); }, b = this.biodra;
    if (s.co === 'lezy') {  
      const od = sin(t * 1.3) * .012; g.position.set(0, s.sie + .1 - b, 0); ust('biodra', 0, 0, .86); ust('tulow', 0, 0, .02 + od); ust('piers', 0, 0, -.1 - od); ust('glowa', sin(t * .3) * .08, sin(t * .23) * .25, -.42); ust('udL', .06, 0, .74); ust('lyL', 0, 0, -.03); ust('udP', -.1, 0, 1.2); ust('lyP', 0, 0, -.98); ust('stL', 0, 0, -.25); ust('stP', 0, 0, .2);
      ust('raL', .42, 0, .12); ust('prL', -.1, 0, .35); ust('raP', -.42, 0, .12); ust('prP', .1, 0, .35); return; }
     
    this.w += (min(1, (s.v || 0) / .9) - this.w) * (1 - exp(-dt * 4)); const w = this.w * this.w * (3 - 2 * this.w); this.faza += dt * mix(1.6, 5.2, w); const f = this.faza, M = (a, c) => mix(a, c, w); g.position.set(mix(0, -.12, w), mix(-.36, -.1, w) - b + sin(t * 2.1) * .025, 0);
    e.set(0, sin(f) * .3 * w, M(-.18, -1.36), 'ZYX'); K.biodra.quaternion.setFromEuler(e); ust('tulow', 0, 0, M(.05, .08)); ust('piers', 0, 0, M(0, .12)); ust('glowa', M(0, -.1 * sin(f)), M(sin(t * .7) * .3, 0), M(.12, .78));
    for (const [n, sg, o] of [['L', -1, 0], ['P', 1, PI]]) { const a = f + o, c = ((PI - a) % (2 * PI) + 3 * PI) % (2 * PI) - PI, wroc = max(0, sin(a - PI));  
      ust('ra' + n, -sg * M(.95 + .18 * sin(t * 2.6), .22 + .5 * wroc), 0, w < .5 ? mix(.55 + .35 * sin(t * 2.6 + sg), c < -PI / 2 ? c + 2 * PI : c, w * 2 * .5) : c); ust('pr' + n, 0, 0, M(.45, .15 + .95 * wroc)); ust('ud' + n, 0, 0, M(.35 + .3 * sin(t * 2.4 + o), .2 * sin(f * 1.7 + o))); ust('ly' + n, 0, 0, M(-.6 + .3 * sin(t * 2.4 + o + 1), -.12 + .12 * sin(f * 1.7 + o - 1))); ust('st' + n, 0, 0, -.7); }
  }
}
