"use strict";
const isLocal = ['localhost','127.0.0.1','[::1]'].includes(location.hostname) || location.protocol === 'file:';
if(isLocal) document.querySelectorAll('[data-local-only]').forEach(el => {el.hidden=false;});
const slideImage=document.querySelector('#slide-image');
if(slideImage){let current=1;const total=11;const prev=document.querySelector('#slide-prev'),next=document.querySelector('#slide-next'),count=document.querySelector('#slide-count');function render(){slideImage.src=`assets/slides/slide-${String(current).padStart(2,'0')}.webp`;slideImage.alt=`Слайд ${current} из ${total}`;count.textContent=`${current} / ${total}`;prev.disabled=current===1;next.disabled=current===total;}prev.addEventListener('click',()=>{if(current>1){current--;render();}});next.addEventListener('click',()=>{if(current<total){current++;render();}});render();}
