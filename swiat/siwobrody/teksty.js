 
export const KLUCZ = 'mania3d.siwobrody';
export const ID = ['butelka', 'krasnal', 'syrena', 'crossowcy'];  
export const LIST_BUTELKA = ['Ukryłem tu skarb.', 'Mapę podarłem na cztery części, żeby nikt nie znalazł jej za łatwo.', 'Jedną masz w ręku.', 'Siwobrody'];
export const LIST_KALOSZE = ['Dziękuję! Wreszcie suche nogi.', 'Siwobrody'];
export const LIST_CROSS = ['Moja załoga zamieniła statek na motory!', 'Kto ją dogoni, dostanie kawałek mapy.', 'Siwobrody'];
export const LIST_SKARB = ['Brawo, skarb jest Twój!', 'Szukałem złota po całym świecie. A najbardziej cieszyły mnie: list od przyjaciela, niespodziewane spotkanie i czyjś dobry gest.', 'Największy skarb to ludzie i miejsca, do których chce się wracać.', 'Wracaj tu często.', 'Siwobrody'];
export const KRASNAL = ['Dziękuję! Mam coś dla ciebie.', 'To kawałek mapy Siwobrodego.'];
export const MAPA = {tytul: 'Mapa Siwobrodego', licznik: n => `${n} z 4`, dopisek: 'Kto był ze mną na podchodach, ten zna to miejsce.', zamknij: 'Dalej', nad: 'Nowy kawałek mapy', pelna: 'Mapa jest cała!'};
export const AKCJE = {podnies: 'Podnieś', oddaj: 'Oddaj kalosze', kop: 'Kop', zsiadzKop: 'Zsiądź i kop', otworz: 'Otwórz skarb', mapa: 'Mapa'};
export const KAPELUSZ = {nazwa: 'Kapelusz Siwobrodego', opis: 'Kapelusz pirata. Założysz go w „Moja postać”.'};
export const NARRATOR = {kalosze: 'Mamy kalosze Siwobrodego.', statek: 'Czarny statek stoi cicho na wodzie.', skrzynia: 'W ziemi coś stuknęło!'};
export const OGNISKO = 'Cała rodzina jest przy ognisku. Podejdź do nich!';
export const wszystkie = () => [OGNISKO, ...LIST_BUTELKA, ...LIST_KALOSZE, ...LIST_CROSS, ...LIST_SKARB, ...KRASNAL, MAPA.dopisek, ...Object.values(NARRATOR), KAPELUSZ.opis, ...Object.values(AKCJE)];
