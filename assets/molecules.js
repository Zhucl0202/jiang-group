// PubChem conformers and ball-and-stick / space-filling geometry.
function moleculeRenderer(element) {
 let canvas=element;
const models=[{"id":135975,"atoms":[[0,0.0001,-0.0001,"C"],[-0.9636,-0.8501,-0.8268,"C"],[-0.9633,0.8507,0.8264,"C"],[0.9632,-0.8268,0.8503,"C"],[0.9637,0.8265,-0.8504,"C"],[-2.3004,-0.519,-0.5048,"C"],[-2.3002,0.5195,0.5049,"C"],[2.3001,-0.5051,0.5195,"C"],[2.3004,0.5047,-0.5188,"C"],[-0.6727,-1.8228,-1.7724,"C"],[-0.6722,1.8234,1.7717,"C"],[0.6719,-1.7727,1.8224,"C"],[0.6731,1.7721,-1.823,"C"],[-3.356,-1.1628,-1.1304,"C"],[-3.3556,1.1632,1.1308,"C"],[3.3553,-1.1314,1.163,"C"],[3.3561,1.1309,-1.1618,"C"],[-1.7374,-2.4699,-2.4012,"C"],[-1.7366,2.4707,2.4008,"C"],[1.7362,-2.4024,2.4693,"C"],[1.7378,2.4013,-2.4697,"C"],[-3.0658,-2.1431,-2.0836,"C"],[-3.0651,2.1439,2.0836,"C"],[3.0648,-2.085,2.1427,"C"],[3.0662,2.084,-2.1422,"C"],[0.3508,-2.08,-2.0224,"H"],[0.3514,2.0806,2.0214,"H"],[-0.3517,-2.0226,2.0793,"H"],[-0.3503,2.022,-2.0805,"H"],[-4.3878,-0.9223,-0.8964,"H"],[-4.3875,0.9228,0.8973,"H"],[4.3872,-0.8978,0.9226,"H"],[4.3879,0.8972,-0.9209,"H"],[-1.5379,-3.2359,-3.1458,"H"],[-1.5368,3.2369,3.1452,"H"],[1.5364,-3.1474,3.2348,"H"],[1.5385,3.146,-3.2356,"H"],[-3.8786,-2.6606,-2.5865,"H"],[-3.8777,2.6615,2.5868,"H"],[3.8774,-2.5886,2.6599,"H"],[3.879,2.5874,-2.6592,"H"]],"edges":[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,9,2],[2,6,1],[2,10,2],[3,7,1],[3,11,2],[4,8,1],[4,12,2],[5,6,1],[5,13,2],[6,14,2],[7,8,1],[7,15,2],[8,16,2],[9,17,1],[9,25,1],[10,18,1],[10,26,1],[11,19,1],[11,27,1],[12,20,1],[12,28,1],[13,21,1],[13,29,1],[14,22,1],[14,30,1],[15,23,1],[15,31,1],[16,24,1],[16,32,1],[17,21,2],[17,33,1],[18,22,2],[18,34,1],[19,23,2],[19,35,1],[20,24,2],[20,36,1],[21,37,1],[22,38,1],[23,39,1],[24,40,1]]},{"id":9262,"atoms":[[-0.3985,-1.3268,0,"N"],[1.3483,0.3184,0,"N"],[-0.9498,1.0085,0.0001,"N"],[0.8884,-0.9432,0,"C"],[-1.2611,-0.2977,0,"C"],[0.3726,1.2409,-0.0001,"C"],[1.6309,-1.7315,0.0001,"H"],[-2.3149,-0.5466,0,"H"],[0.6841,2.2781,0,"H"]],"edges":[[0,3,2],[0,4,1],[1,3,1],[1,5,2],[2,4,2],[2,5,1],[3,6,1],[4,7,1],[5,8,1]]},{"id":7108,"atoms":[[0,1.8702,-0.0016,"S"],[0.0001,-1.2549,-0.0011,"N"],[1.2589,-0.6341,-0.0008,"C"],[-1.2588,-0.634,-0.0007,"C"],[1.3996,0.7626,-0.0007,"C"],[-1.3996,0.7626,-0.0005,"C"],[2.4146,-1.4336,0,"C"],[-2.4146,-1.4337,-0.0001,"C"],[2.6823,1.3323,0.0002,"C"],[-2.6824,1.3323,0.0007,"C"],[3.6853,-0.8593,0.001,"C"],[-3.6853,-0.8593,0.0006,"C"],[3.8189,0.5243,0.0014,"C"],[-3.819,0.5243,0.0014,"C"],[0,-2.2686,-0.0013,"H"],[2.3297,-2.5183,-0.0001,"H"],[-2.3296,-2.5184,-0.0004,"H"],[2.813,2.4125,0.0003,"H"],[-2.8131,2.4125,0.001,"H"],[4.5679,-1.492,0.0017,"H"],[-4.5679,-1.4921,0.001,"H"],[4.8065,0.976,0.0023,"H"],[-4.8066,0.9759,0.0022,"H"]],"edges":[[0,4,1],[0,5,1],[1,2,1],[1,3,1],[1,14,1],[2,4,1],[2,6,2],[3,5,1],[3,7,2],[4,8,2],[5,9,2],[6,10,1],[6,15,1],[7,11,1],[7,16,1],[8,12,1],[8,17,1],[9,13,1],[9,18,1],[10,12,2],[10,19,1],[11,13,2],[11,20,1],[12,21,1],[13,22,1]]}];
const material={C:[.015,.58,.68],N:[.28,.27,1],H:[.79,.91,1],S:[1,.57,.06],bond:[.48,.73,.86]};
const radius={H:1.2,C:1.7,N:1.55,S:1.8};
const scaleVec=(p,k)=>p.map(v=>v*k),sum=(a,b)=>a.map((v,i)=>v+b[i]),unit=p=>scaleVec(p,1/Math.hypot(...p));
const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
 const caption = document.querySelector('[data-initial]');
 const index=Number(caption.dataset.initial);
 let solid=false,sel=-1,px=[],changed=true;
