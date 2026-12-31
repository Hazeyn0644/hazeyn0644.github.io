/* BM11 — coherent fictional facility conditions. No additional saved progress. */
(function(){
  'use strict';
  const MODES=['normal','alert','isolated','restored','preserved'];
  const CODES=['NOMINAL','ECHO ALERT','ISOLATED','RECONCILED','READ ONLY'];
  const LABELS={
    tr:{
      heading:'Tesis durumu',lighting:'Aydınlatma',archive:'Arşiv hattı',cooling:'Havalandırma',
      normal:['Normal vardiya','Tesis araştırma vardiyasında; servis sistemleri normal durumda.','Normal','Çevrimiçi','Normal devir'],
      alert:['Arşiv yankısı','R-17 yankısı nedeniyle tedbir aydınlatması açık. Kontrol odası doğrulamayı bekliyor.','Tedbir modu','Doğrulama bekliyor','Düşük devir'],
      isolated:['Yankı ayrıldı','Veri hattı doğrulandı. Özgün kayıt güvenli; kontrol odası arşiv kararını bekliyor.','Yedek hat','Yalıtılmış','Orta devir'],
      restored:['Arşiv uzlaştırıldı','Normal işleyiş geri döndü. Yankı olay günlüğü olarak belgelendi.','Ana hat','Doğrulandı','Normal devir'],
      preserved:['Yankı koleksiyonu','Normal servisler sürüyor. Üst arşivdeki ayrı kopya salt okunur araştırma koleksiyonunda.','Ana / arşiv hattı','Salt okunur kopya','Normal devir'],
      dock:['Ziyaretçi terminali yeni vardiyayı karşılıyor.','Terminalde tedbir lambası yandı; ulaşım açık.','Ziyaretçi kayıtları ayrıştırma tamamlanana kadar korunuyor.','Kayıt terminali normal vardiyaya döndü.','Ziyaretçi kayıtları açık; araştırma kopyası üst katta.'],
      hall:['İki egzoz fanı normal devirde.','Fanlar düşük devirde; yedek amber ışıkları açık.','Soğutma hattı dengelendi; fanlar orta devirde.','Ana çalışma ışıkları ve fan devri geri döndü.','Normal havalandırma sürüyor; arşiv hattı ayrı.'],
      lift:['Servis asansörü vardiya erişim kaydını kullanıyor.','Tedbir ışığı açık; normal saha erişim koşulları değişmedi.','Veri ayrıştırıldı; servis güzergâhı açık.','Normal çalışma ışığı geri döndü.','Normal servis erişimi korunuyor.'],
      gallery:['Gözlem konsolları iki kamera hattını izliyor.','Konsollarda yankı uyarısı görünüyor.','İzleme hattı yalıtılmış arşivi doğruluyor.','Gözlem ekranları doğrulanmış arşive bağlandı.','Gözlem ekranları ayrı araştırma kopyasını izliyor.'],
      vault:['Medya kutuları vardiya envanterinde.','Arşivde tedbir ışıkları ve kapalı kayıt kapsülü görünüyor.','Kapsül ayrıştırılmış yankıyı bekletiyor.','Olay kaydı mühürlü günlük kapsülünde saklanıyor.','Arşivdeki mavi kapsül, salt okunur yankı koleksiyonunu simgeliyor.']
    },
    en:{
      heading:'Facility condition',lighting:'Lighting',archive:'Archive line',cooling:'Ventilation',
      normal:['Normal shift','Research shift in progress; service systems are operating normally.','Normal','Online','Normal speed'],
      alert:['Archive echo','R-17 echo has activated precaution lighting. Control awaits verification.','Precaution mode','Awaiting verification','Low speed'],
      isolated:['Echo isolated','The route is verified. The original is safe; Control awaits an archive decision.','Backup line','Isolated','Medium speed'],
      restored:['Archive reconciled','Normal operation has resumed. The echo is documented in an incident log.','Main line','Verified','Normal speed'],
      preserved:['Echo collection','Normal services continue. A separate read-only research copy is stored on the upper deck.','Main / archive line','Read-only copy','Normal speed'],
      dock:['The visitor terminal welcomes the next shift.','The terminal’s precaution light is on; transit remains open.','Visitor records are held safely while separation is verified.','The registry has returned to normal shift operation.','Visitor records are open; the research copy is upstairs.'],
      hall:['Both extraction fans are running at normal speed.','Fans are on low speed; amber backup lights are active.','Cooling is balanced; fans run at medium speed.','Main working lights and normal fan speed are restored.','Ventilation continues normally; the archive line is separate.'],
      lift:['The service lift uses the shift access record.','Precaution light on; field access requirements are unchanged.','Data isolated; the service route is available.','Normal working lights are restored.','Normal service access is preserved.'],
      gallery:['Observation consoles monitor two camera feeds.','The consoles display the echo warning.','The monitoring line verifies the isolated archive.','Observation screens are connected to the verified archive.','The observation screens monitor the separate research copy.'],
      vault:['Media boxes are listed in the shift inventory.','Precaution lights and a closed record capsule are visible.','The capsule holds the separated echo pending a decision.','The incident record is stored in a sealed log capsule.','The blue archive capsule represents the read-only echo collection.']
    },
    ja:{
      heading:'施設の状態',lighting:'照明',archive:'記録回線',cooling:'換気',
      normal:['通常勤務','研究勤務中。整備設備は正常に稼働しています。','通常','オンライン','通常回転'],
      alert:['記録の残響','R-17の残響により警戒照明が点灯。制御室で検証待ちです。','警戒モード','検証待ち','低速回転'],
      isolated:['残響を隔離','回線を検証済み。原本は安全で、制御室は記録の方針を待っています。','予備回線','隔離済み','中速回転'],
      restored:['記録を復旧','通常運転に復帰。残響は事象日誌に記録されました。','主回線','検証済み','通常回転'],
      preserved:['残響コレクション','通常運転を継続。上層記録室に読み取り専用の研究用コピーを保管しました。','主・記録回線','読み取り専用','通常回転'],
      dock:['訪問端末で次の勤務班を迎えます。','端末の警戒灯が点灯。輸送は利用できます。','分離の検証中も訪問記録は安全に保持されます。','登録端末は通常勤務に復帰しました。','訪問記録は利用可能。研究用コピーは上層にあります。'],
      hall:['二基の排気ファンは通常回転中。','ファンは低速。琥珀色の予備照明が点灯しています。','冷却が安定し、ファンは中速回転中。','主照明と通常のファン回転が復旧しました。','換気は正常。記録回線は分離されています。'],
      lift:['整備用昇降機は勤務アクセス記録を使用します。','警戒灯が点灯。現地アクセス条件は変わりません。','データを隔離済み。整備経路は利用できます。','通常の作業照明が復旧しました。','通常の整備アクセスが維持されています。'],
      gallery:['観測端末で二つのカメラ映像を監視しています。','端末に残響の警告が表示されています。','監視回線で隔離済みの記録を検証します。','観測画面は検証済みの記録に接続されています。','観測画面で独立した研究用コピーを監視しています。'],
      vault:['媒体の箱は勤務中の目録に登録されています。','警戒灯と閉じた記録カプセルが見えます。','カプセルに分離済みの残響を一時保管中。','事象記録を封印した日誌カプセルに保管しました。','青いカプセルは読み取り専用の残響コレクションを表します。']
    }
  };
  const normalize=mode=>MODES.includes(mode)?mode:'normal';
  const number=mode=>MODES.indexOf(normalize(mode));
  const get=lang=>Object.hasOwn(LABELS,lang)?LABELS[lang]:LABELS.tr;
  function text(id,value){const node=document.getElementById(id);if(node&&node.textContent!==value)node.textContent=value;}
  function global(mode,lang){
    mode=normalize(mode);const l=get(lang),v=l[mode];
    document.documentElement.dataset.facilityMode=mode;
    document.getElementById('world-hub').hidden=false;
    text('world-hub-label',l.heading);text('world-hub-state',v[0]);text('world-hub-code',CODES[number(mode)]);text('world-hub-detail',v[1]);
    text('os-world-condition',l.heading+' · '+v[0]);
    text('incident-state',v[0]);
  }
  function field(mode,lang,station){
    mode=normalize(mode);const l=get(lang),v=l[mode],k=station==='lift0'||station==='lift1'?'lift':station;
    document.getElementById('world-field').hidden=false;
    text('world-field-label',l.heading);text('world-field-state',v[0]);text('world-field-code',CODES[number(mode)]);
    text('world-light-label',l.lighting);text('world-archive-label',l.archive);text('world-cooling-label',l.cooling);
    text('world-light',v[2]);text('world-archive',v[3]);text('world-cooling',v[4]);text('world-field-note',(l[k]||l.dock)[number(mode)]);
  }
  window.SectorHWorld={normalize,number,global,field};
})();
