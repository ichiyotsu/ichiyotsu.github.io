(function(){
"use strict";
const missing="待核实", fmt=new Intl.NumberFormat("zh-CN",{maximumFractionDigits:2}), collate=new Intl.Collator("zh-CN");
function validSource(s){if(!s||!s.title)return false;try {const u=new URL(s.url);return ["http:","https:"].includes(u.protocol)}catch{return false}}
function metric(m,allowed){return m&&typeof m.value==="number"&&Number.isFinite(m.value)&&m.value>=0&&typeof m.period==="string"&&allowed.includes(m.period)&&validSource(m.source)?m:null}
const sheetColumns=[{"key":"gdp","label":"GDP","unit":"亿元","format":"num","start":true,"primary":true},{"key":"increment","label":"名义增量","unit":"亿元","format":"signed","start":false,"primary":true},{"key":"growth","label":"同比增速","unit":"%","format":"trend","start":false,"primary":true},{"key":"primaryIndustry","label":"第一产业 增加值","unit":"亿元","format":"num","start":true,"primary":false},{"key":"primaryGrowth","label":"第一产业 增速","unit":"%","format":"trend","start":false,"primary":false},{"key":"primaryShare","label":"第一产业 占 GDP","unit":"%","format":"share","start":false,"primary":false},{"key":"secondaryIndustry","label":"第二产业 增加值","unit":"亿元","format":"num","start":true,"primary":false},{"key":"secondaryGrowth","label":"第二产业 增速","unit":"%","format":"trend","start":false,"primary":false},{"key":"secondaryShare","label":"第二产业 占 GDP","unit":"%","format":"share","start":false,"primary":false},{"key":"tertiaryIndustry","label":"第三产业 增加值","unit":"亿元","format":"num","start":true,"primary":false},{"key":"tertiaryGrowth","label":"第三产业 增速","unit":"%","format":"trend","start":false,"primary":false},{"key":"tertiaryShare","label":"第三产业 占 GDP","unit":"%","format":"share","start":false,"primary":false},{"key":"retailSales","label":"社会消费品零售 零售总额","unit":"亿元","format":"num","start":true,"primary":false},{"key":"retailGrowth","label":"社会消费品零售 同比增速","unit":"%","format":"trend","start":false,"primary":false},{"key":"population","label":"常住人口","unit":"万人","format":"num","start":true,"primary":false},{"key":"registeredPopulation","label":"户籍人口","unit":"万人","format":"num","start":false,"primary":false},{"key":"registeredShare","label":"户籍 / 常住","unit":"%","format":"share","start":false,"primary":false},{"key":"area","label":"行政区域面积","unit":"km²","format":"num","start":true,"primary":false},{"key":"density","label":"常住人口密度","unit":"人/km²","format":"num","start":false,"primary":false},{"key":"perCapitaGdp","label":"人均 GDP","unit":"元/人","format":"num","start":true,"primary":false}];
const finite=v=>typeof v==="number"&&Number.isFinite(v);
const nonnegative=v=>finite(v)&&v>=0;
function periodMetric(m,period){
 if(!m||m.period!==period||!validSource(m.source))return null;
 const value=nonnegative(m.value)?m.value:null,growth=finite(m.growth)?m.growth:null;
 return value!==null||growth!==null?{...m,value,growth}:null;
}
function ratio(a,b,multiplier=100){return nonnegative(a)&&nonnegative(b)&&b>0?a/b*multiplier:null}
function normalized(dataset,annual){const seen=new Set();return (Array.isArray(dataset?.cities)?dataset.cities:[]).filter(c=>c&&typeof c.name==="string"&&typeof c.province==="string"&&["地级市","直辖市"].includes(c.kind)).filter(c=>{let k=c.province+"|"+c.name;if(seen.has(k))return false;seen.add(k);return true}).map(c=>{
 const thisPeriod=annual?"2026年全年":"2026年前三季度";
 let rec=annual?(dataset.annualAvailable&&c.annual?c.annual:{}):c,source=validSource(rec.source)?rec.source:null;
 let gdp=source&&nonnegative(rec.gdp)?rec.gdp:null,growth=source&&finite(rec.growth)?rec.growth:null;
 const previousGdp=metric(rec.previousGdp,[annual?"2025年全年":"2025年前三季度"]);
 const populationRecord=metric(c.population,["2025年末常住人口"]),perCapitaRecord=metric(c.perCapitaGdp,["2025年全年"]);
 const registeredRecord=metric(c.registeredPopulation,["2025年末户籍人口"]);
 const areaRecord=metric(c.area,["2025年末行政区域面积","2025年行政区域面积","2026年9月市域面积","2026年公布总面积","2026年公布陆域面积"]);
 const primaryRecord=periodMetric(rec.primaryIndustry,thisPeriod),secondaryRecord=periodMetric(rec.secondaryIndustry,thisPeriod),tertiaryRecord=periodMetric(rec.tertiaryIndustry,thisPeriod),retailRecord=periodMetric(rec.retailSales,thisPeriod);
 const increment=gdp!==null&&previousGdp!==null?Math.round((gdp-previousGdp.value)*100)/100:null;
 const primaryIndustry=primaryRecord?.value??null,secondaryIndustry=secondaryRecord?.value??null,tertiaryIndustry=tertiaryRecord?.value??null;
 const population=populationRecord?.value??null,registeredPopulation=registeredRecord?.value??null,area=areaRecord?.value??null;
 return {name:c.name,province:c.province,kind:c.kind,gdp,growth,source,previousGdp,increment,
 primaryIndustry,primaryGrowth:primaryRecord?.growth??null,primaryShare:ratio(primaryIndustry,gdp),primaryRecord,
 secondaryIndustry,secondaryGrowth:secondaryRecord?.growth??null,secondaryShare:ratio(secondaryIndustry,gdp),secondaryRecord,
 tertiaryIndustry,tertiaryGrowth:tertiaryRecord?.growth??null,tertiaryShare:ratio(tertiaryIndustry,gdp),tertiaryRecord,
 retailSales:retailRecord?.value??null,retailGrowth:retailRecord?.growth??null,retailRecord,
 population,populationRecord,registeredPopulation,registeredRecord,registeredShare:ratio(registeredPopulation,population),
 area,areaRecord,density:areaRecord?.period.startsWith("2025年")?ratio(population,area,10000):null,perCapitaGdp:perCapitaRecord?.value??null,perCapitaRecord};
})}
function sortRows(rows,key){return [...rows].sort((a,b)=>{const x=finite(a[key])?a[key]:null,y=finite(b[key])?b[key]:null;if(x===null&&y!==null)return 1;if(x!==null&&y===null)return -1;if(x!==null&&y!==null&&x!==y)return y-x;return collate.compare(a.province,b.province)||collate.compare(a.name,b.name)})}
function rankRows(rows,key){let r=0,last=null;const map=new Map();sortRows(rows,key).filter(c=>finite(c[key])).forEach((c,i)=>{if(i===0||c[key]!==last)r=i+1;last=c[key];map.set(c.province+"|"+c.name,r)});return map}
function filterRows(rows,q,p){q=q.trim().toLocaleLowerCase();return rows.filter(c=>(!p||c.province===p)&&(!q||(c.name+" "+c.province+" "+c.kind).toLocaleLowerCase().includes(q)))}
function groups(rows){const map=new Map();for(const c of rows){let g=map.get(c.province)||{name:c.province,total:0,verified:0};g.total++;if(c.gdp!==null)g.verified++;map.set(c.province,g)}return [...map.values()].sort((a,b)=>collate.compare(a.name,b.name))}
function csvEscape(value){let s=value==null?"":String(value);if(/^[=+@\-\t\r]/.test(s)&&typeof value!=="number")s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function csv(rows,period,ranks){
 const fieldTitles=prefix=>[prefix+"数值",prefix+"参考期",prefix+"来源类型",prefix+"来源标题",prefix+"来源日期",prefix+"来源地址",prefix+"口径备注"];
 const fields=m=>[m?.value,m?.period,m?.source?.type,m?.source?.title,m?.source?.date,m?.source?.url,m?.source?.note];
 const sector=(label)=>[...fieldTitles(label+"增加值(亿元)"),label+"实际同比增长(%)",label+"占GDP(%)"];
 const sectorRow=(m,share)=>[...fields(m),m?.growth,share];
 return "\uFEFF"+[["统计期","本站GDP排名","城市","省份","类型","GDP(亿元)","GDP增量(亿元)","同比增长(%)","核实状态","GDP来源类型","GDP来源标题","GDP来源日期","GDP来源地址","GDP口径备注","上年同期GDP(亿元)","上年同期GDP期间","上年同期来源类型","上年同期来源标题","上年同期来源日期","上年同期来源地址","上年同期口径备注","常住人口(万人)","人口参考期","人口来源类型","人口来源标题","人口来源日期","人口来源地址","人口口径备注","人均GDP(元/人)","人均GDP参考期","人均GDP来源类型","人均GDP来源标题","人均GDP来源日期","人均GDP来源地址","人均GDP口径备注",...sector("第一产业"),...sector("第二产业"),...sector("第三产业"),...fieldTitles("社会消费品零售总额(亿元)"),"社零总额同比增长(%)",...fieldTitles("户籍人口(万人)"),"户籍人口/常住人口(%)",...fieldTitles("行政区域面积(平方公里)"),"常住人口密度(人/平方公里)"],
 ...rows.map(c=>[period,ranks.get(c.province+"|"+c.name)??"",c.name,c.province,c.kind,c.gdp,c.increment,c.growth,c.gdp===null?missing:"已核实",c.source?.type,c.source?.title,c.source?.date,c.source?.url,c.source?.note,...fields(c.previousGdp),...fields(c.populationRecord),...fields(c.perCapitaRecord),...sectorRow(c.primaryRecord,c.primaryShare),...sectorRow(c.secondaryRecord,c.secondaryShare),...sectorRow(c.tertiaryRecord,c.tertiaryShare),...fields(c.retailRecord),c.retailGrowth,...fields(c.registeredRecord),c.registeredShare,...fields(c.areaRecord),c.density])].map(row=>row.map(csvEscape).join(",")).join("\r\n")
}
const model={normalized,sortRows,rankRows,filterRows,groups,csv,sheetColumns};if(typeof module!=="undefined"&&module.exports){module.exports=model;return}
if(typeof document==="undefined")return;
const $=id=>document.getElementById(id);const el=(tag,cls,text)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const state={dataset:null,period:"quarter",query:"",province:"",sort:"gdp",limit:50,rows:[],rank:new Map(),visible:[]};
const value=v=>v===null?missing:fmt.format(v);
const metricLabels=Object.fromEntries(sheetColumns.map(c=>[c.key,c.label]));const signed=v=>v===null?missing:(v>0?"+":"")+fmt.format(v);
const percentage=v=>v===null?missing:(v>0?"+":"")+fmt.format(v)+"%";
const period=()=>state.period==="annual"?"2026年全年":(state.dataset?.period||"2026年前三季度");
const key=c=>c.province+"|"+c.name;
let opener=null;
function setText(id,v){$(id).textContent=v}
function prepare(){state.rows=normalized(state.dataset,state.period==="annual");state.rank=rankRows(state.rows,"gdp");}
function renderOverview(){
 const verified=state.rows.filter(c=>c.gdp!==null).length;
 setText("coverage-count","已核实 "+fmt.format(verified)+" / "+fmt.format(state.rows.length)+" 座城市");
 setText("period-note",state.period==="annual"&&!state.dataset?.annualAvailable?"2026 全年 GDP 待核实；2025 参考指标仍可查阅":period());
 setText("updated","数据更新："+(state.dataset?.updatedAt||"待核实"));
 document.querySelectorAll("[data-sheet-period]").forEach(x=>x.textContent=period());
}
function renderProvinces(){
 const gs=groups(state.rows);const select=$("province");select.replaceChildren(new Option("全部省份",""));for(const g of gs)select.add(new Option(g.name,g.name));select.value=state.province;
}
function openDetails(c,button){
 opener=button;setText("dialog-title",c.name);setText("dialog-province",c.province+" · "+c.kind);setText("dialog-period",period());setText("dialog-gdp",value(c.gdp));setText("dialog-growth",percentage(c.growth));setText("dialog-rank",state.rank.get(key(c))??"—");setText("dialog-increment",signed(c.increment));setText("dialog-population",value(c.population));setText("dialog-percapita",value(c.perCapitaGdp));
 let a=$("dialog-source");a.hidden=!c.source;a.removeAttribute("href");a.textContent="";if(c.source){a.href=c.source.url;a.textContent=c.source.title+" ↗"}setText("dialog-source-status",c.source?(c.source.type||"统计资料")+" · 来源已核实":"尚待核实来源");setText("dialog-date",c.source?(c.source.date?"发布日期："+c.source.date:"发布日期未核实"):"");setText("dialog-note",c.source?.note?"口径备注："+c.source.note:"");$("dialog-note").hidden=!c.source?.note;
 renderMetricSources(c);const d=$("city-dialog");if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");$("dialog-close").focus();
}
function renderMetricSources(c){
 const out=$("dialog-metric-sources");out.replaceChildren();
 const items=[
 ["上年同期GDP（用于增量）",c.previousGdp,"亿元",null,null],
 ["第一产业",c.primaryRecord,"亿元",c.primaryGrowth,c.primaryShare],
 ["第二产业",c.secondaryRecord,"亿元",c.secondaryGrowth,c.secondaryShare],
 ["第三产业",c.tertiaryRecord,"亿元",c.tertiaryGrowth,c.tertiaryShare],
 ["社会消费品零售总额",c.retailRecord,"亿元",c.retailGrowth,null],
 ["常住人口",c.populationRecord,"万人",null,null],
 ["户籍人口",c.registeredRecord,"万人",null,c.registeredShare],
 ["行政区域面积",c.areaRecord,"平方公里",null,null],
 ["人均GDP",c.perCapitaRecord,"元/人",null,null]];
 for(const [name,m,unit,growth,share] of items){
   const article=el("article","gdp-metric-source");article.append(el("h3","",name));
   if(!m){article.append(el("p","",missing));out.append(article);continue}
   article.append(el("p","",(m.value===null?missing:fmt.format(m.value)+" "+unit)+" · "+m.period));
   if(["第一产业","第二产业","第三产业","社会消费品零售总额"].includes(name))article.append(el("p","", "同比增长："+percentage(growth)));
   if(["第一产业","第二产业","第三产业","户籍人口"].includes(name))article.append(el("p","",(name==="户籍人口"?"户籍/常住人口占比：":"占GDP比重：")+(share===null?missing:fmt.format(share)+"%")+"（仅同统计期计算）"));
   if(name==="行政区域面积")article.append(el("p","","常住人口密度："+(c.density===null?missing:fmt.format(c.density)+" 人/平方公里")+"（仅匹配年份计算）"));
   article.append(el("p","",m.source.type||"统计资料"));let a=el("a","",m.source.title+" ↗");a.href=m.source.url;a.target="_blank";a.rel="noopener noreferrer";article.append(a,el("p","",m.source.date?"发布日期："+m.source.date:"发布日期未核实"));if(m.source.note)article.append(el("p","","口径备注："+m.source.note));out.append(article);
 }
}
function closeDetails(){const d=$("city-dialog");if(typeof d.close==="function")d.close();else d.removeAttribute("open");opener?.focus()}
function renderRows(){
 const rows=sortRows(filterRows(state.rows,state.query,state.province),state.sort);state.visible=rows;
 const ranks=state.sort==="gdp"?state.rank:rankRows(state.rows,state.sort);
 const comparable=new Map(sheetColumns.map(c=>[c.key,rankRows(state.rows,c.key)]));
 setText("result-count","显示 "+Math.min(rows.length,state.limit)+" / "+rows.length+" 座城市 · "+(metricLabels[state.sort]||"GDP")+(state.sort==="area"?"按不同参考日期的公布面积排序，仅供查阅":"排名仅限本站已核实记录"));
 $("reset").hidden=!state.query&&!state.province;$("more").hidden=rows.length<=state.limit;$("empty").hidden=rows.length>0;$("export").disabled=!rows.length;
 document.querySelectorAll("[data-metric]").forEach(th=>{const is=th.dataset.metric===state.sort;if(is)th.setAttribute("aria-sort","descending");else th.removeAttribute("aria-sort");const arrow=th.querySelector(".gdp-sheet-sort-arrow");if(arrow)arrow.textContent=is?"↓":"↕"});
 const out=document.createDocumentFragment();for(const c of rows.slice(0,state.limit)){
   const tr=el("tr"),rank=ranks.get(key(c));
   const identity=el("th","gdp-sheet-identity");identity.scope="row";
   const btn=el("button","gdp-sheet-city");btn.type="button";
   const rankEl=el("span","gdp-sheet-rank"+(rank&&rank<=3?" is-leading":""),rank??"--");rankEl.setAttribute("aria-hidden","true");
   const block=el("span","gdp-sheet-city-block"),title=el("strong","",c.name+(c.source?.note?"＊":""));
   const subtitle=el("small","",c.kind==="直辖市"?"直辖市":c.kind+" · "+c.province);block.append(title,subtitle);
   btn.append(rankEl,block);btn.setAttribute("aria-label",(rank?rank+"名，":"未核实排名，")+c.name+"，"+c.kind+"，查看数据与来源"+(c.source?.note?"；"+c.source.note:""));if(c.source?.note)btn.title=c.source.note;
   btn.addEventListener("click",()=>openDetails(c,btn));identity.append(btn);tr.append(identity);
   for(const meta of sheetColumns){
     const n=c[meta.key],valid=finite(n);
     const td=el("td","gdp-sheet-number"+(meta.primary?" is-primary":"")+(meta.start?" gdp-sheet-group-start":"")+" metric-"+meta.key);
     const suffix=meta.format==="trend"||meta.format==="share"?"%":"";
     const sign=(meta.format==="trend"||meta.format==="signed")&&n>0?"+":"";
     const rankMap=comparable.get(meta.key),metricRank=rankMap.get(key(c));
     const trend=meta.format==="trend"||meta.format==="signed";
     const top=valid&&meta.key!=="area"&&rankMap.size>=3&&metricRank<=3;
     const cl=!valid?"gdp-sheet-missing":trend&&n<0?"gdp-sheet-negative":trend&&n>0?"gdp-sheet-positive":top?"gdp-sheet-top":"gdp-sheet-value";
     const val=el("span",cl,valid?sign+fmt.format(n)+suffix:"--");
     if(!valid)val.setAttribute("aria-label",meta.label+"待核实");
     else if(top){val.title="本站同口径排名第"+metricRank;val.setAttribute("aria-label",sign+fmt.format(n)+suffix+"，本站同口径第"+metricRank);}
     td.append(val);if(meta.key==="area"&&valid)td.append(el("small","gdp-sheet-period-label",c.areaRecord.period));tr.append(td);
   }
   out.append(tr);
 }
 $("city-rows").replaceChildren(out);
}
function render(){renderOverview();renderProvinces();renderRows()}
async function loadData(){
 setText("load-status","正在读取数据文件…");$("retry").hidden=true;
 try{const result=await fetch("./data.json",{cache:"no-store"});if(!result.ok)throw Error("HTTP "+result.status);const d=await result.json();if(!d||!Array.isArray(d.cities)||!d.period)throw Error("Invalid dataset");state.dataset=d;prepare();render();setText("load-status","仅列入可核实的同统计期数据；待核实项目不计入排名。本站排名不代表完整全国排名。");setText("coverage-note",d.coverageNote||"仅收录地级市与直辖市。");if(d.rosterSource&&validSource({url:d.rosterSource,title:"行政区划参考"})){$("roster-link").href=d.rosterSource;$("roster-link").hidden=false}}
 catch(e){setText("load-status","未能读取数据。请稍后重试，当前不显示推测数值。");$("retry").hidden=false;setText("result-count","数据读取失败");}
}
$("query").addEventListener("input",e=>{state.query=e.target.value;state.limit=50;if(state.dataset)renderRows()});
$("province").addEventListener("change",e=>{state.province=e.target.value;state.limit=50;if(state.dataset)render()});
$("sort").addEventListener("change",e=>{state.sort=e.target.value;state.limit=50;if(state.dataset)renderRows()});
document.querySelectorAll("[data-sort]").forEach(b=>b.addEventListener("click",()=>{state.sort=b.dataset.sort;$("sort").value=state.sort;state.limit=50;if(state.dataset)renderRows()}));
$("reset").addEventListener("click",()=>{state.query="";state.province="";state.limit=50;$("query").value="";if(state.dataset)render()});
$("more").addEventListener("click",()=>{state.limit+=50;renderRows()});
document.querySelectorAll("[data-period]").forEach(b=>b.addEventListener("click",()=>{state.period=b.dataset.period;document.querySelectorAll("[data-period]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));state.limit=50;if(state.dataset){prepare();render()}}));
$("export").addEventListener("click",()=>{if(!state.visible.length)return;const url=URL.createObjectURL(new Blob([csv(state.visible,period(),state.rank)],{type:"text/csv;charset=utf-8"}));const a=el("a");a.href=url;a.download="china-city-gdp-2026-"+state.period+".csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$("retry").addEventListener("click",loadData);$("dialog-close").addEventListener("click",closeDetails);$("city-dialog").addEventListener("click",e=>{if(e.target===$("city-dialog")){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetails()}});$("city-dialog").addEventListener("close",()=>opener?.focus());loadData();
})();
