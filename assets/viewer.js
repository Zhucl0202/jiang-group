'use strict';
// Each drag is applied in screen coordinates to the current orientation.
function transform(rows,x,y,z) {
  return rows.map(([a,b,c])=>a*x+b*y+c*z);
}
function turn(rows,a,b,c=0){
  const rotated=[[],[],[]];
  for(let i=0;i<3;i++){
    const x=rows[0][i], y=rows[1][i], z=rows[2][i];
    const r=y*C(a)-z*S(a),s=y*S(a)+z*C(a),t=x*C(b)+s*S(b);
    rotated[0].push(t*C(c)-r*S(c));
    rotated[1].push(r*C(c)+t*S(c));
    rotated[2].push(-x*S(b)+s*C(b));
  }
  return rotated;
}
function angles(a,b,c){return turn([[1,0,0],[0,1,0],[0,0,1]],a,b,c)}

const figure=$('viewer'),holder=figure.parentElement,wide=$('fullscreen');
const renderer=$('mol') ? moleculeRenderer($('mol')) : frameworkRenderer($('net')||$('hof'));
const {canvas}=renderer;
const view={rotation:renderer.start,zoom:1};
let frame=0,previousTime=null,ramp=0,inView=false;
let autoSpin=!reduced.matches;
const spin=document.createElement('button');
spin.type='button';
spin.id='spin';
figure.querySelector('.tools').append(spin);
function spinLabel(){
  const label=autoSpin?(en?'Pause rotation':'暂停旋转'):(en?'Start rotation':'自动旋转');
  spin.title=label;
  spin.setAttribute('aria-label',label);
  spin.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+
    (autoSpin?'M8 5v14M16 5v14':'M7 5l12 7-12 7Z')+'"/></svg>';
}
function setSpin(enabled){
  autoSpin=enabled;
  previousTime=null;
  spinLabel();
  redraw();
}
spin.onclick=()=>setSpin(!autoSpin);
reduced.addEventListener('change',()=>setSpin(!reduced.matches));
function redraw(){
  if(!frame)frame=requestAnimationFrame(render);
}
function render(now){
  frame=0;
  const running=autoSpin&&inView&&!document.hidden&&!drag&&!fingers.size;
  if(running&&previousTime!==null){
    // Ease back into motion without changing the orientation set by the pointer.
    const dt=clamp((now-previousTime)/1000,0,.08);
    ramp=Math.min(1,ramp+dt/.38);
    view.rotation=turn(view.rotation,0,dt*TAU/32*ramp);
  }
  previousTime=running?now:null;
  if(!running)ramp=0;
  if(canvas.clientWidth&&canvas.clientHeight)renderer.draw(view);
  if(running)redraw();
}
new IntersectionObserver(([entry])=>{
  inView=entry.isIntersecting;
  previousTime=null;
  redraw();
}).observe(canvas);
document.addEventListener('visibilitychange',()=>{
  previousTime=null;
  redraw();
});
function rotate(x,y) {
  renderer.unselect?.();
  view.rotation=turn(view.rotation,-y,x);
  redraw();
}
function zoomTo(value){
  renderer.unselect?.();
  view.zoom=clamp(value,.55,2.5);
  $('plus').disabled=view.zoom>=2.5;
  $('minus').disabled=view.zoom<=.55;
  redraw();
}
$('reset').onclick=()=>{view.rotation=renderer.start;zoomTo(1)};
$('plus').onclick=()=>zoomTo(view.zoom*1.18);
$('minus').onclick=()=>zoomTo(view.zoom/1.18);

