(() => {
  "use strict";
  const mast=document.querySelector(".stats-mast-wrap");
  const head=mast?.querySelector(".stats-mast");
  const nav=head?.querySelector("nav");
  const brand=head?.querySelector(".stats-mast-brand");
  if(!mast||!head||!nav||!brand)return;
  const yearHeading=document.getElementById("stats-year-heading"),context=head.querySelector(".stats-mast-context");
  const annual=document.querySelector('[data-period="annual"]');
  if(context&&yearHeading)head.classList.add("stats-mast-has-context");
  function sync(){mast.classList.toggle("is-scrolled",scrollY>8);if(context&&yearHeading){const above=yearHeading.getBoundingClientRect().bottom<=mast.getBoundingClientRect().bottom;context.classList.toggle("is-visible",above)}}
  function syncTitle(){if(!yearHeading||!context||!annual)return;const title="2026 GDP · "+(annual.getAttribute("aria-pressed")==="true"?"全年":"前三季度");if(yearHeading.textContent!==title)yearHeading.textContent=title;if(context.textContent!==title)context.textContent=title;document.title=title+" · statistics";sync()}
  if(annual&&yearHeading&&context){new MutationObserver(syncTitle).observe(annual,{attributes:true,attributeFilter:["aria-pressed"]});syncTitle()}
  sync();addEventListener("scroll",sync,{passive:true});addEventListener("resize",sync,{passive:true});addEventListener("pageshow",sync);
  const menus=[...nav.querySelectorAll("details.stats-mast-menu")];
  let active=null,pinned=false,timer=0;
  const cancel=()=>clearTimeout(timer);
  function close(){cancel();menus.forEach(m=>m.open=false);active=null;pinned=false}
  function show(menu,pin){close();active=menu;pinned=pin;menu.open=true}
  for(const menu of menus){
    const trigger=menu.querySelector("summary");
    trigger.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"){cancel();if(active!==menu)show(menu,false)}});
    trigger.addEventListener("click",e=>{e.preventDefault();if(active===menu&&pinned)close();else show(menu,true)});
    menu.addEventListener("pointerenter",cancel);
  }
  head.addEventListener("pointerleave",e=>{if(!active||pinned||e.pointerType!=="mouse"||active.contains(document.activeElement))return;cancel();timer=setTimeout(close,125)});
  head.addEventListener("pointerenter",cancel);
  nav.querySelectorAll(":scope > a").forEach(a=>a.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"&&!pinned&&!active?.contains(document.activeElement))close()}));
  document.addEventListener("pointerdown",e=>{if(active&&!head.contains(e.target))close()});
  document.addEventListener("focusin",e=>{if(active&&!head.contains(e.target))close()});
  head.addEventListener("click",e=>{if(e.target.closest("a"))close()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&active){const trigger=active.querySelector("summary");close();trigger.focus();e.preventDefault()}});
  addEventListener("pageshow",close);

  if(typeof HTMLDialogElement==="undefined"||!HTMLDialogElement.prototype.showModal)return;
  const isMobile=matchMedia("(max-width:740px)");
  const svg=path=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+path+'</svg>';
  const icons={search:svg('<circle cx="10.7" cy="10.7" r="6.3"/><path d="m15.3 15.3 4.7 4.7"/>'),menu:svg('<path d="M4 9h16M4 15h16"/>'),close:svg('<path d="m6 6 12 12M18 6 6 18"/>'),next:svg('<path d="m9 5 7 7-7 7"/>'),back:svg('<path d="m14 5-7 7 7 7"/>')};
  function node(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
  function icon(label,key){const b=node("button","stats-mobile-icon");b.type="button";b.setAttribute("aria-label",label);b.innerHTML=icons[key];return b}
  function link(src,cls="stats-mobile-row"){const a=src.cloneNode(true);a.className=cls;return a}
  const actions=node("div","stats-mobile-actions"),find=icon("搜索城市","search"),toggle=icon("打开菜单","menu");
  toggle.setAttribute("aria-haspopup","dialog");toggle.setAttribute("aria-controls","stats-mobile-menu");toggle.setAttribute("aria-expanded","false");if(document.getElementById("query"))actions.append(find);actions.append(toggle);head.append(actions);
  const dialog=node("dialog","stats-mobile-menu");dialog.id="stats-mobile-menu";dialog.setAttribute("aria-label","主导航");
  const bar=node("header","stats-mobile-menu-header"),barActions=node("div","stats-mobile-menu-actions"),search=icon("搜索城市","search"),dismiss=icon("关闭菜单","close");
  if(document.getElementById("query"))barActions.append(search);barActions.append(dismiss);bar.append(link(brand,"stats-mobile-menu-brand"),barActions);
  const scroll=node("div","stats-mobile-scroll"),panel=node("nav","stats-mobile-panel");panel.setAttribute("aria-label","主导航");
  const subs=[],triggers=[];
  [...nav.children].forEach((item,i)=>{
    if(item.matches("a[href]")){panel.append(link(item));return}
    if(!item.matches("details"))return;
    const label=item.querySelector("summary").textContent.trim(),id="stats-mobile-sub-"+i;
    const b=node("button","stats-mobile-row");b.type="button";b.setAttribute("aria-controls",id);b.append(node("span","",label));b.insertAdjacentHTML("beforeend",icons.next);panel.append(b);
    const sub=node("section","stats-mobile-panel");sub.id=id;sub.hidden=true;
    const h=node("h2"),back=node("button","stats-mobile-back");back.type="button";back.innerHTML=icons.back;back.append(node("span","",label));h.id=id+"-title";h.append(back);sub.setAttribute("aria-labelledby",h.id);sub.append(h);
    for(const group of item.querySelectorAll(".stats-mega-group")){const p=group.querySelector("p");if(p)sub.append(node("p","stats-mobile-group-label",p.textContent.trim()));group.querySelectorAll("a").forEach(a=>sub.append(link(a)))}
    const index=subs.length;subs.push({sub,back});triggers.push(b);
    b.addEventListener("click",()=>showSection(index));back.addEventListener("click",()=>showSection(-1));
  });
  const ranking=head.querySelector(".stats-mast-action");if(ranking){const divider=node("hr","stats-mobile-separator");panel.append(divider,node("p","stats-mobile-group-label","快速访问"),link(ranking))}
  scroll.append(panel,...subs.map(x=>x.sub));dialog.append(bar,scroll);document.body.append(dialog);
  document.documentElement.classList.add("stats-mobile-ready");
  let current=-1,savedY=0,restoreFocus=true,closing=false;
  function showSection(index,focus=true){const prior=current;current=index;panel.hidden=index!==-1;subs.forEach((v,j)=>v.sub.hidden=j!==index);scroll.scrollTop=0;if(focus){if(index>=0)subs[index].back.focus({preventScroll:true});else(prior>=0?triggers[prior]:dismiss).focus({preventScroll:true})}}
  function openMenu(){if(!isMobile.matches||dialog.open)return;close();savedY=scrollY;restoreFocus=true;closing=false;showSection(-1,false);document.documentElement.classList.add("stats-mobile-open");toggle.setAttribute("aria-expanded","true");dialog.showModal();dismiss.focus({preventScroll:true})}
  function closeMenu(restore=true){if(!dialog.open||closing)return;closing=true;restoreFocus=restore;dialog.close();document.documentElement.classList.remove("stats-mobile-open");toggle.setAttribute("aria-expanded","false");if(Math.abs(scrollY-savedY)>1)scrollTo({top:savedY,behavior:"instant"});if(restore&&isMobile.matches)toggle.focus({preventScroll:true});closing=false}
  function focusSearch(){closeMenu(false);const input=document.getElementById("query");if(input){input.focus({preventScroll:false});input.scrollIntoView({block:"center",behavior:"instant"})}else location.assign("/statistics/gdp/26/#query")}
  toggle.addEventListener("click",openMenu);find.addEventListener("click",focusSearch);search.addEventListener("click",focusSearch);dismiss.addEventListener("click",()=>closeMenu());
  dialog.addEventListener("cancel",e=>{e.preventDefault();closeMenu()});
  dialog.addEventListener("close",()=>{document.documentElement.classList.remove("stats-mobile-open");toggle.setAttribute("aria-expanded","false");if(restoreFocus&&isMobile.matches&&document.activeElement===document.body)toggle.focus({preventScroll:true})});
  dialog.addEventListener("click",e=>{if(e.target.closest("a[href]"))closeMenu(false)});
  isMobile.addEventListener("change",e=>{if(!e.matches)closeMenu(false)});
  addEventListener("pageshow",()=>{if(dialog.open)closeMenu(false)});
  if(location.hash==="#query"){const input=document.getElementById("query");if(input)input.focus({preventScroll:false})}
})();
