(() => {
  "use strict";
  const header = document.querySelector(".top.shell");
  const desktopNav = header?.querySelector(".top-primary nav");
  const brand = header?.querySelector(".brand");
  if (!header || !desktopNav || !brand || typeof HTMLDialogElement === "undefined" || !HTMLDialogElement.prototype.showModal) return;
  const apps = desktopNav.querySelector(".app-menu:not(.about-menu)");
  const about = desktopNav.querySelector(".about-menu");
  const news = desktopNav.querySelector(".announcement-link");
  if (!apps || !about || !news) return;
  const mobile = matchMedia("(max-width:740px)");
  const svg = path => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + '</svg>';
  const icons = {
    search:svg('<circle cx="10.7" cy="10.7" r="6.3"/><path d="m15.3 15.3 4.7 4.7"/>'),
    menu:svg('<path d="M4 9h16M4 15h16"/>'),
    close:svg('<path d="m6 6 12 12M18 6 6 18"/>'),
    next:svg('<path d="m9 5 7 7-7 7"/>'),
    back:svg('<path d="m14 5-7 7 7 7"/>')
  };
  function node(tag, cls, text) {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function iconButton(label, icon) {
    const btn = node("button","toki-mobile-icon");
    btn.type = "button";
    btn.setAttribute("aria-label",label);
    btn.innerHTML = icons[icon];
    return btn;
  }
  function link(source, cls="toki-mobile-row") {
    const a = source.cloneNode(true);
    a.className = cls;
    a.removeAttribute("style");
    return a;
  }
  function rowButton(label) {
    const btn = node("button","toki-mobile-row");
    btn.type="button";
    btn.append(node("span","",label));
    btn.insertAdjacentHTML("beforeend",icons.next);
    return btn;
  }
  const actions=node("div","toki-mobile-actions");
  const find=iconButton("搜索 TokiPage","search");
  const toggle=iconButton("打开菜单","menu");
  toggle.setAttribute("aria-haspopup","dialog");
  toggle.setAttribute("aria-controls","toki-mobile-menu");
  toggle.setAttribute("aria-expanded","false");
  actions.append(find,toggle);
  header.append(actions);

  const dialog=node("dialog","toki-mobile-menu");
  dialog.id="toki-mobile-menu";
  dialog.setAttribute("aria-label","主导航");
  const bar=node("header","toki-mobile-menu-header");
  const mobileBrand=link(brand,"toki-mobile-menu-brand");
  const barActions=node("div","toki-mobile-menu-actions");
  const menuSearch=iconButton("搜索 TokiPage","search");
  const dismiss=iconButton("关闭菜单","close");
  barActions.append(menuSearch,dismiss);
  bar.append(mobileBrand,barActions);
  const scroll=node("div","toki-mobile-menu-scroll");
  const main=node("nav","toki-mobile-panel");
  main.setAttribute("aria-label","主导航");
  const appsBtn=rowButton("软件"),aboutBtn=rowButton("关于");
  appsBtn.setAttribute("aria-controls","toki-mobile-apps");
  aboutBtn.setAttribute("aria-controls","toki-mobile-about");
  const contacts=Array.from(about.querySelectorAll('a[href^="https://"]'));
  const divider=node("hr","toki-mobile-separator");
  main.append(link(news),appsBtn,aboutBtn,divider,node("p","toki-mobile-group-label","联系我们"));
  contacts.forEach(a=>main.append(link(a)));

  function makeSub(id,title) {
    const panel=node("section","toki-mobile-panel");
    panel.id=id;panel.hidden=true;
    const back=node("button","toki-mobile-back");
    back.type="button";back.innerHTML=icons.back;
    back.append(node("span","",title));
    const heading=node("h2","toki-mobile-subtitle");
    heading.id=id+"-title";
    heading.append(back);
    panel.setAttribute("aria-labelledby",heading.id);
    panel.append(heading);
    return {panel,back};
  }
  const subApps=makeSub("toki-mobile-apps","软件");
  for(const group of apps.querySelectorAll(".mega-group")){
    const label=group.querySelector("p");
    if(label)subApps.panel.append(node("p","toki-mobile-group-label",label.textContent.trim()));
    group.querySelectorAll("a.mega-product").forEach(a=>subApps.panel.append(link(a)));
  }
  const subAbout=makeSub("toki-mobile-about","关于");
  const aboutHome=node("a","toki-mobile-row","关于 TokiPage");
  aboutHome.href="/tokipage/about/";
  if(location.pathname.replace(/index\.html$/,"")==="/tokipage/about/")aboutHome.setAttribute("aria-current","page");
  subAbout.panel.append(aboutHome);
  const analytics=about.querySelector('a[href*="#analytics"]');
  if(analytics)subAbout.panel.append(link(analytics));
  subAbout.panel.append(node("hr","toki-mobile-separator"),node("p","toki-mobile-group-label","联系我们"));
  contacts.forEach(a=>subAbout.panel.append(link(a)));
  scroll.append(main,subApps.panel,subAbout.panel);
  dialog.append(bar,scroll);
  document.body.append(dialog);
  document.documentElement.classList.add("toki-mobile-ready");
  let section="main",savedY=0,restoreFocus=true,closing=false;
  function showSection(name, focus=true){
    const original=section;
    section=name;
    main.hidden = name!=="main";
    subApps.panel.hidden = name!=="apps";
    subAbout.panel.hidden = name!=="about";
    scroll.scrollTop=0;
    if(!focus)return;
    if(name==="apps")subApps.back.focus({preventScroll:true});
    else if(name==="about")subAbout.back.focus({preventScroll:true});
    else (original==="apps"?appsBtn:original==="about"?aboutBtn:dismiss).focus({preventScroll:true});
  }
  function open(){
    if(!mobile.matches||dialog.open)return;
    desktopNav.querySelectorAll("details[open]").forEach(d=>d.open=false);
    savedY=window.scrollY;restoreFocus=true;closing=false;
    showSection("main",false);
    document.documentElement.classList.add("toki-mobile-nav-open");
    toggle.setAttribute("aria-expanded","true");
    dialog.showModal();
    dismiss.focus({preventScroll:true});
  }
  function close(restore=true){
    if(!dialog.open||closing)return;
    closing=true;restoreFocus=restore;
    dialog.close();
    document.documentElement.classList.remove("toki-mobile-nav-open");
    toggle.setAttribute("aria-expanded","false");
    if(Math.abs(window.scrollY-savedY)>1)window.scrollTo({top:savedY,behavior:"instant"});
    if(restore&&mobile.matches)toggle.focus({preventScroll:true});
    closing=false;
  }
  function focusSearch(){
    close(false);
    const input=document.getElementById("toki-query");
    if(input){input.focus({preventScroll:false});input.scrollIntoView({block:"center",behavior:"instant"});}
    else location.assign("/tokipage/#toki-query");
  }
  toggle.addEventListener("click",open);
  find.addEventListener("click",focusSearch);
  menuSearch.addEventListener("click",focusSearch);
  dismiss.addEventListener("click",()=>close());
  appsBtn.addEventListener("click",()=>showSection("apps"));
  aboutBtn.addEventListener("click",()=>showSection("about"));
  subApps.back.addEventListener("click",()=>showSection("main"));
  subAbout.back.addEventListener("click",()=>showSection("main"));
  dialog.addEventListener("cancel",event=>{event.preventDefault();close();});
  dialog.addEventListener("close",()=>{
    document.documentElement.classList.remove("toki-mobile-nav-open");
    toggle.setAttribute("aria-expanded","false");
    if(restoreFocus&&mobile.matches&&document.activeElement===document.body)toggle.focus({preventScroll:true});
  });
  dialog.addEventListener("click",event=>{if(event.target.closest("a[href]"))close(false);});
  mobile.addEventListener("change",event=>{if(!event.matches)close(false);});
  window.addEventListener("pageshow",()=>{if(dialog.open)close(false);});
  if(mobile.matches&&location.hash==="#toki-query"){
    const input=document.getElementById("toki-query");
    if(input)window.addEventListener("DOMContentLoaded",()=>input.focus({preventScroll:false}),{once:true});
  }
})();
