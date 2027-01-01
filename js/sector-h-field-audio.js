/* BM16 — local, opt-in field sound design. Separate from portal music and transit. */
(function(){
  'use strict';
  const base='assets/audio/sector-h/',tracks={
    transfer:'h17-field-ambience.mp3',industrial:'h17-machine-ambience.mp3',archive:'h17-archive-ambience.mp3'
  };
  const stationCue=k=>['lift0','lift1','aux0','aux1'].includes(k)?'lift':k;
  const zone=c=>c.cam?'transfer':(['hall','workshop'].includes(c.location)?'industrial':['signal','gallery','vault'].includes(c.location)?'archive':'transfer');
  function create(options){
    let c={visible:false,location:'dock',busy:false,cam:false},volume=55,enabled=false,voiceEnabled=false,ambientStatus='audioOff',voiceStatus='off',cue=null;
    let current=null,pending=null,old=null,fade=0,ambientToken=0,voice=null,voiceToken=0,lastArrival=null;
    const clamp=n=>Math.min(1,Math.max(0,n));
    const state=()=>({enabled,ambientStatus,voiceEnabled,voiceStatus,cue,zone:current?.key||zone(c)});
    const emit=()=>options.onChange?.(state());
    const active=()=>c.visible&&!document.hidden;
    const canSpeak=()=>active()&&!c.busy&&!c.cam&&volume>0&&voiceEnabled;
    const ambientLevel=()=>clamp(volume/100*(c.cam ? .16 : .35)*((voiceStatus==='playing'||voiceStatus==='starting') ? .4 : 1));
    function levels(){
      for(const item of [current,old,pending])if(item)item.media.volume=clamp(ambientLevel()*item.mix);
      if(voice)voice.volume=clamp(volume/100*.74);
    }
    function dispose(media){if(!media)return;media.pause();media.removeAttribute('src');media.load();}
    function drop(item){if(item)dispose(item.media);}
    function stopFade(){if(fade)cancelAnimationFrame(fade);fade=0;drop(old);old=null;if(current)current.mix=1;levels();}
    function stopAmbience(){
      ambientToken++;stopFade();drop(current);drop(pending);current=null;pending=null;
    }
    function updateAmbientStatus(next){ambientStatus=next;emit();}
    function changeZone(){
      if(!enabled||!active()||volume===0)return;
      const key=zone(c);
      if(current?.key===key){
        if(pending){ambientToken++;drop(pending);pending=null;}
        levels();updateAmbientStatus('audioOn');return;
      }
      if(pending?.key===key)return;
      const token=++ambientToken;drop(pending);pending=null;
      const media=new Audio(),item={key,media,mix:0};pending=item;media.preload='auto';media.loop=true;media.volume=0;media.src=base+tracks[key];
      function fail(){
        if(token!==ambientToken||pending!==item&&current!==item)return;
        if(pending===item){drop(item);pending=null;}
        if(current===item){stopFade();drop(item);current=null;}
        // Keep a viable previous zone instead of interrupting playback.
        if(!current){enabled=false;updateAmbientStatus('audioError');}else{levels();updateAmbientStatus('audioOn');}
      }
      media.addEventListener('error',fail);
      if(!current)updateAmbientStatus('audioLoading');
      try{Promise.resolve(media.play()).then(()=>{
        if(token!==ambientToken||pending!==item||!active()||!enabled||volume===0){drop(item);if(pending===item)pending=null;return;}
        stopFade();old=current;current=item;pending=null;item.mix=old&&options.motion?0:1;
        if(item.mix===1){drop(old);old=null;levels();}else{
          const start=performance.now();
          function step(now){if(current!==item){fade=0;return;}const p=Math.min(1,(now-start)/650);item.mix=p;if(old)old.mix=1-p;levels();if(p<1)fade=requestAnimationFrame(step);else{fade=0;drop(old);old=null;}}
          fade=requestAnimationFrame(step);levels();
        }
        updateAmbientStatus('audioOn');
      }).catch(fail);}catch(error){fail();}
    }
    function stopVoice(next='off'){
      voiceToken++;const previous=voice;voice=null;dispose(previous);cue=null;voiceStatus=next;levels();emit();
    }
    function announce(){
      if(!canSpeak())return;
      const key=stationCue(c.location);if(!['dock','hall','workshop','signal','gallery','vault','lift'].includes(key))return;
      stopVoice('ready');const token=++voiceToken,media=new Audio();voice=media;cue=key;lastArrival=c.location;
      media.preload='auto';media.src=base+'h17-pa-'+key+'.mp3';media.volume=clamp(volume/100*.74);
      const fail=()=>{if(token===voiceToken){voiceEnabled=false;stopVoice('error');}};
      media.addEventListener('ended',()=>{if(token===voiceToken)stopVoice('ready');});media.addEventListener('error',fail);
      voiceStatus='starting';levels();emit();
      try{Promise.resolve(media.play()).then(()=>{if(token!==voiceToken||!canSpeak()){dispose(media);return;}voiceStatus='playing';levels();emit();}).catch(fail);}catch(error){fail();}
    }
    function toggleAmbience(){
      if(!active())return;
      if(enabled){enabled=false;stopAmbience();updateAmbientStatus('audioOff');return;}
      if(volume===0){updateAmbientStatus('audioZero');return;}
      enabled=true;changeZone();
    }
    function togglePA(){
      if(!active())return;
      if(voiceEnabled){voiceEnabled=false;lastArrival=null;stopVoice();return;}
      if(volume===0){stopVoice('muted');return;}
      voiceEnabled=true;lastArrival=null;voiceStatus='ready';emit();if(canSpeak())announce();
    }
    function setContext(next){
      const previous=c;c=next;
      if(!active()){if(enabled||voiceEnabled||current||pending||voice)stopAll();return;}
      if(!previous.visible||previous.location!==c.location||previous.cam!==c.cam){if(enabled)changeZone();}
      if(c.busy||c.cam){
        if(!previous.busy&&!previous.cam){if(voiceEnabled)stopVoice('ready');lastArrival=null;}
        return;
      }
      if(canSpeak()&&lastArrival!==c.location)announce();
    }
    function setVolume(value){
      const next=Number(value);if(!Number.isFinite(next))return;
      const wasMuted=volume===0;volume=Math.max(0,Math.min(100,next));
      if(volume===0){stopAmbience();if(enabled||ambientStatus==='audioLoading')updateAmbientStatus('audioZero');if(voiceEnabled){lastArrival=null;stopVoice('muted');}}
      else if(wasMuted){if(enabled&&active())changeZone();else if(ambientStatus==='audioZero')updateAmbientStatus('audioOff');if(voiceEnabled&&canSpeak())announce();else if(voiceStatus==='muted')stopVoice(voiceEnabled?'ready':'off');}
      levels();
    }
    function stopAll(){enabled=false;voiceEnabled=false;lastArrival=null;stopAmbience();ambientStatus='audioOff';stopVoice();}
    return {setContext,setVolume,stopAll,toggleAmbience,togglePA,getState:state};
  }
  window.SectorHFieldAudio={create};
})();
