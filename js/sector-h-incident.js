/* Sector H BM5 — an original fictional archive incident. No real systems or files are accessed. */
(function(){
  'use strict';
  var WORDS={
  "tr": {
    "inviteTitle": "Yeni tesis anonsu: H-17",
    "inviteText": "R-17 kaydı oluşturuldu; ancak arşivde beklenmeyen bir yankı belirdi. Kontrol odası yardım bekliyor.",
    "inviteDone": "H-17 olay kaydı doğrulandı. Araştırma sonuçlarını tekrar inceleyebilirsin.",
    "enter": "Kontrol odasına geç",
    "resume": "Kontrol odasına dön",
    "alert": "ARŞİV UYARISI",
    "resolved": "OLAY KAYDI DOĞRULANDI",
    "subtitle": "Arşiv Yankısı",
    "intro": "R-17'nin kaydı arşive ulaştı. Aynı sinyal ikinci kez, farklı bir kimlikle döndü. Ziyaretçi H-017, kayıtları inceleyip sanal arşivin bütünlüğünü koru.",
    "back": "Araştırma arşivine dön",
    "controlTitle": "Merkezi Kontrol",
    "paAlert": "Arşiv bütünlüğü uyarısı. Ziyaretçi H-017, lütfen kontrol kayıtlarını inceleyin.",
    "paRoute": "Yetkilendirme tamamlandı. Veri hattının doğruluğunu kontrol edin.",
    "paChoice": "Özgün arşiv güvenli. Araştırma kararınızı bekliyoruz.",
    "paDone": "Olay kaydı doğrulandı. Teşekkürler, H-017.",
    "playSound": "İngilizce ilk anonsu dinle",
    "stopSound": "Anonsu durdur",
    "audioReady": "İsteğe bağlı ses · Altyazı yukarıda.",
    "audioPlaying": "İlk anons oynatılıyor.",
    "audioError": "Ses oynatılamadı. Yazılı anons kullanılabilir.",
    "audioQuiet": "Ses seviyesi sıfır; anons metni gösteriliyor.",
    "stepsLabel": "Olay aşamaları",
    "stepLogs": "Kayıtları incele",
    "stepRoute": "Veri hattını kur",
    "stepChoice": "Karar ver",
    "stepResult": "Olay kaydı",
    "endingCount": "Keşfedilen sonuçlar",
    "reset": "Olay kaydını sıfırla",
    "resetConfirm": "Yalnızca olayın ilerlemesi, sonuçları ve gizli kaydı silinsin mi?",
    "yes": "Evet",
    "no": "Vazgeç",
    "logsTitle": "Yetkilendirme terminali",
    "logsDesc": "Üç kontrol kaydını oku. Her biri, üç haneli geçici erişim koduna ait bir parçayı ve veri hattı için bir ipucunu içeriyor.",
    "logArchive": "Arşiv kaydı",
    "logSignal": "Sinyal kaydı",
    "logSession": "Oturum kaydı",
    "logEmpty": "Okumak için bir kayıt seç.",
    "archiveEntry": "ARC-09: Arşiv işareti 7. Özgün kayıt sağlam; yankı kaynağı güvenilir değil. Veri hattının kaynağı özgün arşiv olmalı.",
    "signalEntry": "R-17: Sinyal işareti 2. Kopyaları ayırmak için doğrudan aktarım yerine yalıtılmış tampon kullan.",
    "sessionEntry": "H-017: Oturum işareti 4. Sağlama toplamı kontrolü yapılmadan hiçbir kayıt doğrulanmış sayılmamalı.",
    "codeLabel": "Erişim kodu",
    "codeOrder": "Sıra: OTURUM → ARŞİV → SİNYAL.",
    "authorize": "Yetkilendir",
    "codeReady": "Kayıtların üçünü de incele ve kodu doğrula.",
    "codeReadAll": "Önce üç kontrol kaydını da aç.",
    "codeWrong": "Kod uyuşmuyor. Hanelerin sırasını ve kayıtları yeniden kontrol et.",
    "codeGood": "Yetki onaylandı. Veri hattına erişim açıldı.",
    "logsNext": "Veri hattına geç",
    "routeTitle": "Veri hattı konsolu",
    "routeDesc": "Yankıyı özgün kayıttan ayırmak için kaynağı, aktarım yolunu ve doğrulama yöntemini seç. Kontrol kayıtlarını tekrar inceleyebilirsin.",
    "source": "Kaynak",
    "echo": "Yankı",
    "archive": "Özgün arşiv",
    "path": "Aktarım yolu",
    "direct": "Doğrudan",
    "buffer": "Yalıtılmış tampon",
    "check": "Bütünlük denetimi",
    "verify": "Sağlama toplamı",
    "raw": "Ham veri",
    "routeReady": "Üç hattı seç ve bağlantıyı doğrula.",
    "routeIncomplete": "Önce üç aşamanın her biri için bir seçim yap.",
    "routeWrong": "İşaretlenen aşamalar kayıtlarla uyuşmuyor. İpuçlarını tekrar incele.",
    "routeGood": "Hat doğrulandı. Özgün veri ve yankı ayrıldı.",
    "verifyRoute": "Hattı doğrula",
    "routeNext": "Arşiv kararına geç",
    "reviewLogs": "Kayıtlara dön",
    "choiceTitle": "Arşiv kararı",
    "choiceDesc": "Özgün kayıt güvenli. Yankı, bağımsız bir kopya olarak ayrıldı. Şimdi kurgusal arşivin nasıl devam edeceğine sen karar vereceksin. İki yaklaşım da özgün veriyi korur.",
    "restoreTitle": "Arşivi uzlaştır",
    "restoreDesc": "Yankıyı ayrı bir günlükte belgeleyip doğrulanmış arşivi normal işleyişine döndür.",
    "preserveTitle": "Yankıyı koru",
    "preserveDesc": "Ayrıştırılan yankının kopyasını salt okunur bir araştırma koleksiyonuna al.",
    "seen": "Kayıt bulundu",
    "reviewRoute": "Veri hattını incele",
    "restoreResult": "SON A — Uzlaştırılmış arşiv",
    "restoreStory": "Kontrol odasının uyarısı söndü. Doğrulanmış arşiv normal işleyişine döndü; yankı bir olay günlüğünde belgelendi. H-017, kesintiden sonra bilginin sürekliliğini korudun.",
    "preserveResult": "SON B — Korunan yankı",
    "preserveStory": "Özgün arşiv değişmeden kaldı. Yankının yalıtılmış, salt okunur kopyası gelecekteki incelemeler için saklandı. H-017, bilinmeyeni silmeden korumanın bir yolunu buldun.",
    "integrity": "Özgün arşiv",
    "integrityOk": "KORUNDU",
    "record": "Olay kaydı",
    "recordOk": "DOĞRULANDI",
    "otherEnding": "Diğer kararı dene",
    "annexHint": "İki kayıt karşılaştırıldı. Terminalde listelenmemiş bir adres belirdi.",
    "unknown": "Bilinmeyen kayıt",
    "annexTitle": "Listelenmemiş oda",
    "annexStory": "Bir arşiv, yalnızca çalışan şeylerden oluşmaz. Kaybolan kaynaklar, iptal edilen oyunlar ve yarım kalan projeler de bir geliştiricinin tarihidir. Sonraki deneyi tasarla; izlerini silme.",
    "annexSign": "— Arşiv görevlisi",
    "annexUnlocked": "Gizli kayıt keşfedildi.",
    "fiction": "Özgün, kurgusal veri arşivi senaryosu. Gerçek sistem veya dosyalara erişilmez."
  },
  "en": {
    "inviteTitle": "New facility bulletin: H-17",
    "inviteText": "The R-17 record is complete, but an unexpected echo appeared in the archive. Control needs assistance.",
    "inviteDone": "The H-17 incident record is verified. You can review the research outcomes.",
    "enter": "Enter control room",
    "resume": "Return to control room",
    "alert": "ARCHIVE ALERT",
    "resolved": "INCIDENT RECORD VERIFIED",
    "subtitle": "Archive Echo",
    "intro": "The R-17 record reached the archive. The same signal returned under a different identifier. Visitor H-017, examine the records and preserve the virtual archive’s integrity.",
    "back": "Return to research archive",
    "controlTitle": "Central Control",
    "paAlert": "Archive integrity alert. Visitor H zero one seven, please review the control records.",
    "paRoute": "Clearance confirmed. Verify the virtual data route.",
    "paChoice": "The original archive is safe. Awaiting your research decision.",
    "paDone": "Incident record verified. Thank you, H-017.",
    "playSound": "Play initial English bulletin",
    "stopSound": "Stop bulletin",
    "audioReady": "Optional audio · Caption above on playback.",
    "audioPlaying": "Playing initial bulletin.",
    "audioError": "Audio unavailable. The written bulletin remains available.",
    "audioQuiet": "Volume is zero; bulletin text is displayed.",
    "stepsLabel": "Incident stages",
    "stepLogs": "Review records",
    "stepRoute": "Configure data route",
    "stepChoice": "Make a decision",
    "stepResult": "Incident report",
    "endingCount": "Endings discovered",
    "reset": "Reset incident record",
    "resetConfirm": "Clear only incident progress, endings and the hidden record?",
    "yes": "Yes",
    "no": "Cancel",
    "logsTitle": "Clearance terminal",
    "logsDesc": "Read the three control records. Each contains one digit of the temporary access code and a clue for the virtual data route.",
    "logArchive": "Archive record",
    "logSignal": "Signal record",
    "logSession": "Session record",
    "logEmpty": "Select a record to read.",
    "archiveEntry": "ARC-09: Archive marker 7. The original record is intact; the echo is not a reliable source. Use the original archive as the data source.",
    "signalEntry": "R-17: Signal marker 2. Use an isolated buffer instead of direct transfer to separate the duplicates.",
    "sessionEntry": "H-017: Session marker 4. A record must not be considered verified without a checksum comparison.",
    "codeLabel": "Access code",
    "codeOrder": "Order: SESSION → ARCHIVE → SIGNAL.",
    "authorize": "Authorize",
    "codeReady": "Review all three records and verify the code.",
    "codeReadAll": "Open all three control records first.",
    "codeWrong": "Code mismatch. Check the order and records again.",
    "codeGood": "Clearance confirmed. Data route access granted.",
    "logsNext": "Continue to data route",
    "routeTitle": "Data route console",
    "routeDesc": "Select the source, transfer path and verification method to isolate the echo from the original record. You can review the control records again.",
    "source": "Source",
    "echo": "Echo",
    "archive": "Original archive",
    "path": "Transfer path",
    "direct": "Direct",
    "buffer": "Isolated buffer",
    "check": "Integrity check",
    "verify": "Checksum",
    "raw": "Raw data",
    "routeReady": "Select each stage and verify the connection.",
    "routeIncomplete": "Make a choice for each of the three stages first.",
    "routeWrong": "The marked stages do not match the records. Review the clues.",
    "routeGood": "Route verified. Original data and echo are separated.",
    "verifyRoute": "Verify route",
    "routeNext": "Continue to archive decision",
    "reviewLogs": "Review records",
    "choiceTitle": "Archive decision",
    "choiceDesc": "The original record is safe. The echo has been separated into an independent copy. Decide how the fictional archive should proceed. Both approaches preserve the original data.",
    "restoreTitle": "Reconcile archive",
    "restoreDesc": "Document the echo in a separate log and return the verified archive to normal operation.",
    "preserveTitle": "Preserve the echo",
    "preserveDesc": "Place a copy of the isolated echo in a read-only research collection.",
    "seen": "Record discovered",
    "reviewRoute": "Review data route",
    "restoreResult": "ENDING A — Reconciled archive",
    "restoreStory": "The control room alert cleared. The verified archive resumed normal operation, and the echo was documented in an incident log. H-017, you preserved continuity after the interruption.",
    "preserveResult": "ENDING B — Preserved echo",
    "preserveStory": "The original archive remains unchanged. An isolated read-only copy of the echo was saved for future study. H-017, you found a way to preserve the unknown without erasing it.",
    "integrity": "Original archive",
    "integrityOk": "PRESERVED",
    "record": "Incident record",
    "recordOk": "VERIFIED",
    "otherEnding": "Try the other decision",
    "annexHint": "Both reports compared. An undocumented address appeared in the terminal.",
    "unknown": "Unknown record",
    "annexTitle": "Unlisted room",
    "annexStory": "An archive is not made only of things that work. Lost sources, abandoned games and unfinished projects are also part of a developer’s history. Design the next experiment; keep its traces.",
    "annexSign": "— The archivist",
    "annexUnlocked": "Hidden record discovered.",
    "fiction": "Original fictional data archive story. No real systems or files are accessed."
  },
  "ja": {
    "inviteTitle": "施設内通知：H-17",
    "inviteText": "R-17の記録が完了しましたが、アーカイブに予期しない反響が生じました。管制室が支援を求めています。",
    "inviteDone": "H-17の事象記録は確認済みです。研究結果を再確認できます。",
    "enter": "管制室へ",
    "resume": "管制室に戻る",
    "alert": "アーカイブ警告",
    "resolved": "事象記録確認済み",
    "subtitle": "アーカイブの反響",
    "intro": "R-17の記録がアーカイブに届きました。同じ信号が別の識別子で戻ってきました。訪問者H-017、記録を調べ、仮想アーカイブの完全性を保ってください。",
    "back": "研究アーカイブへ戻る",
    "controlTitle": "中央管制",
    "paAlert": "アーカイブの完全性に関する警告。訪問者H-017、管制記録を確認してください。",
    "paRoute": "認証完了。仮想データ経路を確認してください。",
    "paChoice": "元のアーカイブは安全です。研究上の判断を待っています。",
    "paDone": "事象記録を確認しました。H-017、ご協力ありがとうございます。",
    "playSound": "最初の英語アナウンスを再生",
    "stopSound": "アナウンスを停止",
    "audioReady": "任意の音声・再生中は上に字幕を表示。",
    "audioPlaying": "最初のアナウンスを再生中。",
    "audioError": "音声を再生できません。文字の通知を確認できます。",
    "audioQuiet": "音量はゼロです。通知文を表示します。",
    "stepsLabel": "事象の進行段階",
    "stepLogs": "記録を確認",
    "stepRoute": "データ経路を設定",
    "stepChoice": "判断する",
    "stepResult": "事象報告",
    "endingCount": "発見した結末",
    "reset": "事象記録をリセット",
    "resetConfirm": "事象の進行状況、結末、隠し記録のみ消去しますか？",
    "yes": "はい",
    "no": "キャンセル",
    "logsTitle": "認証端末",
    "logsDesc": "3つの管制記録を読んでください。それぞれ3桁の一時アクセスコードの1桁と、仮想データ経路のヒントが含まれています。",
    "logArchive": "アーカイブ記録",
    "logSignal": "信号記録",
    "logSession": "セッション記録",
    "logEmpty": "読む記録を選択してください。",
    "archiveEntry": "ARC-09：アーカイブ識別値は7。元の記録は無事だが、反響は信頼できる情報源ではない。データ源には元のアーカイブを使用すること。",
    "signalEntry": "R-17：信号識別値は2。重複を分離するため、直接転送ではなく分離バッファを使用すること。",
    "sessionEntry": "H-017：セッション識別値は4。チェックサムの照合なしに記録を確認済みとして扱わないこと。",
    "codeLabel": "アクセスコード",
    "codeOrder": "順番：セッション → アーカイブ → 信号。",
    "authorize": "認証する",
    "codeReady": "3つの記録を確認し、コードを照合してください。",
    "codeReadAll": "まず3つすべての管制記録を開いてください。",
    "codeWrong": "コードが一致しません。桁の順番と記録を再確認してください。",
    "codeGood": "認証済み。データ経路へのアクセスが許可されました。",
    "logsNext": "データ経路へ",
    "routeTitle": "データ経路コンソール",
    "routeDesc": "元の記録から反響を分離するため、情報源、転送経路、検証方法を選択してください。管制記録を再び確認できます。",
    "source": "情報源",
    "echo": "反響",
    "archive": "元のアーカイブ",
    "path": "転送経路",
    "direct": "直接",
    "buffer": "分離バッファ",
    "check": "完全性チェック",
    "verify": "チェックサム",
    "raw": "未検証データ",
    "routeReady": "各段階を選択し、接続を検証してください。",
    "routeIncomplete": "まず3段階すべてで選択してください。",
    "routeWrong": "マークされた段階が記録と一致しません。ヒントを再確認してください。",
    "routeGood": "経路検証済み。元のデータと反響を分離しました。",
    "verifyRoute": "経路を検証",
    "routeNext": "アーカイブの判断へ",
    "reviewLogs": "記録へ戻る",
    "choiceTitle": "アーカイブの判断",
    "choiceDesc": "元の記録は安全です。反響は独立したコピーとして分離されました。架空のアーカイブの今後を決めてください。どちらの方法も元のデータを保存します。",
    "restoreTitle": "アーカイブを整合",
    "restoreDesc": "反響を別のログに記録し、検証済みアーカイブを通常運用へ戻します。",
    "preserveTitle": "反響を保存",
    "preserveDesc": "分離した反響のコピーを読み取り専用の研究コレクションに保存します。",
    "seen": "記録発見済み",
    "reviewRoute": "データ経路を確認",
    "restoreResult": "結末A — 整合済みアーカイブ",
    "restoreStory": "管制室の警告が解除されました。検証済みアーカイブは通常運用に戻り、反響は事象ログに記録されました。H-017、あなたは中断後も情報の継続性を守りました。",
    "preserveResult": "結末B — 保存された反響",
    "preserveStory": "元のアーカイブは変更されていません。分離された反響の読み取り専用コピーが今後の研究のために保存されました。H-017、あなたは未知のものを消去せずに保存する方法を見つけました。",
    "integrity": "元のアーカイブ",
    "integrityOk": "保存済み",
    "record": "事象記録",
    "recordOk": "確認済み",
    "otherEnding": "別の判断を試す",
    "annexHint": "2つの報告を比較しました。端末に未登録のアドレスが現れました。",
    "unknown": "不明な記録",
    "annexTitle": "未登録の部屋",
    "annexStory": "アーカイブを構成するのは、動作するものだけではありません。失われたソース、中止されたゲーム、未完成のプロジェクトも開発者の歴史です。次の実験を設計し、その痕跡を残してください。",
    "annexSign": "— アーカイブ管理人",
    "annexUnlocked": "隠し記録を発見しました。",
    "fiction": "独自の架空データアーカイブの物語。実際のシステムやファイルにはアクセスしません。"
  }
};
  var KEY='hazeyn-sector-h-incident-v1',LOGS=['archive','signal','session'],ENDS=['restore','preserve'],STAGES=['logs','route','choice','result'];
  var CHOICES={source:['echo','archive'],path:['direct','buffer'],check:['verify','raw']},CORRECT={source:'archive',path:'buffer',check:'verify'};
  var LOG_CODE={archive:'ARC-09',signal:'R-17',session:'H-017'};
  var NODE_CODE={echo:'ECHO',archive:'ARC',direct:'DIR',buffer:'BUF',verify:'CRC',raw:'RAW'};
  var SOUND='assets/audio/sector-h/h17-control.mp3';
  function fresh(){return {logs:[],clearance:false,route:{},routed:false,endings:[],lastEnding:null,annex:false};}
  function validList(value,allowed){return Array.isArray(value)?Array.from(new Set(value.filter(function(v){return allowed.includes(v);} ))):[];}
  function read(){
    var s=fresh();
    try{
      var v=JSON.parse(localStorage.getItem(KEY));
      if(!v||typeof v!=='object')return s;
      s.logs=validList(v.logs,LOGS);s.clearance=v.clearance===true&&s.logs.length===3;
      if(s.clearance&&v.route&&typeof v.route==='object')Object.keys(CHOICES).forEach(function(k){if(CHOICES[k].includes(v.route[k]))s.route[k]=v.route[k];});
      s.routed=s.clearance&&v.routed===true&&Object.keys(CORRECT).every(function(k){return s.route[k]===CORRECT[k];});
      if(s.routed){s.endings=validList(v.endings,ENDS);s.lastEnding=s.endings.includes(v.lastEnding)?v.lastEnding:s.endings.at(-1)||null;}
      s.annex=s.endings.length===2&&v.annex===true;
    }catch(error){/* malformed or unavailable storage: fresh session */}
    return s;
  }
  function create(options){
    var state=read(),lang=Object.hasOwn(WORDS,options.lang)?options.lang:'tr',unlocked=false,visible=false;
    var stage=state.lastEnding?'result':state.routed?'choice':state.clearance?'route':'logs';
    var currentLog=null,codeFeedback='codeReady',routeFeedback='routeReady',checked=false,annexOpen=state.annex,media=null,soundState='audioReady',playing=false,token=0;
    function $(id){return document.getElementById(id);}
    function all(selector){return Array.from(document.querySelectorAll(selector));}
    function t(key){return WORDS[lang][key]||WORDS.tr[key]||key;}
    function label(id,key){$(id).textContent=t(key);}
    function facilityMode(){
      if(state.lastEnding==='restore')return 'restored';
      if(state.lastEnding==='preserve')return 'preserved';
      if(state.routed)return 'isolated';
      return unlocked?'alert':'normal';
    }
    function notifyMode(){if(typeof options.onModeChange==='function')options.onModeChange(facilityMode());}
    function save(){try{localStorage.setItem(KEY,JSON.stringify(state));}catch(error){/* session only */}notifyMode();}
    function showStage(next,focus){
      if(!STAGES.includes(next)||next==='route'&&!state.clearance||next==='choice'&&!state.routed||next==='result'&&!state.lastEnding)return;
      stage=next;render();
      if(focus){var heading=$('inc-'+next+'-heading');heading.focus({preventScroll:true});heading.scrollIntoView({block:'nearest',behavior:'instant'});}
    }
    function renderInvitation(){
      $('incident-invitation').hidden=!unlocked;
      $('incident-invitation').dataset.complete=String(state.endings.length>0);
      label('incident-invitation-text',state.endings.length?'inviteDone':'inviteText');
      label('incident-enter',state.logs.length||state.clearance?'resume':'enter');
      $('incident-invitation').querySelector('.inc-alert-icon').textContent=state.endings.length?'✓':'!';
    }
    function renderLogs(){
      all('[data-inc-log]').forEach(function(button){
        var name=button.dataset.incLog;button.setAttribute('aria-pressed',String(name===currentLog));
        button.dataset.read=String(state.logs.includes(name));button.querySelector('.inc-file-read').textContent=state.logs.includes(name)?'✓':'○';
      });
      $('inc-logs-counter').textContent=state.logs.length+' / 3';
      $('inc-log-label').textContent=currentLog?'READ / '+LOG_CODE[currentLog]:'READ / STANDBY';
      label('inc-log-content',currentLog?currentLog+'Entry':'logEmpty');
      $('inc-code-form').hidden=state.clearance;$('inc-logs-next').hidden=!state.clearance;
      var msg=state.clearance?'codeGood':codeFeedback;
      label('inc-code-feedback',msg);$('inc-code-feedback').dataset.mode=state.clearance?'ok':msg==='codeWrong'||msg==='codeReadAll'?'error':'ready';
      if(msg==='codeWrong')$('inc-code').setAttribute('aria-invalid','true');else $('inc-code').removeAttribute('aria-invalid');
    }
    function renderRoute(){
      var chosen=Object.keys(CHOICES).filter(function(k){return CHOICES[k].includes(state.route[k]);}).length;
      $('inc-route-counter').textContent=chosen+' / 3';
      all('[data-inc-route]').forEach(function(button){
        var parts=button.dataset.incRoute.split(':');button.setAttribute('aria-pressed',String(state.route[parts[0]]===parts[1]));button.disabled=state.routed;
      });
      all('[data-inc-group]').forEach(function(group){
        var name=group.dataset.incGroup;group.dataset.result=state.routed?'ok':checked&&state.route[name]?(state.route[name]===CORRECT[name]?'ok':'error'):'';
      });
      Object.keys(CHOICES).forEach(function(k){var node=$('inc-node-'+k);node.dataset.ready=String(!!state.route[k]);node.querySelector('span').textContent=NODE_CODE[state.route[k]]||'---';});
      document.querySelector('.inc-router').dataset.active=String(state.routed);
      $('inc-router-status').textContent=state.routed?'VERIFIED':chosen===3?'CHECK':'STANDBY';
      var msg=state.routed?'routeGood':routeFeedback;
      label('inc-route-feedback',msg);$('inc-route-feedback').dataset.mode=state.routed?'ok':msg==='routeWrong'||msg==='routeIncomplete'?'error':'ready';
      label('inc-verify-route',state.routed?'routeNext':'verifyRoute');
    }
    function renderResult(){
      all('[data-inc-history]').forEach(function(el){el.hidden=!state.endings.includes(el.dataset.incHistory);});
      if(state.lastEnding){
        label('inc-result-heading',state.lastEnding+'Result');label('inc-result-story',state.lastEnding+'Story');
        $('inc-result-id').textContent=state.lastEnding==='restore'?'H-017 / A':'H-017 / B';
      }
      var both=state.endings.length===2;
      $('inc-annex-hint').hidden=!both;$('inc-annex-link').hidden=!both;
      $('inc-annex').hidden=!both||!annexOpen;$('inc-annex-link').setAttribute('aria-expanded',String(both&&annexOpen));
    }
    function renderAudio(){
      $('incident-sound').setAttribute('aria-pressed',String(playing));label('incident-sound',playing?'stopSound':'playSound');
      label('incident-sound-status',soundState);
    }
    function render(){
      renderInvitation();
      $('incident-section').dataset.stage=stage;
      if(window.SectorHWorld)notifyMode();else label('incident-state',state.endings.length&&stage==='result'?'resolved':'alert');
      var camera={logs:'SIGNAL ECHO',route:'DATA ROUTER',choice:'ROUTE OK',result:'RECORD OK'};
      $('incident-camera-state').textContent=camera[stage];
      label('incident-pa-text',playing?'paAlert':{logs:'paAlert',route:'paRoute',choice:'paChoice',result:'paDone'}[stage]);
      all('[data-inc-stage]').forEach(function(el){el.hidden=el.dataset.incStage!==stage;});
      all('[data-inc-step]').forEach(function(el){
        var name=el.dataset.incStep,done=name==='logs'?state.clearance:name==='route'?state.routed:name==='choice'||name==='result'?state.endings.length>0:false;
        el.dataset.state=name===stage?'current':done?'done':'pending';
        el.querySelector('b').textContent=name===stage?'›':done?'✓':'—';
        if(name===stage)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current');
      });
      $('incident-endings').textContent=state.endings.length+' / 2';
      renderLogs();renderRoute();renderResult();renderAudio();
    }
    function translate(next){
      lang=Object.hasOwn(WORDS,next)?next:'tr';all('[data-inc-text]').forEach(function(el){el.textContent=t(el.dataset.incText);});document.querySelector('.inc-steps').setAttribute('aria-label',t('stepsLabel'));render();
    }
    function readLog(name){
      if(!LOGS.includes(name))return;currentLog=name;
      if(!state.logs.includes(name)){state.logs.push(name);save();}
      if(!state.clearance){codeFeedback='codeReady';}renderLogs();
    }
    function authorize(value){
      if(state.clearance){showStage('route',true);return;}
      if(state.logs.length!==3){codeFeedback='codeReadAll';renderLogs();return;}
      if(value!=='472'){codeFeedback='codeWrong';renderLogs();return;}
      state.clearance=true;save();$('inc-code').value='';codeFeedback='codeGood';showStage('route',true);
    }
    function chooseRoute(key,value){
      if(state.routed||!Object.hasOwn(CHOICES,key)||!CHOICES[key].includes(value))return;
      state.route[key]=value;checked=false;routeFeedback='routeReady';save();renderRoute();
    }
    function verifyRoute(){
      if(state.routed){showStage('choice',true);return;}
      if(!Object.keys(CORRECT).every(function(k){return CHOICES[k].includes(state.route[k]);})){
        routeFeedback='routeIncomplete';renderRoute();return;
      }
      checked=true;
      if(!Object.keys(CORRECT).every(function(k){return state.route[k]===CORRECT[k];})){routeFeedback='routeWrong';renderRoute();return;}
      state.routed=true;save();showStage('choice',true);
    }
    function ending(name){
      if(!state.routed||!ENDS.includes(name))return;
      if(!state.endings.includes(name))state.endings.push(name);
      state.lastEnding=name;save();showStage('result',true);
    }
    function toggleAnnex(){
      if(state.endings.length!==2)return;
      annexOpen=!annexOpen;
      if(annexOpen&&!state.annex){state.annex=true;save();}
      renderResult();
      if(annexOpen)$('inc-annex-heading').focus({preventScroll:true});
    }
    function stopSound(next){
      token++;playing=false;if(media){media.pause();try{media.currentTime=0;}catch(error){/* not loaded */}}
      soundState=next||'audioReady';renderAudio();
      label('incident-pa-text',{logs:'paAlert',route:'paRoute',choice:'paChoice',result:'paDone'}[stage]);
    }
    function toggleSound(){
      if(!visible||document.hidden)return;
      if(playing){stopSound();return;}
      var volume=Math.max(0,Math.min(100,Number(options.getVolume())||0));
      if(volume===0){soundState='audioQuiet';renderAudio();return;}
      if(!media){
        media=new Audio();media.preload='none';media.src=SOUND;
        media.addEventListener('ended',function(){stopSound();});
        media.addEventListener('error',function(){stopSound('audioError');});
      }
      media.volume=volume/100;playing=true;soundState='audioPlaying';renderAudio();label('incident-pa-text','paAlert');
      var request=++token;
      try{Promise.resolve(media.play()).then(function(){if(request!==token)return;if(!visible||document.hidden)media.pause();}).catch(function(){if(request===token)stopSound('audioError');});}
      catch(error){stopSound('audioError');}
    }
    function setVisible(next){
      visible=!!next;$('incident-section').hidden=!visible;
      if(!visible){$('incident-reset-confirm').hidden=true;stopSound();}else render();
    }
    function setUnlocked(next){unlocked=!!next;renderInvitation();notifyMode();}
    function reset(){
      stopSound();state=fresh();currentLog=null;codeFeedback='codeReady';routeFeedback='routeReady';checked=false;annexOpen=false;save();
      $('inc-code').value='';$('incident-reset-confirm').hidden=true;showStage('logs',true);
    }
    $('incident-enter').addEventListener('click',function(){if(unlocked)options.onEnter();});
    ['incident-exit','inc-result-exit'].forEach(function(id){$(id).addEventListener('click',options.onExit);});
    all('[data-inc-log]').forEach(function(el){el.addEventListener('click',function(){readLog(el.dataset.incLog);});});
    $('inc-code-form').addEventListener('submit',function(event){event.preventDefault();authorize($('inc-code').value.trim());});
    $('inc-code').addEventListener('input',function(){if(!state.clearance){codeFeedback='codeReady';renderLogs();}});
    $('inc-logs-next').addEventListener('click',function(){showStage('route',true);});
    all('[data-inc-route]').forEach(function(el){el.addEventListener('click',function(){var parts=el.dataset.incRoute.split(':');chooseRoute(parts[0],parts[1]);});});
    $('inc-verify-route').addEventListener('click',verifyRoute);
    $('inc-review-logs').addEventListener('click',function(){showStage('logs',true);});
    $('inc-review-route').addEventListener('click',function(){showStage('route',true);});
    all('[data-inc-ending]').forEach(function(el){el.addEventListener('click',function(){ending(el.dataset.incEnding);});});
    $('inc-other-ending').addEventListener('click',function(){showStage('choice',true);});
    $('inc-annex-link').addEventListener('click',toggleAnnex);
    $('incident-reset').addEventListener('click',function(){$('incident-reset-confirm').hidden=false;$('incident-reset-yes').focus();});
    $('incident-reset-no').addEventListener('click',function(){$('incident-reset-confirm').hidden=true;$('incident-reset').focus();});
    $('incident-reset-yes').addEventListener('click',reset);
    $('incident-sound').addEventListener('click',toggleSound);
    $('incident-sound').hidden=false;$('incident-sound-status').hidden=false;
    document.addEventListener('visibilitychange',function(){if(document.hidden&&playing)stopSound();});
    window.addEventListener('pagehide',function(){if(playing)stopSound();});
    translate(lang);notifyMode();return {setVolume:function(v){if(media)media.volume=v/100;if(playing){soundState=v===0?'audioQuiet':'audioPlaying';renderAudio();}else if(v>0&&soundState==='audioQuiet'){soundState='audioReady';renderAudio();}},translate:translate,setVisible:setVisible,setUnlocked:setUnlocked,isUnlocked:function(){return unlocked;},getRecord:function(){return {count:state.endings.length,annex:state.annex,endings:state.endings.slice()};}};
  }
  window.SectorHIncident={create:create};
})();
