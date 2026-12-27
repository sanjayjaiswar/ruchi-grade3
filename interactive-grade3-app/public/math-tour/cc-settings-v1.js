/* SJ closed-caption settings, shared across learning players.
 * No audio control, caption clock, navigation, layout or sidebar dependency.
 * Mount after toolbar exists; a selector can follow rebuilt caption elements.
 */
(function(){
 'use strict';
 if(window.SJCaptionSettings)return;
 const key='sj.caption.preferences.v1';
 const defaults={size:'default',color:'auto',background:'auto',opacity:'75'};
 const sizes={xsmall:.70,small:.85,default:.85,medium:1,large:1.25,xlarge:1.5};
 const colors={auto:'',white:'#ffffff',black:'#111111',yellow:'#ffff00',cyan:'#72faff'};
 const backgrounds={auto:'',none:'transparent',black:'0,0,0',white:'255,255,255'};
 const opacityChoices=['50','75','100'];
 let prefs={...defaults},mounted=null;
 try{
  const stored=JSON.parse(localStorage.getItem(key)||'{}');
  if(Object.hasOwn(sizes,stored.size))prefs.size=stored.size==='small'?'default':stored.size;
  if(Object.hasOwn(colors,stored.color))prefs.color=stored.color;
  if(Object.hasOwn(backgrounds,stored.background))prefs.background=stored.background;
  if(opacityChoices.includes(stored.opacity))prefs.opacity=stored.opacity;
 }catch{}
 const make=(tag,attrs={},text)=>{const e=document.createElement(tag);for(const name in attrs)e.setAttribute(name,attrs[name]);if(text!=null)e.textContent=text;return e;};
 function resolveCaption(){if(!mounted)return null;return typeof mounted.caption==='string'?document.querySelector(mounted.caption):mounted.caption}
 function paint(el,preview=false){
  if(!el)return;
  el.setAttribute('data-sjcc-caption','');
  // Restore the natural source font before measuring. This also respects
  // viewport-specific font sizes and the player's existing long-cue style.
  el.removeAttribute('data-sjcc-scale');
  el.style.removeProperty('--sjcc-font-size');
  const base=parseFloat(getComputedStyle(el).fontSize)||16;
  if(sizes[prefs.size]!==1){el.style.setProperty('--sjcc-font-size',base*sizes[prefs.size]+'px');el.setAttribute('data-sjcc-scale','')}
  el.setAttribute('data-sjcc-ink',prefs.color);
  if(prefs.color==='auto'){el.removeAttribute('data-sjcc-color');el.style.removeProperty('--sjcc-color')}
  else{el.setAttribute('data-sjcc-color','');el.style.setProperty('--sjcc-color',colors[prefs.color])}
  if(prefs.background==='auto'){el.removeAttribute('data-sjcc-bg');el.style.removeProperty('--sjcc-bg')}
  else{el.setAttribute('data-sjcc-bg','');el.style.setProperty('--sjcc-bg',prefs.background==='none'?'transparent':'rgba('+backgrounds[prefs.background]+','+Number(prefs.opacity)/100+')')}
 }
 function refresh(){
  if(!mounted)return;const next=resolveCaption();
  if(mounted.current!==next){
   if(mounted.watcher)mounted.watcher.disconnect();
   mounted.current=next;
   if(next){mounted.watcher=new MutationObserver(()=>schedule());mounted.watcher.observe(next,{attributes:true,attributeFilter:['class']})}
  }
  paint(next);paint(mounted.preview,true);
  if(mounted.fields)for(const name in mounted.fields)mounted.fields[name].value=prefs[name];
  if(mounted.fields)mounted.fields.opacity.disabled=!['black','white'].includes(prefs.background);
 }
 let queued=false;
 function schedule(){if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;refresh()})}
 function setPrefs(patch){prefs={...prefs,...patch};try{localStorage.setItem(key,JSON.stringify(prefs))}catch{} refresh()}
 function position(){
  if(!mounted||mounted.panel.hidden)return;
  const r=mounted.button.getBoundingClientRect(),p=mounted.panel,w=p.offsetWidth;
  const top=Math.min(r.bottom+7,Math.max(8,innerHeight-p.offsetHeight-8));
  p.style.top=top+'px'; p.style.right=Math.max(8,innerWidth-r.right)+'px';
  if(r.right-w<8)p.style.right='8px';
 }
 function close(focus=false){if(!mounted||mounted.panel.hidden)return;mounted.panel.hidden=true;mounted.button.setAttribute('aria-expanded','false');if(focus)mounted.button.focus()}
 function open(){if(!mounted)return;refresh();mounted.panel.hidden=false;mounted.button.setAttribute('aria-expanded','true');position();mounted.fields.size.focus()}
 function mount({toolbar,caption}){
  if(typeof toolbar==='string')toolbar=document.querySelector(toolbar);
  if(!toolbar)throw new Error('Caption settings toolbar missing');
  if(mounted){mounted.caption=caption;refresh();return mounted.button}
  const button=make('button',{type:'button',class:'sjcc-settings-button',id:'sjccSettings',title:'Caption settings','aria-label':'Caption settings','aria-expanded':'false','aria-controls':'sjccSettingsPanel'});
  button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 3h3l.7 2.4 2 .8 2.2-1.2 2.1 2.1-1.2 2.2.8 2 .9.3V15l-2.4.7-.8 2 1.2 2.2-2.1 2.1-2.2-1.2-2 .8-.7 2.4h-3l-.7-2.4-2-.8-2.2 1.2L3 19.5l1.2-2.2-.8-2-2.4-.7v-3l2.4-.7.8-2L3 6.7l2.1-2.1 2.2 1.2 2-.8z" transform="translate(1 -1) scale(.91)"/><circle cx="12" cy="12" r="3"/></svg>';
  const panel=make('section',{id:'sjccSettingsPanel',class:'sjcc-settings-panel',role:'dialog','aria-label':'Caption settings',hidden:''});
  const heading=make('div',{class:'sjcc-settings-heading'});heading.append(make('strong',{},'Caption settings'));
  const x=make('button',{type:'button',class:'sjcc-close','aria-label':'Close caption settings'},'×');heading.append(x);panel.append(heading);
  const fields={};
  for(const [name,title,choices] of [
   ['size','Font size',[['xsmall','Small'],['default','Default'],['medium','Medium'],['large','Large'],['xlarge','Extra large']]],
   ['color','Text color',[['auto','Match theme'],['white','White'],['black','Black'],['yellow','Yellow'],['cyan','Cyan']]],
   ['background','Background',[['auto','Match theme'],['none','Transparent'],['black','Black'],['white','White']]],
   ['opacity','Background opacity',[['50','50%'],['75','75%'],['100','100%']]]
  ]){
   const row=make('label',{class:'sjcc-setting-row'}),select=make('select',{'aria-label':title});
   row.append(make('span',{},title),select);
   choices.forEach(([value,label])=>select.append(make('option',{value},label)));
   select.value=prefs[name];select.addEventListener('change',()=>setPrefs({[name]:select.value}));fields[name]=select;panel.append(row)
  }
  const sampleBox=make('div',{class:'sjcc-caption-sample'});sampleBox.append(make('small',{},'Preview'));
  const preview=make('div',{class:'sjcc-caption-preview'},'Captions appear here as the lesson plays.');sampleBox.append(preview);panel.append(sampleBox);
  const reset=make('button',{class:'sjcc-reset',type:'button'},'Reset to default');reset.addEventListener('click',()=>setPrefs(defaults));panel.append(reset);
  // Place alongside the existing top-right player settings. Avoid changing
  // the toolbar's layout rules; each player retains its existing navigation.
  toolbar.append(button);document.body.append(panel);
  mounted={button,panel,preview,fields,caption,current:null,watcher:null};
  button.addEventListener('click',()=>panel.hidden?open():close(false));
  x.addEventListener('click',()=>close(true));
  document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))close(false)},true);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();e.stopImmediatePropagation();close(true)}},true);
  window.addEventListener('resize',()=>{schedule();position()});
  document.addEventListener('fullscreenchange',()=>{close(false);schedule()});
  // Dynamic player rebuilds may replace the caption node; do not monitor text
  // or the animation canvas, only detect a replacement and update its styling.
  if(typeof caption==='string'){new MutationObserver(()=>{if(resolveCaption()!==mounted.current)schedule()}).observe(document.body,{childList:true,subtree:true})}
  refresh();return button
 }
 window.SJPortalAppearance?.subscribe(p=>{prefs={...defaults,...p.captions};refresh()});
 window.SJCaptionSettings={mount,refresh,getPreferences:()=>({...prefs})};
})();
