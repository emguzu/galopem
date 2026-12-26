 
export const T0 = {
   
  nuci: ['narrator', 'Ktoś tu nuci. Posłuchaj.', 'zdziwienie'],
  cisza: ['narrator', 'Cisza. Ktoś nie lubi hałasu.', 'spokoj'],
  wraca: ['narrator', 'Znowu nuci. Cicho.', 'spokoj'],
  blysk: ['narrator', 'W zatoczce coś błysnęło.', 'zdziwienie'],
  kosmyk: ['narrator', 'Zielony włos na łódce.', 'zdziwienie'],
  grzebien: ['narrator', 'Grzebień z muszli. Czyj jest?', 'zdziwienie'],
  ogon: ['narrator', 'Pod wodą jest duży ogon.', 'zdziwienie'],
  kamien: ['narrator', 'Grzebień zniknął. Ktoś go chce.', 'zdziwienie'],
  lodka: ['narrator', 'Stara łódka czeka na wodzie.', 'spokoj'],
   
  wsiada: ['narrator', 'Siedzimy w łódce. Teraz cicho.', 'spokoj'],
  podpowiedz: ['narrator', 'Dotknij: Cicho sza. Ktoś wyjdzie z wody.', 'spokoj'],
  cicho: ['narrator', 'Cicho sza. Czekamy.', 'spokoj'],
  gladko: ['narrator', 'Woda jest gładka. Jeszcze chwila.', 'spokoj'],
  wierci: ['narrator', 'Skrzyp! Spokojnie, jeszcze raz cicho.', 'spokoj'],
  podglada: ['narrator', 'Ktoś wynurza się z wody.', 'zdziwienie'],
  jest: ['narrator', 'To syrena!', 'radosc'],
  spiewa: ['narrator', 'Syrena śpiewa i czesze włosy.', 'spokoj'],
   
  dzien: ['syrena', 'Dzień dobry! Zapomniałam słowa z piosenki.', 'spokoj'],
  echo: ['syrena', 'Zawołaj je głośno, a echo mi je powtórzy.', 'radosc'],
  wola: ['gracz', 'Przepraszam!', 'radosc'],
  wolaEcho: ['echo', 'Przepraszam... praszam... szam...', 'spokoj'],
  po3: ['syrena', 'Przepraszam! Tak, to było to słowo!', 'zachwyt'],
  czeka: [['syrena', 'Echo czeka. Dotknij: Przepraszam!', 'radosc'], ['syrena', 'Zawołaj głośno: Przepraszam!', 'radosc']],
   
  dar: ['syrena', 'Dziękuję. Weź mój grzebień na pamiątkę.', 'radosc'],
  koniec: ['syrena', 'Do zobaczenia nad jeziorem!', 'radosc'],
  poKoncu: ['narrator', 'Piosenka syreny jest już cała.', 'spokoj'],
   
  lato: ['narrator', 'Środek lata! Syrena wypływa bez czekania.', 'radosc'],
  latoSyrena: ['syrena', 'Dziś święto lata! Puszczam wianki.', 'radosc'],
   
  dzien2: ['syrena', 'Dzień dobry! Znalazłam kalosze Siwobrodego.', 'radosc'],
  zanies: ['syrena', 'Zanieś mu je na statek, proszę.', 'spokoj'],
  dam: ['syrena', 'Dam ci to, co było w środku.', 'radosc'],
  kalosze: ['narrator', 'Mamy kalosze i kawałek mapy!', 'radosc'],
  znowu2: ['syrena', 'O, to ty! Miło cię znowu widzieć.', 'radosc'],
  poKonca: ['narrator', 'Syrena zniknęła pod wodą.', 'spokoj'],
   
  znowu: ['syrena', 'O, to ty! Piosenka jest już cała.', 'radosc'],
  umiem: [['syrena', 'Dziękuję jeszcze raz za pomoc!', 'zachwyt'], ['syrena', 'Umiem już całą piosenkę.', 'radosc']],
  wyjscie: ['narrator', 'Wychodzimy z łódki.', 'spokoj']};
export const AKCJE = {wsiadz: 'Wejdź do łódki', cicho: 'Cicho sza', wyjdz: 'Wyjdź', hop: 'Hop, hop!', przepraszam: 'Przepraszam!', kamien: 'Dotknij'};
export const wszystkie = () => Object.values(T0).flatMap(v => typeof v[0] === 'string' ? [v] : v);
