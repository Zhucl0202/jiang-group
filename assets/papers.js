// Issue year, topic, journal, title, authors in publication order, DOI.
const entries=[
[2026, "f", "Nature Communications", "A nanographene-like hydrogen-bonded organic framework for direct atomic visualization of molecular adsorption", "Xunliang Hu, Zhen Zhan, Min Hu, Ruixue Sun, Wenyan Ma, Guozhen Zhang, Bien Tan, Songhua Cai, Jia-Xing Jiang", "10.1038/s41467-026-81315-9"],
[2026, "o", "Macromolecular Rapid Communications", "Enhanced Sequentially Switchable Electrocatalyzed and Photocatalyzed Atom Transfer Radical Polymerization Using Conjugated Hypercrosslinked Polymers", "Wei-Wei Fang, Yi-Xing Liu, Zi-Chao Chen, Xun-Liang Hu, Hui Gao, Tao He, Bi-En Tan", "10.1002/marc.70485"],
[2026, "b", "Advanced Energy Materials", "Macromolecular Design of Bipolar Donor–Acceptor Polymer Cathodes for Fast and Durable Aluminum Dual-Ion Batteries", "Wenyan Ma, Chong Zhang, Ran Zhou, Xiaoxiao Zhang, Can Liu, Zikang Deng, Ziming Tu, Xunliang Hu, Jia-Xing Jiang", "10.1002/aenm.71683"],
[2026, "h", "Science China Chemistry", "Modulating COF interface interactions via hydroxyl functionalization to enhance exciton dissociation for improved photocatalytic H2 evolution", "Lin Wang, Changzhi Han, Jiefang Zhu, Xinyi Cai, Xianjie Liu, Jia-Xing Jiang, Shiyong Gao, Yong Zhang", "10.1007/s11426-025-3192-9"],
[2026, "p", "Journal of Catalysis", "Simple donor functionalization in D-A type conjugated polymers for improved photocatalytic H2O2 production activity under visible light", "Changzhi Han, Tianci Chen, Shibo Lv, Jingwen Pan, Sihui Xiang, Jia-Xing Jiang", "10.1016/j.jcat.2026.116756"],
[2026, "p", "Macromolecules", "Unveiling the Molecular Planarity of Donors in Organic Conjugated Polymers for Efficient Photocatalytic H₂O₂ Production under Visible Light", "Changzhi Han, Shibo Lv, Tianci Chen, Zi-En Zhang, Sihui Xiang, Jia-Xing Jiang", "10.1021/acs.macromol.5c03415"],
[2026, "p", "Advanced Functional Materials", "Structural Dissimilation of Spirobifluorene-Based Conjugated Microporous Polymers for Efficient Overall Photoproduction of Hydrogen Peroxide", "Siteng Zhu, Xuelu He, Lin Wang, Wenyan Ma, Can Liu, Yong Zhang, Xunliang Hu, Jia-Xing Jiang", "10.1002/adfm.202519832"],
[2026, "h", "Advanced Functional Materials", "Donor-Acceptor Fulvalene-Analogous Small Molecules for Efficient Photocatalytic Hydrogen Evolution", "Renlong Li, Zuyi Cao, Jinfeng Fan, Yiyuan Feng, Ren-Jie Li, Xiaonan Zheng, Wanqing Zhang, Ji-Chao Wang, Lianwei Luo, Yaqi Zhang, Ying Li, Cheng-Xing Cui, Chong Zhang, Jia-Xing Jiang", "10.1002/adfm.202518520"],
[2026, "p", "Journal of Materials Chemistry A", "Molecular fusion in covalent organic frameworks promotes oxygen reduction and water oxidation for efficient photocatalytic H₂O₂ production", "Lin Wang, Hang Chi, Peng Han, Qiuyan Ma, Jia-Xing Jiang, Shiyong Gao, Yong Zhang", "10.1039/D6TA01297C"],
[2025, "b", "Materials Futures", "High-rate and long-life Zn/Al dual-ion batteries enabled by a highly crosslinked poly(triphenylamine) cathode", "Yunfeng Xu, Bingyang Pang, Wenyan Ma, Ran Zhou, Yaqin Li, Chang Zhi Han, Yunhe Lv, Jia-Xing Jiang, Chong Zhang", "10.1088/2752-5724/ae1207"],
[2025, "b", "Science China Chemistry", "Ionothermal synthesis of redox-active triazine-based conjugated polymers in an AlCl3-NaCl-KCl eutectic salt for sustainable rechargeable batteries", "Xingtao Huang, Wenyan Ma, Fangfang Xing, Yibo Wei, Lujun Zhang, Ben Yang, Yu Chen, Jia-Xing Jiang, Chong Zhang", "10.1007/s11426-025-2786-y"],
[2025, "h", "高分子学报 · Acta Polymerica Sinica", "给/受体比例可调的呋喃基D-π-A型共轭微孔聚合物光催化产氢性能研究", "Shenglin Jin, Changzhi Han, Chong Zhang, Daodao Hu, Jia-Xing Jiang", "10.11777/j.issn1000-3304.2025.25125"],
[2025, "b", "Advanced Science", "Continuously Alternating Storage of Anion and Cation Toward a High-Performance Bipolar Conjugated Polymer Cathode", "Lian-Wei Luo, Wenyan Ma, Siteng Zhu, Chong Zhang, Jia-Xing Jiang", "10.1002/advs.202503485"],
[2025, "p", "Chemistry – A European Journal", "Covalent Organic Frameworks as Photocatalysts for Sustainable Solar-to-Hydrogen Peroxide Conversion", "Xunliang Hu, Bien Tan", "10.1002/chem.202501902"],
[2025, "h", "Chinese Journal of Catalysis", "The effect of electronic structure matching between building blocks in conjugated porous polymers on photocatalytic hydrogen evolution activity", "Xuelu He, Wenyan Ma, Siteng Zhu, Dan Li, Jia-Xing Jiang", "10.1016/S1872-2067(25)64655-9"],
[2025, "p", "ACS Catalysis", "Covalent Organic Frameworks Enhance Photocatalytic Hydrogen Peroxide Production through Synergistic Effects", "Lin Wang, Changzhi Han, Shiyong Gao, Jia-Xing Jiang, Yong Zhang", "10.1021/acscatal.4c08060"],
[2025, "b", "Journal of Energy Chemistry", "A donor-acceptor conjugated bipolar polymer with multielectron redox sites for long-cycle-life and high-rate aqueous zinc dual-ion batteries", "Lian-Wei Luo, Siteng Zhu, WenYan Ma, Dan Li, Chong Zhang, Jia-Xing Jiang", "10.1016/j.jechem.2024.10.042"],
[2025, "o", "Applied Physics Letters", "Regulation of intermolecular interaction energies for improving polarization-sensitive photodetection", "Zhimin Shao, Feng Yu, Yijing Fan, Zhi Tan, Guanglu Lin, Junquan Luo, Chuan Chen, Yibo Lv, Peng Chen, Wenjie Mai, Wenyan Su, Qunping Fan, Wei Zhang, Jiaxing Jiang, Renqiang Yang, Lintao Hou", "10.1063/5.0250629"],
[2025, "p", "Angewandte Chemie International Edition", "Unprecedented Photocatalytic Hydrogen Peroxide Production via Covalent Triazine Frameworks Constructed from Fused Building Blocks", "Ruixue Sun, Xiaoju Yang, Xunliang Hu, Yantong Guo, Yaqin Zhang, Chang Shu, Xuan Yang, Hui Gao, Xiaoyan Wang, Irshad Hussain, Bien Tan", "10.1002/anie.202416350"],
[2025, "b", "Chemical Communications", "Suspending redox-active phenothiazine on a conjugated polythiophene cathode for aluminum dual-ion batteries", "Ran Zhou, Wenyan Ma, Shiqi Zhang, Xiaolei Yuan, Jincan Cui, Heng Wang, Yu Chen, Jia-Xing Jiang, Chong Zhang", "10.1039/D5CC05811B"],
[2025, "h", "Acta Chimica Sinica", "Synthesis and Photocatalytic Hydrogen Production Performance of Furan based D-π-A type Linear Conjugated Polymer", "Shenglin Jin, Changzhi Han, Chong Zhang, Daodao Hu, Ben Yang, Jia-Xing Jiang", "10.6023/a25040138"],
[2024, "f", "Angewandte Chemie International Edition", "Precisely Constructing Molecular Junctions in Hydrogen-Bonded Organic Frameworks for Efficient Artificial Photosynthetic CO₂ Reduction", "Yaqin Zhang, Ping Li, Peng Cui, Xunliang Hu, Chang Shu, Ruixue Sun, Mengjie Peng, Bien Tan, Xiaoyan Wang", "10.1002/anie.202413131"],
[2024, "p", "Small", "A Dual-Active Covalent Triazine Framework Film for Efficient Visible-Light-Driven Hydrogen Peroxide Production", "Yantong Guo, Xiaoju Yang, Ruixue Sun, Xunliang Hu, Chang Shu, Xuan Yang, Hui Gao, Xiaoyan Wang, Bien Tan", "10.1002/smll.202403743"],
[2024, "b", "Advanced Materials", "Regulating the Double-Way Traffic of Cations and Anions in Ambipolar Polymer Cathodes for High-Performing Aluminum Dual-Ion Batteries", "Lian-Wei Luo, Chong Zhang, Wenyan Ma, Changzhi Han, Xuan Ai, Yu Chen, Yunhua Xu, Xiulei Ji, Jia-Xing Jiang", "10.1002/adma.202406106"],
[2024, "h", "Chemical Engineering Journal", "Construction of Covalent organic frameworks with bex topology for efficient photocatalytic hydrogen production", "Lin Wang, Changzhi Han, Jingwen Pan, Shuo Li, Jia-Xing Jiang, Fengyun Guo, Shiyong Gao, Dongbo Wang, Yong Zhang", "10.1016/j.cej.2024.153570"],
[2024, "p", "Chemical Engineering Journal", "Carbazole-containing covalent triazine frameworks for efficient hydrogen peroxide photosynthesis from natural sunlight", "Ruixue Sun, Xunliang Hu, Xiaoju Yang, Yantong Guo, Chang Shu, Xuan Yang, Hui Gao, Xiaoyan Wang, Bien Tan", "10.1016/j.cej.2024.151332"],
[2024, "h", "SusMat", "Sulfone-functionalized stable molecular single crystals for photocatalytic hydrogen evolution", "Xunliang Hu, Xiaoju Yang, Bingyi Song, Zhen Zhan, Ruixue Sun, Yantong Guo, Li-Ming Yang, Xuan Yang, Chun Zhang, Irshad Hussain, Xiaoyan Wang, Bien Tan", "10.1002/sus2.220"],
[2024, "p", "Angewandte Chemie International Edition", "Mixed-Linker Strategy for the Construction of Sulfone-Containing D–A–A Covalent Organic Frameworks for Efficient Photocatalytic Hydrogen Peroxide Production", "Chang Shu, Xiaoju Yang, Lunjie Liu, Xunliang Hu, Ruixue Sun, Xuan Yang, Andrew I. Cooper, Bien Tan, Xiaoyan Wang", "10.1002/anie.202403926"],
[2024, "b", "ChemSusChem", "Towards Durable and High-Rate Rechargeable Aluminum Dual-ion Batteries via a Crosslinked Diphenylphenazine-based Conjugated Polymer Cathode", "Wenyan Ma, Pengchao Zhang, Linting Tang, Mantang Ge, Yunpeng Qi, Yu Chen, Chong Zhang, Jia-Xing Jiang", "10.1002/cssc.202301725"],
[2024, "h", "Journal of Colloid and Interface Science", "Rational design of triazine-based conjugated polymers with enhanced charge separation ability for photocatalytic hydrogen evolution", "Changzhi Han, Jiaxin Ma, Xuan Ai, Feng Shi, Chong Zhang, Daodao Hu, Jia-Xing Jiang", "10.1016/j.jcis.2024.01.028"],
[2024, "h", "Macromolecules", "Delicately Regulating the π-Spacer of D−π–A-Conjugated Polymers for Improved Visible-Light-Driven Hydrogen Evolution", "Renlong Li, Xiongbo Zhang, Tong Wang, Chunxiang Li, Lianwei Luo, Cheng-Xing Cui, Wanqing Zhang, Ji-Chao Wang, Haibo Tang, Ruiming Zhang, Chong Zhang, Jia-Xing Jiang", "10.1021/acs.macromol.3c01911"],
[2024, "f", "Science China Materials", "Covalent triazine frameworks with Ru molecular catalyst for efficient photocatalytic oxygen evolution reaction", "Ruixue Sun, Xunliang Hu, Chang Shu, Yantong Guo, Xiaoyan Wang, Bien Tan", "10.1007/s40843-023-2714-x"],
[2024, "f", "Chemical Communications", "A cobalt-tetraphenylporphyrin-based hypercrosslinked polymer for efficient CO₂ photoreduction to CO", "Saif Ullah, Xunliang Hu, Yaqin Zhang, Irshad Hussain, Xiaoyan Wang, Hui Gao, Bien Tan", "10.1039/d4cc05331a"],
[2023, "b", "Chemical Engineering Journal", "A conjugated poly(p-phenylene) anode with Na-solvent co-insertion enables high-rate and low-temperature Na-ion batteries", "Xiuhua Huang, Wenyan Ma, Linting Tang, Liwen Hu, Yu Chen, Chong Zhang, Xiulei Ji, Jia-Xing Jiang", "10.1016/j.cej.2023.147305"],
[2023, "f", "Chinese Journal of Catalysis", "Anchoring single Co sites on bipyridine-based covalent triazine framework for efficient photocatalytic oxygen evolution", "Ruixue Sun, Xunliang Hu, Chang Shu, Lirong Zheng, Shengyao Wang, Xiaoyan Wang, Bien Tan", "10.1016/s1872-2067(23)64552-8"],
[2023, "h", "Journal of Catalysis", "Furan-based conjugated polymer photocatalysts for highly active photocatalytic hydrogen evolution under visible light", "Shenglin Jin, Changzhi Han, Sihui Xiang, Chong Zhang, Jia-Xing Jiang", "10.1016/j.jcat.2023.08.007"],
[2023, "h", "ChemSusChem", "Covalent Triazine Framework Films through In-Situ Growth for Photocatalytic Hydrogen Evolution", "Yantong Guo, Xunliang Hu, Ruixue Sun, Xiaoyan Wang, Bien Tan", "10.1002/cssc.202300759"],
[2023, "f", "Science China Chemistry", "Crystalline covalent triazine frameworks manipulated by aliphatic amine modulator", "Xunliang Hu, Yantong Guo, Ruixue Sun, Xiaoyan Wang, Bien Tan", "10.1007/s11426-023-1700-9"],
[2023, "h", "ACS Applied Materials & Interfaces", "Molecular Engineering in D-π-A-A-Type Conjugated Microporous Polymers for Boosting Photocatalytic Hydrogen Evolution", "Changzhi Han, Liwen Hu, Shenglin Jin, Jiaxin Ma, Jia-Xing Jiang, Chong Zhang", "10.1021/acsami.3c07699"],
[2023, "o", "Nature Communications", "Conjugated cross-linked phosphine as broadband light or sunlight-driven photocatalyst for large-scale atom transfer radical polymerization", "Wei-Wei Fang, Gui-Yu Yang, Zi-Hui Fan, Zi-Chao Chen, Xun-Liang Hu, Zhen Zhan, Irshad Hussain, Yang Lu, Tao He, Bi-En Tan", "10.1038/s41467-023-38402-y"],
[2023, "h", "Chemical Engineering Journal", "Toward high-performance dibenzo[g,p]chrysene-based conjugated polymer photocatalysts for photocatalytic hydrogen production through donor-acceptor-acceptor structure design", "Peixuan Xie, Changzhi Han, Sihui Xiang, Shenglin Jin, Mantang Ge, Chong Zhang, Jia-Xing Jiang", "10.1016/j.cej.2023.141553"],
[2023, "f", "Science China Chemistry", "Porous organic polymers: a progress report in China", "Qing Hao, You Tao, Xuesong Ding, Yajie Yang, Jie Feng, Rui-Lei Wang, Xue-Ming Chen, Guan-Le Chen, Xiaomeng Li, Huang OuYang, XunLiang Hu, Jia Tian, Bao-Hang Han, Guangshan Zhu, Wei Wang, Fan Zhang, Bien Tan, Zhan-Ting Li, Dong Wang, Li-Jun Wan", "10.1007/s11426-022-1475-x"],
[2023, "h", "ACS Catalysis", "Rational Design of Conjugated Microporous Polymer Photocatalysts with Definite D–π–A Structures for Ultrahigh Photocatalytic Hydrogen Evolution Activity under Natural Sunlight", "Changzhi Han, Sihui Xiang, Shenglin Jin, Chong Zhang, Jia-Xing Jiang", "10.1021/acscatal.2c04993"],
[2023, "b", "Advanced Energy Materials", "Dihydrophenazine-Based Conjugated Microporous Polymer Cathodes with Enhanced Electronic and Ionic Conductivities for High-Performance Aluminum Dual-Ion Batteries", "Wenyan Ma, Lian-Wei Luo, Xiuhua Huang, Peihua Dong, Yu Chen, Chong Zhang, Fei Huang, Jia-Xing Jiang, Yong Cao", "10.1002/aenm.202203253"],
[2023, "h", "Chemical Communications", "An efficient electron donor containing a silicon heteroatom for organic photocatalysts with high hydrogen production activity", "Changzhi Han, Sihui Xiang, Xiaolong Feng, Pengchao Zhang, Yi Ren, Chong Zhang, Xiaochen Wang, Jia-Xing Jiang", "10.1039/d2cc06637h"],
[2022, "b", "Frontiers in Chemistry", "A low-cost naphthaldiimide based organic cathode for rechargeable lithium-ion batteries", "Zhuo Wang, Pengchao Zhang, Junpeng Li, Chong Zhang, Jia-Xing Jiang, Menglan Lv, Zhengping Ding, Bin Zhang", "10.3389/fchem.2022.1056244"],
[2022, "o", "EnergyChem", "Conjugated porous polymers for photocatalysis: The road from catalytic mechanism, molecular structure to advanced applications", "Shanlin Qiao, Mengyu Di, Jia-Xing Jiang, Bao-Hang Han", "10.1016/j.enchem.2022.100094"],
[2022, "b", "ACS Nano", "Synthetic Control of Electronic Property and Porosity in Anthraquinone-Based Conjugated Polymer Cathodes for High-Rate and Long-Cycle-Life Na–Organic Batteries", "Lian-Wei Luo, Wenyan Ma, Peihua Dong, Xiuhua Huang, Chao Yan, Changzhi Han, Peiyun Zheng, Chong Zhang, Jia-Xing Jiang", "10.1021/acsnano.2c05090"],
[2022, "h", "International Journal of Hydrogen Energy", "Adenine-functionalized conjugated polymer as an efficient photocatalyst for hydrogen evolution from water", "Renlong Li, Xiongbo Zhang, Chong Zhang, Jianfeng Lu, Ji-Chao Wang, Cheng-Xing Cui, Xiye Yang, Fei Huang, Jia-Xing Jiang, Yuping Zhang", "10.1016/j.ijhydene.2022.06.296"],
[2022, "h", "Small", "An Efficient Electron Donor for Conjugated Microporous Polymer Photocatalysts with High Photocatalytic Hydrogen Evolution Activity", "Changzhi Han, Sihui Xiang, Mantang Ge, Peixuan Xie, Chong Zhang, Jia-Xing Jiang", "10.1002/smll.202202072"],
[2022, "o", "Analytical Chemistry", "Highly Efficient Aggregation-Induced Enhanced Electrochemiluminescence of Cyanophenyl-Functionalized Tetraphenylethene and Its Application in Biothiols Analysis", "Xiaofei Wang, Huiwen Liu, Jiaxing Jiang, Manping Qian, Honglan Qi, Qiang Gao, Chengxiao Zhang", "10.1021/acs.analchem.2c00631"],
[2022, "h", "Advanced Functional Materials", "A Universal Strategy for Boosting Hydrogen Evolution Activity of Polymer Photocatalysts under Visible Light by Inserting a Narrow-Band-Gap Spacer between Donor and Acceptor", "Changzhi Han, Sihui Xiang, Peixuan Xie, Peihua Dong, Chang Shu, Chong Zhang, Jia-Xing Jiang", "10.1002/adfm.202109423"],
[2022, "h", "Polymer", "Side-chain engineering on conjugated porous polymer photocatalyst with adenine groups enables high-performance hydrogen evolution from water", "Renlong Li, Chong Zhang, Cheng-Xing Cui, Yuxia Hou, Hongying Niu, Ching-Hong Tan, Xiye Yang, Fei Huang, Jia-Xing Jiang, Yuping Zhang", "10.1016/j.polymer.2021.124509"],
[2022, "h", "Science China Materials", "Structure evolution of thiophene-containing conjugated polymer photocatalysts for high-efficiency photocatalytic hydrogen production", "Sihui Xiang, Changzhi Han, Chang Shu, Chong Zhang, Jia-Xing Jiang", "10.1007/s40843-021-1757-1"],
[2022, "h", "Journal of Materials Chemistry A", "Linear multiple-thiophene-containing conjugated polymer photocatalysts with narrow band gaps for achieving ultrahigh photocatalytic hydrogen evolution activity under visible light", "Changzhi Han, Sihui Xiang, Shenglin Jin, Lian-Wei Luo, Chong Zhang, Chao Yan, Jia-Xing Jiang", "10.1039/d1ta11022e"],
[2022, "b", "Chemical Communications", "Quinone-based conjugated polymer cathodes synthesized via direct arylation for high performance Li-organic batteries", "Peiyun Zheng, Changzhi Han, Lian-Wei Luo, Peihua Dong, Wenyan Ma, Chong Zhang, Yu Chen, Jia-Xing Jiang", "10.1039/d2cc01092e"],
[2022, "o", "Chemical Communications", "Mechano-chromic and mechano-enhanced electrogenerated chemiluminescence of tetra[4-(4-cyanophenyl)phenyl]ethene", "Xiaofei Wang, Manping Qian, Jiaxing Jiang, Qiang Gao, Chengxiao Zhang, Honglan Qi", "10.1039/d2cc04735g"],
[2022, "f", "Chemical Communications", "Integrating single Co sites into crystalline covalent triazine frameworks for photoreduction of CO₂", "Xunliang Hu, Lirong Zheng, Shengyao Wang, Xiaoyan Wang, Bien Tan", "10.1039/d2cc02481k"]
];
const exhibits = {
  '10.1021/acscatal.2c04993': ['han','Dc-TP-BTDO / Py-TP-BTDO'],
  '10.1016/j.jcis.2024.01.028': ['hydrogen','1,3,5-三嗪','1,3,5-Triazine'],
  '10.1038/s41467-026-81315-9': ['ng-hof','NG-HOF'],
  '10.1002/adfm.202519832': ['peroxide','螺二芴','Spirobifluorene'],
  '10.1039/D5CC05811B': ['storage','吩噻嗪','Phenothiazine']
};
const related = document.querySelector('[data-related]')?.dataset.related;
const query=$('query'),year=$('year'),topic=$('topic'),more=$('more');
let full=false;
const author=$('author');
const keywords={o:'其他研究 other research',f:' 氢键 结构成像 碘分子 吸附 多孔框架',p:'过氧化氢 双氧水 光催化 h2o2 hydrogen peroxide',h:'制氢 产氢 光催化 h2 hydrogen evolution',b:'有机储能 电池 正极 电极 energy storage'};
function clean(q){return q.toLowerCase().normalize('NFKC').replace(/[-‐‑–\s]/g,'')}
function renderPapers(){
 let list;
 if (related) {
   list=entries.filter(row=>row[1]===related);
   const page=document.body.className==='triazine'?'hydrogen':document.body.className;
   const rank=row=>exhibits[row[5]]?.[0]===page?0:exhibits[row[5]]?1:2;
   list.sort((a,b)=>rank(a)-rank(b));
   list=list.slice(0,4);
 } else {
 const q=clean(query.value.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi[:：])/i,'').replace(/蒋加兴/g,'Jia-Xing Jiang').replace(/胡勋亮/g,'Xunliang Hu').replace(/马雯燕/g,'Wenyan Ma').replace(/朱思腾/g,'Siteng Zhu').replace(/何雪璐/g,'Xuelu He').replace(/螺二芴/g,'spirobifluorene'));
 const filtered=entries.filter(row=>(!author.value||row[4].split(', ').some(name=>clean(name)===clean(author.value)))&&(!year.value||row[0]==year.value)&&(!topic.value||row[1]===topic.value)&&clean(row.join(' ')+keywords[row[1]]+(row[5]==='10.1021/acscatal.2c04993'?' Dc-TP-BTDO Py-TP-BTDO TP BTDO 芘 噻吩':'')).includes(q));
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
  for(const a of article.querySelectorAll('a'))a.href=doi==='10.1038/s41467-026-81315-9'?'https://www.nature.com/articles/s41467-026-81315-9':'https://doi.org/'+doi;
  if(doi==='10.1038/s41467-026-81315-9') el('.doi').textContent=en?'Paper':'原文';
  const model=exhibits[doi];
  if(model && model[0]!==document.body.className && !(model[0]==='hydrogen' && document.body.className==='triazine')){
    const a=document.createElement('a');
    a.className='model-link';
    a.href=model[0]+'.html?v=18';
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
 if(params.has('author'))author.value=params.get('author');
 if(entries.some(row=>row[1]===params.get('topic')))topic.value=params.get('topic');
 function filter(){
   full=false;
   renderPapers();
 }
 query.oninput=author.onchange=year.onchange=topic.onchange=filter;
 $('clear').onclick=()=>{
   query.value=author.value=year.value=topic.value='';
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
 const title=entries.find(row=>row[5]==='10.1038/s41467-026-81315-9')[3];
 try{
  await navigator.clipboard.writeText(title);$('copyOK').textContent=en?'Copied':'已复制';
  setTimeout(()=>$('copyOK').textContent='',2500);
 }catch{
  const f=$('fallbackTitle');f.textContent=title;f.hidden=false;
  const r=document.createRange();r.selectNodeContents(f);const s=window.getSelection();s.removeAllRanges();s.addRange(r);
 }
};
}
