/* Sector H BM3 — isolated, optional transit soundtrack.
   The portal's background music and preferences are not modified. */
(function () {
  'use strict';
  var KEY='hazeyn-sector-h-audio', SOURCE='assets/audio/sector-h/h17-transit.mp3';
  function create(onState){
    var enabled=false,volume=55,audio=null,active=false,failed=false,request=0,position=0;
    var status='off';
    try{
      var saved=JSON.parse(localStorage.getItem(KEY));
      if(saved&&typeof saved==='object'){
        enabled=saved.enabled===true;
        if(typeof saved.volume==='number'&&Number.isFinite(saved.volume))volume=Math.max(0,Math.min(100,Math.round(saved.volume)));
      }
    }catch(error){/* optional persistence */}
    function update(next){
      status=next;onState({enabled:enabled,volume:volume,status:status});
    }
    function save(){try{localStorage.setItem(KEY,JSON.stringify({enabled:enabled,volume:volume}));}catch(error){/* session only */}}
    function seek(time){
      if(!audio)return;
      try{audio.currentTime=Math.max(0,Math.min(time,Number.isFinite(audio.duration)?audio.duration:19));}catch(error){/* metadata not yet available */}
    }
    function ensure(){
      if(audio)return;
      audio=new Audio();
      var media=audio;
      media.preload='none';media.volume=volume/100;
      media.addEventListener('loadedmetadata',function(){if(audio===media&&active&&enabled)seek(position);});
      media.addEventListener('error',function(){if(audio===media){failed=true;update(enabled?'unavailable':'off');}});
      audio.src=SOURCE;
    }
    function play(time){
      position=time;
      if(!active||!enabled||volume===0||failed||document.hidden)return;
      if(time>=18.95)return;
      ensure();seek(time);
      var token=++request;
      update('starting');
      try{
        Promise.resolve(audio.play()).then(function(){
          if(token!==request)return;
          if(!active||!enabled||volume===0||document.hidden){audio.pause();return;}
          update('playing');
        }).catch(function(){
          if(token===request&&!failed)update('blocked');
        });
      }catch(error){if(token===request)update('blocked');}
    }
    function pause(next){
      request++;
      if(audio)audio.pause();
      update(failed&&enabled?'unavailable':next);
    }
    function start(time){
      active=true;position=time;
      if(enabled&&volume>0)play(time);else update(enabled?'quiet':'off');
    }
    function stop(){
      active=false;position=0;
      pause(enabled?(volume===0?'quiet':'ready'):'off');
      seek(0);
    }
    function toggle(time){
      enabled=!enabled;save();
      if(!enabled){pause('off');return;}
      if(failed){
        var old=audio;audio=null;failed=false;
        if(old){old.removeAttribute('src');old.load();}
      }
      if(active&&volume>0)play(time);else update(volume===0?'quiet':'ready');
    }
    function setVolume(value,time){
      var next=Number(value);
      if(!Number.isFinite(next))return;
      var wasSilent=volume===0;
      volume=Math.max(0,Math.min(100,Math.round(next)));save();
      if(audio)audio.volume=volume/100;
      if(!enabled)update('off');
      else if(volume===0)pause('quiet');
      else if(wasSilent&&active)play(time);
      else if(!active)update('ready');
      else update(status);
    }
    function sync(time){
      position=time;
      if(!active||!enabled||!audio||audio.paused||audio.seeking||document.hidden)return;
      // The visual route is the source of truth. Avoid constant tiny seeks.
      if(Math.abs(audio.currentTime-time)>.35)seek(time);
    }
    function suspend(){if(active)pause(enabled?(volume===0?'quiet':'ready'):'off');}
    function resume(time){if(active&&enabled&&volume>0)play(time);}
    return {start:start,stop:stop,toggle:toggle,setVolume:setVolume,sync:sync,suspend:suspend,resume:resume,report:function(){update(enabled?(volume===0?'quiet':'ready'):'off');}};
  }
  window.SectorHAudio={create:create};
})();
