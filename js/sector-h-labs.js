/* Sector H BM4 — original virtual research trainers. No device access. */
(function(){
  'use strict';
  var WORDS={
    tr:{
      mission:'ARAŞTIRMA GÖREVLERİ',bootShort:'Önyükleme',hardwareShort:'Teşhis',archiveShort:'Arşiv',experimentShort:'Deney',reference:'KALİBRASYON PARÇALARI',allComplete:'Araştırma turu tamamlandı. H-017 kaydı onaylandı.',resetProgress:'Görev kaydını sıfırla',resetConfirm:'Dört görev kaydı silinsin mi? Diğer tercihler değişmeyecek.',yes:'Evet',no:'Vazgeç',done:'OK',standby:'BEKLEMEDE',active:'İŞLEMDE',complete:'TAMAMLANDI',error:'KONTROL ET',retry:'Yeniden başlat',
      bootTitle:'Sistem Önyükleme Tezgâhı',bootChain:'BAŞLATMA ZİNCİRİ',bootInstruction:'Kurgusal PC’yi doğru sırayla başlat: donanım denetiminden kullanıcı oturumuna kadar.',bootPost:'Donanım denetimi',bootLoader:'Önyükleyici',bootKernel:'Çekirdek',bootSession:'Kullanıcı oturumu',bootReady:'Sistemin ilk adımını seç.',bootNext:'Aşama tamam. Sıradaki adımı seç.',bootWrong:'Bu aşama henüz çalıştırılamaz. Önceki bileşenin ne olduğunu düşün.',bootDone:'Sanal sistem başarıyla açıldı. Referans A = 6 kaydedildi.',
      hardwareTitle:'Donanım Teşhis İstasyonu',testBench:'TEST SONUÇLARI',hardwareInstruction:'Sanal cihazda açılış hatası var. Üç bileşeni ayrı ayrı test et, ardından arızalı bileşeni seç.',test:'testi',faultQuestion:'Arızalı bileşeni belirle',hardwareReady:'Testleri başlat. Bu işlem gerçek cihazına erişmez.',testNext:'Test kaydedildi. Kalan bileşenleri denetle.',testAll:'Üç test tamamlandı. Hangi bileşen arızalı?',hardwareWrong:'Bu bileşen testi geçti. Hata veren bileşeni seç.',hardwareDone:'Sanal depolama birimi değiştirildi. POST başarılı. Referans B = 3 kaydedildi.',hardwarePass:'GEÇTİ',hardwareFail:'HATA',
      archiveTitle:'Kayıt Kurtarma Konsolu',archiveIndex:'ARŞİV İNDEKSİ',archiveInstruction:'Üç gerçek proje kaydının güncel durumunu eşleştir. Sadece katalog indeksi onarılır; kaynak dosyaları geri getirilmez.',choose:'Durum seç',lost:'Kaynaklar kayıp',postponed:'Ertelendi',cancelled:'İptal edildi',archiveReady:'Kayıtları eşleştir ve doğrula.',verify:'İndeksi doğrula',archiveWrong:'Bazı kayıtlar uyuşmuyor. İşaretlenen alanları düzelt ve yeniden doğrula.',archiveDone:'Katalog indeksi onarıldı. Projelerin gerçek durumları korundu. Referans C = 8 kaydedildi.',
      experimentTitle:'Optik Sinyal Rezonans Deneyi',opticalTrace:'SİNYAL İZİ',stability:'SİNYAL UYUMU',experimentInstruction:'A, B ve C görevlerinden referans değerlerini topla veya kalibrasyon ipucunu aç. Üç sanal kanalı eşleştir, sonra optik taramayı başlat.',channelA:'Frekans',channelB:'Faz',channelC:'Sönüm',experimentReady:'Kalibrasyon bekleniyor. Tam uyumda örnek kaydı oluşturabilirsin.',scanProgress:'Tarama ilerlemesi',scan:'Taramayı başlat',abort:'Durdur',showHint:'Kalibrasyon ipucu',hint:'Referans kanalları:',report:'Sinyal uyumu doğrulandı. Kurgusal optik örneğin kaydı başarıyla oluşturuldu.',virtualOnly:'Tamamen kurgusal, sanal simülasyon. Gerçek deney veya donanım kontrolü değildir.',unstable:'UYUMSUZ',stable:'REFERANS EŞLEŞTİ',experimentWrong:'Tarama başlatılamadı. Üç kanalın referans değerlerini eşleştir.',experimentAligned:'Referans eşleşti. Taramayı başlatabilirsin.',experimentScan:'Sanal optik tarama yürütülüyor…',experimentAbort:'Tarama durduruldu. Kalibrasyonu değiştir veya tekrar başlat.',experimentDone:'R-17 örnek kaydı oluşturuldu. Deney tamamlandı.'
    },
    en:{
      mission:'RESEARCH TASKS',bootShort:'Boot',hardwareShort:'Diagnostics',archiveShort:'Archive',experimentShort:'Experiment',reference:'CALIBRATION REFERENCES',allComplete:'Research tour complete. H-017 record approved.',resetProgress:'Reset task record',resetConfirm:'Clear all four task records? Other preferences remain unchanged.',yes:'Yes',no:'Cancel',done:'OK',standby:'STANDBY',active:'IN PROGRESS',complete:'COMPLETE',error:'CHECK',retry:'Restart',
      bootTitle:'System Boot Trainer',bootChain:'STARTUP CHAIN',bootInstruction:'Boot the fictional PC in the correct order, from hardware checks to the user session.',bootPost:'Hardware check',bootLoader:'Bootloader',bootKernel:'Kernel',bootSession:'User session',bootReady:'Select the first startup stage.',bootNext:'Stage complete. Select the next one.',bootWrong:'This stage cannot start yet. Consider which component comes before it.',bootDone:'Virtual system booted successfully. Reference A = 6 recorded.',
      hardwareTitle:'Hardware Diagnostic Station',testBench:'TEST RESULTS',hardwareInstruction:'The virtual device has a startup fault. Test all three components, then identify the faulty one.',test:'test',faultQuestion:'Identify the faulty component',hardwareReady:'Start the tests. This does not access your real device.',testNext:'Test recorded. Check the remaining components.',testAll:'Three tests complete. Which component is faulty?',hardwareWrong:'This component passed. Select the component that returned an error.',hardwareDone:'Virtual storage replaced. POST successful. Reference B = 3 recorded.',hardwarePass:'PASS',hardwareFail:'FAIL',
      archiveTitle:'Record Recovery Console',archiveIndex:'ARCHIVE INDEX',archiveInstruction:'Match the current status of three real projects. Only the catalog index is restored, not source files.',choose:'Select status',lost:'Source files lost',postponed:'Postponed',cancelled:'Cancelled',archiveReady:'Match the records and verify.',verify:'Verify index',archiveWrong:'Some records do not match. Correct the marked fields and verify again.',archiveDone:'Catalog index recovered. Actual project statuses preserved. Reference C = 8 recorded.',
      experimentTitle:'Optical Signal Resonance Experiment',opticalTrace:'SIGNAL TRACE',stability:'SIGNAL MATCH',experimentInstruction:'Collect references from tasks A, B and C, or open the calibration hint. Match the three virtual channels, then start the optical scan.',channelA:'Frequency',channelB:'Phase',channelC:'Damping',experimentReady:'Awaiting calibration. Record a sample at full match.',scanProgress:'Scan progress',scan:'Start scan',abort:'Stop',showHint:'Calibration hint',hint:'Reference channels:',report:'Signal match verified. The fictional optical sample has been recorded.',virtualOnly:'Entirely fictional virtual simulation. Not a real experiment or hardware control.',unstable:'MISMATCH',stable:'REFERENCE MATCH',experimentWrong:'Scan cannot begin. Match all three reference channels.',experimentAligned:'Reference matched. You can start the scan.',experimentScan:'Virtual optical scan in progress…',experimentAbort:'Scan stopped. Adjust calibration or start again.',experimentDone:'R-17 sample record created. Experiment complete.'
    },
    ja:{
      mission:'研究ミッション',bootShort:'起動',hardwareShort:'診断',archiveShort:'アーカイブ',experimentShort:'実験',reference:'校正リファレンス',allComplete:'研究ツアー完了。H-017の記録を承認しました。',resetProgress:'タスク記録をリセット',resetConfirm:'4つのタスク記録を消去しますか？他の設定は変更されません。',yes:'はい',no:'キャンセル',done:'OK',standby:'待機中',active:'実行中',complete:'完了',error:'要確認',retry:'再開始',
      bootTitle:'システム起動トレーナー',bootChain:'起動シーケンス',bootInstruction:'架空のPCを、ハードウェアチェックからユーザーセッションまで正しい順番で起動してください。',bootPost:'ハードウェアチェック',bootLoader:'ブートローダー',bootKernel:'カーネル',bootSession:'ユーザーセッション',bootReady:'最初の起動段階を選択してください。',bootNext:'段階完了。次の段階を選択してください。',bootWrong:'この段階はまだ実行できません。前の段階を考えてください。',bootDone:'仮想システムが起動しました。参照値 A = 6 を記録しました。',
      hardwareTitle:'ハードウェア診断ステーション',testBench:'テスト結果',hardwareInstruction:'仮想デバイスの起動に異常があります。3つの部品をテストし、故障した部品を特定してください。',test:'テスト',faultQuestion:'故障した部品を特定',hardwareReady:'テストを開始してください。実際のデバイスにはアクセスしません。',testNext:'テストを記録しました。残りの部品を確認してください。',testAll:'3つのテスト完了。故障した部品はどれですか？',hardwareWrong:'この部品はテストに合格しています。エラーの出た部品を選択してください。',hardwareDone:'仮想ストレージを交換し、POSTに成功しました。参照値 B = 3 を記録しました。',hardwarePass:'正常',hardwareFail:'異常',
      archiveTitle:'記録復旧コンソール',archiveIndex:'アーカイブ索引',archiveInstruction:'実在する3つのプロジェクトの現在の状態を照合してください。復旧するのは索引だけで、ソースファイルではありません。',choose:'状態を選択',lost:'ソース消失',postponed:'延期',cancelled:'中止',archiveReady:'記録を照合して確認してください。',verify:'索引を確認',archiveWrong:'一部の記録が一致しません。印の付いた項目を修正して再確認してください。',archiveDone:'索引を復旧しました。実際のプロジェクト状態を保持しました。参照値 C = 8 を記録しました。',
      experimentTitle:'光信号共鳴実験',opticalTrace:'信号波形',stability:'信号一致率',experimentInstruction:'A、B、Cのタスクから参照値を集めるか、校正のヒントを開いてください。3つの仮想チャンネルを一致させ、光学スキャンを開始します。',channelA:'周波数',channelB:'位相',channelC:'減衰',experimentReady:'校正待機中。完全に一致するとサンプルを記録できます。',scanProgress:'スキャン進行状況',scan:'スキャン開始',abort:'停止',showHint:'校正のヒント',hint:'参照チャンネル：',report:'信号の一致を確認しました。架空の光学サンプルを記録しました。',virtualOnly:'完全に架空の仮想シミュレーションです。実際の実験やハードウェア制御ではありません。',unstable:'不一致',stable:'参照値と一致',experimentWrong:'スキャンを開始できません。3つの参照チャンネルを一致させてください。',experimentAligned:'参照値と一致しました。スキャンを開始できます。',experimentScan:'仮想光学スキャン実行中…',experimentAbort:'スキャンを停止しました。校正を調整するか再開してください。',experimentDone:'R-17のサンプルを記録しました。実験完了。'
    }
  };
  var KEY='hazeyn-sector-h-research-v1',SECTORS=['a','b','c','x'],BOOT=['post','loader','kernel','session'],BOOT_CODES=['POST','LDR','KRN','USR'],BOOT_KEYS=['bootPost','bootLoader','bootKernel','bootSession'];
  var TARGET={a:6,b:3,c:8},CATALOG={kagurnel:'lost',kagulink:'postponed',repair:'cancelled'};
  function score(v){return Math.max(0,100-5*(Math.abs(v.a-TARGET.a)+Math.abs(v.b-TARGET.b)+Math.abs(v.c-TARGET.c)));}
  function readComplete(){
    try{var raw=JSON.parse(localStorage.getItem(KEY));return new Set(Array.isArray(raw)?raw.filter(function(x){return SECTORS.includes(x);}):[]);}catch(error){return new Set();}
  }
  function create(options){
    var lang=options.lang,motion=options.motion,completed=readComplete(),active=null;
    var aSteps=[],aMessage='bootReady',aMode='standby';
    var bTests=new Set(),bFixed=false,bMessage='hardwareReady',bMode='standby';
    var cMatches={},cVerified=false,cFixed=false,cMessage='archiveReady',cMode='standby';
    var channels={a:2,b:5,c:4},xPhase='idle',xMessage='experimentReady',xMode='standby',scanTime=0,raf=0,last=0,paintAt=0;
    function $(id){return document.getElementById(id);}
    function all(sel){return Array.from(document.querySelectorAll(sel));}
    function t(k){return WORDS[lang][k]||WORDS.tr[k]||k;}
    function label(id,k){$(id).textContent=t(k);}
    function save(){try{localStorage.setItem(KEY,JSON.stringify(Array.from(completed)));}catch(error){/* session only */}}
    function mark(sector){if(!completed.has(sector)){completed.add(sector);save();}renderMission();}
    function state(letter,mode,message){
      var el=$(letter+'-state'),fb=$(letter+'-feedback');
      el.dataset.mode=mode;el.textContent=t(mode);
      fb.dataset.mode=mode;fb.textContent=t(message);
    }
    function renderMission(){
      $('lab-count').textContent=completed.size+' / 4';$('lab-progress').value=completed.size;
      all('[data-lab-mission]').forEach(function(el){
        var done=completed.has(el.dataset.labMission);
        el.dataset.complete=String(done);
        el.querySelector('.lab-mission-result').textContent=done?t('done'):'—';
      });
      all('[data-sector]').forEach(function(btn){btn.dataset.labComplete=String(completed.has(btn.dataset.sector));});
      ['a','b','c'].forEach(function(k){$('lab-ref-'+k).textContent=k.toUpperCase()+': '+(completed.has(k)?TARGET[k]:'—');});
      $('lab-all-complete').hidden=completed.size!==4;
      if(typeof options.onProgress==='function')options.onProgress(completed.size);
    }
    function renderA(){
      all('#a-slots li').forEach(function(li,i){var filled=i<aSteps.length;li.dataset.filled=String(filled);li.querySelector('b').textContent=filled?t(BOOT_KEYS[i]):'—';});
      all('[data-boot]').forEach(function(btn){var used=aSteps.includes(btn.dataset.boot);btn.dataset.used=String(used);btn.disabled=used||aSteps.length===4;});
      $('a-console').textContent=['> K-01 / INIT'].concat(aSteps.map(function(_,i){return '> '+BOOT_CODES[i]+' ..... OK';}),aSteps.length===4?['> SYSTEM READY']:['> _']).join('\n');
      state('a',aMode,aMessage);
    }
    function boot(step){
      if(aSteps.length===4||aSteps.includes(step))return;
      if(step!==BOOT[aSteps.length]){aMode='error';aMessage='bootWrong';}
      else{
        aSteps.push(step);aMode=aSteps.length===4?'complete':'active';aMessage=aSteps.length===4?'bootDone':'bootNext';
        if(aSteps.length===4)mark('a');
      }
      renderA();if(aSteps.length===4)$('a-reset').focus({preventScroll:true});
      else if(document.activeElement&&document.activeElement.disabled){var next=all('[data-boot]').find(function(b){return !b.disabled;});if(next)next.focus({preventScroll:true});}
    }
    function resetA(){aSteps=[];aMode='standby';aMessage='bootReady';renderA();}
    function renderB(){
      all('[data-test-result]').forEach(function(el){
        var k=el.dataset.testResult,result=bTests.has(k)?(k==='disk'&&!bFixed?'fail':'pass'):'pending';
        el.dataset.result=result;el.querySelector('b').textContent=result==='pending'?'—':t(result==='pass'?'hardwarePass':'hardwareFail');
      });
      all('[data-test]').forEach(function(btn){btn.dataset.used=String(bTests.has(btn.dataset.test));btn.disabled=bTests.has(btn.dataset.test)||bFixed;});
      $('b-diagnosis').disabled=bTests.size!==3||bFixed;
      var board=document.querySelector('.service-machine');board.dataset.fault=String(bTests.has('disk')&&!bFixed);board.dataset.fixed=String(bFixed);
      state('b',bMode,bMessage);
    }
    function test(k){
      if(bFixed||bTests.has(k))return;
      bTests.add(k);bMode='active';bMessage=bTests.size===3?'testAll':'testNext';renderB();
      var next=bTests.size===3?all('[data-fault]')[0]:all('[data-test]').find(function(btn){return !btn.disabled;});if(next)next.focus({preventScroll:true});
    }
    function repair(k){
      if(bTests.size!==3||bFixed)return;
      if(k==='disk'){bFixed=true;bMode='complete';bMessage='hardwareDone';mark('b');}
      else{bMode='error';bMessage='hardwareWrong';}
      renderB();if(bFixed)$('b-reset').focus({preventScroll:true});
    }
    function resetB(){bTests.clear();bFixed=false;bMode='standby';bMessage='hardwareReady';renderB();}
    function renderC(){
      var matched=Object.values(cMatches).filter(Boolean).length;
      all('[data-archive]').forEach(function(sel){
        var result=cVerified?(cMatches[sel.dataset.archive]?'pass':'fail'):'pending';
        sel.parentElement.dataset.result=result;sel.parentElement.querySelector('.catalog-mark').textContent=result==='pass'?'✓':result==='fail'?'!':'—';
        sel.disabled=cFixed;
        if(result==='fail')sel.setAttribute('aria-invalid','true');else sel.removeAttribute('aria-invalid');
      });
      $('c-progress').value=matched;$('c-counter').textContent=matched+' / 3';
      all('.block-grid i').forEach(function(el,i){el.dataset.restored=String(i<matched*4);});
      $('c-verify').disabled=cFixed;state('c',cMode,cMessage);
    }
    function verify(){
      if(cFixed)return;cVerified=true;cMatches={};
      all('[data-archive]').forEach(function(sel){cMatches[sel.dataset.archive]=sel.value===CATALOG[sel.dataset.archive];});
      cFixed=Object.values(cMatches).every(Boolean);cMode=cFixed?'complete':'error';cMessage=cFixed?'archiveDone':'archiveWrong';
      if(cFixed)mark('c');renderC();if(cFixed)$('c-reset').focus({preventScroll:true});
    }
    function resetC(){cMatches={};cVerified=false;cFixed=false;cMode='standby';cMessage='archiveReady';all('[data-archive]').forEach(function(el){el.value='';});renderC();}
    function renderX(){
      var match=score(channels);
      all('[data-channel]').forEach(function(el){el.value=channels[el.dataset.channel];el.disabled=xPhase==='scanning'||xPhase==='done';$('x-value-'+el.dataset.channel).value=String(channels[el.dataset.channel]);});
      $('x-stability').value=match;$('x-stability-value').textContent=match+'%';label('x-stability-note',match===100?'stable':'unstable');
      $('lab-x').dataset.experiment=xPhase;$('x-start').disabled=xPhase==='scanning'||xPhase==='done';$('x-abort').hidden=xPhase!=='scanning';
      $('x-scan').hidden=xPhase!=='scanning';$('x-scan-progress').value=Math.min(100,Math.floor(scanTime/36));
      $('x-report').hidden=xPhase!=='done';$('x-mode').textContent=xPhase==='done'?'SAMPLE OK':xPhase==='scanning'?'SCANNING':match===100?'LOCKED':'STANDBY';
      state('x',xMode,xMessage);paint(0);
    }
    function changeChannel(k,value){
      if(xPhase!=='idle'||!Object.hasOwn(TARGET,k))return;
      channels[k]=Math.max(0,Math.min(9,Math.round(Number(value)||0)));
      xMessage=score(channels)===100?'experimentAligned':'experimentReady';xMode='standby';renderX();
    }
    function startScan(){
      if(xPhase!=='idle')return;
      if(score(channels)!==100){xMessage='experimentWrong';xMode='error';renderX();return;}
      if(!motion){completeScan();return;}
      xPhase='scanning';xMode='active';xMessage='experimentScan';scanTime=0;renderX();$('x-abort').focus({preventScroll:true});schedule();
    }
    function completeScan(){xPhase='done';scanTime=3600;xMode='complete';xMessage='experimentDone';mark('x');renderX();$('x-reset').focus({preventScroll:true});}
    function abortScan(){if(xPhase!=='scanning')return;xPhase='idle';scanTime=0;xMode='standby';xMessage='experimentAbort';renderX();$('x-start').focus({preventScroll:true});}
    function resetX(){channels={a:2,b:5,c:4};xPhase='idle';xMode='standby';xMessage='experimentReady';scanTime=0;$('x-hint-panel').hidden=true;$('x-hint').setAttribute('aria-expanded','false');renderX();}
    function drawLoop(now){
      raf=0;if(active!=='x'||document.hidden||!motion){last=0;return;}
      var dt=last?Math.min(100,now-last):0;last=now;
      if(xPhase==='scanning'){scanTime+=dt;if(scanTime>=3600){completeScan();}else{$('x-scan-progress').value=Math.floor(scanTime/36);}}
      if(now-paintAt>=40){paintAt=now;paint(now/1000);}
      schedule();
    }
    function schedule(){if(!raf&&active==='x'&&!document.hidden&&motion)raf=requestAnimationFrame(drawLoop);}
    function stopLoop(){if(raf)cancelAnimationFrame(raf);raf=0;last=0;}
    function select(sector){active=sector;stopLoop();if(active==='x'){paint(0);schedule();}}
    function renderAll(){renderMission();renderA();renderB();renderC();renderX();}
    function translate(next){
      lang=WORDS[next]?next:'tr';
      all('[data-lab-text]').forEach(function(el){el.textContent=t(el.dataset.labText);});
      $('lab-progress').setAttribute('aria-label',t('mission'));$('c-progress').setAttribute('aria-label',t('archiveIndex'));$('x-stability').setAttribute('aria-label',t('stability'));$('a-slots').setAttribute('aria-label',t('bootChain'));$('x-scan-progress').setAttribute('aria-label',t('scanProgress'));renderAll();
    }
    function resetAll(){
      completed.clear();save();resetA();resetB();resetC();resetX();renderMission();$('lab-reset-confirm').hidden=true;$('lab-reset-all').focus({preventScroll:true});
    }
    all('[data-boot]').forEach(function(b){b.addEventListener('click',function(){boot(b.dataset.boot);});});
    all('[data-test]').forEach(function(b){b.addEventListener('click',function(){test(b.dataset.test);});});
    all('[data-fault]').forEach(function(b){b.addEventListener('click',function(){repair(b.dataset.fault);});});
    all('[data-archive]').forEach(function(el){el.addEventListener('change',function(){if(!cFixed){cMatches={};cVerified=false;cMode='standby';cMessage='archiveReady';renderC();}});});
    all('[data-channel]').forEach(function(el){el.addEventListener('input',function(){changeChannel(el.dataset.channel,el.value);});});
    $('a-reset').addEventListener('click',resetA);$('b-reset').addEventListener('click',resetB);$('c-reset').addEventListener('click',resetC);$('c-verify').addEventListener('click',verify);
    $('x-start').addEventListener('click',startScan);$('x-abort').addEventListener('click',abortScan);$('x-reset').addEventListener('click',resetX);
    $('x-hint').addEventListener('click',function(){var panel=$('x-hint-panel');panel.hidden=!panel.hidden;this.setAttribute('aria-expanded',String(!panel.hidden));});
    $('lab-reset-all').addEventListener('click',function(){$('lab-reset-confirm').hidden=false;$('lab-reset-yes').focus();});
    $('lab-reset-no').addEventListener('click',function(){$('lab-reset-confirm').hidden=true;$('lab-reset-all').focus();});
    $('lab-reset-yes').addEventListener('click',resetAll);
    document.addEventListener('visibilitychange',function(){if(document.hidden)stopLoop();else schedule();});
    window.addEventListener('pagehide',stopLoop);window.addEventListener('pageshow',schedule);
    $('lab-mission').hidden=false;
    // Original 2D procedural optical chamber and traces. Static equivalent when motion is off.
    function getCanvas(id){try{return $(id).getContext('2d');}catch(error){return null;}}
    var chamber=getCanvas('x-chamber'),scope=getCanvas('x-scope');
    function paint(time){
      var match=score(channels),locked=match===100,run=xPhase==='scanning',done=xPhase==='done';
      var phase=motion?time:0,glow=run?0.8+0.2*Math.sin(phase*4.5):done ? .85 : locked ? .52 : .20;
      if(chamber)drawChamber(chamber,phase,glow,locked,run,done,match);
      if(scope)drawScope(scope,phase,locked,run,channels);
      var frame='R-17 : '+(run?String(Math.floor(scanTime/36)).padStart(2,'0'):done?'100':'00');
      if($('x-frame').textContent!==frame)$('x-frame').textContent=frame;
    }
    function drawChamber(ctx,time,glow,locked,run,done,match){
      function poly(points,fill,stroke){ctx.beginPath();points.forEach(function(p,i){if(i)ctx.lineTo(p[0],p[1]);else ctx.moveTo(p[0],p[1]);});ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}}
      function rect(x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h);}
      function line(x,y,x2,y2,color,width){ctx.strokeStyle=color;ctx.lineWidth=width||1;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();}
      function ring(cx,cy,r,col,width,flatten){ctx.strokeStyle=col;ctx.lineWidth=width;ctx.beginPath();ctx.ellipse(cx,cy,r,r*(flatten||1),0,0,Math.PI*2);ctx.stroke();}
      ctx.clearRect(0,0,720,330);var wall=ctx.createLinearGradient(0,0,0,330);wall.addColorStop(0,'#202b25');wall.addColorStop(.7,'#435044');wall.addColorStop(1,'#212b24');rect(0,0,720,330,wall);
      poly([[0,0],[166,55],[166,250],[0,330]],'#343f37','#566057');
      poly([[720,0],[554,55],[554,250],[720,330]],'#343f37','#566057');
      poly([[0,330],[166,250],[554,250],[720,330]],'#3d4239','#596053');
      poly([[0,0],[166,55],[554,55],[720,0]],'#29342e','#576158');
      rect(166,55,388,195,'#35433a');
      for(var i=0;i<9;i++){line(166+i*49,55,166+i*49,250,'#27382d',2);}
      [86,130,174,218].forEach(function(y){line(166,y,554,y,'#293a30',2);});
      for(var j=0;j<6;j++){line(0,330,166+j*77,250,'#525c4b',1);line(720,330,166+j*77,250,'#525c4b',1);}
      [269,284,303,325].forEach(function(y){line(0,y,720,y,'#535c4d');});
      // Original support struts, pipe runs, warning chevrons and rear instrument rack.
      [80,640].forEach(function(x){rect(x-15,42,30,220,'#202b24');rect(x-17,42,8,220,'#87917f');rect(x+10,42,7,220,'#121d15');for(var k=0;k<7;k++)poly([[x-15,201+k*8],[x+15,185+k*8],[x+15,192+k*8],[x-15,208+k*8]],'#aa8044');});
      [122,598].forEach(function(x){rect(x-8,17,16,112,'#94643e');rect(x-11,24,22,13,'#526151');rect(x-11,93,22,13,'#526151');line(x+6,17,x+6,126,'#493e2c',3);});
      rect(222,65,276,14,'#233229');rect(245,67,230,4,'#d3dec0');
      [190,494].forEach(function(x){rect(x,117,36,103,'#203328');rect(x+3,122,30,49,'#132a1f');for(var k=0;k<5;k++){rect(x+8,128+k*7,20-(k%2)*5,3,k===3?'#e0a969':'#9cc283');}rect(x+5,180,26,4,'#778a73');rect(x+7,190,21,4,'#677864');});
      // Camera-facing, original optical apparatus: twin emitters, suspension rings and a central sample.
      poly([[227,254],[493,254],[538,287],[182,287]],'#283a30','#8b927b');
      poly([[182,287],[538,287],[538,302],[182,302]],'#17271e','#5c6958');
      for(var m=0;m<12;m++)poly([[193+m*28,289],[205+m*28,289],[215+m*28,300],[203+m*28,300]],m%2?'#2a3427':'#b58c48');
      rect(302,234,116,22,'#60746c');rect(317,228,86,10,'#909e8f');rect(304,99,112,14,'#314d42');
      rect(338,74,44,26,'#56685e');rect(336,260,48,10,'#5a7569');
      var color=locked?'#9deab8':'#dcaa6a';
      // Luminous volume and metallic rings.
      var haze=ctx.createRadialGradient(360,172,10,360,172,105);haze.addColorStop(0,locked?'rgba(134,235,190,'+(glow*.48)+')':'rgba(235,174,94,'+(glow*.32)+')');haze.addColorStop(1,'rgba(60,100,80,0)');rect(244,79,232,197,haze);
      [120,226].forEach(function(y){ring(360,y,70,'#3a4940',12,.26);ring(360,y-3,70,'#99ad9b',3,.26);ring(360,y+3,55,locked?'#80b89e':'#998568',2,.28);});
      [300,420].forEach(function(x){rect(x-4,121,8,105,'#80948a');rect(x-3,132,3,78,'#aec4ad');});
      [259,461].forEach(function(x){var left=x<360;rect(x-15,151,30,40,'#495d55');rect(left?x+9:x-16,157,8,27,'#a4c2ac');rect(x-11,161,7,6,color);});
      if(locked||run){ctx.save();ctx.shadowBlur=18*glow;ctx.shadowColor=color;line(272,171,448,171,color,run?3:2);line(360,123,360,226,'#a7d6ad',1);ctx.restore();}
      // Abstract sample octahedron changes as the scan progresses.
      var r=23+glow*7,angle=(run?time*.8:time*.22),dx=Math.cos(angle)*r;
      ctx.save();ctx.shadowColor=color;ctx.shadowBlur=glow*24;
      poly([[360,137],[360+dx,171],[360,204],[360-r,171]],locked?'#78a88c':'#ab8d64',color);
      poly([[360,137],[360+r,171],[360,204],[360+dx,171]],locked?'#c3ebc2':'#d5b67c',color);ctx.restore();
      if(run||done){for(var n=0;n<16;n++){var a=n*Math.PI/8+angle;var rr=48+(n%3)*8;var px=360+Math.cos(a)*rr,py=171+Math.sin(a)*rr*.55;rect(px,py,2,2,color);}}
      if(run){var sweep=126+Math.floor((scanTime%1300)/1300*99);line(296,sweep,424,sweep,'#c6f4d1',2);}
      ctx.fillStyle='#b9c9ae';ctx.font='bold 11px monospace';ctx.fillText('R-17 / OPTICAL SAMPLE',276,93);ctx.fillText('MATCH '+match+'%',580,236);
      // Vignette, small contextual panel lights. No flashing.
      var vignette=ctx.createRadialGradient(360,165,125,360,165,380);vignette.addColorStop(0,'rgba(0,0,0,0)');vignette.addColorStop(1,'rgba(0,0,0,.58)');rect(0,0,720,330,vignette);
    }
    function drawScope(ctx,time,locked,run,v){
      ctx.fillStyle='#101f16';ctx.fillRect(0,0,360,100);ctx.strokeStyle='#2d4834';ctx.lineWidth=1;
      for(var x=0;x<360;x+=24){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,100);ctx.stroke();}
      for(var y=0;y<100;y+=20){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(360,y);ctx.stroke();}
      function trace(freq,offset,amplitude,color){
        ctx.strokeStyle=color;ctx.lineWidth=1.8;ctx.beginPath();for(var i=0;i<=360;i++){var yy=50+amplitude*Math.sin(i/360*Math.PI*2*freq+offset);if(i===0)ctx.moveTo(i,yy);else ctx.lineTo(i,yy);}ctx.stroke();
      }
      var drift=run?time*2:0;trace(3,drift+.75,22,'#7ab78b');trace(1.5+v.a*.25,drift+v.b*.25,38-v.c*2,locked?'#cbeac1':'#edb46e');
    }
    translate(lang);return {select:select,translate:translate,getRecord:function(){return {count:completed.size,completed:Array.from(completed)};}};
  }
  window.SectorHLabs={create:create};
})();
