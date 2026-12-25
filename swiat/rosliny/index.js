/* ROSLINY: jedno wejscie do modulu.
   import {rozmiesc, przejmijRabaty, uRozkwit} from './swiat/rosliny/index.js'; import * as teren from './swiat/budynki/teren.js'; import {M} from './swiat/mapa.js';
   teren.usunZastepcze();
   const z = await rozmiescPowoli(M, teren.wysokosc, 'strefy', {las: teren.las, laka: teren.laka, gosp: teren.gosp, trzciny: teren.trzciny, odBrzegu: teren.odBrzegu, jakosc: 1, atlasRozm: 2048}, u => pasek(u));
   przejmijRabaty(scena, z);
   scena.add(await z.zbudujPowoli(renderer, u => pasek(u)));
   co klatke, po ustawieniu kamery: z.aktualizuj(kamera);
   Slabszy telefon: atlasRozm 1024 (obrazki dali 9 MB zamiast 29), z.jakosc mozna zmieniac w locie (.4-1), trawa .5, opad 80. Limit trojkatow roslin: z.budzet = {tr, cien}.
   Utrata kontekstu WebGL (telefon w tle): z samo piecze obrazki od nowa; recznie z.odtworz(renderer).
   Wlasna roslina: z.dodaj('hosta', X, Y, Z, {s, a, pora}) przed zbuduj(). Lista gatunkow, nazwy i opisy do zielnika: GATUNKI.
   Rozkwit przy przejezdzie: uRozkwit.value.set(X, Z, promien, miekkosc): poza kolem rosliny sa szare; domyslnie kolor wszedzie. */
export {plan, rozmiesc, rozmiescPowoli, przejmijRabaty, PORY_MIEJSC} from './plan.js';
export {Zielen, geometria, ZASIEG, BUDZET, OPAD} from './zielen.js';
export {GATUNKI, ZAMIENNIKI, PORY, barwy} from './gatunki.js';
export {uRozkwit, materialRoslin} from './material.js';
export {wczytajAtlas} from './atlas.js';
