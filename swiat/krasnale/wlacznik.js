 
export const KRASNALE = true;
const q = (() => { try { return new URLSearchParams(location.search).get('krasnale'); } catch { return null; } })();
export const wlaczona = () => q === null ? KRASNALE : q !== '0';
