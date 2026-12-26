 
export const ID = 's_krasnale', KLUCZ = 'mania3d.krasnale';
export const LEGENDA = [
  'Dawno temu nad jeziorem mieszkały krasnale. Nocą psociły śpiącym rybakom: ciągnęły ich za włosy i za brody.',
  'Pewnej nocy młody rybak nie spał. Złapał jednego krasnala za but.',
  'Krasnal zaczął prosić: „Oddaj mi but! Przed wschodem słońca muszę być pod ziemią i nie wolno mi niczego swojego zostawić na górze.”',
  '„Zobacz, co jest w bucie!” – powiedział na koniec. W bucie siedziała wielka ropucha!',
  'Rybak aż podskoczył i rzucił but. Krasnal złapał go w locie i zniknął pod ziemią.',
  'Od tamtej pory krasnale pilnują snu wędrowców nad jeziorem.'];
export const KARTA = {id: ID, tytul: 'Legenda o krasnalach', pewnosc: 'legenda', obraz: 'krasnale', gdzie: {x: 152.8, y: 5.6}, r: 0, zGry: true,
  dziecko: LEGENDA.join(' '),
  tekst: 'Stara opowieść znad jeziora, zapisana w wierszu o karzełkach. W grze opowiedzieliśmy ją własnymi słowami i prościej.',
  bajka: 'Krasnale w parku wymyśliliśmy my.'};
export const SCENKA = {prosba: 'Oddaj but, proszę! Muszę zdążyć pod ziemię.', zobacz: 'Zobacz, co jest w bucie!', ropucha: 'Kum!', pomin: 'Stuknij, aby pominąć'};
export const KARTA_UI = {nad: 'Nowa strona w albumie', dalej: 'Dalej', napisKol: 'Legenda o krasnalach'};
 
export const REAKCJE = [
  {tekst: 'Och, znów mnie widać! Zostawię tu guzik na pamiątkę.', guzik: true},
  {tekst: 'Ciszej, proszę. Jeszcze ktoś nas usłyszy. Dobranoc!', guzik: false},
  {tekst: 'Tym razem to ja się schowam lepiej. Do zobaczenia nad jeziorem!', guzik: false}];
