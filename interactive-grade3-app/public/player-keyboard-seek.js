// Common video-player shortcuts. The visible timeline moves in exact seconds;
// form fields, scrubbing sliders, puzzles, editor focus and modal controls keep their own keys.
export function canSeekWithArrows(event,transportSelector=''){
 if(event.defaultPrevented||event.isComposing||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||!['ArrowLeft','ArrowRight'].includes(event.key))return false;
 const el=event.target instanceof Element?event.target:null;
 if(!el)return true;
 if(el.isContentEditable||el.closest('input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="slider"],[role="spinbutton"],[role="textbox"],[role="combobox"],[role="listbox"],[role="tablist"],[role="menu"],[role="grid"],[data-keyboard-interactive]'))return false;
 if(el.closest('button,a,[role="button"],[role="link"],summary,[tabindex]')&&!(transportSelector&&el.closest(transportSelector)))return false;
 return true;
}
export function installTimelineArrowSeek({active=()=>true,seek,transport=''}){
 document.addEventListener('keydown',event=>{
  if(!active()||!canSeekWithArrows(event,transport))return;
  event.preventDefault();seek(event.key==='ArrowRight'?5:-5);
 });
}
