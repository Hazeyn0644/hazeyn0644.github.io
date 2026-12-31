/* BM9 — shared scene slate and master audio level; no extra navigation. */
(function(){
  'use strict';
  const words={
    tr:{transit:'Personel ulaşımı',terminal:'Araştırma arşivi',incident:'Kontrol odası',explore:'Saha keşfi',os:'Araştırma iş istasyonu',final:'Son aktarım',volume:'Tesis ses seviyesi',mute:'Sessize al',unmute:'Sesi geri aç'},
    en:{transit:'Personnel transit',terminal:'Research archive',incident:'Control room',explore:'Field survey',os:'Research workstation',final:'Last transmission',volume:'Facility volume',mute:'Mute',unmute:'Restore volume'},
    ja:{transit:'職員輸送',terminal:'研究アーカイブ',incident:'制御室',explore:'現地調査',os:'研究端末',final:'最後の通信',volume:'施設の音量',mute:'ミュート',unmute:'音量を戻す'}
  };
  const codes={transit:'H-17 / TRANSIT',terminal:'H-17 / ARCHIVE',incident:'H-17 / CONTROL',explore:'H-17 / FIELD',os:'WS-017 / H/OS',final:'TX-98 / RELAY'};
  function create(options){
    const $=id=>document.getElementById(id),bar=$('director-strip'),cut=$('director-cut'),slider=$('sector-audio-volume'),mute=$('director-mute');
    let lang=options.lang,chapter='transit',volume=55,previous=55,timer=0;
    const t=k=>(words[lang]||words.tr)[k];
    function render(){
      $('director-chapter').textContent=t(chapter);$('director-code').textContent=codes[chapter];
      $('director-cut-name').textContent=t(chapter);$('director-cut-code').textContent=codes[chapter];
      $('director-volume-label').textContent=t('volume');mute.textContent=t(volume===0?'unmute':'mute');mute.setAttribute('aria-pressed',String(volume===0));
    }
    function setVolume(v){volume=v;if(v>0)previous=v;render();}
    function enter(phase){
      const next=phase==='ready'||phase==='running'?'transit':phase;
      if(!Object.prototype.hasOwnProperty.call(codes,next)||next===chapter)return;
      chapter=next;render();clearTimeout(timer);cut.classList.remove('is-cut');
      if(!options.motion||document.hidden)return;
      void cut.offsetWidth;cut.classList.add('is-cut');timer=setTimeout(()=>cut.classList.remove('is-cut'),680);
    }
    slider.addEventListener('input',()=>options.onVolume(Number(slider.value)));
    mute.addEventListener('click',()=>options.onVolume(volume===0?previous:0));
    bar.hidden=false;render();
    return {enter,setVolume,translate(next){lang=next;render();}};
  }
  window.SectorHDirector={create};
})();
