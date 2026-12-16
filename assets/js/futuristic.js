'use strict';
// Cosmetic scroll indicator; no dependency on the demo modules.
(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;document.documentElement.style.setProperty('--read-progress',`${max>0?Math.min(100,Math.max(0,window.scrollY/max*100)):0}%`);};window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update();})();
