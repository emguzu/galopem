 
 
export const GROBY = [
  {id: 'fred_odi', imiona: 'Fred i Odi', x: 259.2, y: 55.6, kat: -10},  
  {id: 'koda_pompon', imiona: 'Koda i Pompon', x: 163.4, y: 113.4, kat: -76},  
  {id: 'lusia', imiona: 'Lusia', x: 108.0, y: 215.2, kat: 43},  
];
export const WOLNE = 2.6;  
export const przyGrobie = (x, y) => GROBY.some(g => (x - g.x) ** 2 + (y - g.y) ** 2 < WOLNE * WOLNE);
