'use strict';
document.documentElement.dataset.theme = 'dark';
try { localStorage.removeItem('vibe-theme'); } catch {}
const search=document.querySelector('#search');
if(search){const cards=[...document.querySelectorAll('.project')];const filters=[...document.querySelectorAll('[data-filter]')];let category='Все';function update(){const query=search.value.trim().toLocaleLowerCase('ru');let shown=0;for(const card of cards){const matches=(category==='Все'||card.dataset.category===category)&&card.textContent.toLocaleLowerCase('ru').includes(query);card.hidden=!matches;if(matches)shown++;}document.querySelector('#count').textContent=`Показано: ${shown} из ${cards.length}`;document.querySelector('#empty').hidden=shown!==0;}search.addEventListener('input',update);for(const button of filters){button.addEventListener('click',()=>{category=button.dataset.filter;for(const item of filters)item.setAttribute('aria-pressed',String(item===button));update();});}update();}
