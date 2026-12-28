'use strict';
const $=id=>document.getElementById(id);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const TAU=2*Math.PI, S=Math.sin, C=Math.cos;
const clamp=(x,a,b)=>Math.min(b,Math.max(a,x));
function fit(c,w,h,limit=2){
  const d=Math.min(devicePixelRatio,limit),x=Math.round(w*d),y=Math.round(h*d);
  if(c.width!==x||c.height!==y){c.width=x;c.height=y}
}

let en=false;
const translations=[];
function onLanguage(fn) {
  translations.push(fn);
  fn();
}
function language(english) {
  en=english;
  document.documentElement.lang=en?'en':'zh-CN';
  $('lang').textContent=en?'中文':'EN';
  for(const el of document.querySelectorAll('[data-en]')){
    el.dataset.zh??=el.textContent;
    el.textContent=en?el.dataset.en:el.dataset.zh;
  }
  if($('query'))$('query').placeholder=en?'Title, author, journal or DOI':'搜索论文题目、作者、期刊或 DOI';
  translations.forEach(fn=>fn());
}
function syncLanguage(){
  try { language(localStorage.getItem('jiang-group-lang')==='en') }
  catch { language(en) }
}
syncLanguage();
$('lang').onclick=()=>{
  language(!en);
  try { localStorage.setItem('jiang-group-lang',en?'en':'zh') } catch {}
};
const menu=$('menu'),nav=$('nav');
function toggleMenu(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent=open?'×':'☰';
}
menu.onclick=()=>toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(e.target!==menu)toggleMenu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){toggleMenu(false);menu.focus()}
});
window.addEventListener('pageshow',e=>{
  if(e.persisted){toggleMenu(false);syncLanguage()}
});
// Maintain old bookmarks after splitting the landing page.
if(document.body.classList.contains('index')){
  const legacy={home:'index',nghof:'ng-hof',group:'faculty',research:'research',news:'news',publications:'publications',join:'join'};
  const key=location.hash.slice(1);
  if(Object.hasOwn(legacy,key)) location.replace(legacy[key]+'.html');
}
