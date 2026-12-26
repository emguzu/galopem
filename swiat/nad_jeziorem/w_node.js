 
if (!globalThis.Path2D) { const nic = () => {}; globalThis.Path2D = class { constructor() { return new Proxy(this, {get: () => nic}); } }; }
