'use strict';

$('discover').onclick=()=>{
  document.querySelector('.about-home').scrollIntoView({behavior:reduced.matches?'instant':'smooth'});
};

// Scrolling the photo strip is native. Only the two arrows and keyboard
// controls request a particular frame, so vertical page gestures pass through.
const strip=$('photos');
let currentPhoto=0;
function setPhoto(n){
  const count=strip.children.length;
  const index=(n+count)%count;
  strip.scrollTo({left:index*strip.clientWidth,behavior:reduced.matches?'instant':'smooth'});
}
function readPhoto(){
  currentPhoto=clamp(Math.round(strip.scrollLeft/strip.clientWidth),0,strip.children.length-1);
  const value=(currentPhoto+1)+' / '+strip.children.length;
  if($('photo-count').textContent!==value)$('photo-count').textContent=value;
}
strip.addEventListener('scroll',readPhoto,{passive:true});
strip.addEventListener('keydown',event=>{
  if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
  event.preventDefault();
  setPhoto(currentPhoto+(event.key==='ArrowRight'?1:-1));
  if(event.target!==strip)strip.focus({preventScroll:true});
});
$('prev-photo').onclick=()=>setPhoto(currentPhoto-1);
$('next-photo').onclick=()=>setPhoto(currentPhoto+1);
new ResizeObserver(()=>strip.scrollTo({left:currentPhoto*strip.clientWidth,behavior:'instant'})).observe(strip);

// A single wavelength on a fixed spatial scale. The colour and the scale
// of the illustration are approximate; the energy uses hc in eV nm.
const ruler=$('wavelength'),wave=$('wave'),ctx=wave.getContext('2d');
const spectrumStops=[[400,167,114,255],[436,100,85,255],[466,55,140,255],
  [490,40,224,255],[520,68,238,153],[550,167,239,86],[580,255,230,74],
  [598,255,172,60],[640,254,80,45],[700,198,41,82]];
function colour(lambda){
  const i=spectrumStops.findIndex(s=>s[0]>=lambda);
  if(i===0)return spectrumStops[0].slice(1).join(',');
  const a=spectrumStops[i-1],b=spectrumStops[i],f=(lambda-a[0])/(b[0]-a[0]);
  return [1,2,3].map(j=>Math.round(a[j]*(1-f)+b[j]*f)).join(',');
}
function drawWave(){
  const w=wave.clientWidth,h=wave.clientHeight;
  if(!w||!h)return;
  fit(wave,w,h);
  ctx.setTransform(wave.width/w,0,0,wave.height/h,0,0);
  ctx.clearRect(0,0,w,h);
  const lambda=ruler.valueAsNumber,rgb=colour(lambda);
  const period=w*lambda/2050,mid=h*.56,amp=h*.27;
  const x1=(w-period)/2,x2=x1+period;
  const line=(x,y,a,b)=>{
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();
  };
  ctx.lineWidth=1;
  ctx.strokeStyle='#9bcbe019';
  for(let i=0;i<=20;i++)line(i*w/20,h*.15,i*w/20,h*.975);
  for(let j=-3;j<=3;j++)line(0,mid+j*h*.12,w,mid+j*h*.12);
  ctx.strokeStyle='#afdaef63';
  ctx.setLineDash([4,6]);line(0,mid,w,mid);ctx.setLineDash([]);
  const rgba=a=>'rgba('+rgb+','+a+')';
  const gradient=ctx.createLinearGradient(0,0,w,0);
  gradient.addColorStop(0,rgba(0));gradient.addColorStop(.1,rgba(.91));
  gradient.addColorStop(.9,rgba(.91));gradient.addColorStop(1,rgba(0));
  const curve=(amplitude,phase)=>{
    ctx.beginPath();
    for(let x=0;x<=w;x+=1.5){
      const y=mid-amplitude*Math.cos((x-x1)*TAU/period+phase);
      ctx.lineTo(x,y);
    }
    ctx.stroke();
  };
  ctx.strokeStyle=gradient;
  ctx.globalAlpha=.23;ctx.lineWidth=.85;
  for(let i=1;i<=14;i++)curve(amp*(1-i*.027),i*.021);
  ctx.globalAlpha=1;ctx.lineWidth=2.8;
  ctx.shadowBlur=16;ctx.shadowColor=rgba(.95);curve(amp,0);
  ctx.shadowBlur=0;
  ctx.strokeStyle='#e1f4ffcb';ctx.lineWidth=1;
  const y=mid-amp;
  for(const x of [x1,x2]){
    line(x,12,x,y-8);
    ctx.fillStyle='white';ctx.beginPath();ctx.arc(x,y,3,0,TAU);ctx.fill();
  }
  line(x1,16,w/2-13,16);line(w/2+13,16,x2,16);
  ctx.font='italic 18px Georgia,serif';ctx.textAlign='center';ctx.fillText('λ',w/2,21);
}
let pending=0;
function plot(){
  if(!pending)pending=requestAnimationFrame(()=>{pending=0;drawWave()});
}
function updateSpectrum(){
  const lambda=ruler.valueAsNumber;
  const energy=(1239.841984/lambda).toFixed(2);
  $('nm').value=lambda;
  $('energy').value=energy;
  ruler.setAttribute('aria-valuetext',lambda+(en?' nanometres, ':' 纳米，')+energy+(en?' electron volts':' 电子伏特'));
  ruler.closest('.optics').style.setProperty('--beam','rgb('+colour(lambda)+')');
  plot();
}
ruler.addEventListener('input',updateSpectrum);
new ResizeObserver(plot).observe(wave);
onLanguage(()=>{
  for(const img of document.querySelectorAll('[data-alt]')){
    img.dataset.orig??=img.alt;
    img.alt=en?img.dataset.alt:img.dataset.orig;
  }
  updateSpectrum();
});
window.addEventListener('pageshow',updateSpectrum);

// Respond to interest in an illustration, never to the page scroll position.
for(const canvas of document.querySelectorAll('.area .scene')){
  const tile=canvas.closest('a');
  let animation=0;
  function start(){
    if(reduced.matches||animation)return;
    const begin=performance.now();
    function tick(now){
      const elapsed=(now-begin)/1000;
      const t=Math.min(1,elapsed/2.8);
      illustration(canvas,+canvas.dataset.scene,1.45+2.2*(t-Math.sin(TAU*t)/TAU));
      animation=t<1?requestAnimationFrame(tick):0;
    }
    animation=requestAnimationFrame(tick);
  }
  function stop(){cancelAnimationFrame(animation);animation=0}
  tile.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start()});
  tile.addEventListener('focus',start);
  tile.addEventListener('blur',stop);
  tile.addEventListener('pointerleave',stop);
  reduced.addEventListener('change',stop);
}