function controls(){
  spinLabel();
  for(const b of figure.querySelectorAll('[data-tooltip]')){
    b.dataset.zhTitle??=b.title;
    let label=en?b.dataset.tooltip:b.dataset.zhTitle;
    if(b.id==='expand'&&wide.open)label=en?'Close full screen':'退出全屏';
    b.title=label;
    b.setAttribute('aria-label',label);
  }
  $('expand').querySelector('path').setAttribute('d',wide.open?'M5 5l14 14M5 19 19 5':'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5');
  canvas.setAttribute('aria-label',en?'3D structure. Drag or use arrow keys to rotate. Use + and − to zoom.':'三维结构，拖动或用方向键旋转，加减键缩放。');
}
$('expand').onclick=()=>{
  if(wide.open)return wide.close();
  holder.style.height=holder.offsetHeight+'px';
  wide.append(figure);
  wide.showModal();
  controls();
  $('expand').focus({preventScroll:true});
  redraw();
};
wide.onclose=()=>{
  holder.append(figure);
  holder.style.removeProperty('height');
  controls();
  $('expand').focus({preventScroll:true});
  redraw();
};
// A browser can suppress the next click just after a pinch. Handle a
// stationary one-finger tap directly when the viewer owns touch gestures.
let tap;
wide.addEventListener('touchstart',e=>{
  const button=e.target.closest('button');
  tap=button&&e.touches.length===1 ? {button,start:e.touches[0]} : null;
},{passive:true});
wide.addEventListener('touchcancel',()=>{tap=null});
wide.addEventListener('touchend',e=>{
  if(!tap)return;
  const {button,start}=tap;
  tap=null;
  const end=e.changedTouches[0];
  if(e.touches.length||!e.cancelable||end.identifier!==start.identifier)return;
  if(Math.hypot(end.clientX-start.clientX,end.clientY-start.clientY)>9)return;
  if(!button.contains(document.elementFromPoint(end.clientX,end.clientY)))return;
  e.preventDefault();
  button.click();
},{passive:false});
const fingers=new Map();
let drag=null,pinch=null;
function distance(){
  const [a,b]=fingers.values();
  return Math.hypot(a.x-b.x,a.y-b.y);
}
canvas.onpointerdown=e=>{
  if(e.button!==0)return;
  previousTime=null;ramp=0;
  if(wide.open&&e.pointerType==='touch'){
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    canvas.setPointerCapture(e.pointerId);
    if(fingers.size>=2){
      drag=null;
      pinch={gap:Math.max(1,distance()),zoom:view.zoom};
      return;
    }
  }
  if(!e.isPrimary)return;
  canvas.setPointerCapture(e.pointerId);
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false,inlineTouch:e.pointerType==='touch'&&!wide.open};
};
canvas.onpointermove=e=>{
  if(fingers.has(e.pointerId)){
    fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pinch&&fingers.size===2)return zoomTo(distance()*pinch.zoom/pinch.gap);
  }
  if(drag?.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!drag.moved){
    if(Math.hypot(x,y)<(drag.inlineTouch?9:3))return;
    // Leave a vertical swipe entirely to the browser, including the first pixels.
    if(drag.inlineTouch&&Math.abs(x)<Math.abs(y)*1.2){drag=null;redraw();return}
    drag.moved=true;
  }
  const rate=3.4/Math.min(canvas.clientWidth,canvas.clientHeight);
  rotate(x*rate,drag.inlineTouch?0:y*rate);
  drag.x=e.clientX;drag.y=e.clientY;
};
function release(e){
  fingers.delete(e.pointerId);
  if(fingers.size<2)pinch=null;
  if(drag?.id===e.pointerId)drag=null;
  redraw();
}
canvas.onpointercancel=canvas.onlostpointercapture=release;
canvas.onpointerup=e=>{
  if(drag?.id===e.pointerId&&!drag.moved&&renderer.select){
    const rect=canvas.getBoundingClientRect();
    renderer.select(e.clientX-rect.left,e.clientY-rect.top);
    redraw();
  }
  release(e);
};
canvas.onkeydown=e=>{
  const actions={
    ArrowLeft:()=>rotate(-.14,0),ArrowRight:()=>rotate(.14,0),
    ArrowUp:()=>rotate(0,-.14),ArrowDown:()=>rotate(0,.14),
    '+':()=>$('plus').click(),'=':()=>$('plus').click(),'-':()=>$('minus').click(),
    '0':()=>$('reset').click()
  };
  if(Object.hasOwn(actions,e.key)){e.preventDefault();actions[e.key]()}
};
new ResizeObserver(redraw).observe(canvas);
onLanguage(()=>{renderer.changeLanguage();controls();redraw()});
