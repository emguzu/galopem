 
 
const MINA = {radosc: 2}, baza = new URL('./portrety/', import.meta.url);
const ladunek = u => new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = u; });
export async function wczytajPortretyOsob(mapa) {
  const wynik = {}; await Promise.all(Object.entries(mapa).map(async ([kto, id]) => {
    const O = {}; for (const m of [0, 2]) O[m] = await ladunek(new URL(`${id}_${m}.webp`, baza).href); const pam = {};
    wynik[kto] = mina => { const m = MINA[mina] ?? 0; if (pam[m]) return pam[m]; const c = document.createElement('canvas'), g = c.getContext('2d'), i = O[m] || O[0]; c.width = c.height = 256;
      if (i) g.drawImage(i, 0, 0, 256, 256); else { g.fillStyle = '#e8dcc4'; g.fillRect(0, 0, 256, 256); g.fillStyle = '#2b2036'; g.font = 'bold 120px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(id[0].toUpperCase(), 128, 138); } return pam[m] = c; };
  })); return wynik;
}
