/* H/OS 98 — fictional, local-only workstation. */
(function(){
  'use strict';
  const WORDS={
  "tr": {
    "invite": "Yerel iş istasyonuna bağlan; dosyaları, personel kayıtlarını ve araştırma kataloğunu incele.",
    "enter": "İş istasyonunu aç",
    "stationStatus": "YEREL İŞ İSTASYONU",
    "subtitle": "Araştırma iş istasyonu · Build 9817",
    "back": "Araştırma arşivine dön",
    "backField": "Saha keşfine dön",
    "guest": "Ziyaretçi oturumu",
    "bootMem": "Sanal bellek denetimi",
    "bootDisk": "H: arşiv diski bağlanıyor",
    "bootSession": "H-017 yerel oturumu",
    "skipBoot": "Masaüstüne geç",
    "home": "Çalışma alanı",
    "files": "Dosyalar",
    "cli": "Komut satırı",
    "archive": "Kayıt monitörü",
    "selectApp": "Bir uygulama seç.",
    "welcome": "Hoş geldin, H-017.",
    "welcomeDesc": "Arşiv ortamı kullanıma hazır. Personel dosyalarını oku, bakım komutlarını dene ve yerel kayıtları koru.",
    "filesDesc": "H: diskini incele",
    "cliDesc": "Yerel H-SHELL komutları",
    "archiveDesc": "Araştırma ilerlemesi ve kurtarma",
    "system": "Sistem bilgisi",
    "kernel": "Çekirdek",
    "memory": "Bellek",
    "disk": "Disk",
    "network": "Bağlantı",
    "offline": "Yerel / ağ yok",
    "noteTitle": "Bakım notu",
    "noteDesc": "PUBLIC içindeki START.TXT dosyasından başla. Gerçek bilgisayarında hiçbir değişiklik yapılmaz.",
    "fileBack": "‹ Geri",
    "fileUp": "↑ Üst dizin",
    "diskTree": "H: / DİZİNLER",
    "filename": "Ad",
    "filetype": "Tür",
    "closeFile": "Kapat",
    "run": "Çalıştır",
    "cliHint": "Yalnızca bu simülasyonun komutları çalışır. Geçmiş için ↑/↓ tuşlarını kullan.",
    "monitorTitle": "Araştırma kayıtları",
    "refresh": "Yenile",
    "research": "Laboratuvar görevleri",
    "incidents": "Olay sonuçları",
    "fieldLogs": "Saha günlükleri",
    "recovery": "Mühürlü arşiv",
    "sealed": "KİLİTLİ / SEALED",
    "recoveryDesc": "İki yerel bakım kaydını oku. Parçaları birleştirerek kurgusal arşiv mührünü doğrula.",
    "codeLabel": "Kurtarma ifadesi",
    "verify": "Doğrula",
    "openSealed": "Mühürlü dosyaları aç",
    "secretFinish": "Arşiv koruma kaydı tamamlandı. İki proje hatırası da okundu.",
    "reset": "H/OS keşif kaydını sıfırla",
    "resetConfirm": "Yalnızca H/OS keşfi ve sanal mühür sıfırlansın mı?",
    "yes": "Evet",
    "no": "Vazgeç",
    "desktop": "Masaüstü",
    "fiction": "H/OS 98 özgün bir tarayıcı simülasyonudur. Sanal dosyalar gerçek cihazınızda bulunmaz; gerçek komutlar çalıştırılmaz.",
    "minimize": "Küçült",
    "apps": "Uygulamalar",
    "openApps": "Açık uygulamalar",
    "directories": "Dizinler",
    "fileManager": "Dosya yöneticisi",
    "bootProgress": "Önyükleme ilerlemesi",
    "command": "Komut",
    "fileType": "Metin",
    "folderType": "Dizin",
    "sealedType": "Mühürlü",
    "read": "Okundu",
    "unread": "Okunmadı",
    "listCount": "Öğe sayısı",
    "locked": "Erişim reddedildi: arşiv mühürlü.",
    "notFound": "Sanal yol bulunamadı.",
    "notDirectory": "Bu yol bir dizin değil.",
    "notFile": "Bu yol bir dosya değil.",
    "unknown": "Bilinmeyen komut. help yaz.",
    "badCode": "İfade eşleşmedi.",
    "missingClues": "Önce iki bakım dosyasını da oku.",
    "unlocked": "AÇIK / VERIFIED",
    "success": "Mühür doğrulandı. Dosyalar artık okunabilir.",
    "already": "Mühür zaten açık.",
    "annexYes": "H-00 eki: keşfedildi",
    "annexNo": "H-00 eki: henüz keşfedilmedi",
    "secretRead": "Korunan dosyalar",
    "shellWelcome": "H-SHELL hazır. Komut listesi için help yaz.",
    "help": "help — komut listesi\ndir / ls — dizin içeriği\ncd [yol] — dizin değiştir\ntype / cat <yol> — dosya oku\nopen [yol] — dosya yöneticisinde aç\nstatus — yerel kayıtlar\nverify <ifade> — arşiv mührünü doğrula\nver / whoami — sistem / oturum\ncls / clear — ekranı temizle",
    "startFile": "H/OS 98 / BAŞLANGIÇ\nBu disk yalnızca kurgusal Sector H kayıtlarının bir kopyasını barındırır.\nPUBLIC: işletim bilgileri\nSTAFF: vardiya ve personel notları\nSYS: bakım ayarları\nARCHIVE: araştırma özeti\nMühürlü arşiv için STAFF ve SYS içindeki bakım belgelerini birlikte incele.",
    "aboutFile": "H-017 / YEREL ERİŞİM\nİş istasyonu, araştırma geçmişini gelecek vardiyaya aktarmak için tasarlandı. Buradaki dosyalar salt okunur; gerçek bir ağ bağlantısı yoktur.",
    "staffFile": "VARDİYA 17 / PERSONEL NOTU\nArşiv taşıma denetimi tamamlandı. Kurtarma ifadesinin ilk parçası: H17.\nİkinci parça SYS/RECOVERY.INI içinde saklı. Bir tire ile birleştir.",
    "noticeFile": "PERSONEL DUYURUSU\nKayıp kaynakların yeniden yaratıldığı varsayılmamalıdır. Çalışan kayıtları ve başarısız denemeleri ayrı ayrı koruyun.",
    "sysFile": "[RECOVERY]\nMODE=LOCAL_SIMULATION\nFRAGMENT_2=M08\nSEPARATOR=-\nREQUIRE_STAFF_LOG=TRUE\n; İki bakım dosyasını okumadan doğrulama yapılmaz.",
    "buildFile": "H/OS 98 BUILD 9817\nH-KERNEL 0.98 / H-SHELL 0.98\nHFS-98 / VIRTUAL / READ ONLY\nGerçek işletim sistemi değildir.",
    "kagurnelFile": "KAGURNEL / PROJE HATIRASI\n32 bit x86 hobi çekirdeği fikri. Kaynak dosyaları kayıp; bu metin kaynak kodun kurtarıldığı anlamına gelmez.\nBaşarısız denemeler de yazılım geçmişinin bir parçasıdır.",
    "kaguraFile": "KAGURALINUX / PROJE HATIRASI\nDebian tabanlı aktif açık kaynak dağıtımı. Teknolojik geçmişi korurken modern yazılım geliştirme hedefi.\nGerçek proje: kaguralinux.com.tr\nBu dosya Hazeyn.net içindeki kurgusal arşiv kaydıdır."
  },
  "en": {
    "invite": "Connect to the local workstation and inspect files, staff records and research logs.",
    "enter": "Open workstation",
    "stationStatus": "LOCAL WORKSTATION",
    "subtitle": "Research workstation · Build 9817",
    "back": "Return to research archive",
    "backField": "Return to field exploration",
    "guest": "Visitor session",
    "bootMem": "Virtual memory check",
    "bootDisk": "Mounting H: archive disk",
    "bootSession": "H-017 local session",
    "skipBoot": "Go to desktop",
    "home": "Workspace",
    "files": "Files",
    "cli": "Command line",
    "archive": "Record monitor",
    "selectApp": "Select an application.",
    "welcome": "Welcome, H-017.",
    "welcomeDesc": "The archive is ready. Read staff files, try maintenance commands and preserve local records.",
    "filesDesc": "Inspect the H: disk",
    "cliDesc": "Local H-SHELL commands",
    "archiveDesc": "Research progress and recovery",
    "system": "System information",
    "kernel": "Kernel",
    "memory": "Memory",
    "disk": "Disk",
    "network": "Connection",
    "offline": "Local / offline",
    "noteTitle": "Maintenance note",
    "noteDesc": "Start with START.TXT in PUBLIC. Nothing on your real computer is modified.",
    "fileBack": "‹ Back",
    "fileUp": "↑ Parent",
    "diskTree": "H: / DIRECTORIES",
    "filename": "Name",
    "filetype": "Type",
    "closeFile": "Close",
    "run": "Run",
    "cliHint": "Only simulation commands run. Use ↑/↓ for history.",
    "monitorTitle": "Research records",
    "refresh": "Refresh",
    "research": "Laboratory tasks",
    "incidents": "Incident outcomes",
    "fieldLogs": "Field journals",
    "recovery": "Sealed archive",
    "sealed": "LOCKED / SEALED",
    "recoveryDesc": "Read two local maintenance records. Combine the fragments to verify the fictional archive seal.",
    "codeLabel": "Recovery phrase",
    "verify": "Verify",
    "openSealed": "Open sealed files",
    "secretFinish": "Archive preservation complete. Both project memories have been read.",
    "reset": "Reset H/OS discovery",
    "resetConfirm": "Reset only H/OS discovery and its virtual seal?",
    "yes": "Yes",
    "no": "Cancel",
    "desktop": "Desktop",
    "fiction": "H/OS 98 is an original browser simulation. Virtual files are not on your real device; no real commands are executed.",
    "minimize": "Minimize",
    "apps": "Applications",
    "openApps": "Open applications",
    "directories": "Directories",
    "fileManager": "File manager",
    "bootProgress": "Boot progress",
    "command": "Command",
    "fileType": "Text",
    "folderType": "Directory",
    "sealedType": "Sealed",
    "read": "Read",
    "unread": "Unread",
    "listCount": "Items",
    "locked": "Access denied: archive sealed.",
    "notFound": "Virtual path not found.",
    "notDirectory": "Not a directory.",
    "notFile": "Not a file.",
    "unknown": "Unknown command. Type help.",
    "badCode": "Phrase does not match.",
    "missingClues": "Read both maintenance files first.",
    "unlocked": "OPEN / VERIFIED",
    "success": "Seal verified. Files are now readable.",
    "already": "Seal is already open.",
    "annexYes": "H-00 annex: discovered",
    "annexNo": "H-00 annex: not yet discovered",
    "secretRead": "Preserved files",
    "shellWelcome": "H-SHELL ready. Type help for commands.",
    "help": "help — command list\ndir / ls — list directory\ncd [path] — change directory\ntype / cat <path> — read file\nopen [path] — open file manager\nstatus — local records\nverify <phrase> — verify archive seal\nver / whoami — system / session\ncls / clear — clear screen",
    "startFile": "H/OS 98 / GETTING STARTED\nThis disk contains only a fictional copy of Sector H records.\nPUBLIC: operating information\nSTAFF: shift and staff notes\nSYS: maintenance settings\nARCHIVE: research summary\nFor the sealed archive, inspect the maintenance documents in STAFF and SYS together.",
    "aboutFile": "H-017 / LOCAL ACCESS\nThis workstation was designed to pass research history to the next shift. Files are read-only; there is no real network connection.",
    "staffFile": "SHIFT 17 / STAFF NOTE\nArchive transfer inspection complete. First recovery fragment: H17.\nThe second fragment is in SYS/RECOVERY.INI. Join them with a hyphen.",
    "noticeFile": "STAFF NOTICE\nNever assume lost source files have been recreated. Preserve working records and failed experiments separately.",
    "sysFile": "[RECOVERY]\nMODE=LOCAL_SIMULATION\nFRAGMENT_2=M08\nSEPARATOR=-\nREQUIRE_STAFF_LOG=TRUE\n; Both maintenance files must be read before verification.",
    "buildFile": "H/OS 98 BUILD 9817\nH-KERNEL 0.98 / H-SHELL 0.98\nHFS-98 / VIRTUAL / READ ONLY\nNot a real operating system.",
    "kagurnelFile": "KAGURNEL / PROJECT MEMORY\nA 32-bit x86 hobby kernel idea. Source files are lost; this text does not represent recovered source code.\nFailed experiments are part of software history too.",
    "kaguraFile": "KAGURALINUX / PROJECT MEMORY\nAn active Debian-based open-source distribution. Its goal is modern software development while preserving technological history.\nReal project: kaguralinux.com.tr\nThis file is a fictional archive record in Hazeyn.net."
  },
  "ja": {
    "invite": "ローカル端末に接続し、ファイル・職員記録・研究目録を調べよう。",
    "enter": "端末を開く",
    "stationStatus": "ローカル端末",
    "subtitle": "研究用端末 · Build 9817",
    "back": "研究アーカイブへ戻る",
    "backField": "現地探索に戻る",
    "guest": "ゲストセッション",
    "bootMem": "仮想メモリ検査",
    "bootDisk": "H: アーカイブディスクをマウント",
    "bootSession": "H-017 ローカルセッション",
    "skipBoot": "デスクトップへ",
    "home": "作業領域",
    "files": "ファイル",
    "cli": "コマンドライン",
    "archive": "記録モニター",
    "selectApp": "アプリを選択してください。",
    "welcome": "ようこそ、H-017。",
    "welcomeDesc": "アーカイブの準備完了。職員ファイルを読み、保守コマンドを試し、記録を保全しよう。",
    "filesDesc": "H: ディスクを調べる",
    "cliDesc": "ローカル H-SHELL コマンド",
    "archiveDesc": "研究の進行状況と復旧",
    "system": "システム情報",
    "kernel": "カーネル",
    "memory": "メモリ",
    "disk": "ディスク",
    "network": "接続",
    "offline": "ローカル / オフライン",
    "noteTitle": "保守メモ",
    "noteDesc": "PUBLIC の START.TXT から始めよう。実際の端末には変更を加えません。",
    "fileBack": "‹ 戻る",
    "fileUp": "↑ 上の階層",
    "diskTree": "H: / ディレクトリ",
    "filename": "名前",
    "filetype": "種類",
    "closeFile": "閉じる",
    "run": "実行",
    "cliHint": "シミュレーション専用コマンドです。↑/↓ で履歴を表示。",
    "monitorTitle": "研究記録",
    "refresh": "更新",
    "research": "研究室の課題",
    "incidents": "事故の結果",
    "fieldLogs": "現地日誌",
    "recovery": "封印アーカイブ",
    "sealed": "封印中 / SEALED",
    "recoveryDesc": "2つの保守記録を読み、断片を組み合わせて架空の封印を認証しよう。",
    "codeLabel": "復旧フレーズ",
    "verify": "認証",
    "openSealed": "封印ファイルを開く",
    "secretFinish": "記録保全完了。2つのプロジェクト記録を読みました。",
    "reset": "H/OS の探索記録をリセット",
    "resetConfirm": "H/OS の探索記録と仮想封印だけをリセットしますか？",
    "yes": "はい",
    "no": "キャンセル",
    "desktop": "デスクトップ",
    "fiction": "H/OS 98 はオリジナルのブラウザ内シミュレーションです。実際のファイルやコマンドにはアクセスしません。",
    "minimize": "最小化",
    "apps": "アプリ",
    "openApps": "起動中のアプリ",
    "directories": "ディレクトリ",
    "fileManager": "ファイル管理",
    "bootProgress": "起動進捗",
    "command": "コマンド",
    "fileType": "テキスト",
    "folderType": "フォルダー",
    "sealedType": "封印中",
    "read": "読了",
    "unread": "未読",
    "listCount": "項目数",
    "locked": "アクセス拒否：封印されています。",
    "notFound": "仮想パスが見つかりません。",
    "notDirectory": "ディレクトリではありません。",
    "notFile": "ファイルではありません。",
    "unknown": "不明なコマンド。help を入力。",
    "badCode": "フレーズが一致しません。",
    "missingClues": "先に両方の保守ファイルを読んでください。",
    "unlocked": "認証済み / VERIFIED",
    "success": "認証成功。ファイルを読めます。",
    "already": "すでに認証済みです。",
    "annexYes": "H-00 付録：発見済み",
    "annexNo": "H-00 付録：未発見",
    "secretRead": "保全ファイル",
    "shellWelcome": "H-SHELL 準備完了。help でコマンド一覧。",
    "help": "help — コマンド一覧\ndir / ls — ディレクトリ一覧\ncd [path] — 移動\ntype / cat <path> — ファイルを読む\nopen [path] — ファイル管理で開く\nstatus — ローカル記録\nverify <phrase> — 封印を認証\nver / whoami — システム / セッション\ncls / clear — 画面を消去",
    "startFile": "H/OS 98 / はじめに\n架空の Sector H 記録のみを収録したディスクです。\nPUBLIC：操作情報\nSTAFF：勤務記録\nSYS：保守設定\nARCHIVE：研究概要\n封印アーカイブは STAFF と SYS の保守資料を合わせて確認。",
    "aboutFile": "H-017 / ローカルアクセス\n次の勤務に研究の履歴を引き継ぐための端末。ファイルは読み取り専用で、実際のネットワーク接続はありません。",
    "staffFile": "第17勤務 / 職員メモ\n保管庫の移送確認完了。復旧フレーズの前半：H17。\n後半は SYS/RECOVERY.INI にある。ハイフンで接続すること。",
    "noticeFile": "職員への通知\n失われたソースが復元されたと仮定してはいけない。成功記録と失敗した試行を分けて保管。",
    "sysFile": "[RECOVERY]\nMODE=LOCAL_SIMULATION\nFRAGMENT_2=M08\nSEPARATOR=-\nREQUIRE_STAFF_LOG=TRUE\n; 認証には両方の保守ファイルの読了が必要。",
    "buildFile": "H/OS 98 BUILD 9817\nH-KERNEL 0.98 / H-SHELL 0.98\nHFS-98 / VIRTUAL / READ ONLY\n実物のOSではありません。",
    "kagurnelFile": "KAGURNEL / プロジェクト記録\n32ビット x86 の趣味用カーネル構想。ソースは消失しており、この文書は復元を意味しません。\n失敗した試行もソフトウェアの歴史の一部。",
    "kaguraFile": "KAGURALINUX / プロジェクト記録\nDebian ベースの現役オープンソースディストリビューション。技術の歴史を守りながら現代的な開発を目指す。\n実際のプロジェクト：kaguralinux.com.tr\nこのファイルは Hazeyn.net の架空の記録です。"
  }
};
  const KEY='hazeyn-sector-h-os-v1', SEALED='/ARCHIVE/SEALED', CLUES=['/STAFF/SHIFT17.LOG','/SYS/RECOVERY.INI'];
  const DIRS=['/','/PUBLIC','/STAFF','/SYS','/ARCHIVE',SEALED];
  const FILES=Object.freeze({
    '/PUBLIC/START.TXT':'startFile','/PUBLIC/ABOUT.TXT':'aboutFile',
    '/STAFF/SHIFT17.LOG':'staffFile','/STAFF/NOTICE.TXT':'noticeFile',
    '/SYS/RECOVERY.INI':'sysFile','/SYS/BUILD.TXT':'buildFile',
    '/ARCHIVE/RESEARCH.LOG':'research','/ARCHIVE/INCIDENT.LOG':'incidents','/ARCHIVE/SURVEY.LOG':'fieldLogs',
    '/ARCHIVE/SEALED/KAGURNEL.MEM':'kagurnelFile','/ARCHIVE/SEALED/KAGURA.NFO':'kaguraFile'
  });
  const APPS=['home','files','cli','archive'];
  const $=id=>document.getElementById(id), all=s=>Array.from(document.querySelectorAll(s));
  const name=p=>p.split('/').pop()||'H:', parent=p=>p.slice(0,p.lastIndexOf('/'))||'/';
  const drive=p=>'H:\\'+p.slice(1).replaceAll('/','\\');
  const secret=p=>p===SEALED||p.startsWith(SEALED+'/');
  const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
  function normalize(raw,base){
    raw=raw.trim().replaceAll('\\','/').toUpperCase();
    if(raw.startsWith('H:')){raw='/'+raw.slice(2).replace(/^\/+/, '');}
    if(!/^[A-Z0-9_./ -]*$/.test(raw))return null;
    const parts=raw.startsWith('/')?[]:base.split('/').filter(Boolean);
    for(const part of raw.split('/')){if(!part||part==='.')continue;if(part==='..')parts.pop();else parts.push(part);}
    return '/'+parts.join('/');
  }
  function fresh(){return {read:[],unlocked:false};}
  function load(){
    try{const v=JSON.parse(localStorage.getItem(KEY));if(!v||!Array.isArray(v.read))return fresh();
      const read=[...new Set(v.read.filter(p=>typeof p==='string'&&own(FILES,p)))];
      const unlocked=v.unlocked===true&&CLUES.every(p=>read.includes(p));
      return {read:read.filter(p=>unlocked||!secret(p)),unlocked};
    }catch(e){return fresh();}
  }
  function create(options){
    let state=load(),lang=own(WORDS,options.lang)?options.lang:'tr',visible=false,booted=false,bootTimer=0,bootStep=0;
    let app='home',opened=new Set(['home']),folder='/',back=[],selectedFile=null,cliFolder='/',history=[],historyIndex=0,historyDraft='',logs=[],statusKey='',feedbackKey='',returnPhase='terminal';
    const section=$('os-section'),desktop=$('os-desktop'),input=$('os-cli-input');
    const t=k=>WORDS[lang][k]||k;
    const label=(id,key)=>{$(id).textContent=t(key);};
    const known=p=>DIRS.includes(p)||own(FILES,p);
    const blocked=p=>secret(p)&&!state.unlocked;
    const record=()=>{const r=options.getRecord();return {research:Math.max(0,Math.min(4,Number(r.research)||0)),incidents:Math.max(0,Math.min(2,Number(r.incidents)||0)),fieldLogs:Math.max(0,Math.min(4,Number(r.field)||0)),annex:r.annex===true};};
    const children=p=>DIRS.filter(d=>d!=='/'&&parent(d)===p).concat(Object.keys(FILES).filter(f=>parent(f)===p&&!blocked(f)));
    function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){/* session only */}options.onUpdate?.();}
    function readFile(p){if(!state.read.includes(p)){state.read.push(p);save();}}
    function fileText(p){
      const key=FILES[p],r=record();
      if(key==='research')return 'RESEARCH.LOG / LOCAL INDEX\n'+t('research')+': '+r.research+' / 4';
      if(key==='incidents')return 'INCIDENT.LOG / LOCAL INDEX\n'+t('incidents')+': '+r.incidents+' / 2\n'+t(r.annex?'annexYes':'annexNo');
      if(key==='fieldLogs')return 'SURVEY.LOG / LOCAL INDEX\n'+t('fieldLogs')+': '+r.fieldLogs+' / 4';
      return t(key);
    }
    function status(key){statusKey=key;$('os-file-status').textContent=key?t(key):t('listCount')+': '+children(folder).length;}
    function setApp(next,focus=true){
      app=APPS.includes(next)?next:null;if(app)opened.add(app);
      $('os-window').hidden=!app;$('os-wallpaper').hidden=!!app;
      all('[data-os-panel]').forEach(el=>el.hidden=el.dataset.osPanel!==app);
      all('[data-os-app]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.osApp===app)));
      all('[data-os-task]').forEach(b=>{b.hidden=!opened.has(b.dataset.osTask);b.setAttribute('aria-pressed',String(b.dataset.osTask===app));});
      if(app){label('os-window-title',app);if(app==='files')renderFiles();if(app==='archive')renderArchive();if(app==='cli'){renderCLI();}if(focus)(app==='cli'?input:$('os-window-title')).focus({preventScroll:true});}
      else if(focus)$('os-show-desktop').focus({preventScroll:true});
    }
    function navigate(p,remember=true,focus=false){
      if(!known(p)){status('notFound');return false;}
      if(blocked(p)){status('locked');return false;}
      if(!DIRS.includes(p)){status('notDirectory');return false;}
      if(folder!==p&&remember){back.push(folder);if(back.length>50)back.shift();}
      folder=p;selectedFile=null;statusKey='';renderFiles();
      if(focus)$('os-file-list').querySelector('button')?.focus({preventScroll:true});
      return true;
    }
    function showFile(p,focus=true){
      if(!known(p)){status('notFound');return false;}
      if(blocked(p)){status('locked');return false;}
      if(!own(FILES,p)){status('notFile');return false;}
      if(folder!==parent(p))navigate(parent(p));
      selectedFile=p;readFile(p);statusKey='';renderFiles();renderArchive();
      if(focus)$('os-file-name').focus({preventScroll:true});return true;
    }
    function renderFiles(){
      $('os-path').textContent=drive(folder);$('os-file-back').disabled=!back.length;$('os-file-up').disabled=folder==='/';
      all('[data-os-folder]').forEach(b=>{b.dataset.locked=String(blocked(b.dataset.osFolder));if(b.dataset.osFolder===folder)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current');});
      const list=$('os-file-list');list.replaceChildren();
      children(folder).forEach(p=>{
        const dir=DIRS.includes(p),locked=blocked(p),b=document.createElement('button'),left=document.createElement('span'),mark=document.createElement('i'),title=document.createElement('b'),type=document.createElement('span');
        b.type='button';b.className='hos-file-row';b.dataset.osPath=p;b.dataset.locked=String(locked);
        if(!dir)b.setAttribute('aria-pressed',String(selectedFile===p));
        mark.className='hos-file-mark';mark.textContent=locked?'▣':dir?'▸':state.read.includes(p)?'✓':'▤';mark.setAttribute('aria-hidden','true');
        title.textContent=name(p);type.textContent=t(locked?'sealedType':dir?'folderType':'fileType');
        if(!dir)b.setAttribute('aria-label',name(p)+' · '+t(state.read.includes(p)?'read':'unread'));
        left.append(mark,title);b.append(left,type);list.append(b);
      });
      $('os-file-reader').hidden=!selectedFile;
      if(selectedFile){$('os-file-name').textContent=name(selectedFile);$('os-file-content').textContent=fileText(selectedFile);}
      status(statusKey);
    }
    function renderArchive(){
      const r=record();
      [['research','research',4],['incident','incidents',2],['field','fieldLogs',4]].forEach(([id,key,max])=>{$('os-'+id+'-count').textContent=r[key]+' / '+max;$('os-'+id+'-progress').value=r[key];});
      label('os-annex-status',r.annex?'annexYes':'annexNo');
      section.querySelector('.hos-recovery').dataset.open=String(state.unlocked);
      label('os-recovery-status',state.unlocked?'unlocked':'sealed');
      ['staff','sys'].forEach((id,i)=>{const el=$('os-clue-'+id),done=state.read.includes(CLUES[i]);el.dataset.read=String(done);el.textContent=CLUES[i].slice(1)+' · '+t(done?'read':'unread');});
      $('os-code-form').hidden=state.unlocked;$('os-open-sealed').hidden=!state.unlocked;
      $('os-code-feedback').textContent=feedbackKey?t(feedbackKey):'';
      const count=state.read.filter(secret).length;$('os-secret-count').hidden=!state.unlocked;$('os-secret-count').textContent=t('secretRead')+': '+count+' / 2';
      $('os-secret-finish').hidden=!state.unlocked||count!==2;
    }
    function verifyCode(value){
      if(state.unlocked)return 'already';
      if(!CLUES.every(p=>state.read.includes(p)))return 'missingClues';
      if(value.trim().toUpperCase()!=='H17-M08')return 'badCode';
      state.unlocked=true;save();return 'success';
    }
    // Log entries are text or references to translated messages/files. No actual shell executes.
    const msg=(key,error=false)=>({key,error}), raw=(text)=>({text}), file=p=>({file:p});
    function renderCLI(){
      const out=$('os-cli-output'),fragment=document.createDocumentFragment();
      logs.forEach(entry=>{
        if(entry.command!==undefined){const line=document.createElement('div');line.className='hos-command-line';line.textContent=entry.prompt+'>'+entry.command;fragment.append(line);}
        entry.lines.forEach(result=>{const line=document.createElement('div');line.className='hos-terminal-text'+(result.error?' hos-terminal-error':'');
          if(result.key)line.textContent=t(result.key);
          else if(result.file)line.textContent=fileText(result.file);
          else if(result.status){const r=result.status;line.textContent=t('research')+': '+r.research+' / 4\n'+t('incidents')+': '+r.incidents+' / 2\n'+t('fieldLogs')+': '+r.fieldLogs+' / 4\n'+t(r.annex?'annexYes':'annexNo')+'\n'+t(result.unlocked?'unlocked':'sealed');}
          else if(result.list)line.textContent=result.list.map(p=>(DIRS.includes(p)?'<DIR>  ':'       ')+name(p)).join('\n');
          else line.textContent=result.text||'';
          fragment.append(line);
        });
      });
      out.replaceChildren(fragment);out.scrollTop=out.scrollHeight;$('os-cli-prompt').textContent=drive(cliFolder)+'>';
    }
    function shell(command){
      const commandText=command.trim().slice(0,160);if(!commandText)return;
      const matched=commandText.match(/^(\S+)(?:\s+(.*))?$/),cmd=matched[1].toLowerCase(),arg=matched[2]||'',prompt=drive(cliFolder);
      if(history.at(-1)!==commandText)history.push(commandText);if(history.length>40)history.shift();historyIndex=history.length;historyDraft='';
      let lines=[],p=normalize(arg,cliFolder),launch=false;
      if(cmd==='cls'||cmd==='clear'){logs=[];renderCLI();return;}
      if(cmd==='help'){lines=[msg('help')];}
      else if(cmd==='ver')lines=[raw('H/OS 98 BUILD 9817 / H-SHELL 0.98')];
      else if(cmd==='whoami')lines=[raw('H-017 / LOCAL / VISITOR')];
      else if(cmd==='status')lines=[{status:record(),unlocked:state.unlocked}];
      else if(cmd==='verify'){const key=verifyCode(arg);feedbackKey=key;lines=[msg(key,key==='badCode'||key==='missingClues')];renderArchive();}
      else if(['dir','ls','cd','type','cat','open'].includes(cmd)){
        if(!p||!known(p))lines=[msg('notFound',true)];
        else if(blocked(p))lines=[msg('locked',true)];
        else if(cmd==='dir'||cmd==='ls'||cmd==='cd'){
          if(!DIRS.includes(p))lines=[msg('notDirectory',true)];
          else if(cmd==='cd'){cliFolder=p;lines=[raw(drive(p))];}
          else lines=[raw(drive(p)),{list:children(p)}];
        }else if(cmd==='type'||cmd==='cat'){
          if(!own(FILES,p))lines=[msg('notFile',true)];else{readFile(p);lines=[file(p)];renderArchive();}
        }else if(cmd==='open'){launch=true;lines=[raw(drive(p))];}
      }else lines=[msg('unknown',true)];
      logs.push({prompt,command:commandText,lines});if(logs.length>50)logs.shift();renderCLI();
      if(launch){setApp('files');if(DIRS.includes(p))navigate(p);else showFile(p);}
    }
    function translate(next){
      lang=own(WORDS,next)?next:'tr';all('[data-os-text]').forEach(el=>el.textContent=t(el.dataset.osText));
      label('os-exit',returnPhase==='explore'?'backField':'back');
      const attrs=[['#os-minimize','minimize'],['#os-close','closeFile'],['.hos-launcher','apps'],['#os-task-list','openApps'],['.hos-folder-tree','directories'],['[data-os-panel="files"]','fileManager'],['[data-os-panel="cli"]','cli'],['[data-os-panel="archive"]','archive'],['#os-boot-progress','bootProgress'],['#os-cli-input','command'],['#os-research-progress','research'],['#os-incident-progress','incidents'],['#os-field-progress','fieldLogs']];
      attrs.forEach(([selector,key])=>document.querySelector(selector).setAttribute('aria-label',t(key)));
      if(app)label('os-window-title',app);renderFiles();renderArchive();renderCLI();
    }
    function finishBoot(focus=true){clearTimeout(bootTimer);bootTimer=0;booted=true;$('os-boot').hidden=true;desktop.hidden=false;setApp(app||'home',focus);}
    function startBoot(){bootStep=0;desktop.hidden=true;$('os-boot').hidden=false;$('os-boot-progress').value=0;all('#os-boot-lines li').forEach(el=>el.dataset.done='false');
      function step(){if(!visible)return;bootStep++;all('#os-boot-lines li').forEach((el,i)=>el.dataset.done=String(i<bootStep));$('os-boot-progress').value=bootStep;if(bootStep===3)bootTimer=setTimeout(()=>finishBoot(false),240);else bootTimer=setTimeout(step,350);}
      bootTimer=setTimeout(step,350);
    }
    function setVisible(value,source){
      visible=!!value;section.hidden=!visible;
      if(visible){returnPhase=source==='explore'?'explore':'terminal';label('os-exit',returnPhase==='explore'?'backField':'back');renderArchive();if(!booted&&options.motion)startBoot();else finishBoot(false);}
      else{clearTimeout(bootTimer);bootTimer=0;$('os-reset-confirm').hidden=true;}
    }
    function reset(){
      state=fresh();save();folder='/';cliFolder='/';back=[];selectedFile=null;feedbackKey='';statusKey='';logs=[{lines:[msg('shellWelcome')]}];history=[];historyIndex=0;historyDraft='';input.value='';$('os-code').value='';$('os-reset-confirm').hidden=true;renderFiles();renderArchive();renderCLI();$('os-reset').focus();
    }
    $('os-enter').addEventListener('click',options.onEnter);$('explore-os-open').addEventListener('click',options.onEnter);$('os-exit').addEventListener('click',options.onExit);
    $('os-skip-boot').addEventListener('click',()=>finishBoot());
    all('[data-os-app]').forEach(b=>b.addEventListener('click',()=>setApp(b.dataset.osApp)));
    all('[data-os-launch]').forEach(b=>b.addEventListener('click',()=>setApp(b.dataset.osLaunch)));
    all('[data-os-task]').forEach(b=>b.addEventListener('click',()=>setApp(app===b.dataset.osTask?null:b.dataset.osTask)));
    $('os-minimize').addEventListener('click',()=>setApp(null));$('os-close').addEventListener('click',()=>{opened.delete(app);setApp(null);});$('os-show-desktop').addEventListener('click',()=>setApp(null));
    $('os-start-file').addEventListener('click',()=>{setApp('files');showFile('/PUBLIC/START.TXT');});
    all('[data-os-folder]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.osFolder)));
    $('os-file-list').addEventListener('click',e=>{const b=e.target.closest('[data-os-path]');if(!b)return;const p=b.dataset.osPath;if(DIRS.includes(p))navigate(p,true,true);else showFile(p);});
    $('os-file-back').addEventListener('click',()=>{if(back.length)navigate(back.pop(),false);});$('os-file-up').addEventListener('click',()=>navigate(parent(folder)));
    $('os-file-close').addEventListener('click',()=>{const p=selectedFile;selectedFile=null;renderFiles();all('[data-os-path]').find(b=>b.dataset.osPath===p)?.focus({preventScroll:true});});
    $('os-cli-form').addEventListener('submit',e=>{e.preventDefault();const v=input.value;input.value='';shell(v);if(app==='cli')input.focus();});
    all('[data-os-command]').forEach(b=>b.addEventListener('click',()=>{shell(b.dataset.osCommand);if(app==='cli')input.focus();}));
    input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();if(historyIndex===history.length)historyDraft=input.value;historyIndex=Math.max(0,Math.min(history.length,historyIndex+(e.key==='ArrowUp'?-1:1)));input.value=historyIndex===history.length?historyDraft:history[historyIndex];}});
    $('os-code-form').addEventListener('submit',e=>{e.preventDefault();feedbackKey=verifyCode($('os-code').value);$('os-code').value='';renderArchive();if(state.unlocked)$('os-open-sealed').focus();});
    $('os-open-sealed').addEventListener('click',()=>{setApp('files');navigate(SEALED,true,true);});
    $('os-refresh').addEventListener('click',renderArchive);
    $('os-reset').addEventListener('click',()=>{$('os-reset-confirm').hidden=false;$('os-reset-no').focus();});
    $('os-reset-no').addEventListener('click',()=>{$('os-reset-confirm').hidden=true;$('os-reset').focus();});
    $('os-reset-yes').addEventListener('click',reset);
    logs=[{lines:[msg('shellWelcome')]}];translate(lang);$('os-invitation').hidden=false;
    return {translate,setVisible,getRecord:()=>({count:state.unlocked?state.read.filter(secret).length:0,files:state.unlocked?state.read.filter(secret):[]})};
  }
  window.SectorHOS={create};
})();
