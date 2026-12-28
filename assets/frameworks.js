// Scheme 1 connectivity and NG-HOF drawings. Units are illustrative.
function frameworkRenderer(canvas) {
const hex=(x,y,r)=>Array.from({length:6},(_,i)=>[x+r*C(i*TAU/6),y+r*S(i*TAU/6)]);
const palette=['#6eafff','#56efb6','#ff767d','#f1d698','#d1afff','#82eaf2'];
const ease=x=>{const t=clamp(x,0,1);return t*t*(3-2*t)};
function graph(){
 const dots=[],lines=[],faces=[],keys=new Map(),used=new Set();
 function point(x,y,z,t,w=1){
  let key=[Math.round(x*100),Math.round(y*100),Math.round(z*100)].join();
  if(!keys.has(key)){keys.set(key,dots.length);dots.push([x,y,z,t,w])}
  return keys.get(key);
 }
 function line(a,b,t,weak=false){
  const key=Math.min(a,b)+':'+Math.max(a,b);
  if(!used.has(key)){used.add(key);lines.push([a,b,t,weak])}
 }
 function polygon(ids,t){faces.push([ids,t]);ids.forEach((a,i)=>line(a,ids[(i+1)%ids.length],t))}
 return {dots,lines,faces,point,line,polygon}
}
function polymer(py){
 const R=19,u=R*Math.sqrt(3)/2,dx=199,dy=py?243:309;
 const parts=[],nodes=new Map();
 function node(i,j,depth){
  const tag=i+':'+j;
  if(nodes.has(tag))return;
  const g=graph(),x=i*dx,y=j*dy;
  const centers=py?[[0,-2*u],[0,2*u],[-28.5,0],[28.5,0]]:[[0,-u],[0,u],[-28.5,-2*u],[28.5,-2*u],[-28.5,2*u],[28.5,2*u]];
  for(const [cx,cy] of centers)g.polygon(hex(cx,cy,R).map(([a,b])=>g.point(x+a,y+b,0,0)),0);
  parts.push({g,depth,x,y});nodes.set(tag,true);
 }
 function arm(i,j,sx,sy,depth){
  const g=graph(),x=i*dx,y=j*dy;
  const start=[x+38*sx,y+sy*u*(py?1:3)],end=[x+(dx-38)*sx,y+sy*(dy-u*(py?1:3))];
  const p=(a,b,t=2,r=1,z=0)=>g.point(start[0]+(end[0]-start[0])*(242-a)/123,start[1]+(end[1]-start[1])*(b-388)/207,z,t,r);
  const join=(a,b,t=5)=>g.line(a,b,t);
  const first=p(232,405,1),second=p(219,433,1),third=p(142,550,1),fourth=p(129,579,1);
  g.polygon([first,p(246,418,1),p(238,436,1),second,p(215,414,3,1.35)],1);
  g.polygon([third,p(147,568,3,1.35),fourth,p(115,564,1),p(123,547,1)],1);
  const a=p(207,453),b=p(181,473),c=p(192,489),d=p(181,505),e=p(163,500),f=p(153,531);
  g.polygon([a,p(219,469),p(212,486),c,b,p(188,455)],2);
  g.polygon([f,p(149,513),e,d,p(186,523),p(172,537)],2);
  const s=p(164,480,3,1.35);
  g.polygon([s,b,c,d,e],2);
  join(s,p(154,467,2,1.18,13),2);join(s,p(148,480,2,1.18,-13),2);
  join(p(242,388,0),first);join(second,a);join(f,third);join(fourth,p(119,595,0));
  parts.push({g,depth,x:x+sx*dx/2,y:y+sy*dy/2});
 }
 const seen=new Set();
 for(const [i,j,level] of [[0,0,0],[-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1],[2,0,2],[-2,0,2],[0,-2,2],[0,2,2]]){
  for(const sx of [-1,1])for(const sy of [-1,1]){
   node(i,j+sy,level*2);node(i+sx,j,level*2);
   const tag=[2*i+sx,2*j+sy].join();
   if(!seen.has(tag)){arm(i,j+sy,sx,-sy,level*2-Number(level>0));seen.add(tag)}
  }
 }
 return parts;
}
// A drawn HBC core and paired carboxyl groups around a triangular pore.
function makeHof(){
 const g=graph(),D=194,ring=8;
 const pts=[[0,-D/Math.sqrt(3)],[D/2,D/Math.sqrt(12)],[-D/2,D/Math.sqrt(12)]];
 for(let [x,y] of pts){
  const core=(a,b)=>g.polygon(hex(x+a,y+b,ring).map(([i,j])=>g.point(i,j,0,5)),5);
  core(0,0);
  for(let k=0;k<6;k++){
   const ang=k*TAU/6,theta=ang+TAU/12;
   core(ring*Math.sqrt(3)*C(theta),ring*Math.sqrt(3)*S(theta));
   core(3*ring*C(ang),3*ring*S(ang));
   const P=(a,b,t=5,w=1)=>g.point(x+a*C(ang)-b*S(ang),y+a*S(ang)+b*C(ang),0,t,w);
   const sub=hex(50,0,ring).map(([a,b])=>P(a,b));
   g.polygon(sub,5);g.line(P(32,0),sub[3],5);g.line(sub[0],P(70,0),5);
   for(const side of [-1,1]){
    const o=P(78,side*6,2,1.4);g.line(P(70,0),o,2);
    if(pts.some(([a,b])=>Math.hypot(a-x-D*C(ang),b-y-D*S(ang))<.1))
     g.line(o,P(D-78,side*6,2,1.4),3,true);
   }
  }
 }
 return g;
}
const sprites=palette.map(color=>{
 const c=document.createElement('canvas');c.width=c.height=48;
 const g=c.getContext('2d'),a=g.createRadialGradient(16,13,2,24,24,23);
 a.addColorStop(0,'#ffffff');a.addColorStop(.29,color);a.addColorStop(.8,color+'96');a.addColorStop(1,color);
 g.beginPath();g.arc(24,24,23,0,TAU);g.fillStyle='#001125';g.fill();g.fillStyle=a;g.fill();return c;
});
function projection(scale,rotation){
 const w=canvas.clientWidth,h=canvas.clientHeight;
 fit(canvas,w,h,2);
 const g=canvas.getContext('2d');
 g.setTransform(canvas.width/w,0,0,canvas.height/h,0,0);
 g.clearRect(0,0,w,h);
 g.translate(w/2,h/2);
 g.lineCap='round';g.lineJoin='round';
 function project(x,y,z=0){
   const [a,b,d]=transform(rotation,x,y,z);
   const f=scale/(1-clamp(d*scale/(h*4),-.54,.54));
   return [a*f,b*f,f,d];
 }
 function drawMesh(data,alpha,radius,z=0){
  if(alpha<.001)return;
  const points=data.dots.map(([x,y,v])=>project(x,y,z+v));
  g.globalAlpha=alpha*.20;
  for(const [ids,t] of data.faces){g.fillStyle=palette[t];g.beginPath();for(const id of ids)g.lineTo(points[id][0],points[id][1]);g.closePath();g.fill()}
  g.globalAlpha=alpha*.95;
  for(const [i,j,t,dashed] of data.lines){
   const a=points[i],b=points[j];g.strokeStyle=palette[t];
   g.lineWidth=Math.max(.85,a[2]*radius*.54);
   if(dashed)g.setLineDash([2,4]);
   g.beginPath();g.moveTo(a[0],a[1]);g.lineTo(b[0],b[1]);g.stroke();
   if(dashed)g.setLineDash([]);
  }
  g.globalAlpha=alpha;
  for(let i=0;i<points.length;i++){
   const [x,y,k]=points[i],r=Math.max(.85,k*radius*data.dots[i][4]);g.drawImage(sprites[data.dots[i][3]],x-r,y-r,2*r,2*r);
  }
  g.globalAlpha=1;
 }
 return {g,project,drawMesh,w,h};
}
const notes=[
 ['以六苯并蔻为核心的构筑单元通过羧基间的氢键连接，围出三角形孔隙。','Carboxyl groups form hydrogen bonds between hexabenzocoronene-based units, creating triangular openings.'],
 ['平面芳香核心之间的 π–π 相互作用使相邻层紧密堆叠，孔隙沿层间方向连成孔道。','The flat aromatic cores stack through π–π interactions. Openings in neighbouring layers align to form channels.'],
 ['随着碘负载量增加，研究者先在三角形孔道的顶角附近观察到碘分子，随后在更多位点观察到吸附。','As iodine loading increases, molecules occupy sites near the corners of the triangular channels first, then additional sites.']
];

// Only explicit view buttons animate between structures. The camera is independent.
let amount=0,animation=0;
function transition(target) {
  cancelAnimationFrame(animation);
  const from=amount,start=performance.now();
  function step(now){
    const f=reduced.matches?1:clamp((now-start)/470,0,1);
    amount=from+(target-from)*ease(f);
    redraw();
    if(f<1)animation=requestAnimationFrame(step);
  }
  step(start);
}

if(canvas.id==='net'){
  const structures=[polymer(false),polymer(true)];
  let py=false,network=false;
  const start=turn(angles(0,0,.32),.42,-.09);
  function draw({rotation,zoom}){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    const parts=structures[+py];
    // Fit each end of the transition separately. Account for the near side
    // of the tilted lattice so the outermost rings stay inside the frame.
    let pore=Math.min(w/518,h/(py?590:710)), sheet=Math.min(w/1280,h/(py?1510:1840));
    for(const {g,depth} of parts){
      if(depth&&amount===0)continue;
      for(const [x,y,z] of g.dots){
        const [a,b,d]=transform(rotation,x,y,z);
        const limit=1/(Math.max((Math.abs(a)+9)/(w*.48),(Math.abs(b)+9)/(h*.48))+Math.max(0,d)/(h*4));
        if(!depth)pore=Math.min(pore,limit);
        sheet=Math.min(sheet,limit);
      }
    }
    const {drawMesh}=projection(zoom*(pore*(1-amount)+sheet*amount),rotation);
    for(let j=parts.length-1;j>=0;j--){
      const {g,depth}=parts[j];
      const k=depth?ease((amount-.11*(depth-1))/.6):1;
      if(k>0)drawMesh(g,depth?(depth<=2?.84:.54)*k:1,6.4);
    }
  }
  function changeLanguage(){
    const donor=py?(en?'pyrene (Py)':'芘（Py）'):'dibenzo[g,p]chrysene (Dc)';
    $('chem-note').textContent=en?
      'In '+(py?'Py':'Dc')+'-TP-BTDO, '+donor+' is the electron donor. Thiophene (TP) bridges it to the dibenzothiophene dioxide (BTDO) acceptor.':
      (py?'Py-TP-BTDO 以芘（Py）':'Dc-TP-BTDO 以 dibenzo[g,p]chrysene（Dc）')+'为给体。噻吩（TP）作为 π 桥，连接给体与二苯并噻吩二氧化物（BTDO）受体。';
    $('network').textContent=network?(en?'Single pore':'查看单孔'):(en?'Show network':'展开网络');
  }
  for(const id of ['dc','py'])$(id).onclick=()=>{
    if(py===(id==='py'))return;
    py=id==='py';
    $('dc').setAttribute('aria-pressed',String(!py));
    $('py').setAttribute('aria-pressed',String(py));
    if(!reduced.matches)canvas.animate([{opacity:.55},{opacity:1}],{duration:200});
    changeLanguage();redraw();
  };
  $('network').onclick=()=>{
    network=!network;
    $('network').setAttribute('aria-pressed',String(network));
    changeLanguage();
    transition(+network);
  };
  const route=$('route');
  $('viewRoute').onclick=()=>{
    if(!$('scheme').hasAttribute('src'))$('scheme').src='Dc-Py-TP-BTDO.png';
    route.showModal();
    route.scrollTop=0;
  };
  $('closeRoute').onclick=()=>route.close();
  route.onclick=e=>{if(e.target===route)route.close()};
  return {canvas,start,draw,changeLanguage};
}

const mesh=makeHof(), start=angles(.53,.07,.1);
let stage=2;
amount=stage;
function draw({rotation,zoom}){
  const scale=zoom*Math.min(canvas.clientWidth/440,canvas.clientHeight/442);
  const {g,project,drawMesh}=projection(scale,rotation);
  const layers=Math.min(1,amount),occupancy=Math.max(amount-1,0);
  const order=rotation[2][2]>0?[3,2,1,0]:[0,1,2,3];
  for(const i of order)drawMesh(mesh,i?layers*(.75-.13*i):1,2.6,(1.5*layers-i)*28-16);
  for(let m=0;m<6;m++){
    const k=ease((occupancy-m*.124)/.38);
    if(!k)continue;
    const theta=TAU*[0,2,4,1,3,5][m]/6-Math.PI/2;
    for(const dx of [-1,1]){
      const d=m<3?43:22;
      const [x,y,s]=project(d*C(theta)+dx*5*S(theta),d*S(theta)-dx*5*C(theta),96*(1-k)-4);
      g.globalAlpha=k;
      const r=s*7.4;
      g.shadowColor='#a78aff';g.shadowBlur=12;
      g.drawImage(sprites[4],x-r,y-r,2*r,2*r);
    }
  }
  g.globalAlpha=1;g.shadowBlur=0;
}
function changeLanguage(){
  $('step-note').textContent=notes[stage][+en];
  for(const b of document.querySelectorAll('[data-phase]'))b.setAttribute('aria-pressed',String(+b.dataset.phase===stage));
}
for(const b of document.querySelectorAll('[data-phase]'))b.onclick=()=>{
  stage=+b.dataset.phase;
  changeLanguage();transition(stage);
};
return {canvas,start,draw,changeLanguage};
}
