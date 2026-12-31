/* BM6 / waypoint-based original facility survey */
(function(){
  "use strict";
  const WORDS={
  "tr": {
    "inviteTitle": "H-17 / Saha keşfi",
    "inviteDesc": "Servis katlarını gez, ekipmanı incele ve unutulmuş personel günlüklerini bul.",
    "inviteDone": "Saha kayıtları tamamlandı. Tesisi yeniden gezebilirsin.",
    "enter": "Tesisi keşfet",
    "fieldStatus": "SAHA ERİŞİMİ AÇIK",
    "title": "Servis Katları",
    "intro": "İki katı keşfet. Ekipmanların yanında bırakılan dört personel kaydını topla.",
    "back": "Araştırma arşivine dön",
    "left": "Sola bak",
    "right": "Sağa bak",
    "prev": "Geri",
    "next": "İlerle",
    "up": "Üst kata çık",
    "down": "Alt kata in",
    "inspect": "İncele",
    "inspectAgain": "Tekrar oku",
    "keyHint": "Klavye: W/S ilerle/geri · ←/→ bak · E incele (görünüm odaktayken)",
    "look": "Bakış",
    "cameraOn": "Güvenlik kamerasına bağlan",
    "cameraOff": "Saha görünümüne dön",
    "cameraActive": "CAM M-04: makine salonundan görüntü alınıyor.",
    "cameraFallback": "CAM M-04: makine salonunun şematik görünümü.",
    "ambienceOn": "Ortam sesini aç",
    "ambienceOff": "Ortam sesini kapat",
    "audioOn": "Ortam sesi açık.",
    "audioOff": "Ortam sesi kapalı.",
    "audioError": "Ses oynatılamıyor.",
    "audioZero": "Tesis ses seviyesi sıfır. Ortak ses kontrolünü kullan.",
    "map": "Tesis planı",
    "lower": "Servis katı",
    "upper": "Gözlem katı",
    "dockShort": "Aktarım",
    "hallShort": "Makine",
    "liftShort": "Asansör",
    "galleryShort": "Gözlem",
    "vaultShort": "Arşiv",
    "mapHint": "Yalnızca bağlı bir durağa geçebilirsin.",
    "journal": "Personel günlükleri",
    "log1": "Vardiya başlangıcı",
    "log2": "Soğutma hattı",
    "log3": "Gözlem notu",
    "log4": "Son envanter",
    "logEmpty": "İlk personel kaydını bulduğunda burada okuyabilirsin.",
    "reportOpen": "Saha kaydını aç",
    "reportClose": "Saha kaydını kapat",
    "reportTitle": "Tesisin hafızası",
    "reportText": "Dört kayıt da bulundu. Bir tesisin hafızası makinelerden değil, geride bırakılan izlerden oluşur. H-017 saha araştırması tamamlandı.",
    "reset": "Saha kaydını sıfırla",
    "resetConfirm": "Sadece saha keşfi ve günlükler sıfırlansın mı?",
    "yes": "Evet",
    "no": "Vazgeç",
    "fiction": "Özgün kurgusal tesis. Hareket bağlantılı duraklar arasında gerçekleşir; gerçek cihazlara erişilmez.",
    "viewport": "Üç boyutlu tesis görünümü",
    "controlLabel": "Keşif kontrolleri",
    "travel": "Geçiş ilerlemesi",
    "journalProgress": "Günlük ilerlemesi",
    "dockTitle": "Aktarım istasyonu",
    "hallTitle": "Makine salonu",
    "lift0Title": "Servis asansörü · L-0",
    "lift1Title": "Servis asansörü · L-1",
    "galleryTitle": "Gözlem kontrol odası",
    "vaultTitle": "Manyetik arşiv",
    "dockObject": "Ziyaretçi kayıt terminali",
    "dockInfo": "Terminalin yanında bir vardiya defteri duruyor. İlk kaydı incele ve makine salonuna geç.",
    "hallObject": "M-04 / Soğutma rölesi",
    "hallInfo": "Dört soğutma tankını izleyen röle beklemede. Kontrol notunu incelemek, servis asansörünün kurgusal erişim kaydını doğrular.",
    "lift0Object": "L-01 / Servis platformu",
    "lift0Info": "Platform L-0 seviyesinde. Üst kata çık veya makine salonuna geri dön.",
    "lift1Object": "L-01 / Üst kat",
    "lift1Info": "Gözlem salonuna giden erişim kapısı hazır. İlerle veya alt kata in.",
    "galleryObject": "O-12 / Gözlem konsolu",
    "galleryInfo": "Makine salonuna bakan güvenlik kamerasının yanında operatör kaydı var. Kamerayı canlı izleyebilirsin.",
    "vaultObject": "M-08 / Medya kataloğu",
    "vaultInfo": "Manyetik kayıt rafları ve son envanter terminali. Burada saha araştırmasının son günlüğü saklı.",
    "dockLog": "05:40 / H-17. Vardiya başlangıcı. Yeni ziyaretçi kartları hazır; terminal kayıtları korunmalı. Dün bir CRT ekranın fosforu söndü, ama defter hâlâ okunuyor.",
    "hallLog": "07:18 / M-04. Soğutma rölesi denetlendi. Asansör bağlantısı doğrulandı. Bir makineyi yeniden çalıştırmadan önce neden durduğunu kaydetmek gerekiyor.",
    "galleryLog": "10:26 / O-12. Kamera kaydı, R-17 sinyalinin arşive ulaştığını gösteriyor. İkinci bir yankı gözlendi; özgün kayıtla karşılaştırmak üzere ayrı bir not bırakıldı.",
    "vaultLog": "18:03 / M-08. Son envanter tamamlandı. Çalışan prototipler, kayıp kaynaklar ve ertelenen fikirler aynı rafta yer alıyor. Gelecek vardiya için her birinin geçmişi korunacak.",
    "found": "Yeni günlük saha arşivine eklendi.",
    "readAgain": "Günlük yeniden açıldı.",
    "arrived": "Durağa ulaşıldı.",
    "locked": "Önce M-04 soğutma rölesinin kaydını incele.",
    "doorMoving": "Erişim kapısı açılıyor…",
    "liftMoving": "Servis asansörü hareket ediyor…",
    "fallback": "Şema modu · kayıtlar ve duraklar çalışıyor.",
    "resetDone": "Saha kaydı sıfırlandı."
  },
  "en": {
    "inviteTitle": "H-17 / Field survey",
    "inviteDesc": "Explore the service decks, inspect equipment and recover forgotten staff logs.",
    "inviteDone": "Field records complete. The facility remains open for exploration.",
    "enter": "Explore facility",
    "fieldStatus": "FIELD ACCESS OPEN",
    "title": "Service Decks",
    "intro": "Explore two decks. Recover four staff logs left beside the equipment.",
    "back": "Return to research archive",
    "left": "Look left",
    "right": "Look right",
    "prev": "Back",
    "next": "Advance",
    "up": "Ride up",
    "down": "Ride down",
    "inspect": "Inspect",
    "inspectAgain": "Read again",
    "keyHint": "Keyboard: W/S advance/back · ←/→ look · E inspect (focus the view)",
    "look": "View",
    "cameraOn": "Connect to security camera",
    "cameraOff": "Return to field view",
    "cameraActive": "CAM M-04: monitoring the machine hall.",
    "cameraFallback": "CAM M-04: schematic view of the machine hall.",
    "ambienceOn": "Enable ambience",
    "ambienceOff": "Mute ambience",
    "audioOn": "Ambience on.",
    "audioOff": "Ambience off.",
    "audioError": "Audio unavailable.",
    "audioZero": "Facility volume is zero. Use the master volume control.",
    "map": "Facility plan",
    "lower": "Service deck",
    "upper": "Observation deck",
    "dockShort": "Transfer",
    "hallShort": "Machinery",
    "liftShort": "Lift",
    "galleryShort": "Observation",
    "vaultShort": "Archive",
    "mapHint": "Move only to an adjacent station.",
    "journal": "Staff logs",
    "log1": "Shift start",
    "log2": "Cooling circuit",
    "log3": "Observation note",
    "log4": "Final inventory",
    "logEmpty": "Recovered logs can be read here.",
    "reportOpen": "Open field report",
    "reportClose": "Close field report",
    "reportTitle": "The facility's memory",
    "reportText": "All four records recovered. A facility's memory lives not in its machines, but in the traces left behind. H-017 field survey complete.",
    "reset": "Reset field survey",
    "resetConfirm": "Reset only field exploration and logs?",
    "yes": "Yes",
    "no": "Cancel",
    "fiction": "Original fictional facility. Movement takes place between connected stations; no real equipment is accessed.",
    "viewport": "Three-dimensional facility view",
    "controlLabel": "Exploration controls",
    "travel": "Travel progress",
    "journalProgress": "Log progress",
    "dockTitle": "Transfer station",
    "hallTitle": "Machine hall",
    "lift0Title": "Service lift · L-0",
    "lift1Title": "Service lift · L-1",
    "galleryTitle": "Observation control room",
    "vaultTitle": "Magnetic archive",
    "dockObject": "Visitor registration terminal",
    "dockInfo": "A shift notebook sits beside the terminal. Inspect it, then move to the machine hall.",
    "hallObject": "M-04 / Cooling relay",
    "hallInfo": "The relay monitoring four coolant tanks is on standby. Inspect its control note to validate fictional lift access.",
    "lift0Object": "L-01 / Service platform",
    "lift0Info": "Platform at L-0. Ride up or return to the machine hall.",
    "lift1Object": "L-01 / Upper deck",
    "lift1Info": "The access door to observation is ready. Advance or ride down.",
    "galleryObject": "O-12 / Observation console",
    "galleryInfo": "An operator log sits beside the machine hall security feed. Switch to the live camera view.",
    "vaultObject": "M-08 / Media catalogue",
    "vaultInfo": "Magnetic media shelves and the final inventory terminal. The last log is stored here.",
    "dockLog": "05:40 / H-17. Shift begins. Visitor cards ready; terminal records must be preserved. A CRT's phosphor went dark yesterday, but the notebook is still readable.",
    "hallLog": "07:18 / M-04. Cooling relay inspected. Lift connection verified. Before restarting a machine, record why it stopped.",
    "galleryLog": "10:26 / O-12. The camera record shows the R-17 signal reached the archive. A second echo was observed; a separate note was left for comparison with the original.",
    "vaultLog": "18:03 / M-08. Final inventory complete. Working prototypes, lost sources and postponed ideas share the same shelf. Their history will be kept for the next shift.",
    "found": "New log added to the field archive.",
    "readAgain": "Log reopened.",
    "arrived": "Station reached.",
    "locked": "Inspect the M-04 cooling relay record first.",
    "doorMoving": "Access door opening…",
    "liftMoving": "Service lift moving…",
    "fallback": "Schematic mode · logs and stations remain available.",
    "resetDone": "Field records reset."
  },
  "ja": {
    "inviteTitle": "H-17 / 現地調査",
    "inviteDesc": "整備区画を探索し、機器を調べ、忘れられた職員日誌を見つけよう。",
    "inviteDone": "現地調査記録は完了。施設は引き続き探索できます。",
    "enter": "施設を探索",
    "fieldStatus": "現地調査アクセス許可",
    "title": "整備区画",
    "intro": "2つの階を探索し、機器のそばに残された4件の職員日誌を集めよう。",
    "back": "研究アーカイブへ戻る",
    "left": "左を見る",
    "right": "右を見る",
    "prev": "戻る",
    "next": "進む",
    "up": "上の階へ",
    "down": "下の階へ",
    "inspect": "調べる",
    "inspectAgain": "再読する",
    "keyHint": "キーボード：W/S 前後移動 · ←/→ 視点 · E 調査（画面にフォーカス）",
    "look": "視点",
    "cameraOn": "監視カメラに接続",
    "cameraOff": "現地視点に戻る",
    "cameraActive": "CAM M-04：機械室の映像を表示中。",
    "cameraFallback": "CAM M-04：機械室の模式図を表示中。",
    "ambienceOn": "環境音をオン",
    "ambienceOff": "環境音をオフ",
    "audioOn": "環境音オン。",
    "audioOff": "環境音オフ。",
    "audioError": "音声を再生できません。",
    "audioZero": "施設の音量がゼロです。共通の音量調整を使用してください。",
    "map": "施設マップ",
    "lower": "整備階",
    "upper": "観測階",
    "dockShort": "搬入口",
    "hallShort": "機械室",
    "liftShort": "昇降機",
    "galleryShort": "観測室",
    "vaultShort": "保管庫",
    "mapHint": "接続された次の地点にのみ移動できます。",
    "journal": "職員日誌",
    "log1": "勤務開始",
    "log2": "冷却回路",
    "log3": "観測メモ",
    "log4": "最終目録",
    "logEmpty": "回収した日誌をここで読むことができます。",
    "reportOpen": "調査報告を開く",
    "reportClose": "調査報告を閉じる",
    "reportTitle": "施設の記憶",
    "reportText": "4件すべての記録を回収した。施設の記憶は機械ではなく、残された痕跡に宿る。H-017 現地調査完了。",
    "reset": "現地調査をリセット",
    "resetConfirm": "現地調査と日誌だけをリセットしますか？",
    "yes": "はい",
    "no": "キャンセル",
    "fiction": "独自の架空施設です。移動は接続された地点間で行い、実際の機器にはアクセスしません。",
    "viewport": "3D施設ビュー",
    "controlLabel": "探索操作",
    "travel": "移動の進行状況",
    "journalProgress": "日誌の進行状況",
    "dockTitle": "搬入ステーション",
    "hallTitle": "機械室",
    "lift0Title": "整備用昇降機・L-0",
    "lift1Title": "整備用昇降機・L-1",
    "galleryTitle": "観測管制室",
    "vaultTitle": "磁気記録保管庫",
    "dockObject": "来訪者登録端末",
    "dockInfo": "端末のそばに勤務日誌がある。最初の記録を調べ、機械室へ進もう。",
    "hallObject": "M-04 / 冷却リレー",
    "hallInfo": "4基の冷却タンクを監視するリレーは待機中。制御メモを調べると架空の昇降機アクセスが確認される。",
    "lift0Object": "L-01 / 整備用プラットフォーム",
    "lift0Info": "プラットフォームはL-0にある。上階へ移動するか、機械室へ戻る。",
    "lift1Object": "L-01 / 上階",
    "lift1Info": "観測室への扉は準備完了。進むか、下階へ戻る。",
    "galleryObject": "O-12 / 観測コンソール",
    "galleryInfo": "機械室の監視カメラのそばに操作員日誌がある。ライブ映像に切り替えられる。",
    "vaultObject": "M-08 / メディア目録",
    "vaultInfo": "磁気媒体の棚と最終目録端末。最後の日誌がここに保存されている。",
    "dockLog": "05:40 / H-17。勤務開始。来訪者カード準備完了。端末の記録を保存すること。昨日CRTの蛍光面は消えたが、日誌はまだ読める。",
    "hallLog": "07:18 / M-04。冷却リレー点検済み。昇降機接続確認。機械を再起動する前に、停止した理由を記録すること。",
    "galleryLog": "10:26 / O-12。カメラ記録はR-17の信号が保管庫に到達したことを示す。2つ目の反響を確認。原本との比較用に別のメモを残した。",
    "vaultLog": "18:03 / M-08。最終目録完了。稼働する試作品、失われたソース、延期された構想を同じ棚に保管する。次の勤務のため歴史を残す。",
    "found": "新しい日誌を調査記録に追加しました。",
    "readAgain": "日誌を再表示しました。",
    "arrived": "地点に到着しました。",
    "locked": "先にM-04冷却リレーの記録を調べてください。",
    "doorMoving": "アクセス扉を開いています…",
    "liftMoving": "整備用昇降機が移動中…",
    "fallback": "模式図モード・日誌と移動は利用可能。",
    "resetDone": "調査記録をリセットしました。"
  }
};
  const KEY='hazeyn-sector-h-field-survey-v1';
  const ORDER=['dock','hall','lift0','lift1','gallery','vault'],LOGS=['dock','hall','gallery','vault'];
  const NODES={
    dock:{code:'D-01',deck:0,pos:[0,1.78,5.2],yaw:0},
    hall:{code:'M-04',deck:0,pos:[0,1.78,19.0],yaw:0},
    lift0:{code:'L-01',deck:0,pos:[0,1.78,36.4],yaw:0},
    lift1:{code:'L-01',deck:1,pos:[0,7.78,36.4],yaw:Math.PI},
    gallery:{code:'O-12',deck:1,pos:[0,7.78,24.0],yaw:Math.PI},
    vault:{code:'M-08',deck:1,pos:[0,7.78,6.8],yaw:Math.PI}
  };
  const fresh=()=>({location:'dock',logs:[],visited:['dock'],report:false});
  function read(){const s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY));if(!v||typeof v!=='object')return s;
    if(Array.isArray(v.logs))s.logs=[...new Set(v.logs.filter(x=>LOGS.includes(x)))];
    if(ORDER.includes(v.location)&&(ORDER.indexOf(v.location)<2||s.logs.includes('hall')))s.location=v.location;
    if(Array.isArray(v.visited))s.visited=[...new Set(['dock',...v.visited.filter(x=>ORDER.includes(x)),s.location])];
    s.report=s.logs.length===4&&v.report===true;
  }catch(error){}return s;}
  const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n);};
  function create(options){
    const $=id=>document.getElementById(id),all=q=>Array.from(document.querySelectorAll(q)),section=$('explore-section'),canvas=$('explore-canvas'),viewport=$('explore-viewport');
    let state=read(),lang=Object.hasOwn(WORDS,options.lang)?options.lang:'tr',visible=false,renderer=null,renderFailed=false,raf=0,lastFrame=0,travel=null,turning=null,angle=NODES[state.location].yaw,cam=false,activeLog=state.logs.at(-1)||null,feedback='arrived',reportOpen=state.report,media=null,audioPlaying=false,audioStatus='audioOff',audioToken=0;
    const t=k=>WORDS[lang][k]||WORDS.tr[k]||k,label=(id,k)=>{$(id).textContent=t(k);};
    const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch(error){}};
    const index=()=>ORDER.indexOf(state.location),degrees=()=>String(Math.round((angle*180/Math.PI+3600)%360)).padStart(3,'0')+'°';
    function renderInvite(){ $('explore-invitation').hidden=false;label('explore-invite-status',state.logs.length===4?'inviteDone':'inviteDesc'); }
    function audioUI(){ $('explore-ambience').setAttribute('aria-pressed',String(audioPlaying));label('explore-ambience',audioPlaying?'ambienceOff':'ambienceOn');label('explore-audio-status',audioStatus); }
    function renderLog(){ $('explore-log-count').textContent=state.logs.length+' / 4';$('explore-log-progress').value=state.logs.length;
      all('[data-exp-log]').forEach(b=>{const k=b.dataset.expLog,have=state.logs.includes(k);b.disabled=!have;b.setAttribute('aria-pressed',String(activeLog===k&&have));b.querySelector('i').textContent=have?'✓':'—';});
      $('explore-log-id').textContent=activeLog?'LOG / '+String(LOGS.indexOf(activeLog)+1).padStart(2,'0')+' / '+NODES[activeLog].code:'LOG / STANDBY';
      label('explore-log-content',activeLog?activeLog+'Log':'logEmpty');
      $('explore-report-btn').hidden=state.logs.length!==4;$('explore-report').hidden=state.logs.length!==4||!reportOpen;
      label('explore-report-btn',reportOpen?'reportClose':'reportOpen');$('explore-report-btn').setAttribute('aria-expanded',String(reportOpen&&state.logs.length===4));renderInvite();
    }
    function renderUI(){
      const k=state.location,n=NODES[k],busy=!!travel;
      section.dataset.location=k;section.dataset.moving=String(busy);section.dataset.camera=String(cam);
      $('explore-location-code').textContent=n.code+' / L-'+n.deck;label('explore-location-heading',k+'Title');
      $('explore-hud-code').textContent=cam?'CAM M-04':n.code;$('explore-hud-mode').textContent=cam?(renderer?'CCTV / LIVE':'CCTV / MAP'):(renderer?'FIELD / LIVE':'FIELD / MAP');$('explore-hud-floor').textContent='LEVEL '+(cam?0:n.deck);
      $('explore-hud-angle').textContent=cam?'CCTV':degrees();$('explore-look-status').textContent=cam?'CAM M-04':t('look')+' '+degrees();
      $('explore-map-floor').textContent='L-'+n.deck;
      label('explore-object-heading',k+'Object');label('explore-object-info',k+'Info');label('explore-feedback',cam?(renderer?'cameraActive':'cameraFallback'):feedback);
      $('explore-prev').disabled=busy||cam||index()===0;$('explore-next').disabled=busy||cam||index()===ORDER.length-1;
      label('explore-next-label',k==='lift0'?'up':'next');$('explore-prev').querySelector('span').textContent=t(k==='lift1'?'down':'prev');
      $('explore-left').disabled=busy||cam;$('explore-right').disabled=busy||cam;$('explore-inspect').disabled=busy||cam||!LOGS.includes(k);label('explore-inspect-label',state.logs.includes(k)?'inspectAgain':'inspect');
      $('explore-os-open').hidden=k!=='gallery'&&k!=='vault';$('explore-os-open').disabled=busy||cam;
      $('explore-camera').hidden=k!=='gallery';$('explore-camera').disabled=busy;$('explore-camera').setAttribute('aria-pressed',String(cam));label('explore-camera',cam?'cameraOff':'cameraOn');
      all('[data-exp-node]').forEach(b=>{const id=b.dataset.expNode,i=ORDER.indexOf(id);b.disabled=busy||cam||Math.abs(i-index())!==1;b.dataset.visited=String(state.visited.includes(id));if(id===k)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');});
      $('explore-transition').hidden=!busy;
      $('explore-renderer-label').textContent=renderer?'WEBGL / LIVE':'SCHEMATIC';renderLog();audioUI();
    }
    function translate(next){lang=Object.hasOwn(WORDS,next)?next:'tr';all('[data-exp-text]').forEach(el=>el.textContent=t(el.dataset.expText));viewport.setAttribute('aria-label',t('viewport'));section.querySelector('.explore-controls').setAttribute('aria-label',t('controlLabel'));section.querySelector('.explore-log-buttons').setAttribute('aria-label',t('journal'));$('explore-travel-progress').setAttribute('aria-label',t('travel'));$('explore-log-progress').setAttribute('aria-label',t('journalProgress'));renderUI();}
    function init(){if(renderer||renderFailed)return;try{renderer=window.SectorHExploreRenderer&&window.SectorHExploreRenderer.create(canvas);}catch(error){renderer=null;}if(!renderer){renderFailed=true;feedback='fallback';}section.dataset.renderer=renderer?'webgl':'fallback';renderUI();}
    function viewAngle(now){return turning?turning.from+(angle-turning.from)*smooth(clamp((now-turning.start)/240)):angle;}
    function scene(now){
      const n=NODES[state.location],lift=n.deck*6;let eye=n.pos.slice(),yaw=viewAngle(now),platform=lift,gates=[0,0,0,0],pitch=-.025;
      if(travel){const from=NODES[travel.from],to=NODES[travel.to],p=clamp((now-travel.start)/travel.duration),q=smooth((p-.13)/.74);
        eye=from.pos.map((v,i)=>v+(to.pos[i]-v)*q);const target=travel.targetAngle,delta=Math.atan2(Math.sin(target-travel.fromAngle),Math.cos(target-travel.fromAngle));yaw=travel.fromAngle+delta*smooth(travel.lifting?p:(p-.78)/.22);
        if(travel.lifting)platform=from.deck*6+(to.deck-from.deck)*6*q;
        if(travel.gate>=0)gates[travel.gate]=smooth(p/.15)*smooth((1-p)/.15);
      }
      if(cam){eye=[4.7,4.1,28.7];yaw=2.64;pitch=-.25;platform=6;}
      return {eye,yaw,pitch,lift:platform,gates,time:options.motion?now/1000:0,relay:state.logs.includes('hall')};
    }
    function draw(now){if(!renderer||!visible)return;try{if(renderer.draw(scene(now)))return;}catch(error){}renderer.dispose();renderer=null;renderFailed=true;section.dataset.renderer='fallback';feedback='fallback';renderUI();}
    function endMove(){if(!travel)return;state.location=travel.to;angle=NODES[state.location].yaw;travel=null;if(!state.visited.includes(state.location))state.visited.push(state.location);feedback='arrived';save();renderUI();}
    function frame(now){
      raf=0;if(!visible||document.hidden)return;
      if(turning&&now-turning.start>=240)turning=null;
      if(travel){const p=clamp((now-travel.start)/travel.duration);$('explore-travel-progress').value=Math.round(p*100);if(p>=1)endMove();}
      if(now-lastFrame>=40||!travel&&!options.motion){draw(now);lastFrame=now;}
      if(options.motion||travel)raf=requestAnimationFrame(frame);
    }
    function redraw(){if(!visible||document.hidden)return;draw(performance.now());if((options.motion||travel)&&!raf)raf=requestAnimationFrame(frame);}
    function move(to){
      if(!visible||travel||cam||!ORDER.includes(to)||Math.abs(ORDER.indexOf(to)-index())!==1)return;
      if(state.location==='hall'&&to==='lift0'&&!state.logs.includes('hall')){feedback='locked';renderUI();return;}
      const edge=Math.min(index(),ORDER.indexOf(to)),lifting=edge===2,gate=[0,1,-1,2,3][edge];
      const from=NODES[state.location],target=NODES[to],direction=target.pos[2]>=from.pos[2]?0:Math.PI;
      // Begin by looking along the passage; end oriented toward the next facility segment.
      turning=null;if(!lifting)angle=direction;
      travel={from:state.location,to,start:performance.now(),duration:lifting?2200:1350,lifting,gate,fromAngle:angle,targetAngle:target.yaw};
      feedback=lifting?'liftMoving':'doorMoving';viewport.focus({preventScroll:true});label('explore-transition-label',feedback);$('explore-travel-progress').value=0;
      if(!options.motion){endMove();redraw();return;}
      renderUI();redraw();
    }
    function adjacent(delta){const to=ORDER[index()+delta];if(to)move(to);}
    function turn(delta){if(!visible||travel||cam)return;const now=performance.now(),from=viewAngle(now);angle+=delta*Math.PI/4;turning=options.motion?{from,start:now}:null;renderUI();redraw();}
    function inspect(){const k=state.location;if(!visible||travel||cam||!LOGS.includes(k))return;const discovered=!state.logs.includes(k);if(discovered){state.logs.push(k);save();}activeLog=k;feedback=discovered?'found':'readAgain';renderUI();redraw();}
    function stopAudio(next){audioToken++;audioPlaying=false;if(media)media.pause();audioStatus=next||'audioOff';audioUI();}
    function toggleAudio(){
      if(!visible||document.hidden)return;if(audioPlaying){stopAudio();return;}
      const vol=Math.max(0,Math.min(100,Number(options.getVolume())||0));if(vol===0){audioStatus='audioZero';audioUI();return;}
      if(!media){media=new Audio();media.preload='none';media.src='assets/audio/sector-h/h17-field-ambience.mp3';media.loop=true;media.addEventListener('error',()=>stopAudio('audioError'));}
      media.volume=vol/100*.35;audioPlaying=true;audioStatus='audioOn';audioUI();const token=++audioToken;
      try{Promise.resolve(media.play()).then(()=>{if(token===audioToken&&(!visible||document.hidden))stopAudio();}).catch(()=>{if(token===audioToken)stopAudio('audioError');});}catch(error){stopAudio('audioError');}
    }
    function toggleCamera(){if(travel||state.location!=='gallery')return;cam=!cam;renderUI();redraw();}
    function setVisible(value){
      visible=!!value;section.hidden=!visible;
      if(visible){cam=false;init();renderUI();redraw();}
      else{if(raf)cancelAnimationFrame(raf);raf=0;travel=null;turning=null;cam=false;stopAudio();$('explore-reset-confirm').hidden=true;}
    }
    function reset(){turning=null;if(travel)travel=null;state=fresh();angle=NODES.dock.yaw;cam=false;activeLog=null;reportOpen=false;feedback='resetDone';save();$('explore-reset-confirm').hidden=true;renderUI();redraw();viewport.focus({preventScroll:true});}
    $('explore-enter').addEventListener('click',options.onEnter);$('explore-exit').addEventListener('click',options.onExit);
    $('explore-prev').addEventListener('click',()=>adjacent(-1));$('explore-next').addEventListener('click',()=>adjacent(1));$('explore-left').addEventListener('click',()=>turn(-1));$('explore-right').addEventListener('click',()=>turn(1));$('explore-inspect').addEventListener('click',inspect);
    all('[data-exp-node]').forEach(b=>b.addEventListener('click',()=>move(b.dataset.expNode)));
    all('[data-exp-log]').forEach(b=>b.addEventListener('click',()=>{if(state.logs.includes(b.dataset.expLog)){activeLog=b.dataset.expLog;renderLog();$('explore-log-reader').focus({preventScroll:true});$('explore-log-reader').scrollIntoView({block:'nearest',behavior:'instant'});}}));
    $('explore-report-btn').addEventListener('click',()=>{if(state.logs.length!==4)return;reportOpen=!reportOpen;if(reportOpen){state.report=true;save();}renderLog();});
    $('explore-camera').addEventListener('click',toggleCamera);$('explore-ambience').addEventListener('click',toggleAudio);
    $('explore-ambience').hidden=!options.audioReady;$('explore-reset').addEventListener('click',()=>{$('explore-reset-confirm').hidden=false;$('explore-reset-yes').focus();});$('explore-reset-no').addEventListener('click',()=>{$('explore-reset-confirm').hidden=true;$('explore-reset').focus();});$('explore-reset-yes').addEventListener('click',reset);
    viewport.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const fn={w:()=>adjacent(1),s:()=>adjacent(-1),arrowleft:()=>turn(-1),arrowright:()=>turn(1),e:inspect}[e.key.toLowerCase()];if(fn){e.preventDefault();fn();}});
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer=null;renderFailed=true;section.dataset.renderer='fallback';feedback='fallback';renderUI();});
    canvas.addEventListener('webglcontextrestored',()=>{renderFailed=false;if(visible){init();redraw();}});
    window.addEventListener('resize',redraw);document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;stopAudio();if(travel){travel=null;feedback='arrived';renderUI();}}else redraw();});window.addEventListener('pagehide',()=>{if(raf)cancelAnimationFrame(raf);raf=0;stopAudio();});window.addEventListener('pageshow',()=>{if(visible)redraw();});
    translate(lang);return {setVolume(v){if(media)media.volume=v/100*.35;if(audioPlaying){audioStatus=v===0?'audioZero':'audioOn';audioUI();}else if(v>0&&audioStatus==='audioZero'){audioStatus='audioOff';audioUI();}},translate,setVisible,getRecord:()=>({count:state.logs.length})};
  }
  window.SectorHExplore={create};
})();
