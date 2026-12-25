"use strict";
(function(){
 const drawer=document.getElementById("site-drawer"),profile=document.getElementById("profile-dialog");
 const navButton=document.querySelector(".nav-trigger"),profileButton=document.querySelector(".profile-trigger");
 function bind(dialog,opener){if(!dialog||!opener)return;opener.addEventListener("click",function(){if(!dialog.open){dialog.showModal();opener.setAttribute("aria-expanded","true");}});dialog.querySelectorAll("[data-dialog-close]").forEach(b=>b.addEventListener("click",()=>dialog.close()));dialog.addEventListener("close",()=>{opener.setAttribute("aria-expanded","false");opener.focus();});dialog.addEventListener("click",event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});}
 bind(drawer,navButton);bind(profile,profileButton);if(drawer)drawer.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",()=>drawer.close()));
})();
