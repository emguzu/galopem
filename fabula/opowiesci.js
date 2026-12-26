 
export async function stworzOpowiesc({opowiesc = 3, ...o} = {}) { return (await import('./chleb.js')).stworzChleb({...o, nr: +opowiesc === 2 ? 2 : 3}); }
