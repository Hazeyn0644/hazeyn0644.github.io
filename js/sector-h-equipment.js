/* BM13 — original, entirely local training instruments (no device or microphone access). */
(function(){
  'use strict';
  const DEVICES=['relay','scope','tape'];
  const locations={hall:'relay',workshop:'scope',signal:'tape'};
  const CODES={relay:'M-04 / TEST BENCH',scope:'P-06 / OSC-17',tape:'S-09 / REC-17'};
  const tapes={
    a:{id:'T-17A',hz:3,amp:2,offset:.5},
    b:{id:'T-17B',hz:4,amp:1.5,offset:0},
    c:{id:'T-17C',hz:2,amp:3,offset:-.5}
  };
  const W={
    tr:{
      equipment:'Araştırma ekipmanı',open:'Cihazı aç',close:'Cihazı kapat',optional:'Yerel eğitim simülasyonu · İsteğe bağlı',done:'ONAYLANDI',ready:'BEKLEMEDE',
      relay:'Soğutma test konsolu',scope:'Osiloskop OSC-17',tape:'Manyetik bant kayıt cihazı',
      relayDesc:'İki sanal test fanını dengele. Referans: A %60, B %40. Tesisin gerçek durumunu değiştirmez.',
      scopeDesc:'Kesikli referans dalgasıyla örnek sinyali eşleştir. Frekans 3 Hz, genlik 2 V, DC ofset +0,5 V.',
      tapeDesc:'REF-17 örneğini arşivden bul: 3 Hz / 2 V / +0,5 V. 00:06 işaretinde durdur, salt okunur örneği yakala ve doğrula.',
      fanA:'Test fanı A',fanB:'Test fanı B',airflow:'Toplam test akışı',balance:'A − B farkı',relayTarget:'Hedef: 100 / +20',frequency:'Frekans',amplitude:'Genlik',offset:'DC ofset',trace:'Canlı iz',reference:'Referans',freeze:'Taramayı durdur',resume:'Taramayı sürdür',verify:'Doğrula',defaults:'Kontrolleri sıfırla',
      tapeSelect:'Bant seç',tapeA:'T-17A · Vardiya örneği',tapeB:'T-17B · Karşılaştırma',tapeC:'T-17C · Yankı',play:'Oynat',pause:'Duraklat',rewind:'Başa sar',back2:'−2 sn',forward2:'+2 sn',capture:'Örneği yakala',seek:'Bant konumu',marker:'Referans işareti: 00:06',captureEmpty:'Henüz örnek yakalanmadı.',captured:'Yakalanan örnek',transportReady:'DURDU',transportPlay:'OYNUYOR',transportEnd:'BANT SONU',
      idle:'Testi tamamlamak için kontrolleri kullan.',relayBad:'Akış dengesi referansla eşleşmiyor.',relayGood:'Test dengesi doğrulandı. M-04 kayıt mührü eklendi.',
      scopeBad:'Dalga referansla eşleşmiyor. Üç ayarı yeniden kontrol et.',scopeGood:'Referans dalgası doğrulandı. P-06 kayıt mührü eklendi.',
      tapeNoSample:'Önce durdurulmuş bir banttan örnek yakala.',tapeBad:'Yakalanan bant veya işaret REF-17 ile eşleşmiyor.',tapeGood:'REF-17 örneği doğrulandı. S-09 kayıt mührü eklendi.',sampleOK:'Örnek yerel tamponda. Şimdi doğrula.',tapeStopFirst:'Örnek yakalamadan önce transportu durdur.',
      journal:'Ekipman testleri',journalHint:'Üç isteğe bağlı cihaz testi. Ana görevler ve final koşulları değişmez.',complete:'Üç cihaz testi tamamlandı. H-17 ekipman kaydı korundu.',canvasRelay:'İki sanal fanın test akış göstergesi',canvasScope:'Referans ve ayarlanabilir dalga izleri',canvasTape:'Seçili bandın simüle edilen sinyal izi'
    },
    en:{
      equipment:'Research equipment',open:'Open instrument',close:'Close instrument',optional:'Local training simulation · Optional',done:'VERIFIED',ready:'STANDBY',
      relay:'Cooling test console',scope:'Oscilloscope OSC-17',tape:'Magnetic tape recorder',
      relayDesc:'Balance two virtual test fans. Reference: A 60%, B 40%. This does not change the facility condition.',
      scopeDesc:'Match the sample trace to the dashed reference: 3 Hz frequency, 2 V amplitude, +0.5 V DC offset.',
      tapeDesc:'Find the REF-17 sample: 3 Hz / 2 V / +0.5 V. Stop at 00:06, capture a read-only sample and verify it.',
      fanA:'Test fan A',fanB:'Test fan B',airflow:'Total test flow',balance:'A − B difference',relayTarget:'Target: 100 / +20',frequency:'Frequency',amplitude:'Amplitude',offset:'DC offset',trace:'Live trace',reference:'Reference',freeze:'Hold sweep',resume:'Resume sweep',verify:'Verify',defaults:'Reset controls',
      tapeSelect:'Select tape',tapeA:'T-17A · Shift sample',tapeB:'T-17B · Comparison',tapeC:'T-17C · Echo',play:'Play',pause:'Pause',rewind:'Rewind',back2:'−2 sec',forward2:'+2 sec',capture:'Capture sample',seek:'Tape position',marker:'Reference marker: 00:06',captureEmpty:'No sample captured yet.',captured:'Captured sample',transportReady:'STOPPED',transportPlay:'PLAYING',transportEnd:'END OF TAPE',
      idle:'Use the controls to complete the test.',relayBad:'The flow balance does not match the reference.',relayGood:'Test balance verified. M-04 record seal added.',
      scopeBad:'The waveform does not match. Check all three settings.',scopeGood:'Reference waveform verified. P-06 record seal added.',
      tapeNoSample:'Capture a sample from a stopped tape first.',tapeBad:'The captured tape or marker does not match REF-17.',tapeGood:'REF-17 sample verified. S-09 record seal added.',sampleOK:'Sample in the local buffer. Verify it now.',tapeStopFirst:'Stop the transport before capturing a sample.',
      journal:'Equipment tests',journalHint:'Three optional instrument tests. Main tasks and finale requirements are unchanged.',complete:'All three tests complete. H-17 equipment record preserved.',canvasRelay:'Test flow indicators for two virtual fans',canvasScope:'Reference and adjustable waveforms',canvasTape:'Simulated signal trace of the selected tape'
    },
    ja:{
      equipment:'研究装置',open:'装置を開く',close:'装置を閉じる',optional:'ローカル訓練シミュレーション・任意',done:'検証済み',ready:'待機中',
      relay:'冷却試験コンソール',scope:'オシロスコープ OSC-17',tape:'磁気テープ記録装置',
      relayDesc:'二つの仮想試験ファンを調整します。基準：A 60%、B 40%。施設の状態は変わりません。',
      scopeDesc:'破線の基準波形に合わせます。周波数 3 Hz、振幅 2 V、DCオフセット +0.5 V。',
      tapeDesc:'REF-17のサンプルを探します：3 Hz / 2 V / +0.5 V。00:06で停止し、読み取り専用サンプルを取得して検証します。',
      fanA:'試験ファン A',fanB:'試験ファン B',airflow:'総試験流量',balance:'A − B の差',relayTarget:'目標：100 / +20',frequency:'周波数',amplitude:'振幅',offset:'DCオフセット',trace:'ライブ波形',reference:'基準波形',freeze:'掃引を停止',resume:'掃引を再開',verify:'検証',defaults:'操作を初期化',
      tapeSelect:'テープ選択',tapeA:'T-17A・勤務サンプル',tapeB:'T-17B・比較',tapeC:'T-17C・残響',play:'再生',pause:'一時停止',rewind:'巻き戻し',back2:'−2 秒',forward2:'+2 秒',capture:'サンプル取得',seek:'テープ位置',marker:'基準マーカー：00:06',captureEmpty:'まだサンプルがありません。',captured:'取得済みサンプル',transportReady:'停止中',transportPlay:'再生中',transportEnd:'テープ終端',
      idle:'操作して試験を完了してください。',relayBad:'流量バランスが基準に一致しません。',relayGood:'試験バランスを検証しました。M-04の記録印を追加しました。',
      scopeBad:'波形が一致しません。三つの設定を確認してください。',scopeGood:'基準波形を検証しました。P-06の記録印を追加しました。',
      tapeNoSample:'停止中のテープからサンプルを取得してください。',tapeBad:'取得したテープまたはマーカーがREF-17と一致しません。',tapeGood:'REF-17を検証しました。S-09の記録印を追加しました。',sampleOK:'ローカルバッファに取得しました。検証してください。',tapeStopFirst:'サンプル取得前に停止してください。',
      journal:'装置試験',journalHint:'任意の装置試験が三つあります。主タスクと最終条件は変わりません。',complete:'三つの装置試験が完了しました。H-17の装置記録を保存しました。',canvasRelay:'二つの仮想試験ファンの流量表示',canvasScope:'基準と調整可能な波形',canvasTape:'選択したテープの模擬信号波形'
    }
  };
  const limit=(n,min,max)=>Math.max(min,Math.min(max,n));
  const signed=n=>(n>0?'+':'')+Number(n).toFixed(1);
  const stamp=n=>'00:'+Number(n).toFixed(1).padStart(4,'0');
  function create(options){
    const $=id=>document.getElementById(id),all=q=>Array.from(document.querySelectorAll(q));
    const wrapper=$('equipment-panel'),slot=$('equipment-launch'),button=$('equipment-open');
    let lang=options.lang,device=null,opened=false,raf=0,last=0,paintAt=0,elapsed=0;
    let fans=[30,30],scope={hz:1,amp:1,offset:0},held=false,tape='b',position=0,playing=false,captured=null;
    const feedback={relay:'idle',scope:'idle',tape:'idle'};
    const t=k=>W[lang]?.[k]||W.tr[k]||k,set=(id,k)=>{$(id).textContent=t(k);};
    const contexts={};
    function context(name){
      if(Object.hasOwn(contexts,name))return contexts[name];
      try{contexts[name]=$('eq-'+name+'-canvas').getContext('2d');}catch(error){contexts[name]=null;}
      return contexts[name];
    }
    function grid(ctx,name){
      const {width:w,height:h}=ctx.canvas;ctx.fillStyle='#081811';ctx.fillRect(0,0,w,h);
      ctx.strokeStyle='#294834';ctx.lineWidth=1;ctx.beginPath();
      for(let x=18;x<w;x+=28){ctx.moveTo(x,12);ctx.lineTo(x,h-12);}
      for(let y=12;y<h;y+=24){ctx.moveTo(12,y);ctx.lineTo(w-12,y);}
      ctx.stroke();ctx.strokeStyle='#527855';ctx.strokeRect(12.5,12.5,w-25,h-25);
      if(name!=='relay'){ctx.beginPath();ctx.moveTo(12,h/2);ctx.lineTo(w-12,h/2);ctx.stroke();}
    }
    function wave(ctx,v,color,dash=[],span=1){
      const w=ctx.canvas.width,h=ctx.canvas.height;
      ctx.strokeStyle=color;ctx.lineWidth=2.5;ctx.setLineDash(dash);ctx.beginPath();
      for(let x=16;x<w-15;x+=1){const p=(x-16)/(w-32),y=h*.5-(v.offset+v.amp*Math.sin(p*Math.PI*2*v.hz*span))*h/10;if(x===16)ctx.moveTo(x,y);else ctx.lineTo(x,y);}
      ctx.stroke();ctx.setLineDash([]);
    }
    function paint(){
      if(!opened||!device)return;
      const ctx=context(device);if(!ctx)return;const w=ctx.canvas.width,h=ctx.canvas.height;grid(ctx,device);
      if(device==='relay'){
        fans.forEach((v,i)=>{
          const cx=w*(i===0?.26:.74),cy=h*.40,r=40;
          ctx.save();ctx.translate(cx,cy);ctx.rotate(options.motion?elapsed*.0014*(i?-1:1)*v/60:0);
          ctx.strokeStyle='#6b9360';ctx.lineWidth=3;ctx.beginPath();ctx.arc(0,0,r+6,0,Math.PI*2);ctx.stroke();
          for(let k=0;k<5;k++){ctx.rotate(Math.PI*2/5);ctx.fillStyle='#93ba80';ctx.beginPath();ctx.moveTo(4,0);ctx.lineTo(31,-17);ctx.lineTo(39,0);ctx.lineTo(8,12);ctx.closePath();ctx.fill();}
          ctx.fillStyle='#b5d19b';ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();ctx.restore();
          ctx.fillStyle='#253e2b';ctx.fillRect(cx-83,h-51,166,15);ctx.fillStyle=v===(i?40:60)?'#a9d47f':'#d4aa68';ctx.fillRect(cx-83,h-51,166*v/100,15);
          ctx.fillStyle='#d8ebba';ctx.font='bold 15px monospace';ctx.textAlign='center';ctx.fillText((i?'B':'A')+' / '+v+'%',cx,h-16);
        });
      }else{
        if(device==='scope'){wave(ctx,{hz:3,amp:2,offset:.5},'#e0b470',[6,6]);wave(ctx,scope,'#b1e98a');
          if(!held&&options.motion){const x=16+(w-32)*((elapsed*.0004)%1);ctx.fillStyle='#a8e88755';ctx.fillRect(x,13,2,h-26);}
        }else{wave(ctx,tapes[tape],'#a7dfbd',[],12);const marker=16+(w-32)*.5,x=16+(w-32)*position/12;
          ctx.fillStyle='#e7b469';ctx.fillRect(marker-1,13,2,h-26);ctx.fillStyle='#cfece1';ctx.fillRect(x,13,2,h-26);
          ctx.font='12px monospace';ctx.textAlign='left';ctx.fillText('REF',marker+5,26);
        }
      }
    }
    function stop(){playing=false;if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    function sceneChanged(){options.onChange?.();}
    function tick(now){
      raf=0;if(!opened||document.hidden)return;
      const dt=last?Math.min(.1,(now-last)/1000):0;last=now;elapsed+=dt*1000;
      const wasPlaying=playing;
      if(device==='tape'&&playing){position=limit(position+dt,0,12);if(position>=12)playing=false;}
      if(now-paintAt>=(options.motion?50:220)||(wasPlaying&&!playing)){paintAt=now;if(device==='tape')renderTape();paint();if(device==='tape'&&wasPlaying&&!options.motion)sceneChanged();}
      schedule();
    }
    function schedule(){
      if(!opened||document.hidden||raf)return;
      if((device==='relay'&&options.motion)||(device==='scope'&&options.motion&&!held)||(device==='tape'&&playing))raf=requestAnimationFrame(tick);else last=0;
    }
    function refresh(){paint();sceneChanged();schedule();}
    function setFeedback(key,msg){feedback[key]=msg;set('eq-'+key+'-feedback',msg);}
    function completed(key){return options.getCompleted().includes(key);}
    function verify(key){
      if(!opened||device!==key)return;
      let ok=false,msg='idle';
      if(key==='relay'){ok=fans[0]===60&&fans[1]===40;msg=ok?'relayGood':'relayBad';}
      if(key==='scope'){ok=scope.hz===3&&scope.amp===2&&scope.offset===.5;msg=ok?'scopeGood':'scopeBad';}
      if(key==='tape'){if(!captured){setFeedback(key,'tapeNoSample');return;}ok=captured.tape==='a'&&Math.abs(captured.position-6)<=.25;msg=ok?'tapeGood':'tapeBad';}
      if(ok)options.complete(key);
      setFeedback(key,msg);renderJournal();renderBadge();refresh();
    }
    function renderJournal(){
      $('equipment-count').textContent=options.getCompleted().length+' / 3';
      $('equipment-complete').hidden=options.getCompleted().length!==3;
      all('[data-eq-result]').forEach(el=>{const ok=completed(el.dataset.eqResult);el.dataset.verified=String(ok);el.querySelector('strong').textContent=t(ok?'done':'ready');});
    }
    function renderBadge(){
      if(!device)return;
      $('equipment-code').textContent=CODES[device];set('equipment-title',device);
      $('equipment-status').textContent=t(completed(device)?'done':'ready');$('equipment-status').dataset.verified=String(completed(device));
      $('equipment-open').textContent=t(opened?'close':'open');$('equipment-open').setAttribute('aria-expanded',String(opened));
    }
    function renderRelay(){
      for(let i=0;i<2;i++){const id=i?'b':'a';$('eq-fan-'+id).value=fans[i];$('eq-fan-'+id+'-value').textContent=fans[i]+'%';}
      $('eq-flow').textContent=String(fans[0]+fans[1]);$('eq-balance').textContent=(fans[0]>fans[1]?'+':'')+String(fans[0]-fans[1]);
    }
    function renderScope(){
      for(const [id,key,unit] of [['hz','hz',' Hz'],['amp','amp',' V'],['offset','offset',' V']]){
        $('eq-'+id).value=scope[key];$('eq-'+id+'-value').textContent=(id==='offset'?signed(scope[key]):Number(scope[key]).toFixed(1))+unit;
      }
      $('eq-hold').hidden=!options.motion;set('eq-hold',held?'resume':'freeze');$('eq-hold').setAttribute('aria-pressed',String(held));
    }
    function renderTape(){
      const v=tapes[tape];$('eq-tape-select').value=tape;
      $('eq-position').value=position;$('eq-time').textContent=stamp(position)+' / 00:12';
      $('eq-tape-metadata').textContent=v.id+' / '+v.hz+' Hz · '+v.amp.toFixed(1)+' V · '+signed(v.offset)+' V';
      set('eq-transport-state',playing?'transportPlay':position>=12?'transportEnd':'transportReady');set('eq-play',playing?'pause':'play');
      $('eq-play').setAttribute('aria-pressed',String(playing));$('eq-capture').disabled=playing;
      $('eq-sample').textContent=captured?t('captured')+' · '+tapes[captured.tape].id+' / '+stamp(captured.position):t('captureEmpty');
    }
    function translate(next){
      lang=Object.hasOwn(W,next)?next:'tr';
      all('[data-eq-text]').forEach(el=>{el.textContent=t(el.dataset.eqText);});
      for(const k of DEVICES){set('eq-'+k+'-feedback',feedback[k]);$('eq-'+k+'-canvas').setAttribute('aria-label',t('canvas'+k[0].toUpperCase()+k.slice(1)));}
      renderBadge();renderJournal();renderRelay();renderScope();renderTape();paint();
    }
    function showPanel(value,focus=false){
      opened=value&&!!device;
      wrapper.hidden=!opened;slot.hidden=opened||!device;all('[data-eq-device]').forEach(el=>{el.hidden=!opened||el.dataset.eqDevice!==device;});
      if(!opened){stop();renderTape();}renderBadge();
      if(opened){last=0;refresh();if(focus){$('equipment-title').focus({preventScroll:true});wrapper.scrollIntoView({block:'nearest',behavior:'instant'});}}
    }
    function setContext(k,available,nextLang){
      const next=available&&Object.hasOwn(locations,k)?locations[k]:null;
      if(next!==device){showPanel(false);device=next;slot.hidden=!next;renderBadge();}
      if(nextLang!==lang)translate(nextLang);
      renderJournal();renderBadge();
    }
    function seek(value){playing=false;position=limit(value,0,12);renderTape();refresh();}
    button.addEventListener('click',()=>{if(device){const next=!opened;showPanel(next,next);if(!next)button.focus({preventScroll:true});}});
    $('equipment-close').addEventListener('click',()=>{showPanel(false);button.focus({preventScroll:true});});
    for(const [i,id] of [[0,'a'],[1,'b']])$('eq-fan-'+id).addEventListener('input',e=>{fans[i]=Number(e.target.value);renderRelay();setFeedback('relay','idle');refresh();});
    for(const id of ['hz','amp','offset'])$('eq-'+id).addEventListener('input',e=>{scope[id]=Number(e.target.value);renderScope();setFeedback('scope','idle');refresh();});
    $('eq-hold').addEventListener('click',()=>{held=!held;renderScope();refresh();});
    $('eq-tape-select').addEventListener('change',e=>{if(!Object.hasOwn(tapes,e.target.value))return;tape=e.target.value;playing=false;position=0;captured=null;setFeedback('tape','idle');renderTape();refresh();});
    $('eq-position').addEventListener('input',e=>seek(Number(e.target.value)));
    $('eq-back').addEventListener('click',()=>seek(position-2));$('eq-forward').addEventListener('click',()=>seek(position+2));$('eq-rewind').addEventListener('click',()=>seek(0));
    $('eq-play').addEventListener('click',()=>{if(playing)playing=false;else{if(position>=12)position=0;playing=true;last=0;}renderTape();refresh();});
    $('eq-capture').addEventListener('click',()=>{if(playing){setFeedback('tape','tapeStopFirst');return;}captured={tape,position};setFeedback('tape','sampleOK');renderTape();refresh();});
    for(const k of DEVICES)$('eq-'+k+'-verify').addEventListener('click',()=>verify(k));
    $('eq-relay-reset').addEventListener('click',()=>{fans=[30,30];setFeedback('relay','idle');renderRelay();refresh();});
    $('eq-scope-reset').addEventListener('click',()=>{scope={hz:1,amp:1,offset:0};held=false;setFeedback('scope','idle');renderScope();refresh();});
    $('eq-tape-reset').addEventListener('click',()=>{captured=null;tape='b';position=0;playing=false;setFeedback('tape','idle');renderTape();refresh();});
    document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();renderTape();}else refresh();});
    window.addEventListener('pagehide',stop);window.addEventListener('pageshow',()=>{renderTape();refresh();});
    translate(lang);
    return {setContext,hide:()=>{showPanel(false);device=null;slot.hidden=true;},reset:()=>{showPanel(false);fans=[30,30];scope={hz:1,amp:1,offset:0};held=false;tape='b';position=0;captured=null;for(const k of DEVICES)feedback[k]='idle';translate(lang);},getScene:()=>({scope:[scope.hz,scope.amp,scope.offset],tapePosition:options.motion?position:0,tapeActive:device==='tape'})};
  }
  window.SectorHEquipment={create,DEVICES};
})();
