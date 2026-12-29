// Issue year, topic, journal, title, authors in publication order, DOI.
const entries=[
[2026,'f','Nature Communications','A nanographene-like hydrogen-bonded organic framework for direct atomic visualization of molecular adsorption','Xunliang Hu, Zhen Zhan, Min Hu, Ruixue Sun, Wenyan Ma, Guozhen Zhang, Bien Tan, Songhua Cai, Jia-Xing Jiang','10.1038/s41467-026-81315-9'],
[2026,'p','Journal of Materials Chemistry A','Molecular fusion in covalent organic frameworks promotes oxygen reduction and water oxidation for efficient photocatalytic H₂O₂ production','Lin Wang, Hang Chi, Peng Han, Qiuyan Ma, Jia-Xing Jiang, Shiyong Gao, Yong Zhang','10.1039/D6TA01297C'],
[2026,'p','Advanced Functional Materials','Structural Dissimilation of Spirobifluorene-Based Conjugated Microporous Polymers for Efficient Overall Photoproduction of Hydrogen Peroxide','Siteng Zhu, Xuelu He, Lin Wang, Wenyan Ma, Can Liu, Yong Zhang, Xunliang Hu, Jia-Xing Jiang','10.1002/adfm.202519832'],
[2025,'b','Chemical Communications','Suspending redox-active phenothiazine on a conjugated polythiophene cathode for aluminum dual-ion batteries','Ran Zhou, Wenyan Ma, Shiqi Zhang, Xiaolei Yuan, Jincan Cui, Heng Wang, Yu Chen, Jia-Xing Jiang, Chong Zhang','10.1039/D5CC05811B'],
[2025,'b','Advanced Science','Continuously Alternating Storage of Anion and Cation Toward a High-Performance Bipolar Conjugated Polymer Cathode','Lian-Wei Luo, Wenyan Ma, Siteng Zhu, Chong Zhang, Jia-Xing Jiang','10.1002/advs.202503485'],
[2025,'h','Chinese Journal of Catalysis','The effect of electronic structure matching between building blocks in conjugated porous polymers on photocatalytic hydrogen evolution activity','Xuelu He, Wenyan Ma, Siteng Zhu, Dan Li, Jia-Xing Jiang','10.1016/S1872-2067(25)64655-9'],
[2025,'b','Journal of Energy Chemistry','A donor-acceptor conjugated bipolar polymer with multielectron redox sites for long-cycle-life and high-rate aqueous zinc dual-ion batteries','Lian-Wei Luo, Siteng Zhu, WenYan Ma, Dan Li, Chong Zhang, Jia-Xing Jiang','10.1016/j.jechem.2024.10.042'],
[2024,'b','Advanced Materials','Regulating the Double-Way Traffic of Cations and Anions in Ambipolar Polymer Cathodes for High-Performing Aluminum Dual-Ion Batteries','Lian-Wei Luo, Chong Zhang, Wenyan Ma, Changzhi Han, Xuan Ai, Yu Chen, Yunhua Xu, Xiulei Ji, Jia-Xing Jiang','10.1002/adma.202406106'],
[2024,'b','ChemSusChem','Towards Durable and High-Rate Rechargeable Aluminum Dual-ion Batteries via a Crosslinked Diphenylphenazine-based Conjugated Polymer Cathode','Wenyan Ma, Pengchao Zhang, Linting Tang, Mantang Ge, Yunpeng Qi, Yu Chen, Chong Zhang, Jia-Xing Jiang','10.1002/cssc.202301725'],
[2024,'h','Journal of Colloid and Interface Science','Rational design of triazine-based conjugated polymers with enhanced charge separation ability for photocatalytic hydrogen evolution','Changzhi Han, Jiaxin Ma, Xuan Ai, Feng Shi, Chong Zhang, Daodao Hu, Jia-Xing Jiang','10.1016/j.jcis.2024.01.028'],
[2023,'h','ACS Catalysis','Rational Design of Conjugated Microporous Polymer Photocatalysts with Definite D–π–A Structures for Ultrahigh Photocatalytic Hydrogen Evolution Activity under Natural Sunlight','Changzhi Han, Sihui Xiang, Shenglin Jin, Chong Zhang, Jia-Xing Jiang','10.1021/acscatal.2c04993'],
[2023,'h','ACS Applied Materials & Interfaces','Molecular Engineering in D-π-A-A-Type Conjugated Microporous Polymers for Boosting Photocatalytic Hydrogen Evolution','Changzhi Han, Liwen Hu, Shenglin Jin, Jiaxin Ma, Jia-Xing Jiang, Chong Zhang','10.1021/acsami.3c07699']
];
const exhibits = {
  '10.1021/acscatal.2c04993': ['hydrogen','Dc-TP-BTDO / Py-TP-BTDO'],
  '10.1016/j.jcis.2024.01.028': ['triazine','1,3,5-三嗪','1,3,5-Triazine'],
  '10.1038/s41467-026-81315-9': ['ng-hof','NG-HOF'],
  '10.1002/adfm.202519832': ['peroxide','螺二芴','Spirobifluorene'],
  '10.1039/D5CC05811B': ['storage','吩噻嗪','Phenothiazine']
};
const related = document.querySelector('[data-related]')?.dataset.related;
const query=$('query'),year=$('year'),topic=$('topic'),more=$('more');
let full=false;
const keywords={f:'NG-HOF 氢键 结构成像 碘分子 吸附 多孔框架',p:'过氧化氢 双氧水 光催化 h2o2 hydrogen peroxide',h:'制氢 产氢 光催化 h2 hydrogen evolution',b:'有机储能 电池 正极 电极 energy storage'};
function clean(q){return q.toLowerCase().normalize('NFKC').replace(/[-‐‑\s]/g,'')}
function renderPapers(){
 let list;
 if (related) {
   list=entries.filter(row=>row[1]===related);
   const rank=row=>exhibits[row[5]]?.[0]===document.body.className ? 0 : 1;
   list.sort((a,b)=>rank(a)-rank(b));
 } else {
 const q=clean(query.value.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi[:：])/i,'').replace(/胡勋亮/g,'Xunliang Hu').replace(/马雯燕/g,'Wenyan Ma').replace(/朱思腾/g,'Siteng Zhu').replace(/何雪璐/g,'Xuelu He').replace(/螺二芴/g,'spirobifluorene'));
 const filtered=entries.filter(row=>(!year.value||row[0]==year.value)&&(!topic.value||row[1]===topic.value)&&clean(row.join(' ')+keywords[row[1]]+' 蒋加兴'+(row[5]==='10.1021/acscatal.2c04993'?' Dc-TP-BTDO Py-TP-BTDO TP BTDO 芘 噻吩':'')).includes(q));
 list=full?filtered:filtered.slice(0,5);
 $('count').textContent=en?list.length+' of '+filtered.length+' papers · Issue year':'按卷期年份排列　'+list.length+' / '+filtered.length+' 篇';
 $('empty').hidden=!!filtered.length;
 more.hidden=filtered.length<=5;
 more.textContent=full?(en?'Show fewer':'收起列表'):(en?'Show all '+filtered.length+' papers':'查看全部 '+filtered.length+' 篇论文');
 more.setAttribute('aria-expanded',String(full));
 }
 $('papers').replaceChildren();
 for(const [y,t,journal,title,authors,doi] of list){
  const article=document.createElement('article');
  article.className='paper';
  article.innerHTML='<time></time><div><h3><a></a></h3><p></p><i></i><small></small></div><a class="doi">DOI</a>';
  const el=s=>article.querySelector(s);
  el('time').textContent=y;
  el('h3 a').textContent=title;
  el('p').textContent=authors;
  el('i').textContent=journal;
  if(related)el('small').remove();
  else el('small').textContent=topic.querySelector('[value="'+t+'"]').textContent;
  el('.doi').ariaLabel='DOI '+doi;
  el('.doi').title=doi;
  for(const a of article.querySelectorAll('a'))a.href=t==='f'?'https://www.nature.com/articles/s41467-026-81315-9':'https://doi.org/'+doi;
  if(t==='f') el('.doi').textContent=en?'Paper':'原文';
  const model=exhibits[doi];
  if(model && model[0]!==document.body.className){
    const a=document.createElement('a');
    a.className='model-link';
    a.href=model[0]+'.html?v=16';
    a.textContent=(en?'3D model · ':'三维结构 · ')+(en && model[2] || model[1]);
    el('div').append(a);
  }
  $('papers').append(article);
 }
}
if (!related) {
 for (const y of new Set(entries.map(item=>item[0]))) year.add(new Option(y,y));
 const params=new URLSearchParams(location.search);
 query.value=params.get('q')||'';
 if(entries.some(row=>row[1]===params.get('topic')))topic.value=params.get('topic');
 function filter(){
   full=false;
   renderPapers();
 }
 query.oninput=year.onchange=topic.onchange=filter;
 $('clear').onclick=()=>{
   query.value=year.value=topic.value='';
   if(location.search)history.replaceState(null,'',location.pathname);
   filter();
 };
 more.onclick=()=>{
   full=!full;
   renderPapers();
   if(!full)$('publications').scrollIntoView();
 };
}
onLanguage(renderPapers);
if ($('copyTitle')) {
$('copyTitle').onclick=async()=>{
 const title=entries[0][3];
 try{
  await navigator.clipboard.writeText(title);$('copyOK').textContent=en?'Copied':'已复制';
  setTimeout(()=>$('copyOK').textContent='',2500);
 }catch{
  const f=$('fallbackTitle');f.textContent=title;f.hidden=false;
  const r=document.createRange();r.selectNodeContents(f);const s=window.getSelection();s.removeAllRanges();s.addRange(r);
 }
};
}
