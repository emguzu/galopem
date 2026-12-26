 
import kowal from './gry/kowal.js';
import swiatelka from './gry/swiatelka.js';
import klucz from './gry/klucz.js';
import zar from './gry/zar.js';
import podkowyGra from './gry/podkowy.js';
import puszki from './gry/puszki.js';
import kaczki from './gry/kaczki.js';
import ryby from './gry/ryby.js';
export {start, rekordy, najlepsze, podkowy as gwiazdkiSvg, NAZWY_POZIOMOW} from './silnik.js';
export {Rdzen, POZIOMY} from './rdzen.js';
export const GRY = [kowal, swiatelka, klucz, zar, podkowyGra, puszki, kaczki, ryby];
export const gra = id => GRY.find(g => g.id === id) || null;
