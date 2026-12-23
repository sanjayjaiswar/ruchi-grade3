/* One same-document view. This never changes the site's route, navigation, or archive storage. */
(() => {
  "use strict";
  const config = {"content": [".portal-content", "main.interactive-page", "main.v2-page", "main.app-content"], "preserve": "[aria-label=\"Portal sidebar\"],#portal-navigation,.drawer-nav,.topbar,.site-header,.context-bar,.global-bar", "html": "<a href=\"#\" data-backup-close class=\"backup-close\">Close Backups</a><p class=\"kicker\">Backup history</p><h1 tabindex=\"-1\">Backups</h1><p>Grade 3 Learning Studio</p><section class=\"backup-card\"><h2>Grade 3 learning studio baseline</h2><p>Lesson layout, navigation, interactive activities, and bundled visuals.</p><dl class=\"facts\"><div><dt>Captured</dt><dd>November 30, 2026</dd></div><div><dt>Saved site version</dt><dd>28</dd></div><div><dt>Recovery file</dt><dd><a class=\"backup-download\" href=\"https://grade3-learning-studio.edzilla.chatgpt.site/ruchika/grade3/#backups\" rel=\"noreferrer\">View hosted backups</a></dd></div><div><dt>Restore options</dt><dd>Restore the affected page or the full site</dd></div></dl><p>Recovery files stay private. This page lists checkpoints and does not download or restore anything.</p></section>"};
  const target = "#backups";
  let panel, content, sourceLink;
  const selector = config.content;
  const findContent = () => {
    for (const s of selector) {
      const x = document.querySelector(s);
      if (x) return x;
    }
    return null;
  };
  const style = document.createElement("style");
  style.textContent = `
    [data-site-backups-visible] > :not([data-site-backups-panel]):not([data-site-backups-preserve]) { display:none!important; }
    [data-site-backups-panel] { min-width:0; padding:clamp(.9rem,2vw,1.4rem); color:inherit; }
    [data-site-backups-panel] h1 { font:inherit; font-weight:750; font-size:clamp(1.85rem,4vw,2.6rem); line-height:1.1; margin:.3rem 0 .6rem; }
    [data-site-backups-panel] h2 { font:inherit; font-weight:700; font-size:1.18rem; margin:0 0 .45rem; }
    [data-site-backups-panel] p { margin:.5rem 0; line-height:1.5; }
    [data-site-backups-panel] .backup-card { border:1px solid color-mix(in srgb,currentColor 24%,transparent); border-radius:.75rem; padding:1rem 1.15rem; margin:1rem 0; max-width:72ch; }
    [data-site-backups-panel] dl { display:flex; flex-wrap:wrap; gap:.75rem 1.5rem; margin:.75rem 0; }
    [data-site-backups-panel] dt { font-weight:650; } [data-site-backups-panel] dd { margin:0; overflow-wrap:anywhere; }
    [data-site-backups-panel] .backup-close { font:inherit; padding:.35rem 0; color:inherit; text-underline-offset:.2em; }
    a[data-site-backups][aria-current="page"] { font-weight:750; text-decoration:underline; text-underline-offset:.2em; }
  `;
  if (!config.externalStyle) document.head.append(style);
  const links = () => document.querySelectorAll('a[data-site-backups],a[data-hosted-recovery]');
  function mark(active) {
    links().forEach(a => {
      if(a.getAttribute("href")!==target) a.setAttribute("href",target);
      if (active) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
    });
  }
  function show(focus) {
    const next = findContent();
    if (!next) return;
    if (next !== content) {
      if(content) content.removeAttribute("data-site-backups-visible");
      content = next;
      panel = null;
    }
    if (!panel || !panel.isConnected) {
      for (const child of content.children) {
        if(child.matches("header,nav,aside,[role=navigation],"+config.preserve) ||
            child.querySelector(config.preserve)) child.setAttribute("data-site-backups-preserve","");
      }
      panel = document.createElement("div");
      panel.setAttribute("data-site-backups-panel","");
      panel.className=config.panelClass||"";
      panel.innerHTML = config.html;
      content.prepend(panel);
    }
    content.setAttribute("data-site-backups-visible","");
    if(focus){const h=panel.querySelector("h1"); if(h){h.focus({preventScroll:true});panel.scrollIntoView({block:"start"});}}
  }
  function hide() {
    if (content) content.removeAttribute("data-site-backups-visible");
    if (panel) {panel.remove();panel=null;}
  }
  function sync(focus=false) {
    const active = location.hash === target;
    mark(active);
    if(active) show(focus); else hide();
  }
  document.addEventListener("click", e => {
    if (e.button !== 0 || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey || !(e.target instanceof Element)) return;
    const a = e.target.closest("a[data-site-backups], a[data-hosted-recovery], a[data-backup-close]");
    if(!a) return;
    if(a.hasAttribute("data-backup-close")){
      e.preventDefault();
      const prior=history.state?.backupPriorHash;
      if(typeof prior==="string"){
        history.back();
      }else{
        history.replaceState(history.state,"",location.pathname+location.search);
        sync(); sourceLink?.focus({preventScroll:true});
      }
      return;
    }
    e.preventDefault();e.stopImmediatePropagation();
    if(location.hash!==target){
      sourceLink=a;
      history.pushState({...history.state,backupPriorHash:location.hash},"",location.pathname+location.search+target);
    }
    sync(true);
  },true);
  window.addEventListener("popstate",()=>sync());
  window.addEventListener("hashchange",()=>sync());
  const observer=new MutationObserver(()=>sync());
  observer.observe(document.body,{childList:true,subtree:true});
  sync();
})();
