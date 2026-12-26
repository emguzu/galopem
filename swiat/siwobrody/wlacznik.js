 
export const SIWOBRODY = true;
const q = (() => { try { return new URLSearchParams(location.search).get('siwobrody'); } catch { return null; } })();
export const wlaczona = () => q === null ? SIWOBRODY : q !== '0';
