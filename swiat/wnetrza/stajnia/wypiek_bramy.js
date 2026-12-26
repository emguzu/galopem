 
w.wybierz(-1); krok(2); const f = (v0, v1, h) => { const H2 = 768, d = 5; return {p: [-5, (v0 + v1) / 2, h / 2], cel: [0, (v0 + v1) / 2, h / 2], fov: 2 * Math.atan(h / 2 / d) * 180 / Math.PI, w: Math.round(H2 * (v1 - v0) / h), h: H2, dt: .1}; };
w.grupa.getObjectByName('stajnia_widok').visible = false; w.otworz('stajnia_padok', 1); krok(1.5); const gosc = w.miejsca[1]; void gosc; w.wyprowadz(1); for (let k = 0; k < 300 && w.miejsca[1].stan !== 'korytarz'; k++) { krok(.05, .05); await 0; await 0; } Object.assign(w.miejsca[1], {x: 6.6, v: 6.75, k: 196, stan: 'korytarz'}); w.miejsca[1].kon.grupa.position.set(6.6, 0, -6.75); w.miejsca[1].kon.grupa.rotation.y = 196 * Math.PI / 180;
D(f(4.8, 7.4, 2.8)); D(f(8.2, 9.58, 2.1));
