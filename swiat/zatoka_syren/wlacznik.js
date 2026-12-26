 
export const SYRENA = true;
const q = (() => { try { return new URLSearchParams(location.search).get('syrena'); } catch { return null; } })();
export const wlaczona = () => q === null ? SYRENA : q !== '0';
 
export const maSyrene = () => wlaczona() && (typeof window === 'undefined' || !window.gra?.calosc || !!window.gra.syrena);
