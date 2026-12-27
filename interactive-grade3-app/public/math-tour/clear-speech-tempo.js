/* ClearSpeechTempo: bounded, pitch-preserving speech tempo.
 * Waveform-similarity overlap-add (WSOLA): match nearby waveforms and crossfade
 * at their original sample rate. Never change the sample clock/pitch.
 * Cascade moderate changes for extreme rates; duration is exactly source/rate.
 * All processing is local on decoded samples; nothing is sent to a service.
 */
(function(root){
  'use strict';
  const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
  function stretchPass(input, sr, rate, outLength, fastSpeech=false) {
    const ch=input.length, length=input[0].length;
    if(length<4||outLength<4) return input.map(x=>Float32Array.from({length:outLength},(_,i)=>x[Math.min(x.length-1,Math.floor(i*rate))]||0));
    // Shorter windows preserve consonant attacks and brief syllables when
    // the overall speed exceeds 2×. Moderate tempo uses longer voiced windows.
    // All windows use milliseconds, independent of decoder sample rate.
    const frame=Math.max(16,Math.min(length,Math.round(sr*(fastSpeech?.020:.040))));
    const overlap=Math.max(8,Math.min(frame>>1,Math.round(sr*(fastSpeech?.010:.015))));
    const hop=frame-overlap, radius=Math.max(4,Math.round(sr*(fastSpeech?.009:.014)));
    const step=Math.max(1,Math.round(sr/12000)), stride=Math.max(1,Math.round(sr/8000));
    const output=input.map(()=>new Float32Array(outLength));
    for(let c=0;c<ch;c++) output[c].set(input[c].subarray(0,Math.min(frame,outLength)));
    let prev=0;
    for(let dst=hop;dst<outLength;dst+=hop) {
      const blend=Math.min(overlap,outLength-dst), wanted=Math.round(dst*rate);
      const maxStart=Math.max(0,length-frame), center=clamp(wanted,0,maxStart);
      const lo=Math.max(0,center-radius,prev+1), hi=Math.min(maxStart,center+radius);
      let best=center,bestScore=-Infinity;
      const reference=output[0], src=input[0];
      // Normalized correlation prevents loudness from choosing a different
      // phoneme. A tiny position penalty prevents cumulative drift.
      let refEnergy=1e-10;
      for(let j=0;j<blend;j+=stride)refEnergy+=reference[dst+j]**2;
      if(lo<=hi&&refEnergy>1e-7) {
        for(let at=lo;at<=hi;at+=step) {
          let dot=0,energy=1e-10;
          for(let j=0;j<blend;j+=stride){const x=src[at+j];dot+=reference[dst+j]*x;energy+=x*x}
          const score=dot/Math.sqrt(refEnergy*energy)-.018*Math.abs(at-center)/Math.max(1,radius);
          if(score>bestScore){bestScore=score;best=at}
        }
      }
      prev=best;
      const count=Math.min(frame,outLength-dst,length-best);
      for(let c=0;c<ch;c++){
        const from=input[c], to=output[c];
        for(let j=0;j<count;j++) {
          if(j<blend){const w=.5-.5*Math.cos(Math.PI*(j+1)/(blend+1));to[dst+j]=to[dst+j]*(1-w)+from[best+j]*w}
          else to[dst+j]=from[best+j];
        }
      }
    }
    // Keep the tail (including the last consonant); avoid replay/cut artifacts
    // when a compressed cue has no room for another full segment.
    const tail=Math.min(Math.floor(sr*.018),outLength,length);
    for(let c=0;c<ch;c++)for(let j=0;j<tail;j++){
      const q=(j+1)/tail,w=.5-.5*Math.cos(Math.PI*q), at=outLength-tail+j;
      output[c][at]=output[c][at]*(1-w)+input[c][length-tail+j]*w;
    }
    return output;
  }
  function samples(channels,sr,rate){
    if(!Number.isFinite(rate)||rate<.5||rate>4)throw Error('Unsupported narration speed');
    if(!channels.length||!channels[0].length)throw Error('Empty narration cue');
    const n=channels[0].length, want=Math.max(1,Math.round(n/rate));
    if(rate===1)return channels.map(x=>x.slice());
    // A moderate factor per pass retains more speech transitions at 3–4×.
    const fastSpeech=rate>2;
    const passes=Math.max(1,Math.ceil(Math.log(Math.max(rate,1/rate))/Math.log(fastSpeech?2:1.8)));
    const factor=rate**(1/passes);
    let out=channels;
    for(let i=1;i<=passes;i++)out=stretchPass(out,sr,factor,i===passes?want:Math.max(1,Math.round(n/(factor**i))),fastSpeech);
    return out;
  }
  function render(context,buffer,start,duration,rate){
    if(!context||!buffer||!Number.isFinite(start)||!Number.isFinite(duration)||duration<=0)throw Error('Invalid narration cue');
    const sr=buffer.sampleRate, a=clamp(Math.round(start*sr),0,buffer.length-1), n=Math.max(1,Math.round(duration*sr));
    const channels=Array.from({length:buffer.numberOfChannels},(_,c)=>{
      const x=new Float32Array(n);x.set(buffer.getChannelData(c).subarray(a,Math.min(a+n,buffer.length)));return x;
    });
    const result=samples(channels,sr,rate);
    const rendered=context.createBuffer(result.length,result[0].length,sr);
    for(let c=0;c<result.length;c++)rendered.getChannelData(c).set(result[c]);
    return rendered;
  }
  function wave(buffer){
    const channels=buffer.numberOfChannels, n=buffer.length, dataBytes=n*channels*2;
    const bytes=new ArrayBuffer(44+dataBytes), view=new DataView(bytes);
    const str=(at,x)=>{for(let i=0;i<x.length;i++)view.setUint8(at+i,x.charCodeAt(i))};
    str(0,'RIFF');view.setUint32(4,36+dataBytes,true);str(8,'WAVE');str(12,'fmt ');
    view.setUint32(16,16,true);view.setUint16(20,1,true);view.setUint16(22,channels,true);
    view.setUint32(24,buffer.sampleRate,true);view.setUint32(28,buffer.sampleRate*channels*2,true);
    view.setUint16(32,channels*2,true);view.setUint16(34,16,true);str(36,'data');view.setUint32(40,dataBytes,true);
    const src=Array.from({length:channels},(_,c)=>buffer.getChannelData(c));
    for(let i=0,at=44;i<n;i++)for(let c=0;c<channels;c++,at+=2){const v=clamp(src[c][i],-1,1);view.setInt16(at,v<0?v*32768:v*32767,true)}
    return new Blob([bytes],{type:'audio/wav'});
  }
  root.ClearSpeechTempo=Object.freeze({render,wave,samples,version:'1.1.0'});
})(typeof window!=='undefined'?window:globalThis);
