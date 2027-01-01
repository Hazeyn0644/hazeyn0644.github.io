/* Sector H BM4 — independent UI, language, cinematic transit and research navigation. */
(function () {
  'use strict';
  var root=document.documentElement,canvas=document.getElementById('transit-canvas');
  if(!canvas)return;
  var translations={
    tr:{
      paChannel:'TESİS ANONS SİSTEMİ',paReady:'İngilizce anonslar · Seçilen dilde altyazı.',paVolume:'Ses seviyesi',paOn:'Ses: Açık',paOff:'Ses: Kapalı',paStateOff:'Sessiz mod',paStateReady:'Yolculukta çalacak',paStateStarting:'Ses bağlantısı kuruluyor…',paStatePlaying:'Ses kanalı etkin',paStateQuiet:'Ses seviyesi sıfır',paStateBlocked:'Oynatma engellendi; sesi kapatıp tekrar aç.',paStateUnavailable:'Ses kaydı kullanılamıyor; görsel tur devam eder.',
      paDeparture:'H-17 taşıyıcısı. Ziyaretçi izni onaylandı. Araştırma arşivine ilerleniyor.',paExchange:'Güç aktarım salonu. Tüm sistemler normal.',paDocking:'Arşiv istasyonu ileride. Yanaşma için bekleyin.',paGate:'Kapı geçiş izni onaylandı. Sector H’ye hoş geldiniz.',
      skipMain:'İçeriğe atla',fanTitle:'Half-Life hayran bölümü',exit:'Portala dön',
      transitOnline:'ULAŞIM AĞI ÇEVRİMİÇİ', introLead:'Bir araştırma tesisinin unutulmuş dijital arşivine hoş geldin. Hazeyn.net’in bilimkurgu dünyasındaki özgün, kurgusal sektörü.',
      destination:'VARIŞ',access:'ERİŞİM',visitor:'ZİYARETÇİ',status:'DURUM',ready:'HAZIR',moving:'HAREKETTE',arrived:'VARIŞ TAMAMLANDI',
      begin:'Ulaşımı başlat',direct:'Doğrudan terminale geç',skip:'İntroyu atla',progress:'Ulaşım ilerlemesi',readyMessage:'Personel taşıyıcısı istasyonda bekliyor.',
      departure:'H-17 // Bakım hattı açıldı.',exchange:'H-17 // Güç aktarım salonu geçiliyor.',docking:'H-17 // Arşiv istasyonuna yaklaşılıyor.',gate:'H-17 // Erişim kapısı açılıyor.',arrival:'H-17 // Varış tamamlandı.',
      routeMaintenance:'Bakım hattı',routeExchange:'Aktarım salonu',routeDock:'Arşiv istasyonu',routeGate:'Erişim kapısı',
      simulation:'Kurgusal simülasyon · gerçek zamanlı grafik',terminalOnline:'TERMİNAL ÇEVRİMİÇİ',welcome:'Sector H Araştırma Arşivi',
      welcomeDesc:'Personel ulaşımı tamamlandı. Bu tesiste Hamza’nın teknoloji çalışmalarının kurgusal araştırma kayıtlarına erişebilirsin.',
      passTitle:'ZİYARETÇİ KARTI',passAccess:'ARŞİV ERİŞİMİ',map:'Tesis Rehberi',mapNote:'Bir sektör seç; araştırma görevlerini tamamlayarak referansları topla.',
      aTitle:'İleri Bilişim',aSub:'İşletim sistemleri',aDesc:'Debian tabanlı KaguraLinux projesi, klasik masaüstü deneyimini modern yazılımla birleştiren araştırma kaydı.',aLink:'KaguraLinux dosyası',webLink:'Hazeyn.net dosyası',
      bTitle:'Donanım Araştırma',bSub:'Retro koleksiyonu',bDesc:'İlk Mac’im olan MacBook6,1, ilk akıllı telefonum Galaxy S3 ve ilk iPhone’um iPhone 4; kişisel donanım tarihimin gerçek cihazları.',
      cTitle:'Veri Arşivi',cSub:'Eski projeler',cDesc:'Eski araştırmaların durumu: Kagurnel’in kaynakları kayıp, KaguLink ertelendi, Retro PC Repair Simulator iptal edildi. Kayıtlar olduğu gibi korunuyor.',
      xTitle:'Deneysel Laboratuvar',xSub:'Prototipler',xDesc:'R-17 sanal optik sinyal düzeneğini kalibre et. Diğer araştırma sektörlerinden gelen üç referansla örneğin sinyalini eşleştir.',
      available:'ERİŞİLEBİLİR',archived:'ARŞİVLENDİ',diagnostic:'Grafik teşhisini çalıştır',diagWebgl:'Grafik sistemi: WebGL 1.0',diagFallback:'Grafik sistemi: CSS yedek görüntü',diagVertices:'Model köşe sayısı: ',diagSource:'Varlıklar: özgün geometrik model; harici oyun dosyası yok.',mapComplete:'Dört araştırma sektörünü ziyaret ettin. Araştırma görevleri ayrı olarak takip edilir.',replay:'Ulaşımı tekrar izle',return:'Internet Café’ye dön',
      disclaimer:'Bağımsız, ticari olmayan Half-Life hayran projesi. Özgün Sector H tasarımı; Valve veya Sierra ile bağlantılı değildir.'
    },
    en:{
      paChannel:'FACILITY ANNOUNCEMENT SYSTEM',paReady:'English announcements · Subtitles in the selected language.',paVolume:'Volume',paOn:'Sound: On',paOff:'Sound: Off',paStateOff:'Silent mode',paStateReady:'Will play during transit',paStateStarting:'Connecting audio…',paStatePlaying:'Audio channel active',paStateQuiet:'Volume is zero',paStateBlocked:'Playback blocked; turn sound off and back on.',paStateUnavailable:'Audio unavailable; the visual tour continues.',
      paDeparture:'Carrier H seventeen. Visitor clearance accepted. Proceeding to the research archive.',paExchange:'Power exchange hall. All systems nominal.',paDocking:'Archive station ahead. Stand by for docking.',paGate:'Gate clearance confirmed. Welcome to Sector H.',
      skipMain:'Skip to content',fanTitle:'Half-Life fan section',exit:'Return to portal',
      transitOnline:'TRANSIT NETWORK ONLINE',introLead:'Welcome to a forgotten digital research archive. An original fictional sector in the sci-fi world of Hazeyn.net.',
      destination:'DESTINATION',access:'ACCESS',visitor:'VISITOR',status:'STATUS',ready:'READY',moving:'IN TRANSIT',arrived:'ARRIVED',
      begin:'Begin transit',direct:'Go directly to terminal',skip:'Skip intro',progress:'Transit progress',readyMessage:'Personnel carrier waiting at the station.',
      departure:'H-17 // Maintenance line open.',exchange:'H-17 // Passing the power exchange hall.',docking:'H-17 // Approaching archive station.',gate:'H-17 // Access gate opening.',arrival:'H-17 // Arrival complete.',
      routeMaintenance:'Maintenance line',routeExchange:'Exchange hall',routeDock:'Archive station',routeGate:'Access gate',
      simulation:'Fictional simulation · real-time graphics',terminalOnline:'TERMINAL ONLINE',welcome:'Sector H Research Archive',
      welcomeDesc:'Personnel transit complete. Access fictional research records about Hamza’s real technology projects.',
      passTitle:'VISITOR PASS',passAccess:'ARCHIVE ACCESS',map:'Facility Directory',mapNote:'Select a sector; complete research tasks to collect references.',
      aTitle:'Advanced Computing',aSub:'Operating systems',aDesc:'KaguraLinux, a Debian-based distribution combining familiar desktop experiences with modern software.',aLink:'KaguraLinux file',webLink:'Hazeyn.net file',
      bTitle:'Hardware Research',bSub:'Retro collection',bDesc:'My first Mac, MacBook6,1; my first smartphone, Galaxy S3; and my first iPhone, iPhone 4. Real devices from my personal hardware history.',
      cTitle:'Data Archive',cSub:'Past projects',cDesc:'Past research: Kagurnel’s source files are lost, KaguLink is postponed, and Retro PC Repair Simulator was cancelled. These records are preserved honestly.',
      xTitle:'Experimental Lab',xSub:'Prototypes',xDesc:'Calibrate the virtual R-17 optical signal chamber. Match the sample signal with three references from the other research sectors.',
      available:'AVAILABLE',archived:'ARCHIVED',diagnostic:'Run graphics diagnostic',diagWebgl:'Graphics system: WebGL 1.0',diagFallback:'Graphics system: CSS fallback view',diagVertices:'Model vertex count: ',diagSource:'Assets: original geometry; no external game files.',mapComplete:'You visited all four research sectors. Research tasks are tracked separately.',replay:'Replay transit',return:'Return to Internet Café',
      disclaimer:'Independent, non-commercial Half-Life fan project. Original Sector H design; not affiliated with Valve or Sierra.'
    },
    ja:{
      paChannel:'施設内放送システム',paReady:'英語のアナウンス・選択した言語の字幕。',paVolume:'音量',paOn:'音声：オン',paOff:'音声：オフ',paStateOff:'消音モード',paStateReady:'移動中に再生します',paStateStarting:'音声に接続中…',paStatePlaying:'音声チャンネル稼働中',paStateQuiet:'音量はゼロです',paStateBlocked:'再生が拒否されました。音声をオフにしてからオンにしてください。',paStateUnavailable:'音声を利用できません。映像ツアーは続行します。',
      paDeparture:'輸送車H-17。訪問者の通行許可を確認。研究アーカイブへ向かいます。',paExchange:'電力中継ホール。全システム正常。',paDocking:'まもなくアーカイブ駅です。停車までお待ちください。',paGate:'ゲート通行許可を確認。Sector Hへようこそ。',
      skipMain:'本文へ移動',fanTitle:'Half-Life ファンコーナー',exit:'ポータルへ戻る',
      transitOnline:'輸送ネットワーク稼働中',introLead:'忘れられた研究施設のデジタルアーカイブへようこそ。Hazeyn.netのSF世界にあるオリジナルの架空セクターです。',
      destination:'行先',access:'アクセス',visitor:'訪問者',status:'状態',ready:'準備完了',moving:'移動中',arrived:'到着済み',
      begin:'移動を開始',direct:'端末へ直接進む',skip:'イントロをスキップ',progress:'移動の進行状況',readyMessage:'人員輸送車が駅で待機しています。',
      departure:'H-17 // 保守線が開通しました。',exchange:'H-17 // 電力中継ホールを通過中。',docking:'H-17 // アーカイブ駅に接近中。',gate:'H-17 // アクセスゲートが開きます。',arrival:'H-17 // 到着完了。',
      routeMaintenance:'保守線',routeExchange:'中継ホール',routeDock:'アーカイブ駅',routeGate:'アクセスゲート',
      simulation:'架空のシミュレーション・リアルタイムグラフィックス',terminalOnline:'端末稼働中',welcome:'Sector H 研究アーカイブ',
      welcomeDesc:'人員輸送が完了しました。Hamzaの実際の技術プロジェクトを題材にした架空の研究記録を閲覧できます。',
      passTitle:'訪問者カード',passAccess:'アーカイブ閲覧',map:'施設案内',mapNote:'セクターを選び、研究タスクを完了して参照値を集めてください。',
      aTitle:'先進コンピューティング',aSub:'オペレーティングシステム',aDesc:'KaguraLinuxは、懐かしいデスクトップ体験と現代のソフトウェアを組み合わせたDebianベースのディストリビューションです。',aLink:'KaguraLinux の記録',webLink:'Hazeyn.net の記録',
      bTitle:'ハードウェア研究',bSub:'レトロコレクション',bDesc:'初めてのMacであるMacBook6,1、初めてのスマートフォンGalaxy S3、初めてのiPhoneであるiPhone 4。個人の機器史に残る実機です。',
      cTitle:'データアーカイブ',cSub:'過去のプロジェクト',cDesc:'過去の研究：Kagurnelのソースは消失、KaguLinkは延期、Retro PC Repair Simulatorは中止。記録はそのまま保存されています。',
      xTitle:'実験ラボ',xSub:'プロトタイプ',xDesc:'仮想R-17光信号装置を校正してください。他の研究セクターの3つの参照値でサンプル信号を一致させます。',
      available:'閲覧可能',archived:'保存済み',diagnostic:'グラフィックス診断',diagWebgl:'グラフィックス：WebGL 1.0',diagFallback:'グラフィックス：CSS代替表示',diagVertices:'モデルの頂点数：',diagSource:'素材：独自のジオメトリ。外部ゲームファイルは未使用。',mapComplete:'4つの研究セクターを訪問しました。研究タスクは別に記録されます。',replay:'移動を再生',return:'Internet Caféへ戻る',
      disclaimer:'独立した非商用のHalf-Lifeファンプロジェクト。Sector Hは独自デザインで、ValveおよびSierraとは関係ありません。'
    }
  };
  function $(id){return document.getElementById(id);}
  function read(key){try{return localStorage.getItem(key);}catch(error){return null;}}
  function write(key,value){try{localStorage.setItem(key,value);}catch(error){/* session only */}}
  var lang=read('hazeyn-language');if(!['tr','en','ja'].includes(lang))lang='tr';
  var motion=read('hazeyn-motion')!=='off' && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var sectors=['a','b','c','x'],visited=new Set(),phase='ready',announcement='readyMessage',status='ready',selected='a';
  try{var saved=JSON.parse(read('hazeyn-sector-h-visits'));if(Array.isArray(saved))saved.filter(function(x){return sectors.includes(x);}).forEach(function(x){visited.add(x);});}catch(error){/* ignore malformed */}
  var renderer=null,animationFrame=0,start=0,currentProgress=0,diagnosed=false,duration=19000,contextFailed=false,suspendedAt=0;
  var labController=null,incidentController=null,exploreController=null,osController=null,finalController=null,osReturn='terminal',audioController=null,directorController=null,shiftController=null,audioState=null,paKey='paReady';
  var facilityMode='normal';
  function syncFacilityMode(next){
    facilityMode=window.SectorHWorld?window.SectorHWorld.normalize(next):'normal';
    if(window.SectorHWorld)window.SectorHWorld.global(facilityMode,lang);
    updateShift();
    if(exploreController)exploreController.refreshEnvironment();
  }
  var PA_CUES=[{from:.0,to:6.8,key:'paDeparture'},{from:6.8,to:10.5,key:'paExchange'},{from:10.5,to:15,key:'paDocking'},{from:15,to:19,key:'paGate'}];
  function renderAudioState(state){
    if(!state)return;
    var changed=!audioState||audioState.volume!==state.volume;
    audioState=state;root.dataset.sectorAudio=state.status;
    if(changed){
      if(directorController)directorController.setVolume(state.volume);
      [incidentController,exploreController,finalController].forEach(function(c){if(c)c.setVolume(state.volume);});
    }
    $('sector-audio-toggle').setAttribute('aria-pressed',String(state.enabled));
    label('sector-audio-label',state.enabled?'paOn':'paOff');
    $('sector-audio-volume').value=state.volume;
    $('sector-audio-value').value=state.volume+'%';
    $('sector-audio-status').textContent=t('paState'+state.status[0].toUpperCase()+state.status.slice(1));
  }
  function syncPA(seconds){
    var next=phase==='running'?(PA_CUES.find(function(c){return seconds>=c.from&&seconds<c.to;})||{}).key||'paGate':'paReady';
    if(paKey!==next){paKey=next;label('pa-caption',paKey);}
  }
  function t(key){return translations[lang][key]||translations.tr[key]||key;}
  function label(id,key){$(id).textContent=t(key);}
  function diagnostic(){
    var lines=[t(renderer?'diagWebgl':'diagFallback')];
    if(renderer)lines.push(t('diagVertices')+renderer.vertexCount.toLocaleString(lang));
    lines.push(t('diagSource'));$('diagnostic-result').textContent=lines.join('\n');
  }
  function syncRoute(step,complete){
    root.dataset.transitStep=String(step);
    document.querySelectorAll('[data-route-step]').forEach(function(li){
      var index=Number(li.dataset.routeStep);
      li.dataset.routeState=complete||index<step?'complete':index===step?'current':'pending';
      if(!complete&&index===step)li.setAttribute('aria-current','step');else li.removeAttribute('aria-current');
    });
  }
  function syncClock(p){
    var seconds=Math.min(duration/1000,Math.floor(p*duration/1000));
    var clock=$('transit-clock'),value='00:'+String(seconds).padStart(2,'0')+' / 00:'+String(duration/1000).padStart(2,'0');
    if(clock.textContent!==value)clock.textContent=value;
  }
  function syncStatus(){
    label('transit-status',status);label('transit-announcement',announcement);
    $('transit-caption').textContent=phase==='ready'?'H-17 // SECTOR H':t(announcement);
    $('renderer-label').textContent=renderer?'WEBGL / LIVE':'CSS / FALLBACK';
    if(diagnosed)diagnostic();
  }
  function translate(){
    root.lang=lang;
    document.querySelectorAll('[data-sh-text]').forEach(function(el){el.textContent=t(el.dataset.shText);});
    document.querySelectorAll('[data-sh-lang]').forEach(function(btn){btn.setAttribute('aria-pressed',String(btn.dataset.shLang===lang));});
    syncFacilityMode(facilityMode);syncStatus();label('pa-caption',paKey);renderAudioState(audioState);if(labController)labController.translate(lang);if(incidentController)incidentController.translate(lang);if(exploreController)exploreController.translate(lang);if(osController)osController.translate(lang);if(finalController)finalController.translate(lang);if(directorController)directorController.translate(lang);if(shiftController)shiftController.translate(lang);
  }
  function setPhase(next){
    phase=next;root.dataset.sectorPhase=next;
    $('transit-ready-controls').hidden=next!=='ready';
    $('transit-running-controls').hidden=next!=='running';
    $('transit').hidden=next==='terminal'||next==='incident'||next==='explore'||next==='os'||next==='final';
    $('facility-terminal').hidden=next!=='terminal';
    if(labController&&next!=='terminal')labController.select(null);
    if(incidentController)incidentController.setVisible(next==='incident');
    if(exploreController)exploreController.setVisible(next==='explore');
    if(osController)osController.setVisible(next==='os',osReturn);
    if(finalController){finalController.setVisible(next==='final');if(next==='terminal')finalController.refresh();}
    if(directorController)directorController.enter(next);if(shiftController)shiftController.enter(next);
  }
  function fallback(){
    if(renderer){renderer.dispose();renderer=null;}
    root.dataset.sectorRenderer='fallback';syncStatus();
  }
  function render(p,still){
    if(!renderer)return;
    try{if(!renderer.draw(p,still))fallback();}catch(error){fallback();}
  }
  function initRenderer(){
    if(contextFailed||renderer)return;
    try{renderer=window.SectorHRenderer&&window.SectorHRenderer.create(canvas);}catch(error){renderer=null;}
    root.dataset.sectorRenderer=renderer?'webgl':'fallback';
    render(currentProgress,true);syncStatus();
  }
  function selectSector(sector){
    if(!sectors.includes(sector))return;
    selected=sector;visited.add(sector);
    write('hazeyn-sector-h-visits',JSON.stringify(Array.from(visited)));
    document.querySelectorAll('[data-record]').forEach(function(panel){panel.hidden=panel.dataset.record!==sector;});
    document.querySelectorAll('[data-sector]').forEach(function(btn){
      btn.setAttribute('aria-pressed',String(btn.dataset.sector===sector));
      btn.dataset.visited=String(visited.has(btn.dataset.sector));
    });
    $('visited-count').textContent=visited.size+' / '+sectors.length;
    $('map-complete').hidden=visited.size!==sectors.length;
    if(labController)labController.select(sector);
  }
  function finish(){
    if(animationFrame)cancelAnimationFrame(animationFrame);
    if(audioController)audioController.stop();
    animationFrame=0;suspendedAt=0;currentProgress=1;status='arrived';announcement='arrival';
    $('transit-progress').value=100;syncClock(1);syncRoute(3,true);syncStatus();setPhase('terminal');selectSector(selected);
    $('terminal-heading').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
  function tick(now){
    if(phase!=='running')return;
    if(!start)start=now;
    var p=Math.min(1,(now-start)/duration);currentProgress=p;
    syncPA(p*duration/1000);if(audioController)audioController.sync(p*duration/1000);
    $('transit-progress').value=Math.round(p*100);
    var step=p<.36?0:p<.55?1:p<.79?2:3;
    var key=p>=.95?'arrival':['departure','exchange','docking','gate'][step];
    syncClock(p);
    if(announcement!==key){announcement=key;syncRoute(step,false);syncStatus();}
    render(p,false);
    if(p>=1){finish();return;}
    animationFrame=requestAnimationFrame(tick);
  }
  function begin(){
    if(phase!=='ready')return;
    if(!motion){finish();return;}
    start=0;suspendedAt=0;currentProgress=0;status='moving';announcement='departure';
    setPhase('running');$('transit-progress').value=0;syncClock(0);syncRoute(0,false);syncStatus();
    syncPA(0);if(audioController)audioController.start(0);
    $('finish-transit').focus({preventScroll:true});animationFrame=requestAnimationFrame(tick);
  }
  function replay(){
    if(animationFrame)cancelAnimationFrame(animationFrame);
    animationFrame=0;suspendedAt=0;currentProgress=0;status='ready';announcement='readyMessage';
    if(audioController)audioController.stop();
    setPhase('ready');if(!renderer&&!contextFailed)initRenderer();syncPA(0);syncRoute(0,false);syncClock(0);syncStatus();render(0,true);
    $('transit-heading').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
  document.querySelectorAll('[data-sh-lang]').forEach(function(btn){btn.disabled=false;btn.addEventListener('click',function(){lang=btn.dataset.shLang;write('hazeyn-language',lang);translate();});});
  document.querySelectorAll('[data-sector]').forEach(function(btn){btn.addEventListener('click',function(){selectSector(btn.dataset.sector);});});
  $('begin-transit').disabled=false;
  $('skip-transit').disabled=false;
  $('begin-transit').addEventListener('click',begin);
  $('skip-transit').addEventListener('click',finish);
  $('finish-transit').addEventListener('click',finish);
  $('replay-transit').addEventListener('click',replay);
  $('diagnostic-button').addEventListener('click',function(){diagnosed=true;$('diagnostic-result').hidden=false;diagnostic();});
  canvas.addEventListener('webglcontextlost',function(event){event.preventDefault();contextFailed=true;fallback();});
  canvas.addEventListener('webglcontextrestored',function(){contextFailed=false;if(phase==='ready'||phase==='running')initRenderer();});
  window.addEventListener('resize',function(){if(phase==='ready')render(currentProgress,true);});
  window.addEventListener('pagehide',function(){if(animationFrame)cancelAnimationFrame(animationFrame);animationFrame=0;if(audioController)audioController.stop();});
  window.addEventListener('pageshow',function(event){if(event.persisted&&phase==='running'){replay();}});
  document.addEventListener('visibilitychange',function(){
    if(phase!=='running')return;
    if(document.hidden){if(audioController)audioController.suspend();suspendedAt=performance.now();if(animationFrame)cancelAnimationFrame(animationFrame);animationFrame=0;}
    else if(suspendedAt){if(audioController)audioController.resume(currentProgress*duration/1000);if(start)start+=performance.now()-suspendedAt;suspendedAt=0;animationFrame=requestAnimationFrame(tick);}
  });
  if(window.SectorHAudio){
    audioController=window.SectorHAudio.create(renderAudioState);
    $('transit-audio').hidden=false;
    $('sector-audio-toggle').addEventListener('click',function(){audioController.toggle(currentProgress*duration/1000);});
    directorController=window.SectorHDirector.create({lang:lang,motion:motion,onVolume:function(v){audioController.setVolume(v,currentProgress*duration/1000);}});
    audioController.report();
  }
  function openIncident(){
    if(phase!=='terminal'||!incidentController||!incidentController.isUnlocked())return;
    setPhase('incident');$('incident-heading').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
  function leaveIncident(){
    if(phase!=='incident')return;
    setPhase('terminal');selectSector(selected);$('incident-enter').focus({preventScroll:true});$('incident-invitation').scrollIntoView({block:'nearest',behavior:'instant'});
  }
  function openExplore(){
    if(phase!=='terminal'||!exploreController)return;
    setPhase('explore');$('explore-heading').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
  function leaveExplore(){
    if(phase!=='explore')return;
    setPhase('terminal');selectSector(selected);$('explore-enter').focus({preventScroll:true});$('explore-invitation').scrollIntoView({block:'nearest',behavior:'instant'});
  }
  if(window.SectorHExplore)exploreController=window.SectorHExplore.create({lang:lang,motion:motion,audioReady:true,onUpdate:updateShift,isShiftSealed:function(){return !!(shiftController&&shiftController.isSealed());},onExit:leaveExplore,onEnter:openExplore,getFacilityMode:function(){return facilityMode;},getVolume:function(){return audioState?audioState.volume:55;}});
  if(window.SectorHIncident)incidentController=window.SectorHIncident.create({lang:lang,motion:motion,onExit:leaveIncident,onEnter:openIncident,onModeChange:syncFacilityMode,getVolume:function(){return audioState?audioState.volume:55;}});
  if(window.SectorHLabs)labController=window.SectorHLabs.create({lang:lang,motion:motion,onProgress:function(count){if(incidentController)incidentController.setUnlocked(count===4);updateShift();}});
  function openOS(){
    if(!osController||(phase!=='terminal'&&phase!=='explore'))return;
    if(phase==='explore'&&($('explore-os-open').hidden||$('explore-os-open').disabled))return;
    osReturn=phase;setPhase('os');$('os-title').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
  function leaveOS(){
    if(phase!=='os')return;
    setPhase(osReturn);
    if(osReturn==='terminal'){selectSector(selected);$('os-enter').focus({preventScroll:true});$('os-invitation').scrollIntoView({block:'nearest',behavior:'instant'});}
    else{$('explore-os-open').focus({preventScroll:true});$('explore-os-open').scrollIntoView({block:'nearest',behavior:'instant'});}
  }
  if(window.SectorHOS)osController=window.SectorHOS.create({lang:lang,motion:motion,onUpdate:updateShift,onEnter:openOS,onExit:leaveOS,getRecord:function(){
    var labs=labController?labController.getRecord():{},inc=incidentController?incidentController.getRecord():{},field=exploreController?exploreController.getRecord():{};
    return {research:labs.count,incidents:inc.count,annex:inc.annex,field:field.count};
  }});
  function openFinal(){
    if(phase!=='terminal'||!finalController)return;
    setPhase('final');$('final-title').focus({preventScroll:true});window.scrollTo({top:0,behavior:'instant'});
  }
  function leaveFinal(){
    if(phase!=='final')return;
    setPhase('terminal');selectSector(selected);$('final-enter').focus({preventScroll:true});$('final-invitation').scrollIntoView({block:'nearest',behavior:'instant'});
  }
  if(window.SectorHFinale)finalController=window.SectorHFinale.create({lang:lang,motion:motion,onUpdate:updateShift,onEnter:openFinal,onExit:leaveFinal,getVolume:function(){return audioState?audioState.volume:55;},getRecord:function(){
    var labs=labController?labController.getRecord():{},inc=incidentController?incidentController.getRecord():{},field=exploreController?exploreController.getRecord():{},os=osController?osController.getRecord():{};
    return {labs:labs.count,incident:inc.count,annex:inc.annex,field:field.count,os:os.count};
  }});
  function updateShift(){if(shiftController)shiftController.update();}
  if(window.SectorHShift)shiftController=window.SectorHShift.create({lang:lang,onStatusChange:function(){if(exploreController)exploreController.refreshEnvironment();},getRecord:function(){
    var labs=labController?labController.getRecord():{},inc=incidentController?incidentController.getRecord():{},field=exploreController?exploreController.getRecord():{},os=osController?osController.getRecord():{},final=finalController?finalController.getRecord():{};
    return {labs:labs.completed,endings:inc.endings,annex:inc.annex,logs:field.logs,west:field.west,equipment:field.equipment,maintenance:field.maintenance,location:field.location,cam:field.cam,busy:field.busy,files:os.files,finals:final.routes,mode:facilityMode};
  },navigate:function(a){
    if(phase!=='terminal')return;
    if(a.phase==='terminal'&&sectors.includes(a.sector)){selectSector(a.sector);var panel=document.querySelector('[data-record="'+a.sector+'"]');if(panel){panel.scrollIntoView({block:'start',behavior:'instant'});var heading=panel.querySelector('h3');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true});}}}
    else if(a.phase==='incident')openIncident();else if(a.phase==='explore')openExplore();else if(a.phase==='os')openOS();else if(a.phase==='final')openFinal();
  }});
  if(!motion)root.dataset.sectorMotion='off';
  syncClock(0);syncRoute(0,false);translate();initRenderer();
})();
