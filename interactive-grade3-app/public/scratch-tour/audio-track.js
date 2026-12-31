// A small same-origin recording cache. Sites may not support byte-range seeks;
// a completely fetched local Blob URL is seekable without network range requests.
export function createRecordingCache(){
 const entries=new Map();
 function get(path){
  if(entries.has(path))return entries.get(path).promise;
  const entry={url:null,promise:null};
  entry.promise=fetch(path,{credentials:'same-origin',cache:'force-cache'}).then(async response=>{
   if(!response.ok)throw new Error('Recording could not load');
   const bytes=await response.arrayBuffer();
   if(!bytes.byteLength)throw new Error('Recording is empty');
   const url=URL.createObjectURL(new Blob([bytes],{type:'audio/mpeg'}));
   if(entries.get(path)!==entry){URL.revokeObjectURL(url);throw new Error('Recording selection changed');}
   entry.url=url;return url;
  }).catch(error=>{if(entries.get(path)===entry)entries.delete(path);throw error;});
  entries.set(path,entry);return entry.promise;
 }
 function prefetch(path){if(path)get(path).catch(()=>{});}
 function retain(paths){const keep=new Set(paths.filter(Boolean));for(const [path,entry] of entries){if(!keep.has(path)){entries.delete(path);if(entry.url)URL.revokeObjectURL(entry.url);}}}
 return {get,prefetch,retain};
}
