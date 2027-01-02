/* SJ Utilities player preferences v2 — independent of caption settings and the narration clock. */
(function(){
'use strict';
if(window.SJPlayerPreferences)return;
const STORAGE='sj.player.preferences.v2';
const FAMILIES={system:'Arial, Helvetica, sans-serif',ui:'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',humanist:'"Trebuchet MS", system-ui, sans-serif',legible:'Verdana, system-ui, sans-serif',tahoma:'Tahoma, Arial, sans-serif',segoe:'"Segoe UI", system-ui, sans-serif',roboto:'Roboto, Arial, sans-serif',inter:'Inter, system-ui, sans-serif',georgia:'Georgia, serif',palatino:'Palatino, "Palatino Linotype", Georgia, serif',times:'"Times New Roman", Times, serif',mono:'Consolas, "SFMono-Regular", monospace'};
const DEFAULT={family:'system',scale:1,h1:1,h2:1,h3:1,body:1,diagram:1,volume:1,lastVolume:1};
const scales=[.85,1,1.1,1.2,1.3];
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
let prefs={...DEFAULT}, mounted=null, roles=[];
try{const p=JSON.parse(localStorage.getItem(STORAGE)||'{}');if(Object.hasOwn(FAMILIES,p.family))prefs.family=p.family;for(const k of ['scale','h1','h2','h3','body','diagram'])if(scales.includes(p[k]))prefs[k]=p[k];for(const k of ['volume','lastVolume'])if(Number.isFinite(p[k]))prefs[k]=clamp(p[k],0,1);if(!prefs.lastVolume)prefs.lastVolume=1;}catch{}
const el=(tag,attrs={},label)=>{const node=document.createElement(tag);for(const [k,v] of Object.entries(attrs))node.setAttribute(k,v);if(label!=null)node.textContent=label;return node};
const family=()=>FAMILIES[prefs.family];
function font(size,weight=400,role='diagram'){return weight+' '+(size*prefs.scale*(prefs[role]||1))+'px '+family()}
function save(){try{localStorage.setItem(STORAGE,JSON.stringify(prefs))}catch{}}
function paintTypography(){
 const root=document.documentElement;root.dataset.sjPlayerTypography='';root.style.setProperty('--sj-font-family',family());
 for(const k of ['h1','h2','h3','body','diagram'])root.style.setProperty('--sj-'+k+'-scale',prefs.scale*prefs[k]);
 // HTML headings/body are measured at their responsive source size. Adapters may mark other roles.
 if(mounted?.managedTypography)return;
 const nodes=[...document.querySelectorAll('main h1,main h2,main h3,main [data-sj-font-role], [data-sj-font-role]')].filter(n=>!(n instanceof SVGElement)&&!n.closest('#sjccSettingsPanel,[data-sjcc-caption]'));
 for(const n of roles)n.style.removeProperty('--sj-role-size');
 roles=nodes;
 for(const n of nodes){
  const role=n.dataset.sjFontRole||n.tagName.toLowerCase(),mult=prefs.scale*(prefs[role]||1);
  if(mult===1)continue;
  const base=parseFloat(getComputedStyle(n).fontSize);if(Number.isFinite(base))n.style.setProperty('--sj-role-size',base*mult+'px');
 }
}
function refreshTypography(){paintTypography();mounted?.onTypographyChange?.(getPreferences());window.SJCaptionSettings?.refresh?.()}
function getPreferences(){return {...prefs}}
function setTypography(patch){Object.assign(prefs,patch);save();refreshTypography();syncFields()}
function syncFields(){if(!mounted)return;for(const [k,v] of Object.entries(mounted.fields))v.value=String(prefs[k]);}
function setVolume(v){prefs.volume=clamp(Number(v)||0,0,1);if(prefs.volume>0)prefs.lastVolume=prefs.volume;if(mounted?.volumeOnly){try{const prior=JSON.parse(localStorage.getItem(STORAGE)||'{}');localStorage.setItem(STORAGE,JSON.stringify({...prior,volume:prefs.volume,lastVolume:prefs.lastVolume}));}catch{}}else save();paintVolume()}
function paintVolume(){
 if(!mounted?.volume?.available)return;
 const {range,mute,indicator}=mounted;
 if(range){range.value=String(Math.round(prefs.volume*100));range.setAttribute('aria-valuetext',range.value+'%');range.style.setProperty('--sj-volume',range.value+'%');indicator.textContent=range.value+'%';mute.setAttribute('aria-pressed',String(prefs.volume===0));mute.setAttribute('aria-label',prefs.volume===0?'Unmute playback':'Mute playback');mute.title=prefs.volume===0?'Unmute playback':'Mute playback';mute.querySelector('.sj-wave').style.display=prefs.volume?'':'none';mute.querySelector('.sj-muted').style.display=prefs.volume?'none':'';}
 mounted.volume.apply?.(prefs.volume);
}
function addVolume(transport,volume){
 if(!volume?.available||!transport)return {};
 const group=el('div',{class:'sj-volume',role:'group','aria-label':'Playback volume'});
 const mute=el('button',{type:'button',class:'sj-volume-mute','aria-label':'Mute playback','aria-pressed':'false'});
 mute.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path class="sj-wave" d="M16 9q4 3 0 6m2-9q7 6 0 12"/><path class="sj-muted" d="m16 9 5 6m0-6-5 6"/></svg>';
 const range=el('input',{type:'range',min:'0',max:'100',step:'1',class:'sj-volume-range','aria-label':'Playback volume'});
 const indicator=el('output',{class:'sj-volume-value','aria-hidden':'true'});
 mute.addEventListener('click',()=>setVolume(prefs.volume?0:prefs.lastVolume||1));range.addEventListener('input',()=>setVolume(+range.value/100));
 group.append(mute,range,indicator);
 const anchor=transport.querySelector('[id="play"],[id="playPause"],[id="playBtn"],[id="vToggle"],[data-action="play"]');
 if(anchor?.parentElement===transport)anchor.after(group);else transport.prepend(group);
 return {range,mute,indicator};
}
function attachTransport(transport){if(!mounted)return;if(typeof transport==='string')transport=document.querySelector(transport);if(!transport||transport===mounted.transport&&mounted.range?.isConnected)return;mounted.range?.closest('.sj-volume')?.remove();Object.assign(mounted,{transport,...addVolume(transport,mounted.volume)});paintVolume()}
function mount({toolbar,transport,volume,onTypographyChange,managedTypography=false,themeAvailable=true}={}){
 if(mounted)return;
 if(typeof toolbar==='string')toolbar=document.querySelector(toolbar);
 if(typeof transport==='string')transport=document.querySelector(transport);
 const panel=document.getElementById('sjccSettingsPanel'),gear=document.getElementById('sjccSettings');
 if(!panel||!gear)throw Error('Mount SJCaptionSettings before SJPlayerPreferences');
 gear.title='Portal settings';gear.setAttribute('aria-label','Portal settings');
 gear.removeAttribute('aria-expanded');gear.removeAttribute('aria-controls');
 panel.hidden=true;
 // Capture before the legacy caption popover listener. Open a real settings page.
 gear.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();window.SJPortalAppearance.openSettings({audio:volume?.available!==false,theme:themeAvailable});},true);
 const fields={};
 toolbar?.classList.add('sj-aligned-toolbar');
 mounted={toolbar,transport,volume,onTypographyChange,managedTypography,fields,...addVolume(transport,volume)};
 syncFields();refreshTypography();paintVolume();
 window.SJPortalAppearance?.subscribe(p=>{for(const k of ['family','scale','h1','h2','h3','body','diagram','volume','lastVolume'])prefs[k]=p[k];refreshTypography();paintVolume()});
 let pending;window.addEventListener('resize',()=>{clearTimeout(pending);pending=setTimeout(refreshTypography,120)});
 document.addEventListener('fullscreenchange',()=>requestAnimationFrame(refreshTypography));
}
// Opt-in for a player that needs only the same transport audio control, without
// mounting the appearance settings, changing its typography, or replacing its theme.
function mountVolumeOnly({transport,volume}={}){
 if(mounted)return;
 if(typeof transport==='string')transport=document.querySelector(transport);
 if(!transport||!volume?.available)return;
 mounted={transport,volume,volumeOnly:true,managedTypography:true,fields:{},...addVolume(transport,volume)};
 paintVolume();
}
window.SJPlayerPreferences={mount,mountVolumeOnly,attachTransport,font,getPreferences,refreshTypography,setVolume};
})();