const ball=(e)=>solid?radius[e]:({C:.47,H:.27,N:.49,S:.59})[e];
function makeGL(gl){
 const program=gl.createProgram();
 function shader(kind,source){
  const obj=gl.createShader(kind);gl.shaderSource(obj,source);gl.compileShader(obj);
  if(!gl.getShaderParameter(obj,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(obj));
  gl.attachShader(program,obj);gl.deleteShader(obj);
 }
 shader(gl.VERTEX_SHADER,`#version 300 es
 precision highp float;
 in vec3 pos,normal,rgb;
 in float atom;
 uniform mat3 rot;
 uniform vec2 scale;
 uniform float picked;
 out vec3 n,col;
 out float z,lit;
 void main(){
   vec3 p=rot*pos;
   n=rot*normal; col=rgb; z=p.z;
   lit=abs(picked-atom)<0.1?1.:0.;
   gl_Position=vec4(p.x*scale.x,-p.y*scale.y,-p.z*.1,1.);
 }`);
 shader(gl.FRAGMENT_SHADER,`#version 300 es
 precision highp float;
 in vec3 n,col;
 in float z,lit;
 out vec4 frag;
 void main(){
  vec3 v=normalize(n);
  vec3 r=reflect(vec3(0,0,-1),v);
  float key=max(0.,dot(v,normalize(vec3(-.56,-.88,.62))));
  float fill=max(0.,dot(v,normalize(vec3(.9,-.2,.15))));
  float rim=pow(1.-max(0.,v.z),2.1);
  vec3 paint=mix(col,vec3(1.,.58,.1),lit);
  vec3 c=paint*(.18+.82*key+.27*fill)+vec3(.018,.044,.09);
  c+=vec3(.29,.69,1.)*pow(max(0.,dot(v,normalize(vec3(.3,.85,-.4)))),3.);
  c+=vec3(.86,1.,1.)*pow(max(dot(r,normalize(vec3(-.60,-.85,.33))),0.),29.);
  c+=vec3(.5,.85,1.)*pow(max(dot(r,normalize(vec3(.82,-.62,-.26))),0.),37.);
  c+=vec3(.15,.32,.43)*exp(-60.*pow(abs(r.y+.68),2.))*max(0.,r.z);
  c=mix(c,vec3(.54,.99,1.),.78*rim);
  c*=clamp(1.+z*.046,.70,1.12);
  frag=vec4(c,1.);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('GL link');
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
 ['pos','normal','rgb','atom'].forEach((attr,i)=>{
  const a=gl.getAttribLocation(program,attr);gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,i===3?1:3,gl.FLOAT,false,40,i*12);
 });
 const loc=k=>gl.getUniformLocation(program,k);
 const rotate=loc('rot'),size=loc('scale'),pick=loc('picked');
 let count=0;
 function rebuild(m){
  const vert=[],faces=[];
  function mesh(rows,cols,vertex){
   let start=vert.length/10;
   for(let i=0;i<=rows;i++)for(let j=0;j<=cols;j++){
    let k=start+i*(cols+1)+j;
    vertex(i/rows,j*TAU/cols);
    if(i<rows&&j<cols)faces.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1);
   }
  }
  m.atoms.forEach(([x,y,z,e],id)=>{
   const r=ball(e);
   mesh(solid?22:15,solid?32:22,(f,t)=>{
    const a=f*Math.PI,n=[S(a)*C(t),S(a)*S(t),C(a)];
    vert.push(...sum([x,y,z],scaleVec(n,r)),...n,...material[e],id);
   });
  });
  if(!solid)for(const [i,j,order] of m.edges){
   const a=m.atoms[i].slice(0,3),b=m.atoms[j].slice(0,3);
   const axis=unit(sum(b,scaleVec(a,-1)));
   let tangent=sum(a,b);
   if(Math.hypot(...cross(axis,tangent))<.01)tangent=Math.abs(axis[0])<.9?[1,0,0]:[0,1,0];
   const u=unit(cross(axis,tangent)),v=cross(axis,u);
   for(let l=0;l<order;l++)mesh(1,16,(f,t)=>{
    const n=sum(scaleVec(u,C(t)),scaleVec(v,S(t)));
    const center=sum(f?b:a,scaleVec(v,(l-(order-1)/2)*.235));
    vert.push(...sum(center,scaleVec(n,order>1?.078:.114)),...n,...material.bond,-2);
   });
  }
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vert),gl.STATIC_DRAW);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(faces),gl.STATIC_DRAW);count=faces.length;
 }
 return (m,mat,w,h,k)=>{
  if(changed){rebuild(m);changed=false}
  gl.viewport(0,0,canvas.width,canvas.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  gl.uniformMatrix3fv(rotate,false,mat);gl.uniform2f(size,2*k/w,2*k/h);gl.uniform1f(pick,sel);
  gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,0);
 };
}
function make2D(c){
 const g=c.getContext('2d');
 return (m,mat,w,h,k)=>{
  g.setTransform(c.width/w,0,0,c.height/h,0,0);g.clearRect(0,0,w,h);
  const items=px.map(([x,y,z,r],i)=>[z,()=>{
   const a=g.createRadialGradient(x-r*.32,y-r*.49,0,x,y,r);
   const color=sel===i?material.S:material[m.atoms[i][3]];
   a.addColorStop(0,'white');a.addColorStop(.27,'rgb('+color.map(v=>Math.round(v*255)).join(',')+')');
   a.addColorStop(.88,'rgb('+color.map(v=>Math.round(v*74+15)).join(',')+')');a.addColorStop(1,'#6adbee');
   g.fillStyle=a;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();
  }]);
  if(!solid)for(const [i,j,order] of m.edges){
   const [x,y,z]=px[i],[a,b,q]=px[j];
   items.push([(z+q)/2,()=>{g.save();g.translate(x,y);g.rotate(Math.atan2(b-y,a-x));g.strokeStyle='#aedfea';g.lineWidth=k*(order>1?.125:.2);
   const len=Math.hypot(b-y,a-x);
   if(len>px[i][3]+px[j][3]){
    const grad=g.createLinearGradient(0,-k*.11,0,k*.11);
    grad.addColorStop(0,'#709bca');grad.addColorStop(.37,'#e6fcff');grad.addColorStop(1,'#588797');
    g.strokeStyle=grad;
    for(let s=0;s<order;s++){let t=k*.23*(s-(order-1)/2);g.beginPath();g.moveTo(px[i][3]*.94,t);g.lineTo(len-px[j][3]*.94,t);g.stroke()}
   }g.restore()}]);
  }
  items.sort((a,b)=>a[0]-b[0]).forEach(f=>f[1]());
 };
}
let paint;
try{const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
 if(gl)paint=makeGL(gl);
}catch(e){console.warn(e)}
if(!paint){
 const plain=canvas.cloneNode();canvas.replaceWith(plain);canvas=plain;paint=make2D(canvas);
}
const names=[['9,9′-螺二芴','9,9′-Spirobifluorene','C₂₅H₁₆'],['1,3,5-三嗪','1,3,5-Triazine','C₃H₃N₃'],['吩噻嗪','Phenothiazine','C₁₂H₉NS']];
 function draw({rotation,zoom}){
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
 fit(canvas,w,h);
 const m=models[index];
  const rot=(x,y,z)=>transform(rotation,x,y,z);
 const mat=[...rot(1,0,0),...rot(0,1,0),...rot(0,0,1)];
 const projected=m.atoms.map(([x,y,z,e])=>[...rot(x,y,z),ball(e)]);
 const extent=t=>Math.max(...projected.map(p=>Math.abs(p[t])+p[3]));
  const k=zoom*Math.min(w*.46/extent(0),h*.445/extent(1),h/(solid?[10,8.35,9][index]:[7.4,5.85,6.55][index]));
 px=projected.map(([x,y,z,r])=>[w*.5+k*x,h*.5+k*y,z,r*k]);
 paint(m,mat,w,h,k);
 if(sel>=0){
  const [x,y,z,r]=px[sel],e=m.atoms[sel][3],out=$('readout');
  out.textContent=e+' · '+(index===0&&sel===0?(en?'Spiro carbon':'螺碳原子'):(en?{C:'Carbon',N:'Nitrogen',S:'Sulfur',H:'Hydrogen'}:{C:'碳',N:'氮',S:'硫',H:'氢'})[e]);
  out.style.left=clamp(x,65,w-65)+'px';out.style.top=clamp(y-r-42,0,h-36)+'px';
 }
 $('readout').hidden=sel<0;
}
 function select(x,y){
  let hit=-1,front=-Infinity;
  px.forEach(([a,b,z,r],i)=>{if(Math.hypot(x-a,y-b)<=Math.max(r,9)&&z>front){hit=i;front=z}});
   sel=hit===sel ? -1 : hit;
 }
 function changeLanguage(){
   caption.textContent=names[index][+en]+' · '+names[index][2];
   $('source').href='https://pubchem.ncbi.nlm.nih.gov/compound/'+models[index].id;
   $('style').textContent=solid?(en?'Ball & stick':'球棍模型'):(en?'Space-fill':'空间填充');
 }
 $('style').onclick=()=>{
   solid=!solid;
   changed=true;
   sel=-1;
   $('style').setAttribute('aria-pressed',String(solid));
   changeLanguage();
   redraw();
 };
 const start=angles([-.08,.39,.36][index],[.08,-.2,.16][index],[-.39,.05,-.18][index]);
 return {canvas,draw,start,changeLanguage,select,unselect(){sel=-1}};
}
