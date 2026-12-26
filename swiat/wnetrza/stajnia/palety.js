 
const BAZA = {niebo: {gora: '#5f9fcf', srodek: '#a9d3dc', dol: '#ffe3b8', poswiata: '#ffd98f', moc: .9, chmury: '#fff6e4', chmuryCien: '#c3b3cc', zachmurzenie: .4, gwiazdy: 0, tarcza: 1}, mgla: {kolor: '#f3dcc0', start: 400, gestosc: 0, nisko: 0, wysokosc: 7, poziom: -9}, liscie: {a: '#84ab42', b: '#a9c052', c: '#5f9648', moc: .7}, trawa: {kolor: '#8fb14a', moc: .35}, opad: {a: '#a9b84a', b: '#e6c65a', moc: 0}, woda: {plytka: '#6aa5a0', gleboka: '#2f6a86', blask: .8}};
export const PALETY = {
  dzien: {...BAZA, slonce: {az: 124, wys: 26, kolor: '#ffe3b4', moc: 1.28}, polcien: {kolor: '#e6c6a6', moc: .95}, cien: {gora: '#e4cdb8', dol: '#a08a94', moc: .98, mono: .3}, obrys: {kolor: '#ffe9b8', moc: .6}, okna: {kolor: '#ffcf7a', moc: 0}, snopy: {kolor: '#ffe2a0', moc: .34}, pyl: {kolor: '#fff0c4', moc: .8}, obraz: {nasycenie: 1.1}},
  jesien: {...BAZA, slonce: {az: 231, wys: 15, kolor: '#ffc878', moc: 1.5}, polcien: {kolor: '#e6b088', moc: .95}, cien: {gora: '#d6b098', dol: '#8c6c80', moc: .86, mono: .3}, obrys: {kolor: '#ffd27a', moc: .9}, okna: {kolor: '#ffcf7a', moc: .1}, snopy: {kolor: '#ffc470', moc: .4}, pyl: {kolor: '#ffdf9a', moc: 1}, obraz: {nasycenie: 1.12}},
  wieczor: {...BAZA, slonce: {az: 229, wys: 9, kolor: '#ff9c58', moc: 1.25}, polcien: {kolor: '#b88690', moc: .78}, cien: {gora: '#9c7e9e', dol: '#6c527a', moc: 1, mono: .44}, obrys: {kolor: '#ffb071', moc: .8}, okna: {kolor: '#ffb45a', moc: .9}, snopy: {kolor: '#ff9a50', moc: .4}, pyl: {kolor: '#ffd0a0', moc: .8}, obraz: {nasycenie: 1.12}}};
 
export const poraZPalety = n => /noc|zmierzch/.test(String(n)) ? 'wieczor' : /jesien|zachod/.test(String(n)) ? 'jesien' : 'dzien';
 
export const WIDOK = {dzien: ['#7db4d6', '#cfe6e2', '#9fbc62', '#c9b490'], jesien: ['#8fb0c4', '#ffdc9c', '#dc9a3c', '#c9a478'], wieczor: ['#4a5a8c', '#ffae72', '#5c5a6c', '#8a6a70']};
