const assert = require("node:assert/strict");
const M = require("./dashboard.js");
const source={url:"https://example.com/stats",title:"Test fixture only",date:"2026-10-27"};
const ds={period:"2026年前三季度",annualAvailable:false,cities:[
{name:"甲市",province:"甲省",kind:"地级市",gdp:100,growth:5,source},
{name:"乙市",province:"甲省",kind:"地级市",gdp:100,growth:4,source},
{name:"丙市",province:"乙省",kind:"地级市",gdp:50,growth:-2,source},
{name:"待核实市",province:"乙省",kind:"地级市",gdp:999,growth:999,source:null},
{name:"无效链接市",province:"乙省",kind:"地级市",gdp:1,growth:2,source:{...source,url:"javascript:alert(1)"}},
{name:"甲市",province:"甲省",kind:"地级市",gdp:100,growth:5,source},
{name:"县",province:"甲省",kind:"县级市",gdp:999,source}
]};
const rows=M.normalized(ds,false);assert.equal(rows.length,5);
assert.equal(rows.filter(x=>x.gdp!==null).length,3);
assert.deepEqual([...M.rankRows(rows,"gdp").values()],[1,1,3]);
assert.deepEqual(M.sortRows(rows,"growth").slice(0,3).map(c=>c.name),["甲市","乙市","丙市"]);
assert.equal(M.filterRows(rows,"甲","甲省").length,2);
assert.equal(M.groups(rows).reduce((n,g)=>n+g.verified,0),3);
assert.equal(M.normalized(ds,true).filter(c=>c.gdp!==null).length,0);
const text=M.csv(rows,ds.period,M.rankRows(rows,"gdp"));assert.ok(text.startsWith("\uFEFF"));
assert.ok(text.includes('"待核实"'));assert.ok(!text.includes('javascript:'));assert.ok(!text.includes('"999"'));
console.log("GDP data tests pass");
