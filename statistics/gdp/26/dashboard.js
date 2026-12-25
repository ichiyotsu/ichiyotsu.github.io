(function(){
"use strict";
const missing="待核实", fmt=new Intl.NumberFormat("zh-CN",{maximumFractionDigits:2}), collate=new Intl.Collator("zh-CN");
function validSource(s){if(!s||!s.title)return false;try {const u=new URL(s.url);return ["http:","https:"].includes(u.protocol)}catch{return false}}
function metric(m,allowed){return m&&typeof m.value==="number"&&Number.isFinite(m.value)&&m.value>=0&&typeof m.period==="string"&&allowed.includes(m.period)&&validSource(m.source)?m:null}
function normalized(dataset,annual){const seen=new Set();return (Array.isArray(dataset?.cities)?dataset.cities:[]).filter(c=>c&&typeof c.name==="string"&&typeof c.province==="string"&&["地级市","直辖市"].includes(c.kind)).filter(c=>{let k=c.province+"|"+c.name;if(seen.has(k))return false;seen.add(k);return true}).map(c=>{
 let rec=annual?(dataset.annualAvailable&&c.annual?c.annual:{}):c,source=validSource(rec.source)?rec.source:null;
 let gdp=source&&typeof rec.gdp==="number"&&Number.isFinite(rec.gdp)&&rec.gdp>=0?rec.gdp:null,growth=source&&typeof rec.growth==="number"&&Number.isFinite(rec.growth)?rec.growth:null;
 let previousGdp=metric(rec.previousGdp,[annual?"2025年全年":"2025年前三季度"]),populationRecord=metric(c.population,["2025年末常住人口"]),perCapitaRecord=metric(c.perCapitaGdp,["2025年全年"]);
 let increment=gdp!==null&&previousGdp!==null?Math.round((gdp-previousGdp.value)*100)/100:null;
 return {name:c.name,province:c.province,kind:c.kind,gdp,growth,source,previousGdp,increment,population:populationRecord?.value??null,populationRecord,perCapitaGdp:perCapitaRecord?.value??null,perCapitaRecord};
})}
function sortRows(rows,key){return [...rows].sort((a,b)=>{let x=a[key],y=b[key];if(x===null&&y!==null)return 1;if(x!==null&&y===null)return -1;if(x!==null&&y!==null&&x!==y)return y-x;return collate.compare(a.province,b.province)||collate.compare(a.name,b.name)})}
function rankRows(rows,key){let r=0,last=null;const map=new Map();sortRows(rows,key).filter(c=>c[key]!==null).forEach((c,i)=>{if(i===0||c[key]!==last)r=i+1;last=c[key];map.set(c.province+"|"+c.name,r)});return map}
function filterRows(rows,q,p){q=q.trim().toLocaleLowerCase();return rows.filter(c=>(!p||c.province===p)&&(!q||(c.name+" "+c.province+" "+c.kind).toLocaleLowerCase().includes(q)))}
function groups(rows){const map=new Map();for(const c of rows){let g=map.get(c.province)||{name:c.province,total:0,verified:0};g.total++;if(c.gdp!==null)g.verified++;map.set(c.province,g)}return [...map.values()].sort((a,b)=>collate.compare(a.name,b.name))}
function csvEscape(value){let s=value==null?"":String(value);if(/^[=+@\-\t\r]/.test(s)&&typeof value!=="number")s="'"+s;return '"'+s.replace(/"/g,'""')+'"'}
function csv(rows,period,ranks){
 const fields=m=>[m?.value,m?.period,m?.source?.type,m?.source?.title,m?.source?.date,m?.source?.url,m?.source?.note];
 return "\uFEFF"+[["统计期","本站GDP排名","城市","省份","类型","GDP(亿元)","GDP增量(亿元)","同比增长(%)","核实状态","GDP来源类型","GDP来源标题","GDP来源日期","GDP来源地址","GDP口径备注","上年同期GDP(亿元)","上年同期GDP期间","上年同期来源类型","上年同期来源标题","上年同期来源日期","上年同期来源地址","上年同期口径备注","常住人口(万人)","人口参考期","人口来源类型","人口来源标题","人口来源日期","人口来源地址","人口口径备注","人均GDP(元/人)","人均GDP参考期","人均GDP来源类型","人均GDP来源标题","人均GDP来源日期","人均GDP来源地址","人均GDP口径备注"],
 ...rows.map(c=>[period,ranks.get(c.province+"|"+c.name)??"",c.name,c.province,c.kind,c.gdp,c.increment,c.growth,c.gdp===null?missing:"已核实",c.source?.type,c.source?.title,c.source?.date,c.source?.url,c.source?.note,...fields(c.previousGdp),...fields(c.populationRecord),...fields(c.perCapitaRecord)])].map(row=>row.map(csvEscape).join(",")).join("\r\n")
}
const model={normalized,sortRows,rankRows,filterRows,groups,csv};if(typeof module!=="undefined"&&module.exports){module.exports=model;return}
if(typeof document==="undefined")return;
const $=id=>document.getElementById(id);const el=(tag,cls,text)=>{let n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n};
const state={dataset:null,period:"quarter",query:"",province:"",sort:"gdp",limit:50,rows:[],rank:new Map(),visible:[]};
const value=v=>v===null?missing:fmt.format(v);
const metricLabels={gdp:"GDP",increment:"增量",growth:"增速",population:"常住人口",perCapitaGdp:"人均GDP"};const signed=v=>v===null?missing:(v>0?"+":"")+fmt.format(v);
const percentage=v=>v===null?missing:(v>0?"+":"")+fmt.format(v)+"%";
const period=()=>state.period==="annual"?"2026年全年":(state.dataset?.period||"2026年前三季度");
const key=c=>c.province+"|"+c.name;
let opener=null;
function setText(id,v){$(id).textContent=v}
function selectProvince(p){state.province=state.province===p?"":p;$("province").value=state.province;state.limit=50;render()}
function prepare(){state.rows=normalized(state.dataset,state.period==="annual");state.rank=rankRows(state.rows,"gdp");}
function renderOverview(){
 const verified=state.rows.filter(c=>c.gdp!==null), max=sortRows(verified,"gdp")[0], maxGrowth=sortRows(state.rows.filter(c=>c.growth!==null),"growth")[0];
 setText("stat-count",fmt.format(verified.length));setText("stat-total","共 "+fmt.format(state.rows.length)+" 座纳入城市");$("progress").style.width=(state.rows.length?100*verified.length/state.rows.length:0)+"%";
 setText("stat-leader",max?.name||"—");setText("stat-leader-value",max?fmt.format(max.gdp)+" 亿元":"待核实");
 setText("stat-growth",maxGrowth?.name||"—");setText("stat-growth-value",maxGrowth?percentage(maxGrowth.growth):"待核实");
 setText("period-note",state.period==="annual"&&!state.dataset?.annualAvailable?"2026 全年 GDP 待核实；2025 参考指标仍可查阅":period()+" · 按已核实数据排名");
 setText("updated","数据更新："+(state.dataset?.updatedAt||"待核实"));
}
function renderProvinces(){
 const gs=groups(state.rows);const select=$("province");select.replaceChildren(new Option("全部省份",""));for(const g of gs)select.add(new Option(g.name,g.name));select.value=state.province;
 const grid=$("province-grid");grid.replaceChildren();
 for(const g of gs){const b=el("button","gdp-province");b.type="button";b.setAttribute("aria-pressed",String(state.province===g.name));b.setAttribute("aria-label",g.name+" 已核实 "+g.verified+" / "+g.total+" 座城市");b.append(el("strong","",g.name),el("small","",g.verified+"/"+g.total+" 已核实"));let bar=el("i"),fill=el("b");fill.style.width=(100*g.verified/g.total)+"%";bar.append(fill);b.append(bar);b.addEventListener("click",()=>selectProvince(g.name));grid.append(b)}
}
function openDetails(c,button){
 opener=button;setText("dialog-title",c.name);setText("dialog-province",c.province+" · "+c.kind);setText("dialog-period",period());setText("dialog-gdp",value(c.gdp));setText("dialog-growth",percentage(c.growth));setText("dialog-rank",state.rank.get(key(c))??"—");setText("dialog-increment",signed(c.increment));setText("dialog-population",value(c.population));setText("dialog-percapita",value(c.perCapitaGdp));
 let a=$("dialog-source");a.hidden=!c.source;a.removeAttribute("href");a.textContent="";if(c.source){a.href=c.source.url;a.textContent=c.source.title+" ↗"}setText("dialog-source-status",c.source?(c.source.type||"统计资料")+" · 来源已核实":"尚待核实来源");setText("dialog-date",c.source?(c.source.date?"发布日期："+c.source.date:"发布日期未核实"):"");setText("dialog-note",c.source?.note?"口径备注："+c.source.note:"");$("dialog-note").hidden=!c.source?.note;
 renderMetricSources(c);const d=$("city-dialog");if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");$("dialog-close").focus();
}
function renderMetricSources(c){const out=$("dialog-metric-sources");out.replaceChildren();const items=[["上年同期GDP（用于增量）",c.previousGdp,"亿元"],["常住人口",c.populationRecord,"万人"],["人均GDP",c.perCapitaRecord,"元/人"]];for(const [name,m,unit] of items){const article=el("article","gdp-metric-source");article.append(el("h3","",name));if(!m){article.append(el("p","",missing));out.append(article);continue}article.append(el("p","",fmt.format(m.value)+" "+unit+" · "+m.period));article.append(el("p","",m.source.type||"统计资料"));let a=el("a","",m.source.title+" ↗");a.href=m.source.url;a.target="_blank";a.rel="noopener noreferrer";article.append(a,el("p","",m.source.date?"发布日期："+m.source.date:"发布日期未核实"));if(m.source.note)article.append(el("p","","口径备注："+m.source.note));out.append(article)}}
function closeDetails(){const d=$("city-dialog");if(typeof d.close==="function")d.close();else d.removeAttribute("open");opener?.focus()}
function renderRows(){
 const rows=sortRows(filterRows(state.rows,state.query,state.province),state.sort);state.visible=rows;const ranks=state.sort==="gdp"?state.rank:rankRows(state.rows,state.sort);const max=sortRows(state.rows,"gdp")[0]?.gdp||0;
 setText("result-count","显示 "+Math.min(rows.length,state.limit)+" / "+rows.length+" 座城市 · "+metricLabels[state.sort]+"排名仅限本站已核实记录");$("reset").hidden=!state.query&&!state.province;$("more").hidden=rows.length<=state.limit;$("empty").hidden=rows.length>0;$("export").disabled=!rows.length;
 const out=document.createDocumentFragment();for(const c of rows.slice(0,state.limit)){
 const tr=el("tr");const rank=ranks.get(key(c));tr.append(el("td","gdp-rank"+(rank&&rank<=3?" gdp-rank-leading":""),rank??"—"));
 const name=el("td"),btn=el("button","gdp-city-link");btn.type="button";btn.append(el("strong","",c.name),el("small","",c.province+" · "+c.kind));if(c.source?.note)btn.append(el("small","",c.source.note));btn.addEventListener("click",()=>openDetails(c,btn));name.append(btn);tr.append(name);
 const g=el("td","gdp-numeric");g.append(el("span",c.gdp===null?"gdp-muted":"gdp-value",value(c.gdp)));if(c.gdp!==null&&max>0){const bar=el("div","gdp-bar"),fill=el("i");bar.setAttribute("aria-hidden","true");fill.style.width=(100*c.gdp/max)+"%";bar.append(fill);g.append(bar)}tr.append(g);
 g.setAttribute("data-label","GDP · 亿元");const addMetric=(label,v,formatter,trend=false)=>{let td=el("td","gdp-numeric");td.setAttribute("data-label",label);td.append(el("span",v===null?"gdp-muted":trend&&v>0?"gdp-growth-up":trend&&v<0?"gdp-growth-down":"gdp-value",formatter(v)));tr.append(td)};addMetric("增量 · 亿元",c.increment,signed,true);addMetric("增速 · %",c.growth,percentage,true);addMetric("人均GDP · 元/人（2025）",c.perCapitaGdp,value);addMetric("常住人口 · 万人（2025）",c.population,value);
 const detail=el("td"),open=el("button","gdp-row-detail","›");open.type="button";open.setAttribute("aria-label","查看 "+c.name+" 详情");open.addEventListener("click",()=>openDetails(c,open));detail.append(open);tr.append(detail);out.append(tr)
 }$("city-rows").replaceChildren(out);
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
$("reset").addEventListener("click",()=>{state.query="";state.province="";state.limit=50;$("query").value="";if(state.dataset)render()});
$("more").addEventListener("click",()=>{state.limit+=50;renderRows()});
document.querySelectorAll("[data-period]").forEach(b=>b.addEventListener("click",()=>{state.period=b.dataset.period;document.querySelectorAll("[data-period]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));state.limit=50;if(state.dataset){prepare();render()}}));
$("export").addEventListener("click",()=>{if(!state.visible.length)return;const url=URL.createObjectURL(new Blob([csv(state.visible,period(),state.rank)],{type:"text/csv;charset=utf-8"}));const a=el("a");a.href=url;a.download="china-city-gdp-2026-"+state.period+".csv";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
$("retry").addEventListener("click",loadData);$("dialog-close").addEventListener("click",closeDetails);$("city-dialog").addEventListener("click",e=>{if(e.target===$("city-dialog")){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeDetails()}});$("city-dialog").addEventListener("close",()=>opener?.focus());loadData();
})();
