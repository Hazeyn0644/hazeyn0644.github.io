/* BM8: original fictional archive finale. No real systems are accessed. */
(function(){
'use strict';
const WORDS={
  "tr": {
    "invite": "Son aktarım bekliyor. Topladığın kayıtlar, arşivin geleceğini belirleyecek.",
    "enter": "Son aktarıma geç",
    "intro": "Bir vardiya sona eriyor. Araştırmanın geleceğe ulaşması senin elinde.",
    "back": "Araştırma arşivine dön",
    "standby": "SON AKTARIM / BEKLEMEDE",
    "warning": "AKTARIM ODASI / YEDEK GÜÇ",
    "aligning": "BAĞLANTI / KALİBRASYON",
    "routing": "BAĞLANTI / DOĞRULANDI",
    "complete": "AKTARIM / TAMAMLANDI",
    "capReady": "Ana aktarım odası. Son bağlantı için bekleniyor.",
    "cap1": "H-017, arşiv aktarımı kesildi. Yedek besleme devrede.",
    "cap2": "Üç kayıt kanalı ayrıldı. Özgün veriler güvende.",
    "cap3": "Son bağlantı için yerel konsola geç. Kayıtların rotasını sen seç.",
    "capCal": "Kanal işaretleri bekleniyor. Üç referansı hizala.",
    "capChoice": "Bağlantı kararlı. Arşivin geleceği için bir rota seç.",
    "capDone": "Son aktarım kaydı tamamlandı. Teşekkürler, H-017.",
    "soundOn": "♪ Sesle oynat",
    "soundOff": "♪ Sesi kapat",
    "soundReady": "İsteğe bağlı özgün ortam sesi. Varsayılan olarak kapalı.",
    "soundEnabled": "Ses etkin. Sekans başladığında çalacak.",
    "soundPlaying": "Özgün ortam sesi oynatılıyor.",
    "soundError": "Ses oynatılamadı; yazılı anonslarla devam edebilirsin.",
    "soundQuiet": "Tesis ses seviyesi sıfır; sekans sessiz ilerliyor.",
    "skip": "Sekansı atla",
    "start": "Son aktarımı başlat",
    "restart": "Yeni aktarım",
    "labs": "Araştırma görevleri",
    "incident": "Olay sonuçları",
    "field": "Saha günlükleri",
    "os": "Korunan H/OS dosyaları",
    "calTitle": "Arşiv sinyallerini eşleştir",
    "calDesc": "Her kanalın alıcı işaretini referans çizgisine getir. Hedefler yerel araştırma kayıtlarından hesaplanıyor; gerçek cihaz kontrol edilmiyor.",
    "channelData": "Veri kanalı",
    "channelEcho": "Yankı kanalı",
    "channelMedia": "Medya kanalı",
    "ref": "Referans",
    "increase": "Artır",
    "decrease": "Azalt",
    "check": "Bağlantıyı doğrula",
    "calReady": "Üç kanalın referansını eşleştir.",
    "calWrong": "Bazı işaretler uyuşmuyor. Referansları tekrar kontrol et.",
    "calGood": "Üç kanal doğrulandı.",
    "choiceTitle": "Son kayıt nereye gitsin?",
    "choiceDesc": "Bütün yollar bilgiyi korur. Daha fazla kayıt toplamak, farklı aktarım yöntemlerine erişim sağlar.",
    "localTitle": "Sessiz arşiv",
    "localDesc": "Yerel arşivi güvenli bir kopya olarak sonlandır.",
    "relayTitle": "Açık sinyal",
    "relayDesc": "Doğrulanmış araştırmayı kurgusal bir gelecek istasyonuna aktar.",
    "capsuleTitle": "Zaman kapsülü",
    "capsuleDesc": "Saha günlüklerini ve proje hatıralarını bir zaman kapsülünde sakla.",
    "available": "AKTARIM HAZIR",
    "relayLocked": "4 araştırma görevi + en az 1 olay sonucu gerekli.",
    "capsuleLocked": "4 saha günlüğü + 2 H/OS proje dosyası gerekli.",
    "confirmLabel": "Seçilen aktarım",
    "confirm": "Aktarımı tamamla",
    "cancel": "Vazgeç",
    "localStory": "Oda sessizliğe gömüldü. H-017, eldeki kayıtlar tek bir koruma kopyasına alındı. Yarım kalan araştırmalar bekleyebilir; arşivin hikâyesi bugün sona ermedi.",
    "relayStory": "Kararlı bir sinyal, tesisin kurgusal aktarım hattından geçti. R-17 araştırması ve olay günlüğü geleceğin istasyonuna ulaştı. Geçmiş işlenebilir bilgiye dönüştü.",
    "capsuleStory": "Personel günlükleri ve iki proje hatırası kapsülün içine yerleştirildi. Kaybolan kaynaklar geri dönmedi; fakat onların hikâyeleri artık unutulmayacak. Gelecek vardiya için bir iz bıraktın.",
    "cardLabel": "DİJİTAL PERSONEL KARTI",
    "fictionCard": "KURGUSAL ZİYARET KAYDI",
    "cardDesc": "Bu kart yalnızca bu kurgusal ziyaretin hatırasıdır. Cihazında PNG olarak saklayabilirsin.",
    "master": "Tüm arşiv kayıtları korundu. H-00 mührü de karta eklendi.",
    "download": "Personel kartını indir (PNG)",
    "downloadError": "Kart oluşturulamadı.",
    "creditTitle": "Bilgi, korunduğu sürece yaşamaya devam eder.",
    "creditSub": "Özgün dünya, etkileşimli deneyim ve arşiv tasarımı · BTO125",
    "replay": "Başka bir aktarımı dene",
    "returnPortal": "Internet Café'ye dön",
    "history": "Aktarım kayıtları",
    "discovered": "KEŞFEDİLDİ",
    "undiscovered": "HENÜZ KEŞFEDİLMEDİ",
    "reset": "Yalnızca final kayıtlarını sıfırla",
    "resetConfirm": "Final sonuçları silinsin mi? Diğer tesis görevleri korunur.",
    "yes": "Evet",
    "fiction": "Özgün kurgusal senaryo. Gerçek bir tesis, acil durum, ağ veya veri aktarımı değildir.",
    "camera": "Aktarım odası",
    "progress": "Sinematik ilerlemesi",
    "recordStatus": "Araştırma arşivi durumu"
  },
  "en": {
    "invite": "The last transmission awaits. Your collected records will shape the archive's future.",
    "enter": "Enter final transmission",
    "intro": "A shift is ending. The future of the research is in your hands.",
    "back": "Return to research archive",
    "standby": "LAST TRANSMISSION / STANDBY",
    "warning": "TRANSMISSION ROOM / BACKUP POWER",
    "aligning": "LINK / CALIBRATION",
    "routing": "LINK / VERIFIED",
    "complete": "TRANSMISSION / COMPLETE",
    "capReady": "Main transmission chamber. Awaiting the final connection.",
    "cap1": "H-017, the archive transmission has been interrupted. Backup power online.",
    "cap2": "Three record channels isolated. Original data remains safe.",
    "cap3": "Proceed to the local console for the last connection. Choose the route for the records.",
    "capCal": "Awaiting channel alignment. Match all three references.",
    "capChoice": "Link stable. Choose a route for the archive's future.",
    "capDone": "Final transmission logged. Thank you, H-017.",
    "soundOn": "♪ Enable sound",
    "soundOff": "♪ Disable sound",
    "soundReady": "Optional original ambience. Off by default.",
    "soundEnabled": "Sound enabled. Plays when the sequence starts.",
    "soundPlaying": "Original ambience playing.",
    "soundError": "Audio unavailable; continue with the captions.",
    "soundQuiet": "Facility volume is zero; the sequence stays silent.",
    "skip": "Skip sequence",
    "start": "Start final transmission",
    "restart": "New transmission",
    "labs": "Research tasks",
    "incident": "Incident outcomes",
    "field": "Field journals",
    "os": "Preserved H/OS files",
    "calTitle": "Align the archive signals",
    "calDesc": "Move each receiver marker to its reference line. Targets come from local research records; no real device is controlled.",
    "channelData": "Data channel",
    "channelEcho": "Echo channel",
    "channelMedia": "Media channel",
    "ref": "Reference",
    "increase": "Increase",
    "decrease": "Decrease",
    "check": "Verify connection",
    "calReady": "Match all three channel references.",
    "calWrong": "Some markers do not match. Check the references again.",
    "calGood": "All three channels verified.",
    "choiceTitle": "Where should the last record go?",
    "choiceDesc": "Every route preserves knowledge. Collecting more records grants access to additional transmission methods.",
    "localTitle": "Silent Archive",
    "localDesc": "Close the local archive as a secure copy.",
    "relayTitle": "Open Signal",
    "relayDesc": "Relay verified research to a fictional future station.",
    "capsuleTitle": "Time Capsule",
    "capsuleDesc": "Preserve field journals and project memories in a time capsule.",
    "available": "ROUTE READY",
    "relayLocked": "Requires 4 research tasks and at least 1 incident outcome.",
    "capsuleLocked": "Requires 4 field journals and 2 H/OS project files.",
    "confirmLabel": "Selected route",
    "confirm": "Complete transmission",
    "cancel": "Cancel",
    "localStory": "The room fell silent. H-017, the available records were secured in one preservation copy. Unfinished research can wait; the archive's story does not end today.",
    "relayStory": "A stable signal crossed the fictional transmission link. The R-17 research and incident log reached a future station. History became knowledge that can be used again.",
    "capsuleStory": "The staff journals and two project memories were sealed inside the capsule. Lost sources did not return, but their stories will no longer be forgotten. You left a trace for the next shift.",
    "cardLabel": "DIGITAL PERSONNEL CARD",
    "fictionCard": "FICTIONAL VISIT RECORD",
    "cardDesc": "This card is only a keepsake of this fictional visit. Save it as a PNG on your device.",
    "master": "All archive records preserved. The H-00 seal is included on the card.",
    "download": "Download personnel card (PNG)",
    "downloadError": "Could not generate the card.",
    "creditTitle": "Knowledge lives on as long as it is preserved.",
    "creditSub": "Original world, interactive experience and archive design · BTO125",
    "replay": "Try another transmission",
    "returnPortal": "Return to Internet Café",
    "history": "Transmission records",
    "discovered": "DISCOVERED",
    "undiscovered": "UNDISCOVERED",
    "reset": "Reset only finale records",
    "resetConfirm": "Clear finale outcomes? Other facility tasks are preserved.",
    "yes": "Yes",
    "fiction": "Original fictional scenario. Not a real facility, emergency, network or data transfer.",
    "camera": "Transmission chamber",
    "progress": "Cinematic progress",
    "recordStatus": "Research archive status"
  },
  "ja": {
    "invite": "最後の送信が待っている。集めた記録がアーカイブの未来を決める。",
    "enter": "最後の送信へ",
    "intro": "勤務が終わる。研究を未来へ届けるのは君だ。",
    "back": "研究アーカイブへ戻る",
    "standby": "最終送信 / 待機中",
    "warning": "送信室 / 予備電源",
    "aligning": "接続 / 校正",
    "routing": "接続 / 認証済み",
    "complete": "送信 / 完了",
    "capReady": "主送信室。最後の接続を待機。",
    "cap1": "H-017、アーカイブの送信が中断された。予備電源が稼働中。",
    "cap2": "3つの記録チャンネルを分離。原本は安全。",
    "cap3": "最後の接続はローカルコンソールへ。記録の行き先を選択せよ。",
    "capCal": "チャンネルの調整待ち。3つの基準を合わせよう。",
    "capChoice": "接続安定。アーカイブの未来への経路を選択。",
    "capDone": "最終送信記録が完了。ありがとう、H-017。",
    "soundOn": "♪ 音声を有効に",
    "soundOff": "♪ 音声を無効に",
    "soundReady": "オリジナル環境音。既定ではオフ。",
    "soundEnabled": "音声オン。シーケンス開始時に再生。",
    "soundPlaying": "オリジナル環境音を再生中。",
    "soundError": "音声を再生できません。字幕で続行できます。",
    "soundQuiet": "施設の音量がゼロのため無音で進行。",
    "skip": "スキップ",
    "start": "最終送信を開始",
    "restart": "新しい送信",
    "labs": "研究課題",
    "incident": "事故の結末",
    "field": "現地日誌",
    "os": "H/OS 保全ファイル",
    "calTitle": "記録信号を調整",
    "calDesc": "各受信マーカーを基準線に合わせる。目標値はローカル研究記録から計算され、実際の装置は操作しない。",
    "channelData": "データチャンネル",
    "channelEcho": "反響チャンネル",
    "channelMedia": "媒体チャンネル",
    "ref": "基準",
    "increase": "増加",
    "decrease": "減少",
    "check": "接続を認証",
    "calReady": "3つのチャンネルの基準を合わせてください。",
    "calWrong": "一致しないマーカーがあります。基準を再確認してください。",
    "calGood": "3つのチャンネルを認証しました。",
    "choiceTitle": "最後の記録をどこへ？",
    "choiceDesc": "どの経路も知識を守る。記録を集めると追加の送信方法が解放される。",
    "localTitle": "静かなアーカイブ",
    "localDesc": "ローカルアーカイブを安全なコピーとして閉じる。",
    "relayTitle": "開かれた信号",
    "relayDesc": "認証済み研究を架空の未来の施設へ送る。",
    "capsuleTitle": "タイムカプセル",
    "capsuleDesc": "現地日誌とプロジェクトの記憶をタイムカプセルに保管する。",
    "available": "経路準備完了",
    "relayLocked": "研究課題4件と事故の結末1件以上が必要。",
    "capsuleLocked": "現地日誌4件とH/OSプロジェクトファイル2件が必要。",
    "confirmLabel": "選択した経路",
    "confirm": "送信を完了",
    "cancel": "キャンセル",
    "localStory": "部屋は静まり返った。H-017、現在の記録は保全コピーに保存された。未完の研究は待てる。アーカイブの物語は今日終わらない。",
    "relayStory": "安定した信号が架空の送信回線を通過した。R-17の研究と事故記録は未来の施設に届いた。過去は再び使える知識となった。",
    "capsuleStory": "職員日誌と2つのプロジェクトの記憶がカプセルに収められた。失われたソースは戻らないが、物語は忘れられない。次の勤務へ痕跡を残した。",
    "cardLabel": "デジタル職員カード",
    "fictionCard": "架空訪問記録",
    "cardDesc": "架空の訪問の記念カードです。PNGとして端末に保存できます。",
    "master": "すべてのアーカイブ記録を保全。H-00 の印章をカードに追加しました。",
    "download": "職員カードを保存 (PNG)",
    "downloadError": "カードを生成できませんでした。",
    "creditTitle": "知識は守られる限り生き続ける。",
    "creditSub": "オリジナル世界・インタラクティブ体験・アーカイブ設計 · BTO125",
    "replay": "別の送信を試す",
    "returnPortal": "Internet Café に戻る",
    "history": "送信記録",
    "discovered": "発見済み",
    "undiscovered": "未発見",
    "reset": "最終記録のみリセット",
    "resetConfirm": "最終結果を消去しますか？他の施設の課題は保持されます。",
    "yes": "はい",
    "fiction": "オリジナルの架空シナリオ。実際の施設・緊急事態・ネットワーク・データ送信ではありません。",
    "camera": "送信室",
    "progress": "シネマティック進捗",
    "recordStatus": "研究アーカイブの状態"
  }
};
const $=id=>document.getElementById(id),all=s=>Array.from(document.querySelectorAll(s)),own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const KEY='hazeyn-sector-h-finale-v1',ROUTES=['local','relay','capsule'],MAX=12800;
const bounded=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max?n:0;
function cleanRecord(v){v=v&&typeof v==='object'?v:{};return {labs:bounded(v.labs,4),incident:bounded(v.incident,2),field:bounded(v.field,4),os:bounded(v.os,2),annex:v.annex===true&&v.incident===2};}
function eligible(k,r){return k==='local'||(k==='relay'&&r.labs===4&&r.incident>=1)||(k==='capsule'&&r.field===4&&r.os===2);}
function master(r){return r.labs===4&&r.incident===2&&r.field===4&&r.os===2&&r.annex;}
function load(){try{const v=JSON.parse(localStorage.getItem(KEY));let out={};if(v&&typeof v==='object')for(const k of ROUTES){if(own(v,k)&&v[k]&&typeof v[k]==='object'){const r=cleanRecord(v[k]);if(eligible(k,r))out[k]=r;}}return out;}catch(e){return {};}}
// A small deterministic, cached material pattern; not a downloaded texture.
const chamberPatterns=new WeakMap();
function chamberGrain(ctx){
  if(chamberPatterns.has(ctx))return chamberPatterns.get(ctx);
  const surface=document.createElement('canvas');surface.width=128;surface.height=128;
  const c=surface.getContext('2d'),data=c.createImageData(128,128);let seed=27198;
  for(let i=0;i<data.data.length;i+=4){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const v=seed>>>24;data.data[i]=data.data[i+1]=data.data[i+2]=v;data.data[i+3]=30;}
  c.putImageData(data,0,0);const pattern=ctx.createPattern(surface,'repeat');chamberPatterns.set(ctx,pattern);return pattern;
}
function drawChamber(canvas,p,stage){
  const ctx=canvas.getContext('2d');if(!ctx)return;
  const w=960,h=460,done=stage==='result'||stage==='choice',warm=stage==='running',shift=warm?Math.sin(p*Math.PI)*18:0;
  const glow=done?'#bbdeb0':warm?'#f3b567':'#d6bc7e';
  ctx.clearRect(0,0,w,h);
  const rect=(x,y,a,b,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,a,b);};
  const poly=(points,c,stroke)=>{ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}};
  const line=(x,y,x2,y2,c,n=1)=>{ctx.lineWidth=n;ctx.strokeStyle=c;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x2,y2);ctx.stroke();};
  const grad=(x,y,x2,y2,a,b)=>{const g=ctx.createLinearGradient(x,y,x2,y2);g.addColorStop(0,a);g.addColorStop(1,b);return g;};
  const radial=(x,y,r,c)=>{const g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,c);g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);};
  rect(0,0,w,h,'#141b16');
  // A purpose-built archive relay chamber; perspective floor, ceiling, service panels.
  poly([[0,0],[960,0],[666,126],[294,126]],grad(0,0,0,126,'#161c17','#56604b'));
  poly([[0,0],[294,126],[294,323],[0,460]],grad(0,0,294,0,'#202b23','#53614e'));
  poly([[960,0],[666,126],[666,323],[960,460]],grad(666,0,960,0,'#55604c','#202921'));
  rect(294,126,372,197,grad(0,126,0,323,'#6c7058','#354538'));
  poly([[0,460],[294,323],[666,323],[960,460]],grad(0,323,0,460,'#475247','#151e18'));
  for(let i=0;i<9;i++){let x=294+i*46;line(480+(x-480)*2.75,460,x,323,'#77816a55',2);}
  for(let i=0;i<5;i++){let y=333+i*i*6;line(294-(y-323)*2.15,y,666+(y-323)*2.15,y,'#141e19aa',2);}
  for(const side of [0,1]){
    ctx.save();if(side){ctx.translate(w,0);ctx.scale(-1,1);}
    for(let i=0;i<4;i++){let x=i*68,f=x/294,top=126*f,bot=460-137*f;poly([[x,top],[x+48,top+21],[x+48,bot-24],[x,bot]],i%2?'#3b493c':'#4b5848','#202a21');line(x+9,top+45,x+9,bot-45,'#9b9c7944',3);}
    poly([[0,79],[294,158],[294,166],[0,98]],'#1a281f');poly([[0,91],[294,162],[294,166],[0,95]],'#c49d5666');
    // bank of recessed equipment, meter windows and cable channel
    poly([[20,198],[240,228],[240,313],[20,397]],'#111c17','#819074');poly([[34,210],[226,238],[226,300],[34,371]],'#28392b','#54684f');
    for(let i=0;i<5;i++){const x=47+i*35,y=238+i*3;poly([[x,y],[x+23,y+4],[x+23,y+68-i*5],[x,y+77-i*4]],'#15241b','#50644e');rect(x+5,y+9,12,4,i%2===0?glow:'#627a58');}
    line(12,419,285,329,'#101a14',10);line(12,415,285,327,'#828469',3);
    ctx.restore();
  }
  // Ceiling beams and pendant fixtures.
  for(let i=0;i<5;i++){const x=126+i*177;poly([[x-22,0],[x+16,0],[480+(x-480)*.40+7,126],[480+(x-480)*.40-7,126]],'#25352a','#111914');}
  poly([[340,48],[620,48],[592,67],[368,67]],'#1e2a20','#778669');poly([[360,52],[600,52],[585,61],[375,61]],glow);radial(480,60,180,done?'#a7d09519':'#f8bd5d16');
  // Rear bulkhead, relay chamber hatch and numbered panels.
  rect(311,138,338,177,'#2c3b30');rect(322,147,316,155,'#455440');
  for(let i=0;i<6;i++){rect(329+i*54,155,42,140,'#53604b');line(333+i*54,159,333+i*54,290,'#778268',1);}
  rect(390,144,180,169,'#202f26');rect(400,153,160,155,'#35493a');line(480,155,480,305,'#14221a',3);
  rect(420,169,120,105,'#193026');rect(432,181,96,81,'#293e30');rect(440,188,80,6,glow);ctx.font='bold 15px monospace';ctx.textAlign='center';ctx.fillStyle='#bcccac';ctx.fillText('TX-98',480,228);
  // Joint plates, countersunk fasteners, and the maintenance labels of the relay.
  for(const x of [320,640])for(const y of [149,304]){rect(x-4,y-4,8,8,'#1d2a20');rect(x-2,y-2,4,4,'#a4ac8e');}
  for(const x of [342,590]){rect(x,242,29,41,'#202e23');for(let k=0;k<6;k++)rect(x+3,247+k*5,23,2,'#83917a');}
  // Foreground transmitter platform, layered fins + cylinder and indicator ring.
  ctx.save();ctx.translate(0,shift*.15);
  poly([[298,344],[662,344],[721,386],[239,386]],'#4b5846','#101e15');poly([[239,386],[721,386],[721,409],[239,409]],'#26372a','#748267');
  for(let x=257;x<715;x+=32){poly([[x,389],[x+12,389],[x-5,405],[x-17,405]],'#ad9056');}
  poly([[355,329],[605,329],[646,363],[314,363]],'#67765b','#29372a');poly([[314,363],[646,363],[646,379],[314,379]],'#314335','#728765');
  const ellipse=(x,y,rx,ry,c,stroke)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=2;ctx.stroke();}};
  ellipse(480,344,100,28,'#1a281e','#849778');
  rect(403,210,154,135,grad(403,210,557,210,'#1b2a21','#53674d'));ellipse(480,345,77,20,'#354637','#627259');ellipse(480,210,77,22,'#52674e','#a0b08c');
  for(let i=0;i<8;i++){const x=411+i*19;rect(x,219,9,109,i%2?'#6b7c60':'#2d4031');line(x,219,x,328,'#111e17',2);}
  ellipse(480,229,83,24,'#23382a','#798e69');ellipse(480,229,62,13,glow);ellipse(480,229,47,10,'#243b2b','#b4c4a1');
  rect(452,132,56,91,grad(452,132,508,132,'#273b2b','#7b8462'));ellipse(480,132,28,9,'#617a57','#a0af8d');ellipse(480,121,41,11,'#20392a','#889a76');
  rect(467,85,26,38,'#314c36');ellipse(480,85,13,6,glow);radial(480,122,104,done?'#b8eb9e35':'#eac37e30');
  if(warm){const y=133+p*191;line(410,y,550,y,'#f0c58a80',2);}
  ctx.restore();
  // A subdued caution beacon and two readable physical displays, not rapid flashes.
  for(const x of [326,634]){rect(x-10,114,20,9,'#233328');rect(x-7,109,14,8,glow);radial(x,113,35,warm?'#eeb26736':'#a2c98a24');}
  radial(275,155,200,'#91b7aa12');radial(685,155,200,'#dab27114');
  const grain=chamberGrain(ctx);if(grain){ctx.save();ctx.globalCompositeOperation='soft-light';ctx.fillStyle=grain;ctx.fillRect(0,0,w,h);ctx.restore();}
  const vignette=ctx.createRadialGradient(480,220,150,480,220,560);vignette.addColorStop(0,'transparent');vignette.addColorStop(1,'#030905bd');ctx.fillStyle=vignette;ctx.fillRect(0,0,w,h);
}
function create(options){
  const root=$('final-section'),canvas=$('final-canvas');
  let lang=own(WORDS,options.lang)?options.lang:'tr',saved=load(),visible=false,stage='ready',elapsed=0,clockOrigin=0,raf=0,paused=false,sound=false,media=null,soundKey='soundReady',audioToken=0;
  let snapshot=cleanRecord({}),targets=[1,1,1],values=[0,0,0],calKey='calReady',pending=null,result=null,caption='capReady';
  const t=k=>WORDS[lang][k]||k,label=(id,k)=>{$(id).textContent=t(k);};
  const current=()=>cleanRecord(options.getRecord());
  function save(){try{localStorage.setItem(KEY,JSON.stringify(saved));}catch(e){/* session only */}options.onUpdate?.();}
  function renderRecords(r=current()){
    [['labs',4],['incident',2],['field',4],['os',2]].forEach(([key,max])=>{$('final-'+key).textContent=r[key]+' / '+max;const meter=$('final-'+key+'-meter');meter.value=r[key];meter.setAttribute('aria-label',t(key));});
  }
  function renderHistory(){
    $('final-count').textContent=ROUTES.filter(k=>own(saved,k)).length+' / 3';
    all('[data-fin-history]').forEach(b=>{const seen=own(saved,b.dataset.finHistory);b.disabled=!seen;b.querySelector('span').textContent=t(seen?'discovered':'undiscovered');});
  }
  function renderCalibration(){
    all('[data-fin-channel]').forEach(el=>{const i=Number(el.dataset.finChannel);el.dataset.match=String(values[i]===targets[i]);el.querySelector('[data-fin-target]').textContent=targets[i];el.querySelector('[data-fin-current]').textContent=values[i];
      const track=el.querySelector('.final-signal-track');track.dataset.value=values[i];track.dataset.target=targets[i];Array.from(track.children).forEach((node,n)=>{node.dataset.selected=String(n===values[i]);node.dataset.reference=String(n===targets[i]);});
      el.querySelector('[data-fin-adjust$=":-1"]').disabled=values[i]===0;el.querySelector('[data-fin-adjust$=":1"]').disabled=values[i]===4;});
    label('final-cal-feedback',calKey);
  }
  function renderChoice(){
    all('[data-fin-choice]').forEach(b=>{const k=b.dataset.finChoice,ok=eligible(k,snapshot);b.disabled=!ok;b.dataset.selected=String(k===pending);b.querySelector('[data-fin-availability]').textContent=t(ok?'available':k+'Locked');});
    $('final-confirm').hidden=!pending;
    if(pending)$('final-confirm-text').textContent=t('confirmLabel')+': '+t(pending+'Title');
  }
  function renderResult(){
    if(!result)return;const r=saved[result];if(!r)return;
    const id='H-017 / TX-'+String(ROUTES.indexOf(result)+1).padStart(2,'0')+(master(r)?' / H-00':'');
    $('final-result-code').textContent='TX-98 / '+result.toUpperCase();
    label('final-result-heading',result+'Title');label('final-story',result+'Story');label('final-card-rank',result+'Title');
    $('final-card-labs').textContent=r.labs+'/4';$('final-card-inc').textContent=r.incident+'/2';$('final-card-field').textContent=r.field+'/4';$('final-card-os').textContent=r.os+'/2';$('final-card-id').textContent=id;$('final-master-note').hidden=!master(r);
  }
  function renderAudio(){label('final-sound',sound?'soundOff':'soundOn');$('final-sound').setAttribute('aria-pressed',String(sound));label('final-audio-notice',soundKey);}
  function stopAudio(){audioToken++;if(media){media.pause();try{media.currentTime=0;}catch(e){/* media may not be ready */}}}
  function playAudio(offset){
    if(!sound||!visible||stage!=='running'||document.hidden)return;
    const volume=Math.max(0,Math.min(1,(options.getVolume()??55)/100));if(!volume){soundKey='soundQuiet';renderAudio();return;}
    if(!media)media=new Audio('assets/audio/sector-h/h17-last-transmission.mp3');
    const token=++audioToken;media.volume=volume;try{media.currentTime=Math.min(MAX/1000,offset/1000);}catch(e){/* early load */}
    media.play().then(()=>{if(token!==audioToken)return;soundKey=options.getVolume()===0?'soundQuiet':'soundPlaying';renderAudio();}).catch(()=>{if(token!==audioToken)return;soundKey='soundError';renderAudio();});
  }
  function setCaption(k){if(caption!==k){caption=k;label('final-caption',k);}}
  function renderStage(){
    root.dataset.stage=stage;label('final-state',({ready:'standby',running:'warning',cal:'aligning',choice:'routing',result:'complete'})[stage]);
    $('final-cam-label').textContent=({ready:'STANDBY',running:'BACKUP / LIVE',cal:'ALIGNMENT',choice:'LINK READY',result:'TX COMPLETE'})[stage];
    $('final-start').hidden=stage!=='ready';$('final-skip').hidden=stage!=='running';$('final-restart').hidden=stage!=='cal'&&stage!=='choice';
    $('final-sound').hidden=stage!=='ready'&&stage!=='running';$('final-audio-notice').hidden=stage!=='ready'&&stage!=='running';
    $('final-calibration').hidden=stage!=='cal';$('final-choice').hidden=stage!=='choice';$('final-result').hidden=stage!=='result';
    $('final-progress').value=stage==='ready'?0:stage==='running'?Math.round(elapsed/100):128;
    $('final-clock').textContent='00:'+String(stage==='ready'?0:stage==='running'?Math.floor(elapsed/1000):13).padStart(2,'0')+' / 00:13';
    label('final-caption',caption);renderAudio();renderCalibration();renderChoice();renderResult();renderHistory();renderRecords(stage==='ready'?current():snapshot);
    if(visible&&stage!=='running')drawChamber(canvas,1,stage);
  }
  function cancelFrame(){if(raf)cancelAnimationFrame(raf);raf=0;}
  function focus(id){const node=$(id);node.focus({preventScroll:true});node.scrollIntoView({block:'nearest',behavior:'instant'});}
  function completeSequence(withFocus=true){cancelFrame();stopAudio();elapsed=MAX;stage='cal';paused=false;caption='capCal';soundKey=sound?'soundEnabled':'soundReady';renderStage();if(withFocus&&visible)focus('final-cal-heading');}
  function tick(now){
    if(!visible||stage!=='running'||paused)return;
    elapsed=Math.min(MAX,now-clockOrigin);
    if(elapsed>=MAX){completeSequence(true);return;}
    setCaption(elapsed<3300?'cap1':elapsed<8250?'cap2':'cap3');
    $('final-progress').value=Math.round(elapsed/100);$('final-clock').textContent='00:'+String(Math.floor(elapsed/1000)).padStart(2,'0')+' / 00:13';
    drawChamber(canvas,elapsed/MAX,'running');raf=requestAnimationFrame(tick);
  }
  function start(){
    if(!visible||stage!=='ready')return;
    snapshot=current();targets=[1+(snapshot.labs%4),1+(snapshot.incident%4),1+((snapshot.field+snapshot.os)%4)];values=[0,0,0];pending=null;result=null;calKey='calReady';$('final-download-status').textContent='';
    if(!options.motion){completeSequence(true);return;}
    stage='running';elapsed=0;paused=false;caption='cap1';clockOrigin=performance.now();renderStage();playAudio(0);raf=requestAnimationFrame(tick);$('final-skip').focus({preventScroll:true});
  }
  function ready(focusStart=false){cancelFrame();stopAudio();stage='ready';caption='capReady';elapsed=0;paused=false;pending=null;result=null;calKey='calReady';soundKey=sound?'soundEnabled':'soundReady';$('final-download-status').textContent='';renderStage();if(focusStart)focus('final-start');}
  function showResult(k){
    if(!own(saved,k))return;cancelFrame();stopAudio();result=k;snapshot=saved[k];stage='result';pending=null;caption='capDone';calKey='calGood';$('final-download-status').textContent='';renderStage();focus('final-result-heading');
  }
  function finalize(){
    if(stage!=='choice'||!pending||!eligible(pending,snapshot))return;
    const k=pending,old=saved[k];
    // Never replace a full H-00 stamp with a less complete replay.
    saved[k]=old&&master(old)?old:cleanRecord(snapshot);save();showResult(k);
  }
  function download(){
    if(stage!=='result'||!result||!own(saved,result))return;
    const r=saved[result],cn=document.createElement('canvas');cn.width=1000;cn.height=560;const c=cn.getContext('2d');
    if(!c){label('final-download-status','downloadError');return;}
    const box=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h);};
    const write=(str,x,y,size,color,bold=false,max)=>{c.fillStyle=color;c.font=(bold?'bold ':'')+size+'px "Courier New", "Yu Gothic", "Hiragino Sans", monospace';if(max)c.fillText(str,x,y,max);else c.fillText(str,x,y);};
    box(0,0,1000,560,'#162c23');box(12,12,976,536,'#d4d2b4');box(24,24,952,70,'#304c3d');write('H/OS / SECTOR H',48,69,31,'#eee9ce',true);write('TX-98',835,68,24,'#dfc18a',true);
    box(43,126,230,230,'#263c31');box(55,138,206,206,'#40634b');write('H/',87,285,135,'#ebe4c3',true);write('98',202,324,29,'#e2b778',true);
    write(t('cardLabel'),306,159,23,'#415c44',true,640);write('H-017',306,238,80,'#253e2d',true);write(t(result+'Title'),310,299,35,'#384c37',true,630);if(master(r))write('H-00 / ARCHIVE SEAL',310,342,24,'#765b27',true,620);
    box(24,379,952,87,'#b0bc9b');[['LAB',r.labs+'/4'],['INC',r.incident+'/2'],['FIELD',r.field+'/4'],['H/OS',r.os+'/2']].forEach(([k,v],i)=>{write(k,50+i*238,409,20,'#3b533d');write(v,50+i*238,446,32,'#253f2b',true);});
    box(24,477,952,59,'#304c3d');write('H-017 / TX-'+String(ROUTES.indexOf(result)+1).padStart(2,'0'),45,514,23,'#e8e8ce',true);write(t('fictionCard'),530,514,19,'#e8e8ce',false,425);
    const filename='sector-h-personnel-H017-'+result+'.png';
    cn.toBlob(blob=>{if(!blob){label('final-download-status','downloadError');return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);},'image/png');
  }
  function translate(next){
    lang=own(WORDS,next)?next:'tr';all('[data-fin-text]').forEach(el=>el.textContent=t(el.dataset.finText));
    $('final-screen').setAttribute('aria-label',t('camera'));$('final-progress').setAttribute('aria-label',t('progress'));root.querySelector('.final-progress-grid').setAttribute('aria-label',t('recordStatus'));
    all('[data-fin-adjust]').forEach(b=>{const [i,d]=b.dataset.finAdjust.split(':').map(Number);b.setAttribute('aria-label',t(['channelData','channelEcho','channelMedia'][i])+' · '+t(d<0?'decrease':'increase'));});
    renderStage();
  }
  function refresh(){if(stage==='ready')renderRecords();renderHistory();}
  function setVisible(value){
    const was=visible;visible=!!value;root.hidden=!visible;
    if(!visible){if(was&&stage==='running')completeSequence(false);cancelFrame();stopAudio();$('final-reset-confirm').hidden=true;return;}
    if(stage==='ready')snapshot=current();renderStage();
  }
  $('final-enter').addEventListener('click',options.onEnter);$('final-exit').addEventListener('click',options.onExit);
  $('final-start').addEventListener('click',start);$('final-restart').addEventListener('click',()=>ready(true));$('final-skip').addEventListener('click',()=>{if(stage==='running')completeSequence(true);});
  $('final-sound').addEventListener('click',()=>{sound=!sound;if(!sound){stopAudio();soundKey='soundReady';}else{soundKey='soundEnabled';if(stage==='running')playAudio(elapsed);}renderAudio();});
  all('[data-fin-adjust]').forEach(b=>b.addEventListener('click',()=>{if(stage!=='cal')return;const [i,d]=b.dataset.finAdjust.split(':').map(Number);values[i]=Math.min(4,Math.max(0,values[i]+d));calKey='calReady';renderCalibration();if(b.disabled){const other=b.parentElement.querySelector('[data-fin-adjust$=":'+(-d)+'"]');other.focus({preventScroll:true});}}));
  $('final-check').addEventListener('click',()=>{if(stage!=='cal')return;if(!values.every((v,i)=>v===targets[i])){calKey='calWrong';renderCalibration();return;}calKey='calGood';stage='choice';caption='capChoice';renderStage();focus('final-choice-heading');});
  all('[data-fin-choice]').forEach(b=>b.addEventListener('click',()=>{if(stage!=='choice'||!eligible(b.dataset.finChoice,snapshot))return;pending=b.dataset.finChoice;renderChoice();$('final-confirm-no').focus({preventScroll:true});}));
  $('final-confirm-no').addEventListener('click',()=>{const k=pending;pending=null;renderChoice();if(k)root.querySelector('[data-fin-choice="'+k+'"]').focus();});
  $('final-confirm-yes').addEventListener('click',finalize);
  $('final-download').addEventListener('click',download);$('final-replay').addEventListener('click',()=>ready(true));
  all('[data-fin-history]').forEach(b=>b.addEventListener('click',()=>showResult(b.dataset.finHistory)));
  $('final-reset').addEventListener('click',()=>{$('final-reset-confirm').hidden=false;$('final-reset-no').focus();});
  $('final-reset-no').addEventListener('click',()=>{$('final-reset-confirm').hidden=true;$('final-reset').focus();});
  $('final-reset-yes').addEventListener('click',()=>{saved={};save();$('final-reset-confirm').hidden=true;ready(true);});
  document.addEventListener('visibilitychange',()=>{if(stage!=='running'||!visible)return;if(document.hidden){paused=true;cancelFrame();stopAudio();}else if(paused){paused=false;clockOrigin=performance.now()-elapsed;playAudio(elapsed);raf=requestAnimationFrame(tick);}});
  window.addEventListener('pagehide',()=>{cancelFrame();stopAudio();});
  window.addEventListener('pageshow',e=>{if(e.persisted&&visible&&stage==='running')completeSequence(false);});
  translate(lang);$('final-invitation').hidden=false;
  return {setVolume(v){if(media)media.volume=v/100;if(!sound||paused||stage!=='running')return;if(media&&!media.paused){soundKey=v===0?'soundQuiet':'soundPlaying';renderAudio();}else if(v>0&&soundKey==='soundQuiet')playAudio(elapsed);},translate,setVisible,refresh,getRecord:()=>({routes:ROUTES.filter(k=>own(saved,k))})};
}
window.SectorHFinale={create};
})();
