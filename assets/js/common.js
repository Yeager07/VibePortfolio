'use strict';
const root = document.documentElement;
const themeButton = document.querySelector('#theme');
function readTheme(){try{return localStorage.getItem('vibe-theme');}catch{return null;}}
function setTheme(theme){root.dataset.theme=theme;themeButton.textContent=theme==='dark'?'☀':'☾';themeButton.setAttribute('aria-label',theme==='dark'?'Включить светлую тему':'Включить тёмную тему');try{localStorage.setItem('vibe-theme',theme);}catch{}}
setTheme(readTheme()==='light'?'light':'dark');
themeButton.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
const search=document.querySelector('#search');
if(search){const cards=[...document.querySelectorAll('.project')];const filters=[...document.querySelectorAll('[data-filter]')];let category='Все';function update(){const query=search.value.trim().toLocaleLowerCase('ru');let shown=0;for(const card of cards){const matches=(category==='Все'||card.dataset.category===category)&&card.textContent.toLocaleLowerCase('ru').includes(query);card.hidden=!matches;if(matches)shown++;}document.querySelector('#count').textContent=`Показано: ${shown} из ${cards.length}`;document.querySelector('#empty').hidden=shown!==0;}search.addEventListener('input',update);for(const button of filters){button.addEventListener('click',()=>{category=button.dataset.filter;for(const item of filters)item.setAttribute('aria-pressed',String(item===button));update();});}update();}
