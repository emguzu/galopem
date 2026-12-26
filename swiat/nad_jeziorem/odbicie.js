 
 
import * as T from '../../lib/three.module.js';
import {OX, OY} from '../kit.js';
import * as S from '../styl.js';
import {WODA} from './lodz.js';
export function odbicie({x, y, kat, pudlo, rysuj, zapas = 7, moc = .8, nazwa = 'odbicie'}) {
  const [x0, x1, b, h] = pudlo, W = 512, H = 128, c = document.createElement('canvas'); c.width = W; c.height = H * 2; const g = c.getContext('2d');  
  g.save(); g.beginPath(); g.rect(0, 0, W, H); g.clip(); rysuj(g, W, H, false); g.restore(); g.save(); g.translate(0, H); g.beginPath(); g.rect(0, 0, W, H); g.clip(); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); rysuj(g, W, H, true); g.restore();
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.flipY = false; t.generateMipmaps = false; t.minFilter = T.LinearFilter;
  const U = {uObr: {value: t}, uGdzie: {value: new T.Vector4()}, uPud: {value: new T.Vector4(x0, x1, b, h)}, uMoc: {value: new T.Vector2(moc, 0)}}, m = new T.ShaderMaterial({name: nazwa, uniforms: {...S.U, ...U}, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
    vertexShader: 'varying vec3 vP; varying vec2 vK; void main(){ vK=uv*2.-1.; vec4 p=modelMatrix*vec4(position,1.); vP=p.xyz; vec4 q=viewMatrix*p; q.xyz*=1.-min(.02,.12/max(-q.z,1.)); gl_Position=projectionMatrix*q; }',
    fragmentShader: `uniform sampler2D uPedzel,uObr; uniform float uCzas; uniform vec4 uGdzie,uPud; uniform vec2 uMoc; uniform vec3 uSwiatlo,uPolcien,uMgla,uWodaG,uWodaP; varying vec3 vP; varying vec2 vK;
void main(){ vec3 d=vP-cameraPosition; float od=length(d); d/=od; float t=uCzas*.02; vec2 p=vP.xz; vec4 a=texture2D(uPedzel,p*vec2(.09,.2)+vec2(t,t*.6))-.5, e=texture2D(uPedzel,p*vec2(.02,.05)-vec2(t*.5,t*.3))-.5;
 vec3 r=normalize(vec3(d.x+(a.g*.14+e.b*.1),max(.02,-d.y+a.r*.05),d.z+(a.g*.1-e.b*.08))); vec2 k=uGdzie.zw, q=p-uGdzie.xy; vec3 P=vec3(dot(q,k),0.,dot(q,vec2(-k.y,k.x))), R=vec3(dot(r.xz,k),r.y,dot(r.xz,vec2(-k.y,k.x)));
 vec3 A=vec3(uPud.x,0.,-uPud.z), B=vec3(uPud.y,uPud.w,uPud.z), i=1./(R+sign(R)*1e-5+1e-7), u=(A-P)*i, v=(B-P)*i, mn=min(u,v), mx=max(u,v); float t0=max(max(mn.x,mn.z),mn.y), t1=min(min(mx.x,mx.y),mx.z); if(t1<max(t0,0.)) discard;
 vec3 T=P+R*max(t0,0.); bool sz=mn.x>mn.z; float s=sz?.5+T.z/uPud.z*.13:(T.x-uPud.x)/(uPud.y-uPud.x), w=clamp(T.y/uPud.w,0.,1.); vec2 uv=vec2(clamp(s,.003,.997),(1.-w)*.5); vec4 kol=texture2D(uObr,uv); if(kol.a<.35) discard; vec3 sw=texture2D(uObr,uv+vec2(0.,.5)).rgb;
 float f=.35+.65*pow(1.-max(-d.y,0.),2.), smuga=smoothstep(-.42,-.12,a.g+e.b*.5+w*.05), al=uMoc.x*f*mix(1.,.55,w)*smoothstep(1.,.8,max(abs(vK.x),abs(vK.y)))*smoothstep(115.,70.,od)*(.35+.65*smuga);
 vec3 c=kol.rgb*mix(uPolcien,uSwiatlo,.35)*.72; c=mix(c,uWodaG,.28); c=mix(c,uMgla,smoothstep(40.,130.,od)*.5); c+=sw*uMoc.y*1.25; gl_FragColor=vec4(c,clamp(al*(1.+dot(sw,vec3(.4))*uMoc.y),0.,.94));
 #include <colorspace_fragment>
}`});
  const q = new T.Mesh(new T.PlaneGeometry(x1 - x0 + zapas * 2, b * 2 + zapas * 2).rotateX(-Math.PI / 2), m); q.name = nazwa; q.renderOrder = 2; q.userData.styl = false; const o = {m: q};
  o.ustaw = (x, y, kat) => { const a = kat * Math.PI / 180, s = (x0 + x1) / 2, X = x + Math.cos(a) * s, Y = y + Math.sin(a) * s; q.position.set(X - OX, WODA + .03, OY - Y); q.rotation.y = a; q.updateMatrixWorld(); U.uGdzie.value.set(x - OX, OY - y, Math.cos(a), -Math.sin(a)); return o; };
  o.noc = n => { U.uMoc.value.y = n; }; return o.ustaw(x, y, kat);
}
