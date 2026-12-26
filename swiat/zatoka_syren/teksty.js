 
export const T0 = {
  nuci: ['narrator', 'Ktoś tu nuci. Ryby udają, że to nie one.', 'zdziwienie'],
  cisza: ['narrator', 'Cisza. Ktoś tu nie lubi galopu.', 'spokoj'],
  wraca: ['narrator', 'O. Znowu nuci. Szsz.', 'spokoj'],
  blysk: ['narrator', 'W zatoczce coś mignęło. Ryby nie mrugają.', 'zdziwienie'],
  kosmyk: ['narrator', 'Zielony włos na łódce. Dłuższy niż wiosło.', 'zdziwienie'],
  grzebien: ['narrator', 'Grzebień z muszli. Kaczka mówi, że nie jej.', 'zdziwienie'],
  ogon: ['narrator', 'Duży ogon. Ryba do niego byłaby ogromna.', 'zdziwienie'],
  kamien: ['narrator', 'Hop! Grzebień uciekł. Na kogoś czeka.', 'zdziwienie'],
  lodka: ['narrator', 'Stara łódka drzemie na wodzie jak kaczka.', 'spokoj'],
   
  wsiada: ['narrator', 'Łódka ani drgnie. Od stu lat ma wolne.', 'spokoj'],
  podpowiedz: ['narrator', 'Może ktoś wyjdzie, jeśli będzie cicho?', 'spokoj'],
  cicho: ['narrator', 'Cicho sza. Nos też niech nie szeleści.', 'spokoj'],
  gladko: ['narrator', 'Woda gładka jak lustro. Ryba się przegląda.', 'spokoj'],
  wierci: ['narrator', 'Skrzyp! Nic nie szkodzi. Jeszcze raz cicho.', 'spokoj'],
  podglada: ['narrator', 'Coś zielonego. Kapusta wodna?', 'zdziwienie'],
  jest: ['narrator', 'To nie kapusta!', 'radosc'],
  myje: ['narrator', 'Najpierw buzia. Ryby biorą z niej przykład.', 'radosc'],
  spiewa: ['narrator', 'Śpiewa zwrotkę. Zwrotek jest sto dwanaście.', 'spokoj'],
   
  dzien: ['syrena', 'Dzień dobry! W piosence brakuje mi słowa.', 'spokoj'],
  echo: ['syrena', 'Echo je zna. Zawołaj, to podsłucham.', 'radosc'],
  hop: ['gracz', 'Hop, hop!', 'radosc'],
  hopEcho: ['echo', 'Hop, hop... op... op...', 'spokoj'],
  hopy: [['syrena', 'Nie to. Ale echo ma czkawkę.', 'radosc'], ['syrena', 'Hop już umiem. Nawet z ogonem.', 'radosc'], ['syrena', 'Żaba też to zna. Mówi bez przerwy.', 'radosc']],
  wola: ['gracz', 'Przepraszam!', 'radosc'],
  wolaEcho: ['echo', 'Przepraszam... praszam... szam...', 'spokoj'],
  proba1: ['syrena', 'Przeprasowam!', 'radosc'],
  po1: ['syrena', 'Nie. To o żelazku. Jeszcze raz?', 'zdziwienie'],
  proba2: ['syrena', 'Pszczepraszam!', 'zdziwienie'],
  po2: ['syrena', 'A to o pszczole. Prawie! Jeszcze raz?', 'radosc'],
  proba3: ['syrena', 'Prze... pra... szam.', 'spokoj'],
  po3: ['syrena', 'Przepraszam! Wyszło! I wcale nie gryzie!', 'zachwyt'],
  czeka: [['syrena', 'Echo czeka. Ono nie ma innych planów.', 'radosc'], ['syrena', 'Śmiało. Ryby i tak nie powtórzą.', 'spokoj']],
   
  rybacy: ['syrena', 'To teraz powiem je rybakom. Uzbierało się.', 'radosc'],
  kalosz: ['syrena', 'Przepraszam za kalosz. Był w nim rak.', 'spokoj'],
  czajnik: ['syrena', 'Za czajnik. Woda w nim nigdy nie wrzała.', 'nixe_ulga'],
  wioslo: ['syrena', 'I za lewe wiosło. Prawe kręci się w kółko.', 'radosc'],
  mamCos: ['syrena', 'Mam coś dla ciebie. Czekało pod wodą.', 'radosc'],
  dar: ['syrena', 'A grzebień dla ciebie. Kaczka go nie chce.', 'radosc'],
  koniec: ['syrena', 'Zajrzyj znowu. Byle nie galopem!', 'radosc'],
  poKoncu: ['narrator', 'Teraz jej piosenka ma wszystkie słowa.', 'spokoj'],
   
  lato: ['narrator', 'Środek lata! Dziś nie trzeba czekać.', 'radosc'],
  latoSyrena: ['syrena', 'Dziś puszczam wianki. Kaczka zjadła dwa.', 'radosc'],
   
  znowu: ['syrena', 'O, to ty! Mam już wszystkie słowa.', 'radosc'],
  umiem: [['syrena', 'Przepraszam! Umiem je nawet pod wodą.', 'zachwyt'], ['syrena', 'Ćwiczę na rybach. Wybaczają od razu.', 'radosc']],
  wyjscie: ['narrator', 'Papa, łódko. Pilnuj piasku.', 'spokoj']};
export const AKCJE = {wsiadz: 'Wejdź do łódki', cicho: 'Cicho sza', wyjdz: 'Wyjdź', hop: 'Hop, hop!', przepraszam: 'Przepraszam!', kamien: 'Dotknij'};
export const wszystkie = () => Object.values(T0).flatMap(v => typeof v[0] === 'string' ? [v] : v);
