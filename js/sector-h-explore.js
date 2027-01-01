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
    "audioLoading": "Ortam sesi yükleniyor…",
    "zoneTransfer": "Aktarım hattı", "zoneIndustrial": "Makine ve atölye", "zoneArchive": "Arşiv ve gözlem",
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
    "resetConfirm": "Sadece saha keşfi, personel günlükleri, bakım, batı hattı ve ekipman kayıtları sıfırlansın mı?",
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
    "galleryInfo": "Operatör kaydının yanında D-01 ve M-04 kamera bağlantıları var. Tesisin iki simüle edilmiş görüntüsünü inceleyebilirsin.",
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
    "audioLoading": "Loading ambience…",
    "zoneTransfer": "Transfer line", "zoneIndustrial": "Machinery and workshop", "zoneArchive": "Archive and observation",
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
    "resetConfirm": "Reset only field exploration, staff journals, maintenance, west route and equipment records?",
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
    "galleryInfo": "Two camera connections, D-01 and M-04, sit beside the operator log. Examine both simulated views.",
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
    "audioLoading": "環境音を読み込み中…",
    "zoneTransfer": "移送回線", "zoneIndustrial": "機械室・工房", "zoneArchive": "記録室・観測区画",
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
    "resetConfirm": "現地調査・職員日誌・整備記録・西側ルート・装置試験の記録だけをリセットしますか？",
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
    "galleryInfo": "操作員日誌の横にD-01とM-04のカメラ端末がある。二つの模擬映像を確認できる。",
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
  // Optional local service notes. They never contribute to the four story journals.
  const SERVICE_WORDS={
    tr:{
      serviceTitle:'Servis terminali',serviceJournal:'Bakım arşivi',serviceJournalHint:'İsteğe bağlı saha kayıtları. Personel günlüğü ve final koşullarını değiştirmez.',
      serviceSeek:'Bakım terminalinin sinyali alındı. Yukarıdaki dereceye doğru bak.',serviceReady:'Terminal görüş alanında. Bakım kaydı okunabilir.',serviceStored:'Bu bakım kaydı arşive alınmış. Tekrar okuyabilirsin.',serviceRecall:'Kayıt, yerel bakım arşivinden yeniden açıldı.',serviceRead:'Bakım kaydını aç',serviceReread:'Bakım kaydını tekrar oku',
      serviceComplete:'Bakım arşivi tamamlandı. H-17’nin günlük yaşantısına ait dört küçük iz korundu.',
      serviceDockName:'Sonraki vardiya',serviceDockText:'05:42 / D-01 — Dolap lambalarını yeniledim. Sonraki vardiya için çay termosunu masaya bıraktım. Ziyaretçi kartları hazır; kayıt isimlerini silmeyin.',
      serviceHallName:'Egzoz hattı',serviceHallText:'06:18 / M-04 — İki fanın dönüş yönleri zıt; titreşimi azaltıyor. Yedek rulman kutusu alt rafta. Röle kaydını güncellemeden asansörü devreye sokmayın.',
      serviceGalleryName:'Kamera kaydı',serviceGalleryText:'07:10 / O-12 — D-01 ve M-04 görüntüleri test edildi. Kamera taraması sabitlenebiliyor; operatörler bir noktayı incelerken bunu kullanıyor. Eski ekranın rengini düzeltmek için bir gün daha isteyeceğim.',
      serviceVaultName:'Arşiv etiketi',serviceVaultText:'18:19 / M-08 — Kutuların üzerindeki isimleri koru. Eski disketlerde yalnızca dosyalar değil, birilerinin bütün bir yazı var. Ana arşiv kapatılsa bile şu bakım notları bir sonraki vardiyaya kalsın.',
      cameraSweep:'Yavaş tarama etkin.',cameraStill:'Görüş sabit.',cameraReduced:'Hareket kapalı · sabit görüş.',cameraSelect:'Görüntüye geç',cameraHold:'Görüşü sabitle',cameraResume:'Taramayı sürdür',cameraLive:'Yerel simülasyon görüntüsü.',cameraMap:'Yerel şematik kamera görünümü.'
    },
    en:{
      serviceTitle:'Service terminal',serviceJournal:'Maintenance archive',serviceJournalHint:'Optional field records. These do not affect the staff journal or finale requirements.',
      serviceSeek:'Service signal detected. Look toward the bearing shown above.',serviceReady:'Terminal in view. The maintenance record is readable.',serviceStored:'This maintenance record is archived. You can read it again.',serviceRecall:'Record recalled from the local maintenance archive.',serviceRead:'Read maintenance record',serviceReread:'Read maintenance record again',
      serviceComplete:'Maintenance archive complete. Four small traces of everyday life at H-17 are preserved.',
      serviceDockName:'Next shift',serviceDockText:'05:42 / D-01 — Replaced the locker lights. Left a flask of tea on the desk for the next shift. Visitor passes are ready; please do not erase the names in the register.',
      serviceHallName:'Extraction line',serviceHallText:'06:18 / M-04 — The two fans turn in opposite directions to reduce vibration. Spare bearings are on the lower shelf. Update the relay log before putting the lift back in service.',
      serviceGalleryName:'Camera log',serviceGalleryText:'07:10 / O-12 — Tested both D-01 and M-04 feeds. The scan can be held so operators can inspect one point. I’ll ask for another day to correct the old monitor’s colours.',
      serviceVaultName:'Archive label',serviceVaultText:'18:19 / M-08 — Keep the names on the boxes. Old disks hold more than files: someone’s entire summer. Even if the main archive closes, leave these notes for the next shift.',
      cameraSweep:'Slow scan active.',cameraStill:'View held.',cameraReduced:'Motion off · fixed view.',cameraSelect:'Switch to',cameraHold:'Hold view',cameraResume:'Resume scan',cameraLive:'Local simulated feed.',cameraMap:'Local schematic camera view.'
    },
    ja:{
      serviceTitle:'整備端末',serviceJournal:'整備アーカイブ',serviceJournalHint:'任意の現地記録。職員日誌や最終章の条件には影響しません。',
      serviceSeek:'整備端末の信号を検出。上の方位角に向いてください。',serviceReady:'端末を確認。整備記録を読めます。',serviceStored:'この整備記録は保存済みです。再読できます。',serviceRecall:'ローカルの整備アーカイブから記録を再表示しました。',serviceRead:'整備記録を読む',serviceReread:'整備記録を再読',
      serviceComplete:'整備アーカイブ完成。H-17の日常を伝える四つの小さな記録を保存しました。',
      serviceDockName:'次の勤務班',serviceDockText:'05:42 / D-01 — ロッカーの照明を交換。次の班のために机にお茶のポットを置いた。訪問証の準備は完了。名簿の名前は消さないでほしい。',
      serviceHallName:'排気系統',serviceHallText:'06:18 / M-04 — 二基のファンは振動を抑えるため逆方向に回転する。予備の軸受は下段の棚。昇降機を稼働させる前にリレーの記録を更新すること。',
      serviceGalleryName:'カメラ記録',serviceGalleryText:'07:10 / O-12 — D-01とM-04の映像を確認した。走査を止めて一か所を観察できる。古いモニターの色調整に、もう一日もらおう。',
      serviceVaultName:'保管箱のラベル',serviceVaultText:'18:19 / M-08 — 箱にある名前を残してほしい。古いディスクにはファイルだけでなく、誰かのひと夏が詰まっている。主アーカイブが閉じても、整備記録は次の班へ。',
      cameraSweep:'低速走査中。',cameraStill:'視点を固定中。',cameraReduced:'動きオフ・固定視点。',cameraSelect:'切替',cameraHold:'視点を固定',cameraResume:'走査を再開',cameraLive:'ローカルの模擬映像。',cameraMap:'ローカルの模式カメラ表示。'
    }
  };
  // Keep the non-WebGL experience usable even if the renderer script is unavailable.
  const fieldRenderer=window.SectorHExploreRenderer;
  const TERMINALS=fieldRenderer?.TERMINALS||[{key:'dock',bearing:90},{key:'hall',bearing:270},{key:'gallery',bearing:0},{key:'vault',bearing:270}];
  const CAMERAS=fieldRenderer?.CAMERAS||[{code:'CAM M-04',eye:[4.7,4.02,28.7],yaw:2.64,pitch:-.25,phase:0},{code:'CAM D-01',eye:[3.5,3.81,10.4],yaw:2.54,pitch:-.30,phase:1.9}];
  const cameraYaw=(i,time)=>fieldRenderer?.cameraYaw?fieldRenderer.cameraYaw(i,time):CAMERAS[i].yaw+Math.sin(time*.36+CAMERAS[i].phase)*.23;
  const serviceKey={dock:'Dock',hall:'Hall',gallery:'Gallery',vault:'Vault'};
  const KEY='hazeyn-sector-h-field-survey-v1';
  const ORDER=['dock','hall','lift0','lift1','gallery','vault'],LOGS=['dock','hall','gallery','vault'];
  const EXP=window.SectorHExpansion,WEST=EXP.route,EXTRA=EXP.notes;
  const WEST_GATE=[4,6,-1,7,5];
  const isWest=k=>Object.hasOwn(EXP.nodes,k);
  function linked(a,b){return [ORDER,WEST].some(route=>route.includes(a)&&route.includes(b)&&Math.abs(route.indexOf(a)-route.indexOf(b))===1);}
  function edgeFor(a,b){const route=[a,b].some(isWest)?WEST:ORDER,i=Math.min(route.indexOf(a),route.indexOf(b));return {gate:(route===WEST?WEST_GATE:[0,1,-1,2,3])[i],lifting:i===2,west:route===WEST};}
  const NODES={
    dock:{code:'D-01',deck:0,pos:[0,1.78,5.2],yaw:0},
    hall:{code:'M-04',deck:0,pos:[0,1.78,19.0],yaw:0},
    lift0:{code:'L-01',deck:0,pos:[0,1.78,36.4],yaw:0},
    lift1:{code:'L-01',deck:1,pos:[0,7.78,36.4],yaw:Math.PI},
    gallery:{code:'O-12',deck:1,pos:[0,7.78,24.0],yaw:Math.PI},
    vault:{code:'M-08',deck:1,pos:[0,7.78,6.8],yaw:Math.PI},...EXP.nodes
  };
  const fresh=()=>({location:'dock',logs:[],visited:['dock'],maintenance:[],westNotes:[],equipment:[],report:false});
  function read(){const s=fresh();try{const v=JSON.parse(localStorage.getItem(KEY));if(!v||typeof v!=='object')return s;
    if(Array.isArray(v.logs))s.logs=[...new Set(v.logs.filter(x=>LOGS.includes(x)))];
    if(Object.hasOwn(NODES,v.location)&&(['dock','hall'].includes(v.location)||s.logs.includes('hall')))s.location=v.location;
    if(Array.isArray(v.visited))s.visited=[...new Set(['dock',...v.visited.filter(x=>Object.hasOwn(NODES,x)),s.location])];
    if(Array.isArray(v.maintenance))s.maintenance=[...new Set(v.maintenance.filter(x=>LOGS.includes(x)))];
    if(Array.isArray(v.westNotes)&&s.logs.includes('hall'))s.westNotes=[...new Set(v.westNotes.filter(x=>EXTRA.includes(x)))];
    if(Array.isArray(v.equipment))s.equipment=[...new Set(v.equipment.filter(k=>window.SectorHEquipment.DEVICES.includes(k)&&(k==='relay'||s.logs.includes('hall'))))];
    s.report=s.logs.length===4&&v.report===true;
  }catch(error){}return s;}
  const clamp=n=>Math.max(0,Math.min(1,n)),smooth=n=>{n=clamp(n);return n*n*(3-2*n);};
  function create(options){
    const $=id=>document.getElementById(id),all=q=>Array.from(document.querySelectorAll(q)),section=$('explore-section'),canvas=$('explore-canvas'),viewport=$('explore-viewport');
    let state=read(),lang=Object.hasOwn(WORDS,options.lang)?options.lang:'tr',visible=false,renderer=null,renderFailed=false,raf=0,lastFrame=0,travel=null,turning=null,angle=NODES[state.location].yaw,cam=false,cameraIndex=0,cameraHeld=null,activeService=null,activeExtra=null,activeLog=state.logs.at(-1)||null,feedback='arrived',reportOpen=state.report;
    const t=k=>WORDS[lang][k]||SERVICE_WORDS[lang][k]||EXP.words[lang][k]||WORDS.tr[k]||SERVICE_WORDS.tr[k]||EXP.words.tr[k]||k,label=(id,k)=>{$(id).textContent=t(k);};
    const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch(error){}options.onUpdate?.();};
    const equipment=window.SectorHEquipment.create({lang,motion:options.motion,getCompleted:()=>state.equipment,complete:key=>{if(!state.equipment.includes(key)){state.equipment.push(key);save();syncEnvironment();}},onChange:()=>redraw()});
    const environment=window.SectorHEnvironment.create({onVoice:()=>fieldAudio.togglePA()});
    const fieldAudio=window.SectorHFieldAudio.create({motion:options.motion,onChange:audioUI});
    fieldAudio.setVolume(options.getVolume());
    const sealed=()=>options.isShiftSealed?.()===true;
    const syncEnvironment=()=>{const c={location:state.location,visible,busy:!!travel,cam,lang,mode:options.getFacilityMode?.()||'normal',sealed:sealed(),logs:state.logs,equipment:state.equipment};environment.setContext(c);fieldAudio.setContext(c);audioUI();};
    const route=()=>isWest(state.location)?WEST:ORDER,index=()=>route().indexOf(state.location);
    const accessible=to=>linked(state.location,to)&&(['dock','hall'].includes(to)||state.logs.includes('hall'));
    const degrees=()=>String(((Math.round(angle*180/Math.PI)%360)+360)%360).padStart(3,'0')+'°';
    function renderInvite(){ $('explore-invitation').hidden=false;label('explore-invite-status',state.logs.length===4?'inviteDone':'inviteDesc'); }
    function audioUI(){const a=fieldAudio.getState();$('explore-ambience').setAttribute('aria-pressed',String(a.enabled));label('explore-ambience',a.enabled?'ambienceOff':'ambienceOn');const msg=t(a.ambientStatus)+(a.ambientStatus==='audioOn'?' · '+t({transfer:'zoneTransfer',industrial:'zoneIndustrial',archive:'zoneArchive'}[a.zone]):'');if($('explore-audio-status').textContent!==msg)$('explore-audio-status').textContent=msg;section.dataset.audioZone=a.zone;environment.setVoice(a);}
    function renderLog(){ $('explore-log-count').textContent=state.logs.length+' / 4';$('explore-log-progress').value=state.logs.length;
      all('[data-exp-log]').forEach(b=>{const k=b.dataset.expLog,have=state.logs.includes(k);b.disabled=!have;b.setAttribute('aria-pressed',String(activeLog===k&&have));b.querySelector('i').textContent=have?'✓':'—';});
      $('explore-log-id').textContent=activeLog?'LOG / '+String(LOGS.indexOf(activeLog)+1).padStart(2,'0')+' / '+NODES[activeLog].code:'LOG / STANDBY';
      label('explore-log-content',activeLog?activeLog+'Log':'logEmpty');
      $('explore-report-btn').hidden=state.logs.length!==4;$('explore-report').hidden=state.logs.length!==4||!reportOpen;
      label('explore-report-btn',reportOpen?'reportClose':'reportOpen');$('explore-report-btn').setAttribute('aria-expanded',String(reportOpen&&state.logs.length===4));renderInvite();
    }
    const terminal=()=>TERMINALS.find(x=>x.key===state.location);
    const camera=()=>CAMERAS[cameraIndex];
    const cameraTime=now=>options.motion?now/1000:0;
    const cameraDirection=now=>cameraHeld===null?cameraYaw(cameraIndex,cameraTime(now)):cameraHeld;
    function aligned(){
      const node=terminal();if(!node||travel||cam)return false;
      const diff=angle-node.bearing*Math.PI/180;
      return Math.abs(Math.atan2(Math.sin(diff),Math.cos(diff)))<Math.PI/8;
    }
    function renderService(){
      const node=terminal(),near=!!node&&!cam&&!travel,ok=aligned(),note=activeService;
      const panel=$('explore-service'),btn=$('explore-service-read');
      panel.hidden=!near&&!note;panel.dataset.aligned=String(ok);section.dataset.serviceAligned=String(ok);btn.hidden=!near;btn.disabled=!ok;
      $('explore-service-bearing').textContent=near?'SVC / '+String(node.bearing).padStart(3,'0')+'°':'SVC / ARCHIVE';
      label('explore-service-hint',near?(ok?(state.maintenance.includes(node.key)?'serviceStored':'serviceReady'):'serviceSeek'):'serviceRecall');
      label('explore-service-read',near&&state.maintenance.includes(node.key)?'serviceReread':'serviceRead');
      $('explore-service-record').hidden=!note;
      if(note){$('explore-service-id').textContent='SV-0'+(LOGS.indexOf(note)+1)+' / '+NODES[note].code;label('explore-service-name','service'+serviceKey[note]+'Name');label('explore-service-text','service'+serviceKey[note]+'Text');}
      $('explore-service-count').textContent=state.maintenance.length+' / 4';
      $('explore-service-complete').hidden=state.maintenance.length!==4;
      all('[data-exp-service]').forEach(b=>{const k=b.dataset.expService,found=state.maintenance.includes(k);b.disabled=!found;b.setAttribute('aria-pressed',String(found&&note===k));b.querySelector('i').textContent=found?'✓':'—';});
    }
    function readService(){
      if(!visible||!aligned())return;
      const key=terminal().key;
      if(!state.maintenance.includes(key)){state.maintenance.push(key);save();}
      activeService=key;renderService();redraw();
      $('explore-service-record').focus({preventScroll:true});
    }
    function renderCamera(){
      $('explore-camera-tools').hidden=!cam;$('explore-camera-hold').hidden=!options.motion||!renderer;
      $('explore-camera-label').textContent=camera().code;
      label('explore-camera-state',!renderer?'cameraMap':options.motion?(cameraHeld===null?'cameraSweep':'cameraStill'):'cameraReduced');
      const other=CAMERAS[(cameraIndex+1)%2];
      $('explore-feed').textContent=t('cameraSelect')+' '+other.code;
      label('explore-camera-hold',cameraHeld===null?'cameraHold':'cameraResume');
      $('explore-camera-hold').setAttribute('aria-pressed',String(cameraHeld!==null));
      section.dataset.feed=cameraIndex===0?'hall':'dock';
    }
    function renderWest(){
      const k=state.location,branch=k==='hall'?'workshop':k==='gallery'?'signal':null,open=state.logs.includes('hall'),busy=!!travel||cam;
      $('west-branch').hidden=!branch;
      $('west-branch-button').disabled=!branch||!open||busy;
      $('west-branch-button').textContent=t('westBranch')+(branch?' · '+NODES[branch].code:'');
      label('west-branch-hint',open?'westOpen':'westHint');
      $('west-route-status').textContent=open?'LINK / OK':'LOCKED';
      label('west-route-hint',open?'westOpen':'westHint');
      $('west-count').textContent=state.westNotes.length+' / 2';
      $('west-complete').hidden=state.westNotes.length!==2;
      all('[data-west-note]').forEach(b=>{const key=b.dataset.westNote,found=state.westNotes.includes(key);b.disabled=!found;b.setAttribute('aria-pressed',String(found&&activeExtra===key));b.querySelector('i').textContent=found?'✓':'—';});
      $('west-record').hidden=!activeExtra;
      if(activeExtra){$('west-record-id').textContent='WEST-0'+(EXTRA.indexOf(activeExtra)+1)+' / '+NODES[activeExtra].code;label('west-record-title',activeExtra+'NoteTitle');label('west-record-text',activeExtra+'Note');}
    }
    function renderUI(){
      const k=state.location,n=NODES[k],busy=!!travel;
      section.dataset.location=k;section.dataset.moving=String(busy);section.dataset.camera=String(cam);section.dataset.lifting=String(!!travel?.lifting);
      $('explore-location-code').textContent=n.code+' / L-'+n.deck;label('explore-location-heading',k+'Title');
      $('explore-hud-code').textContent=cam?camera().code:n.code;$('explore-hud-mode').textContent=cam?(renderer?'CCTV / LIVE':'CCTV / MAP'):(renderer?'FIELD / LIVE':'FIELD / MAP');$('explore-hud-floor').textContent='LEVEL '+(cam?0:n.deck);
      $('explore-hud-angle').textContent=cam?'CCTV':degrees();$('explore-look-status').textContent=cam?camera().code:t('look')+' '+degrees();
      $('explore-map-floor').textContent='L-'+n.deck;
      label('explore-object-heading',k+'Object');label('explore-object-info',k+'Info');if(cam)$('explore-feedback').textContent=camera().code+' · '+t(renderer?'cameraLive':'cameraMap');else label('explore-feedback',feedback);
      const prev=route()[index()-1],next=route()[index()+1];
      $('explore-prev').disabled=busy||cam||!prev;$('explore-next').disabled=busy||cam||!next;
      // Keep the existing locked-main-route feedback on the forward button.
      if(isWest(k)){$('explore-prev').disabled=busy||cam||!accessible(prev);$('explore-next').disabled=busy||cam||!accessible(next);}
      label('explore-next-label',k==='lift0'||k==='aux0'?'up':k==='signal'?'westReturn':'next');$('explore-prev').querySelector('span').textContent=t(k==='lift1'||k==='aux1'?'down':k==='workshop'?'westReturn':'prev');
      $('explore-left').disabled=busy||cam;$('explore-right').disabled=busy||cam;$('explore-inspect').disabled=busy||cam||!(LOGS.includes(k)||EXTRA.includes(k));label('explore-inspect-label',state.logs.includes(k)||state.westNotes.includes(k)?'inspectAgain':'inspect');
      $('explore-os-open').hidden=k!=='gallery'&&k!=='vault';$('explore-os-open').disabled=busy||cam;
      $('explore-camera').hidden=k!=='gallery';$('explore-camera').disabled=busy;$('explore-camera').setAttribute('aria-pressed',String(cam));label('explore-camera',cam?'cameraOff':'cameraOn');
      all('[data-exp-node]').forEach(b=>{const id=b.dataset.expNode;b.disabled=busy||cam||!linked(k,id)||isWest(id)&&!state.logs.includes('hall');b.dataset.visited=String(state.visited.includes(id));if(id===k)b.setAttribute('aria-current','location');else b.removeAttribute('aria-current');});
      $('explore-transition').hidden=!busy;if(busy)$('explore-transition-code').textContent=NODES[travel.from].code+' / L-'+NODES[travel.from].deck+' → '+NODES[travel.to].code+' / L-'+NODES[travel.to].deck;
      $('explore-renderer-label').textContent=renderer?'WEBGL / LIVE':'SCHEMATIC';renderLog();audioUI();renderService();renderCamera();renderWest();equipment.setContext(k,visible&&!busy&&!cam,lang);
      if(window.SectorHWorld){
        window.SectorHWorld.field(options.getFacilityMode?options.getFacilityMode():'normal',lang,cam?(cameraIndex===0?'hall':'dock'):state.location);
        if(isWest(k)&&!cam)label('world-field-note',k.startsWith('aux')?'extraLiftWard':'extraWard');
      }
      syncEnvironment();
      options.onUpdate?.();
    }
    function translate(next){lang=Object.hasOwn(WORDS,next)?next:'tr';all('[data-exp-text]').forEach(el=>el.textContent=t(el.dataset.expText));viewport.setAttribute('aria-label',t('viewport'));section.querySelector('.explore-controls').setAttribute('aria-label',t('controlLabel'));section.querySelector('.explore-log-buttons').setAttribute('aria-label',t('journal'));section.querySelector('.service-journal-list').setAttribute('aria-label',t('serviceJournal'));$('explore-travel-progress').setAttribute('aria-label',t('travel'));$('explore-log-progress').setAttribute('aria-label',t('journalProgress'));renderUI();}
    function init(){if(renderer||renderFailed)return;try{renderer=window.SectorHExploreRenderer&&window.SectorHExploreRenderer.create(canvas);}catch(error){renderer=null;}if(!renderer){renderFailed=true;feedback='fallback';}section.dataset.renderer=renderer?'webgl':'fallback';renderUI();}
    function viewAngle(now){return turning?turning.from+(angle-turning.from)*smooth(clamp((now-turning.start)/240)):angle;}
    function scene(now){
      const n=NODES[state.location],lift=n.deck*6;let eye=n.pos.slice(),yaw=viewAngle(now),platform=lift,auxPlatform=lift,gates=[0,0,0,0,0,0,0,0],pitch=-.025;
      if(travel){const from=NODES[travel.from],to=NODES[travel.to],p=clamp((now-travel.start)/travel.duration),q=smooth((p-.13)/.74);
        eye=from.pos.map((v,i)=>v+(to.pos[i]-v)*q);
        if(travel.via){
          // Align to the side doorway before crossing, rather than passing through a rack or wall.
          const a=from.pos,b=to.pos,m=travel.via,d1=Math.hypot(...a.map((v,i)=>v-m[i])),d2=Math.hypot(...b.map((v,i)=>v-m[i])),split=d1/(d1+d2);
          eye=q<split?a.map((v,i)=>v+(m[i]-v)*q/split):m.map((v,i)=>v+(b[i]-v)*(q-split)/(1-split));
        }const target=travel.targetAngle,delta=Math.atan2(Math.sin(target-travel.fromAngle),Math.cos(target-travel.fromAngle));yaw=travel.fromAngle+delta*smooth(travel.lifting?p:(p-.78)/.22);
        if(travel.lifting){const y=from.deck*6+(to.deck-from.deck)*6*q;if(travel.west)auxPlatform=y;else platform=y;}
        if(travel.gate>=0)gates[travel.gate]=smooth(p/.15)*smooth((1-p)/.15);
      }
      const time=cameraTime(now),cameraAngles=CAMERAS.map((_,i)=>cameraYaw(i,time));
      if(cam){const c=camera();eye=c.eye.slice();yaw=cameraDirection(now);cameraAngles[cameraIndex]=yaw;pitch=c.pitch;platform=6;}
      return {...equipment.getScene(),shiftSealed:sealed(),eye,yaw,pitch,lift:platform,auxLift:auxPlatform,gates,time,cameraAngles,notes:state.maintenance,relay:state.logs.includes('hall'),mode:window.SectorHWorld?window.SectorHWorld.number(options.getFacilityMode?options.getFacilityMode():'normal'):0};
    }
    function draw(now){if(!renderer||!visible)return;try{if(renderer.draw(scene(now)))return;}catch(error){}renderer.dispose();renderer=null;renderFailed=true;section.dataset.renderer='fallback';feedback='fallback';renderUI();}
    function endMove(){if(!travel)return;state.location=travel.to;angle=NODES[state.location].yaw;travel=null;if(!state.visited.includes(state.location))state.visited.push(state.location);feedback='arrived';save();renderUI();}
    function frame(now){
      raf=0;if(!visible||document.hidden)return;
      if(turning&&now-turning.start>=240)turning=null;
      if(travel){const p=clamp((now-travel.start)/travel.duration);$('explore-travel-progress').value=Math.round(p*100);if(p>=1)endMove();}
      if(now-lastFrame>=40||!travel&&!options.motion){draw(now);lastFrame=now;}
      if((options.motion&&renderer)||travel)raf=requestAnimationFrame(frame);
    }
    function redraw(){if(!visible||document.hidden)return;draw(performance.now());if(((options.motion&&renderer)||travel)&&!raf)raf=requestAnimationFrame(frame);}
    function move(to){
      if(!visible||travel||cam||!Object.hasOwn(NODES,to)||!linked(state.location,to))return;
      if(!accessible(to)){feedback='locked';renderUI();return;}
      const {lifting,gate,west}=edgeFor(state.location,to);
      const from=NODES[state.location],target=NODES[to],direction=west?Math.atan2(from.pos[0]-target.pos[0],target.pos[2]-from.pos[2]):target.pos[2]>=from.pos[2]?0:Math.PI;
      const via=west&&!lifting&&from.pos[2]!==target.pos[2]?(isWest(state.location)?[target.pos[0],target.pos[1],from.pos[2]]:[from.pos[0],from.pos[1],target.pos[2]]):null;
      // Begin by looking along the passage; end oriented toward the next facility segment.
      turning=null;activeService=null;activeExtra=null;if(!lifting)angle=direction;
      travel={from:state.location,to,start:performance.now(),duration:lifting?2200:west?1950:1350,lifting,gate,west,via,fromAngle:angle,targetAngle:target.yaw};
      feedback=lifting?'liftMoving':'doorMoving';viewport.focus({preventScroll:true});label('explore-transition-label',feedback);$('explore-travel-progress').value=0;
      if(!options.motion){endMove();redraw();return;}
      renderUI();redraw();
    }
    function adjacent(delta){const to=route()[index()+delta];if(to)move(to);}
    function turn(delta){if(!visible||travel||cam)return;const now=performance.now(),from=viewAngle(now);angle+=delta*Math.PI/4;turning=options.motion?{from,start:now}:null;renderUI();redraw();}
    function inspect(){const k=state.location;if(!visible||travel||cam)return;
      if(EXTRA.includes(k)){const fresh=!state.westNotes.includes(k);if(fresh){state.westNotes.push(k);save();}activeExtra=k;feedback=fresh?'extraFound':'extraAgain';renderUI();redraw();$('west-record').focus({preventScroll:true});return;}
      if(!LOGS.includes(k))return;const discovered=!state.logs.includes(k);if(discovered){state.logs.push(k);save();}activeLog=k;feedback=discovered?'found':'readAgain';renderUI();redraw();}
    function stopAudio(){fieldAudio.stopAll();}
    function toggleAudio(){fieldAudio.toggleAmbience();}
    function toggleCamera(){if(travel||state.location!=='gallery')return;cam=!cam;cameraHeld=null;activeService=null;renderUI();redraw();}
    function changeFeed(){if(!cam)return;cameraIndex=(cameraIndex+1)%2;cameraHeld=null;renderUI();redraw();}
    function holdCamera(){if(!cam||!options.motion||!renderer)return;cameraHeld=cameraHeld===null?cameraDirection(performance.now()):null;renderCamera();redraw();}
    function setVisible(value){
      visible=!!value;section.hidden=!visible;
      if(visible){cam=false;init();renderUI();redraw();}
      else{if(raf)cancelAnimationFrame(raf);raf=0;travel=null;turning=null;cam=false;cameraHeld=null;equipment.hide();environment.hide();fieldAudio.setContext({visible:false,location:state.location,busy:false,cam:false});stopAudio();$('explore-reset-confirm').hidden=true;}
    }
    function reset(){turning=null;if(travel)travel=null;state=fresh();equipment.reset();angle=NODES.dock.yaw;cam=false;cameraHeld=null;cameraIndex=0;activeService=null;activeExtra=null;activeLog=null;reportOpen=false;feedback='resetDone';save();$('explore-reset-confirm').hidden=true;renderUI();redraw();viewport.focus({preventScroll:true});}
    $('explore-enter').addEventListener('click',options.onEnter);$('explore-exit').addEventListener('click',options.onExit);
    $('explore-prev').addEventListener('click',()=>adjacent(-1));$('explore-next').addEventListener('click',()=>adjacent(1));$('explore-left').addEventListener('click',()=>turn(-1));$('explore-right').addEventListener('click',()=>turn(1));$('explore-inspect').addEventListener('click',inspect);
    $('west-branch-button').addEventListener('click',()=>move(state.location==='hall'?'workshop':state.location==='gallery'?'signal':''));
    all('[data-west-note]').forEach(b=>b.addEventListener('click',()=>{if(state.westNotes.includes(b.dataset.westNote)){activeExtra=b.dataset.westNote;renderWest();$('west-record').focus({preventScroll:true});$('west-record').scrollIntoView({block:'nearest',behavior:'instant'});}}));
    all('[data-exp-node]').forEach(b=>b.addEventListener('click',()=>move(b.dataset.expNode)));
    all('[data-exp-log]').forEach(b=>b.addEventListener('click',()=>{if(state.logs.includes(b.dataset.expLog)){activeLog=b.dataset.expLog;renderLog();$('explore-log-reader').focus({preventScroll:true});$('explore-log-reader').scrollIntoView({block:'nearest',behavior:'instant'});}}));
    $('explore-report-btn').addEventListener('click',()=>{if(state.logs.length!==4)return;reportOpen=!reportOpen;if(reportOpen){state.report=true;save();}renderLog();});
    $('explore-feed').addEventListener('click',changeFeed);$('explore-camera-hold').addEventListener('click',holdCamera);
    $('explore-service-read').addEventListener('click',readService);
    all('[data-exp-service]').forEach(b=>b.addEventListener('click',()=>{if(state.maintenance.includes(b.dataset.expService)){activeService=b.dataset.expService;renderService();$('explore-service-record').focus({preventScroll:true});$('explore-service-record').scrollIntoView({block:'nearest',behavior:'instant'});}}));
    $('explore-camera').addEventListener('click',toggleCamera);$('explore-ambience').addEventListener('click',toggleAudio);
    $('explore-ambience').hidden=!options.audioReady;$('explore-reset').addEventListener('click',()=>{$('explore-reset-confirm').hidden=false;$('explore-reset-yes').focus();});$('explore-reset-no').addEventListener('click',()=>{$('explore-reset-confirm').hidden=true;$('explore-reset').focus();});$('explore-reset-yes').addEventListener('click',reset);
    viewport.addEventListener('keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const fn={w:()=>adjacent(1),s:()=>adjacent(-1),arrowleft:()=>turn(-1),arrowright:()=>turn(1),e:inspect}[e.key.toLowerCase()];if(fn){e.preventDefault();fn();}});
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();renderer=null;renderFailed=true;section.dataset.renderer='fallback';feedback='fallback';renderUI();});
    canvas.addEventListener('webglcontextrestored',()=>{renderFailed=false;if(visible){init();redraw();}});
    window.addEventListener('resize',redraw);document.addEventListener('visibilitychange',()=>{if(document.hidden){if(raf)cancelAnimationFrame(raf);raf=0;stopAudio();if(travel){travel=null;feedback='arrived';renderUI();}}else redraw();});window.addEventListener('pagehide',()=>{if(raf)cancelAnimationFrame(raf);raf=0;stopAudio();});window.addEventListener('pageshow',()=>{if(visible)redraw();});
    translate(lang);return {setVolume(v){fieldAudio.setVolume(v);},translate,setVisible,refreshEnvironment(){if(visible){renderUI();redraw();}},getRecord:()=>({count:state.logs.length,logs:state.logs.slice(),west:state.westNotes.slice(),equipment:state.equipment.slice(),maintenance:state.maintenance.slice(),location:state.location,cam,busy:!!travel})};
  }
  window.SectorHExplore={create};
})();
