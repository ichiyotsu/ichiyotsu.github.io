"use strict";
(function(){
const form=document.getElementById("route-form"),result=document.getElementById("route-result");
form.addEventListener("submit",function(event){event.preventDefault();result.replaceChildren();result.hidden=false;
const heading=document.createElement("strong");heading.textContent="暂无法规划路线";
const detail=document.createElement("p");detail.textContent="尚未提供站点及线路数据。未取得正式线网资料前，不生成路线、站数或换乘结果。";
result.append(heading,detail);
});
})();
