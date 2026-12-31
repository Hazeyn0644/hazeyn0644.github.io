/* BM12 — original optional west service route. All records are fictional. */
(function(){
  'use strict';
  const nodes={
    workshop:{code:'P-06',deck:0,pos:[-12,1.78,20.8],yaw:0},
    aux0:{code:'L-02',deck:0,pos:[-20.15,1.78,20.8],yaw:Math.PI/2},
    aux1:{code:'L-02',deck:1,pos:[-20.15,7.78,20.8],yaw:-Math.PI/2},
    signal:{code:'S-09',deck:1,pos:[-12,7.78,20.8],yaw:0}
  };
  const route=['hall','workshop','aux0','aux1','signal','gallery'];
  const notes=['workshop','signal'];
  const words={
    tr:{
      west:'Batı servis hattı',westHint:'M-04 ↔ P-06 ↔ L-02 ↔ S-09 ↔ O-12. Önce soğutma rölesini incele.',
      westOpen:'Bağlantı açık: M-04 ↔ P-06 ↔ L-02 ↔ S-09 ↔ O-12.',
      westBranch:'Batı hattına geç',westReturn:'Ana hatta dön',workshopShort:'Atölye',signalShort:'Sinyal',auxShort:'Yük asansörü',extraJournal:'Batı hattı kayıtları',
      extraHint:'İki isteğe bağlı araştırma notu. Ana görev ve final koşullarını değiştirmez.',extraEmpty:'P-06 ve S-09 odalarında ekipmanı incele.',
      extraFound:'Araştırma notu batı hattı arşivine eklendi.',extraAgain:'Araştırma notu yeniden açıldı.',extraComplete:'İki araştırma notu korundu; batı hattı arşivi tamamlandı.',
      workshopTitle:'Prototip atölyesi',workshopObject:'P-06 / Prototip test tezgâhı',workshopInfo:'Osiloskoplar, yedek devre kartları ve eski ölçüm cihazları. Tezgâhın kayıt defterini incele; batı yük asansörüne devam edebilirsin.',
      workshopNoteTitle:'Onarım defteri',workshopNote:'11:42 / P-06. Bir prototipin başarısız olması, çalışmanın boşa gittiği anlamına gelmez. Ölçümleri ve devre taslağını kaydettik; bir sonraki vardiya işe sıfırdan başlamayacak.',
      signalTitle:'Sinyal kayıt odası',signalObject:'S-09 / Sinyal kayıt bankası',signalInfo:'Manyetik bantlar ve örnek dalga izleri, deneylerin özgün kayıtlarını saklıyor. Bir not bırakılmış. Doğu kapısı gözlem odasına bağlanıyor.',
      signalNoteTitle:'Örnek kayıt',signalNote:'14:16 / S-09. Aynı sinyali iki farklı cihazla kaydettik. Okuma sonuçları farklıydı; ham kayıtları ve kalibrasyon notlarını ayrı sakladık. Arşiv bir sonucu değil, o sonuca giden yolu da korumalı.',
      aux0Title:'Batı yük asansörü · L-0',aux0Object:'L-02 / Batı platformu',aux0Info:'Yedek servis platformu. Üst kata çık veya prototip atölyesine dön.',
      aux1Title:'Batı yük asansörü · L-1',aux1Object:'L-02 / Üst platform',aux1Info:'Sinyal odası bağlantısı açık. Devam et veya alt kata in.',
      extraWard:'Batı hattı ana tesis durumuyla eşzamanlı çalışıyor.',extraLiftWard:'Yedek yük platformu kullanılabilir. Tesis erişim koşulları korunuyor.'
    },
    en:{
      west:'West service route',westHint:'M-04 ↔ P-06 ↔ L-02 ↔ S-09 ↔ O-12. Inspect the cooling relay first.',
      westOpen:'Route open: M-04 ↔ P-06 ↔ L-02 ↔ S-09 ↔ O-12.',
      westBranch:'Enter west route',westReturn:'Return to main route',workshopShort:'Workshop',signalShort:'Signal',auxShort:'Freight lift',extraJournal:'West route records',
      extraHint:'Two optional research notes. Main tasks and finale requirements are unchanged.',extraEmpty:'Inspect equipment in P-06 and S-09.',
      extraFound:'Research note added to the west route archive.',extraAgain:'Research note reopened.',extraComplete:'Both research notes preserved; west route archive complete.',
      workshopTitle:'Prototype workshop',workshopObject:'P-06 / Prototype test bench',workshopInfo:'Oscilloscopes, spare circuit boards and vintage measuring equipment. Inspect the bench log; you can continue toward the west freight lift.',
      workshopNoteTitle:'Repair notebook',workshopNote:'11:42 / P-06. A failed prototype does not mean the work was wasted. We saved the measurements and circuit draft; the next shift will not start from nothing.',
      signalTitle:'Signal recording room',signalObject:'S-09 / Signal recording bank',signalInfo:'Magnetic tapes and sample traces preserve the original experimental records. A note was left here. The east door connects to observation.',
      signalNoteTitle:'Sample record',signalNote:'14:16 / S-09. We recorded the same signal with two devices. The readings differed; raw recordings and calibration notes were kept separately. An archive should preserve the path to a result, not just the result.',
      aux0Title:'West freight lift · L-0',aux0Object:'L-02 / West platform',aux0Info:'Backup service platform. Ride up or return to the prototype workshop.',
      aux1Title:'West freight lift · L-1',aux1Object:'L-02 / Upper platform',aux1Info:'Signal room connection open. Continue or ride down.',
      extraWard:'The west route follows the current facility condition.',extraLiftWard:'The backup freight platform is available. Facility access conditions are unchanged.'
    },
    ja:{
      west:'西側整備ルート',westHint:'M-04 ↔ P-06 ↔ L-02 ↔ S-09 ↔ O-12。先に冷却リレーを調べてください。',
      westOpen:'迂回ルート開通：M-04 ↔ P-06 ↔ L-02 ↔ S-09 ↔ O-12。',
      westBranch:'西側ルートへ',westReturn:'主ルートへ戻る',workshopShort:'工房',signalShort:'信号',auxShort:'貨物昇降機',extraJournal:'西側ルートの記録',
      extraHint:'任意の研究メモが二件あります。主タスクと最終条件は変わりません。',extraEmpty:'P-06とS-09の装置を調べてください。',
      extraFound:'研究メモを西側ルートの記録に追加しました。',extraAgain:'研究メモを再表示しました。',extraComplete:'二件の研究メモを保存し、西側ルートの記録が完成しました。',
      workshopTitle:'試作工房',workshopObject:'P-06 / 試作試験台',workshopInfo:'オシロスコープ、予備基板、旧式の測定器があります。試験台の記録を調べ、西側貨物昇降機へ進めます。',
      workshopNoteTitle:'修理ノート',workshopNote:'11:42 / P-06。試作の失敗は、努力が無駄だったことを意味しない。測定値と回路案を保存した。次の勤務班はゼロから始めずに済む。',
      signalTitle:'信号記録室',signalObject:'S-09 / 信号記録装置',signalInfo:'磁気テープと波形サンプルが実験の原記録を保存しています。メモが残されています。東の扉は観測室につながっています。',
      signalNoteTitle:'サンプル記録',signalNote:'14:16 / S-09。同じ信号を二つの装置で記録した。測定結果は異なったため、原記録と校正メモを別々に保存した。記録すべきは結論だけでなく、そこに至る過程でもある。',
      aux0Title:'西側貨物昇降機 · L-0',aux0Object:'L-02 / 西側平台',aux0Info:'予備整備用の昇降機です。上層へ進むか、試作工房へ戻れます。',
      aux1Title:'西側貨物昇降機 · L-1',aux1Object:'L-02 / 上層平台',aux1Info:'信号室への接続が開いています。先へ進むか下層へ戻れます。',
      extraWard:'西側ルートは現在の施設状態に連動しています。',extraLiftWard:'予備貨物昇降機が利用できます。施設のアクセス条件は変わりません。'
    }
  };
  window.SectorHExpansion={nodes,route,notes,words};
})();
