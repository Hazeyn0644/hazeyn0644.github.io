/* BM15 — optional diegetic messages; only reads existing simulation state. */
(function(){
  'use strict';
  const modes=['normal','alert','isolated','restored','preserved'];
  const codes={dock:'D-01',hall:'M-04',lift0:'L-01 · L-0',lift1:'L-01 · L-1',workshop:'P-06',aux0:'L-02 · L-0',aux1:'L-02 · L-1',signal:'S-09',gallery:'O-12',vault:'M-08'};
  const words={
    tr:{
      pa:'Tesis anons hattı',open:'Duvar terminalini aç',close:'Terminali kapat',terminal:'Yerel bilgi terminali',status:'Durum',memo:'Personel notu',sim:'Salt okunur · Kurgusal tesis verisi',
      sealed:'Vardiya raporu arşivlendi. Devir lambaları yeşil.',unsealed:'Vardiya devir kaydı bekleniyor.',transit:'Servis geçişi sürüyor. Varışta yerel anons hattı devreye girecek.',camera:'Uzaktan izleme açık. Yerel terminal için saha görünümüne dön.',
      mode:['Rutin servis anonsu.','Tedbir hattı etkin. R-17 kayıtlarını doğrulamadan değiştirmeyin.','Yankı ayrıldı; arşiv kararı bekleniyor.','Arşiv doğrulandı; normal servis sürdürülebilir.','Araştırma kopyası salt okunur olarak korunuyor.'],
      arrival:{dock:'Aktarım birimine hoş geldiniz. Ziyaretçi kayıt istasyonu açık.',hall:'Makine salonu. Soğutma kontrol panolarını inceleyebilirsiniz.',lift0:'L-01 alt kat durağı. Gözlem katına geçiş servis güzergâhından yapılır.',lift1:'L-01 üst kat durağı. Gözlem koridoruna hoş geldiniz.',workshop:'Prototip atölyesi. Ölçüm cihazları yerel eğitim modunda.',aux0:'L-02 yük platformu alt katta. Batı hattı bağlantısı açık.',aux1:'L-02 yük platformu üst katta. Sinyal kayıt odasına bağlantı sağlanıyor.',signal:'Sinyal kayıt odası. Bant arşivi yerel okumaya hazır.',gallery:'Gözlem birimi. İki kapalı devre kamera hattı izlenebilir.',vault:'Medya arşivi. Koruma kapsülünü ve kayıt terminalini inceleyebilirsiniz.'},
      rooms:{
        dock:['Aktarım kayıt istasyonu','Personel / L. Aydın · not 018','Bir gün ziyaretçi terminalinin yanındaki saati değiştirdik. Eski saat hâlâ doğru çalışıyordu; onu depoya değil atölyeye gönderdim. İşe yarayan şeyleri atmak zorunda değiliz.','Ziyaret kaydı','Kayıt istasyonu hazır','Saha günlüğü okundu'],
        hall:['Soğutma yerel panosu','Bakım / M. Tanaka · not 042','Sabah fanların sesi farklıydı. İki kanalı tek tek dinleyince sorun rulmanda değil, yanlış referans değerindeymiş. Yanlış parçayı değiştirmemek için önce ölç.','Röle kaydı','İnceleme bekliyor','Röle kaydı okundu'],
        workshop:['Ölçüm tezgâhı','Prototip / N. Erdem · not 061','Osiloskobu yıllar önce ayarlayan teknisyenin el yazısı hâlâ kapağın altında. Yeni cihazda otomatik kalibrasyon var; yine de eski notları saklıyorum.','OSC-17 eğitim mührü','Doğrulama bekliyor','Referans doğrulandı'],
        signal:['Bant kayıt bankası','Kayıt / H. Sato · not 093','Bir bantta yalnızca üç saniye sessizlik vardı. Ekibin biri boş diye işaretledi. O sessizlik, kayıt saatinin ne zaman değiştiğini anlamamızı sağladı.','REC-17 eğitim mührü','Doğrulama bekliyor','Örnek doğrulandı'],
        gallery:['Gözlem bağlantısı','Gözlem / D. Kaya · not 124','İki kamera aynı koridoru farklı açılardan görüyor. Tek ekranla karar vermek kolay, ikincisine bakmak ise daha güvenilir. Vardiya notuna iki görüntüyü de kaydettim.','Gözlem günlüğü','İnceleme bekliyor','Gözlem kaydı okundu'],
        vault:['Medya koruma panosu','Arşiv / E. Mori · not 080','Eski bir disketin etiketindeki tarih silinmişti. İçeriğini kurtardığımızda dosya adlarından yılı bulduk. En değerli kayıt bazen hatasız olan değil, neden önemli olduğu açıklanmış olandır.','Arşiv günlüğü','İnceleme bekliyor','Arşiv kaydı okundu']
      }
    },
    en:{
      pa:'Facility announcement line',open:'Open wall terminal',close:'Close terminal',terminal:'Local information terminal',status:'Status',memo:'Staff memo',sim:'Read-only · Fictional facility data',
      sealed:'Shift report archived. Handover indicators are green.',unsealed:'Awaiting shift handover record.',transit:'Service transit in progress. Local announcements resume on arrival.',camera:'Remote monitoring active. Return to field view to use local terminals.',
      mode:['Routine service announcement.','Precaution line active. Do not alter unverified R-17 records.','Echo isolated; awaiting archive decision.','Archive verified; routine service may continue.','Research copy preserved in read-only storage.'],
      arrival:{dock:'Welcome to the transfer unit. Visitor registry is open.',hall:'Machine hall. Cooling control panels are available for inspection.',lift0:'L-01 lower stop. Use the service route to reach the observation deck.',lift1:'L-01 upper stop. Welcome to the observation corridor.',workshop:'Prototype workshop. Instruments are in local training mode.',aux0:'L-02 freight platform at the lower stop. West line connected.',aux1:'L-02 freight platform at the upper stop. Signal room connection available.',signal:'Signal recording room. Tape archive ready for local reading.',gallery:'Observation unit. Two closed-circuit camera feeds available.',vault:'Media archive. The preservation capsule and record terminal are available for inspection.'},
      rooms:{
        dock:['Transfer registry','Personnel / L. Aydın · memo 018','One day we replaced the clock beside the visitor terminal. The old clock still worked, so I sent it to the workshop instead of storage. We do not have to discard useful things.','Visitor record','Registry ready','Field log read'],
        hall:['Local cooling panel','Maintenance / M. Tanaka · memo 042','The fans sounded different this morning. Listening to each channel revealed a wrong reference value, not a bad bearing. Measure before replacing the wrong part.','Relay record','Awaiting inspection','Relay log read'],
        workshop:['Measurement bench','Prototype / N. Erdem · memo 061','The technician who calibrated this oscilloscope years ago left handwriting under the cover. The new instrument has automatic calibration, but I still keep those notes.','OSC-17 training seal','Awaiting verification','Reference verified'],
        signal:['Tape recording bank','Recording / H. Sato · memo 093','One tape held just three seconds of silence. Someone marked it blank. That silence helped us determine when the recording clock changed.','REC-17 training seal','Awaiting verification','Sample verified'],
        gallery:['Observation link','Observation / D. Kaya · memo 124','Two cameras see the same corridor from different angles. It is easy to decide from one screen, but the second makes it more reliable. I logged both views in the shift note.','Observation log','Awaiting inspection','Observation log read'],
        vault:['Media preservation panel','Archive / E. Mori · memo 080','The date on an old diskette label had faded. When we recovered its contents, the filenames revealed the year. Sometimes the most valuable record is not the flawless one, but the one whose meaning is documented.','Archive log','Awaiting inspection','Archive log read']
      }
    },
    ja:{
      pa:'施設内放送回線',open:'壁面端末を開く',close:'端末を閉じる',terminal:'ローカル情報端末',status:'状態',memo:'職員メモ',sim:'読み取り専用・架空施設のデータ',
      sealed:'勤務報告を保管しました。引き継ぎ表示灯は緑です。',unsealed:'勤務引き継ぎ記録を待っています。',transit:'移動中。到着すると現地放送を再開します。',camera:'遠隔監視中。現地端末を使うには現地画面に戻ってください。',
      mode:['通常の業務放送です。','警戒回線が有効です。未検証のR-17記録を変更しないでください。','残響を隔離済み。記録方針を待っています。','記録を検証済み。通常業務を継続できます。','研究用コピーは読み取り専用で保管されています。'],
      arrival:{dock:'移送区画へようこそ。訪問者登録端末は利用可能です。',hall:'機械室です。冷却制御盤を点検できます。',lift0:'L-01下層停留所です。整備経路から観測階へ移動できます。',lift1:'L-01上層停留所です。観測廊下へようこそ。',workshop:'試作工房です。測定器は現地訓練モードです。',aux0:'L-02貨物台は下層です。西側経路に接続しています。',aux1:'L-02貨物台は上層です。信号記録室へ接続できます。',signal:'信号記録室です。テープ記録を読み取れます。',gallery:'観測区画です。二つの監視カメラ映像を確認できます。',vault:'媒体保管室です。保存カプセルと記録端末を点検できます。'},
      rooms:{
        dock:['移送登録端末','人事 / L. Aydın · メモ018','訪問端末の横の時計を交換した。古い時計はまだ正確だったので、倉庫ではなく工房へ送った。役に立つものを捨てる必要はない。','訪問記録','登録可能','現地日誌を確認済み'],
        hall:['冷却制御盤','整備 / M. Tanaka · メモ042','今朝はファンの音が違った。各回線を調べると、軸受ではなく基準値の誤りだった。間違った部品を交換する前に測定しよう。','リレー記録','点検待ち','リレー日誌を確認済み'],
        workshop:['測定作業台','試作 / N. Erdem · メモ061','何年も前にオシロスコープを校正した技術者の手書きメモがカバーの下に残っている。新型には自動校正があるが、古いメモも保管している。','OSC-17 訓練認証','検証待ち','基準を検証済み'],
        signal:['テープ記録装置','記録 / H. Sato · メモ093','あるテープに三秒だけ無音があった。誰かは空白と記した。その無音のおかげで記録時計がいつ変わったか分かった。','REC-17 訓練認証','検証待ち','サンプルを検証済み'],
        gallery:['観測回線','観測 / D. Kaya · メモ124','二台のカメラは同じ廊下を別の角度から見ている。一つの画面だけで判断するのは簡単だが、もう一つを見る方が確実だ。勤務メモに両方を記録した。','観測日誌','点検待ち','観測日誌を確認済み'],
        vault:['媒体保存盤','記録 / E. Mori · メモ080','古いフロッピーのラベルの日付が消えていた。内容を復元すると、ファイル名から年が分かった。最も大切な記録は、完全なものよりも意味が記されたものかもしれない。','保管日誌','点検待ち','保管日誌を確認済み']
      }
    }
  };
  // Captions correspond to the short English PA recordings; the full situation bulletin remains text.
  const voiceWords={
    tr:{on:'Sesli anonsu aç',off:'Sesli anonsu kapat',ready:'İngilizce anons · Varışta oynatılır',playing:'PA · Yayında',starting:'PA · Bağlanıyor',muted:'PA · Ana ses seviyesi sıfır',error:'Sesli anons oynatılamadı',disabled:'',captions:{dock:'Aktarım istasyonu. Ziyaretçi kaydı açık.',hall:'Makine salonu. Soğutma panoları incelemeye hazır.',workshop:'Prototip atölyesi. Ölçüm cihazları eğitim modunda.',signal:'Sinyal kayıt odası. Bant arşivi okumaya hazır.',gallery:'Gözlem birimi. İki kamera hattı kullanılabilir.',vault:'Medya arşivi. Koruma kayıtları kullanılabilir.',lift:'Servis asansörü. Yerel durak göstergesini takip edin.'}},
    en:{on:'Enable voice PA',off:'Disable voice PA',ready:'English PA · Plays on arrival',playing:'PA · On air',starting:'PA · Connecting',muted:'PA · Master volume is zero',error:'Voice PA could not play',disabled:'',captions:{dock:'Transfer station. Visitor registry is open.',hall:'Machine hall. Cooling panels are ready for inspection.',workshop:'Prototype workshop. Instruments are in training mode.',signal:'Signal recording room. Tape archive ready for reading.',gallery:'Observation unit. Two camera feeds are available.',vault:'Media archive. Preservation records are available.',lift:'Service lift. Follow the local stop indicator.'}},
    ja:{on:'音声放送をオン',off:'音声放送をオフ',ready:'英語放送・到着時に再生',playing:'PA · 放送中',starting:'PA · 接続中',muted:'PA · 共通音量がゼロ',error:'音声放送を再生できません',disabled:'',captions:{dock:'移送駅です。訪問者登録は利用可能です。',hall:'機械室です。冷却制御盤の点検が可能です。',workshop:'試作工房です。測定器は訓練モードです。',signal:'信号記録室です。テープ記録を読み取れます。',gallery:'観測区画です。二つのカメラ回線を利用できます。',vault:'媒体保管室です。保存記録を利用できます。',lift:'整備用昇降機です。停留所表示に従ってください。'}}
  };
  function create(options){
    const $=id=>document.getElementById(id),write=(id,value)=>{const el=$(id);if(el.textContent!==value)el.textContent=value;};
    const root=$('field-environment'),panel=$('env-terminal'),launch=$('env-open'),status=$('env-status-btn'),memo=$('env-memo-btn');
    let context=null,opened=false,view='status',voice={voiceEnabled:false,voiceStatus:'off',cue:null};
    function renderVoice(){
      if(!context)return;const l=voiceWords[context.lang]||voiceWords.tr,b=$('env-voice');
      write('env-voice',voice.voiceEnabled?l.off:l.on);b.setAttribute('aria-pressed',String(voice.voiceEnabled));
      const status=voice.voiceStatus==='off'?l.disabled:l[voice.voiceStatus]||l.ready;
      write('env-voice-status',status);$('env-voice-status').hidden=!status;
      root.dataset.voice=voice.voiceStatus;
      const caption=voice.voiceStatus==='playing'&&voice.cue?l.captions[voice.cue]||'':'';
      write('env-voice-caption',caption);$('env-voice-caption').hidden=!caption;
    }
    function render(){
      if(!context)return;
      const c=context,l=words[c.lang]||words.tr,room=l.rooms[c.location],mode=modes.indexOf(c.mode),m=mode<0?0:mode;
      root.hidden=!c.visible;root.dataset.sealed=String(c.sealed);
      write('env-pa-label',l.pa);write('env-code','PA / '+(codes[c.location]||'H-17'));
      write('env-pa-message',c.busy?l.transit:c.cam?l.camera:l.arrival[c.location]+' '+l.mode[m]);
      write('env-handover',c.sealed?l.sealed:l.unsealed);
      renderVoice();
      const available=c.visible&&!c.busy&&!c.cam&&!!room;
      launch.hidden=!available;launch.setAttribute('aria-expanded',String(available&&opened));write('env-open',opened&&available?l.close:l.open);
      panel.hidden=!available||!opened;
      if(!available||!opened)return;
      write('env-title',room[0]);write('env-subtitle',l.terminal+' · '+codes[c.location]);write('env-status-btn',l.status);write('env-memo-btn',l.memo);write('env-readonly',l.sim);
      status.setAttribute('aria-pressed',String(view==='status'));memo.setAttribute('aria-pressed',String(view==='memo'));
      $('env-status-view').hidden=view!=='status';$('env-memo-view').hidden=view!=='memo';
      const have=c.location==='workshop'?c.equipment.includes('scope'):c.location==='signal'?c.equipment.includes('tape'):c.logs.includes(c.location);
      write('env-readout-label',room[3]);write('env-readout-value',room[have?5:4]);$('env-readout-value').dataset.verified=String(have);
      write('env-line',l.mode[m]);write('env-memo-author',room[1]);write('env-memo-text',room[2]);
    }
    function close(focus=false){opened=false;view='status';render();if(focus&&!launch.hidden)launch.focus({preventScroll:true});}
    $('env-voice').addEventListener('click',()=>options.onVoice());
    launch.addEventListener('click',()=>{if(launch.hidden)return;if(opened){close(true);return;}opened=true;render();$('env-title').focus({preventScroll:true});});
    for(const [btn,v] of [[status,'status'],[memo,'memo']])btn.addEventListener('click',()=>{view=v;render();});
    panel.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();close(true);}});
    return {setVoice(next){voice=next;renderVoice();},setContext(next){if(!context||next.location!==context.location||!next.visible||next.busy||next.cam){opened=false;view='status';}context=next;render();},hide(){if(context)context={...context,visible:false};close();}};
  }
  window.SectorHEnvironment={create};
})();
