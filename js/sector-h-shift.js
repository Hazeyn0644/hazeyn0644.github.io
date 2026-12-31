/* BM14 — optional research shift; reads existing controllers, never changes their records. */
(function(){
  'use strict';
  const KEY='hazeyn-sector-h-shift-v1';
  const LABS=['a','b','c','x'],ENDS=['restore','preserve'],LOGS=['dock','hall','gallery','vault'],WEST=['workshop','signal'],EQ=['relay','scope','tape'],ROUTES=['local','relay','capsule'];
  const FILES=['/ARCHIVE/SEALED/KAGURNEL.MEM','/ARCHIVE/SEALED/KAGURA.NFO'];
  const MODES=['normal','alert','isolated','restored','preserved'];
  const paths=[['dock','hall','lift0','lift1','gallery','vault'],['hall','workshop','aux0','aux1','signal','gallery']];
  const codes={dock:'D-01',hall:'M-04',lift0:'L-01 / L-0',lift1:'L-01 / L-1',workshop:'P-06',aux0:'L-02 / L-0',aux1:'L-02 / L-1',signal:'S-09',gallery:'O-12',vault:'M-08'};
  const FIELD_TASKS=[['logs','dock','dock'],['logs','hall','hall'],['equipment','relay','hall'],['west','workshop','workshop'],['equipment','scope','workshop'],['west','signal','signal'],['equipment','tape','signal'],['logs','gallery','gallery'],['logs','vault','vault']];
  const WORDS={
    tr:{
      title:'Araştırma vardiyası',invite:'H-017 için isteğe bağlı çalışma emri',open:'Vardiya kartı',close:'Kartı kapat',card:'PERSONEL GÖREV KARTI',alias:'Operatör rumuzu (isteğe bağlı)',aliasPlaceholder:'H-017',enrol:'Vardiyayı kabul et',intro:'Tesisin kayıtlarını ve cihazlarını tek bir araştırma dosyasında birleştir. Önceki tamamlanmış görevler sayılır; hiçbir görev yeniden zorunlu kılınmaz.',local:'Rumuz ve vardiya kaydı yalnızca bu tarayıcıda kalır. Gerçek personel kimliği değildir.',active:'VARDİYA AÇIK',sealed:'RAPOR ARŞİVLENDİ',current:'Sıradaki çalışma',stages:'Görev grupları',checks:'Kanıtlar',route:'Görev konumuna geç',compact:'Kartı kapatıp çalışmaya devam et',all:'Tüm zorunlu kanıtlar hazır.',seal:'Vardiya raporunu mühürle',sealHint:'Mevcut kanıtların bir anlık kopyasını arşivle. Eski görev ve final kayıtları değişmez.',report:'Arşivlenmiş vardiya raporu',download:'Raporu indir (.txt)',historical:'Bu rapor mühürlendiği andaki durumu gösterir; güncel görevler sıfırlanırsa rapor kendiliğinden değişmez.',reset:'Yalnızca vardiya kartını sıfırla',confirm:'Vardiya kartı ve mühürlü rapor silinsin mi? Tüm diğer tesis kayıtların korunur.',yes:'Evet, sıfırla',cancel:'Vazgeç',ready:'HAZIR',waiting:'BEKLEMEDE',done:'ONAYLANDI',
      lab:'Laboratuvar referansları',inc:'Olay çözümü',field:'Personel günlükleri',west:'Batı hattı ve ekipmanlar',os:'H/OS arşiv mühürleri',final:'Son aktarım',
      labInfo:'A / B / C / X · Dört araştırma görevini tamamla.',incInfo:'Kontrol odası · İki arşiv kararından en az birini tamamla.',fieldInfo:'D-01 / M-04 / O-12 / M-08 · Dört personel günlüğü.',westInfo:'P-06 ve S-09 notları, M-04 / P-06 / S-09 cihaz mühürleri.',osInfo:'H/OS · SEALED klasöründeki iki proje dosyasını oku.',finalInfo:'TX-98 · Herhangi bir aktarım sonucunu tamamla.',
      labNext:'Sektör {code} araştırma görevini tamamla.',incNext:'Kontrol odasındaki kayıtları incele, rotayı doğrula ve bir arşiv kararı ver.',osNext:'STAFF/SHIFT17.LOG ve SYS/RECOVERY.INI kayıtlarını incele. SEALED içindeki okunmamış proje dosyalarını aç.',finalNext:'TX-98 aktarımını tamamla. Üç sonuçtan herhangi biri yeterlidir.',return:'Mevcut bölümden araştırma arşivine dön; çalışma emri için buradaki kartı kullan.',fieldNext:'{target} durağına ilerle. Sonraki bağlantı: {next}.',fieldEnter:'Saha keşfine geç. Hedef durak: {target}.',fieldLog:'{target} · Personel günlüğünü İncele düğmesiyle kaydet.',fieldWest:'{target} · Batı hattı notunu İncele düğmesiyle kaydet.',fieldEq:'{target} · Araştırma ekipmanını aç, testi doğrula.',camera:'Güvenlik kamerası açıksa saha görüşüne dön.',moving:'Geçiş bitince görev yönlendirmesi güncellenecek.',
      bonus:'Ek arşiv kanıtları',maintenance:'Bakım kayıtları',allEndings:'Olay sonuçları',annex:'H-00 kaydı',finals:'Aktarım sonuçları',yesWord:'Var',noWord:'Yok',mode:'Tesis durumu',date:'Mühür zamanı',person:'Operatör',evidence:'KANIT ÖZETİ',outcome:'VARDİYA TAMAMLANDI',reportName:'H-017 / ARAŞTIRMA VARDİYASI',reportDisclaimer:'Kurgusal Hazeyn.net araştırma raporu; gerçek tesis/personel belgesi değildir.',restore:'Uzlaştır',preserve:'Koru',localEnd:'Silent Archive',relayEnd:'Open Signal',capsuleEnd:'Time Capsule',normal:'Normal vardiya',alert:'Arşiv yankısı',isolated:'Yalıtılmış yankı',restored:'Uzlaştırılmış arşiv',preserved:'Korunan yankı'
    },
    en:{
      title:'Research shift',invite:'Optional work order for H-017',open:'Shift card',close:'Close card',card:'PERSONNEL WORK ORDER',alias:'Operator callsign (optional)',aliasPlaceholder:'H-017',enrol:'Accept shift',intro:'Bring the facility records and instruments together in one research file. Previously completed tasks count; nothing must be repeated.',local:'The callsign and shift record stay in this browser. This is not a real staff identity.',active:'SHIFT ACTIVE',sealed:'REPORT ARCHIVED',current:'Next assignment',stages:'Task groups',checks:'Evidence',route:'Go to assignment',compact:'Close card and continue work',all:'All required evidence is ready.',seal:'Seal shift report',sealHint:'Archive a snapshot of the current evidence. Existing task and finale records remain unchanged.',report:'Archived shift report',download:'Download report (.txt)',historical:'This report records the state at sealing time; resetting live tasks does not change it.',reset:'Reset shift card only',confirm:'Delete the shift card and sealed report? All other facility records will be kept.',yes:'Yes, reset',cancel:'Cancel',ready:'READY',waiting:'PENDING',done:'VERIFIED',
      lab:'Laboratory references',inc:'Incident resolution',field:'Staff journals',west:'West route and instruments',os:'H/OS archive seals',final:'Last transmission',
      labInfo:'A / B / C / X · Complete four research tasks.',incInfo:'Control room · Complete at least one archive decision.',fieldInfo:'D-01 / M-04 / O-12 / M-08 · Four staff journals.',westInfo:'P-06 and S-09 notes, M-04 / P-06 / S-09 instrument seals.',osInfo:'H/OS · Read both project files in SEALED.',finalInfo:'TX-98 · Complete any transmission outcome.',
      labNext:'Complete the research task in Sector {code}.',incNext:'Review the control room records, verify the route and make an archive decision.',osNext:'Read STAFF/SHIFT17.LOG and SYS/RECOVERY.INI. Open the unread project files in SEALED.',finalNext:'Complete the TX-98 transmission. Any of the three outcomes counts.',return:'Return to the research archive from this section; use the assignment card there.',fieldNext:'Proceed to {target}. Next connected stop: {next}.',fieldEnter:'Enter the field survey. Target station: {target}.',fieldLog:'{target} · Record the staff log with Inspect.',fieldWest:'{target} · Record the west route note with Inspect.',fieldEq:'{target} · Open the research instrument and verify its test.',camera:'Return from CCTV to the field view.',moving:'Guidance updates when transit completes.',
      bonus:'Additional archive evidence',maintenance:'Maintenance records',allEndings:'Incident outcomes',annex:'H-00 record',finals:'Transmission outcomes',yesWord:'Present',noWord:'Absent',mode:'Facility condition',date:'Sealed at',person:'Operator',evidence:'EVIDENCE SUMMARY',outcome:'SHIFT COMPLETE',reportName:'H-017 / RESEARCH SHIFT',reportDisclaimer:'Fictional Hazeyn.net research report; not a real facility or staff document.',restore:'Reconcile',preserve:'Preserve',localEnd:'Silent Archive',relayEnd:'Open Signal',capsuleEnd:'Time Capsule',normal:'Normal shift',alert:'Archive echo',isolated:'Isolated echo',restored:'Reconciled archive',preserved:'Preserved echo'
    },
    ja:{
      title:'研究勤務',invite:'H-017への任意の作業指示',open:'勤務カード',close:'カードを閉じる',card:'職員作業指示書',alias:'担当者の呼称（任意）',aliasPlaceholder:'H-017',enrol:'勤務を受諾',intro:'施設の記録と装置試験を一つの研究ファイルにまとめます。以前に完了した作業も対象となり、再実行は不要です。',local:'呼称と勤務記録はこのブラウザ内だけに保存されます。実際の職員証ではありません。',active:'勤務中',sealed:'報告書保存済み',current:'次の作業',stages:'作業グループ',checks:'証拠',route:'作業場所へ進む',compact:'カードを閉じて作業を続ける',all:'必要な証拠がすべて揃いました。',seal:'勤務報告書を封印',sealHint:'現在の証拠を保存します。既存のタスクと結末の記録は変更されません。',report:'保存済み勤務報告書',download:'報告書をダウンロード (.txt)',historical:'封印時の状態を記録します。現在の作業記録をリセットしても報告書は変わりません。',reset:'勤務カードのみリセット',confirm:'勤務カードと封印済み報告書を削除しますか？他の施設記録は保持されます。',yes:'リセット',cancel:'キャンセル',ready:'準備完了',waiting:'未完了',done:'検証済み',
      lab:'研究室の参照値',inc:'インシデント解決',field:'職員日誌',west:'西側ルートと装置',os:'H/OSアーカイブ印',final:'最後の通信',
      labInfo:'A / B / C / X・四つの研究タスクを完了。',incInfo:'制御室・少なくとも一つのアーカイブ判断を完了。',fieldInfo:'D-01 / M-04 / O-12 / M-08・四つの職員日誌。',westInfo:'P-06とS-09の記録、M-04 / P-06 / S-09の装置印。',osInfo:'H/OS・SEALED内の二つのプロジェクトファイルを読む。',finalInfo:'TX-98・いずれかの通信結果を完了。',
      labNext:'セクター {code} の研究タスクを完了してください。',incNext:'制御室の記録を読み、経路を検証してアーカイブの判断を行います。',osNext:'STAFF/SHIFT17.LOG と SYS/RECOVERY.INI を読み、SEALEDの未読プロジェクトファイルを開きます。',finalNext:'TX-98通信を完了します。三つの結末のうちいずれかで構いません。',return:'現在の区画から研究アーカイブに戻り、作業カードを使ってください。',fieldNext:'{target} へ進みます。次の接続地点：{next}。',fieldEnter:'現地調査へ進みます。目的地：{target}。',fieldLog:'{target}・調査ボタンで職員日誌を記録。',fieldWest:'{target}・調査ボタンで西側ルートの記録を保存。',fieldEq:'{target}・研究装置を開き、試験を検証。',camera:'監視カメラから現地表示に戻ってください。',moving:'移動完了後に案内が更新されます。',
      bonus:'追加アーカイブ証拠',maintenance:'整備記録',allEndings:'インシデント結果',annex:'H-00記録',finals:'通信結果',yesWord:'あり',noWord:'なし',mode:'施設状態',date:'封印日時',person:'担当者',evidence:'証拠の概要',outcome:'勤務完了',reportName:'H-017 / 研究勤務',reportDisclaimer:'Hazeyn.netの架空の研究報告書です。実際の施設・職員の文書ではありません。',restore:'調停',preserve:'保存',localEnd:'Silent Archive',relayEnd:'Open Signal',capsuleEnd:'Time Capsule',normal:'通常勤務',alert:'アーカイブの残響',isolated:'隔離された残響',restored:'調停済みアーカイブ',preserved:'保存された残響'
    }
  };
  const list=(v,allowed)=>Array.isArray(v)?allowed.filter(k=>v.includes(k)):[];
  const name=v=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,32):'';
  const clean=v=>{v=v&&typeof v==='object'?v:{};return {labs:list(v.labs,LABS),endings:list(v.endings,ENDS),logs:list(v.logs,LOGS),west:list(v.west,WEST),equipment:list(v.equipment,EQ),files:list(v.files,FILES),finals:list(v.finals,ROUTES),maintenance:list(v.maintenance,LOGS),annex:v.annex===true&&list(v.endings,ENDS).length===2,mode:MODES.includes(v.mode)?v.mode:'normal'};};
  const groups=r=>[['lab',r.labs.length,4],['inc',Math.min(1,r.endings.length),1],['field',r.logs.length,4],['west',r.west.length+r.equipment.length,5],['os',r.files.length,2],['final',Math.min(1,r.finals.length),1]];
  const complete=r=>groups(r).every(([,n,max])=>n===max);
  function load(){const fresh={accepted:false,alias:'',report:null};try{const v=JSON.parse(localStorage.getItem(KEY));if(!v||v.accepted!==true)return fresh;const e=clean(v.report?.evidence),when=v.report?.when;return {accepted:true,alias:name(v.alias),report:complete(e)&&Number.isSafeInteger(when)&&when>0&&when<=8640000000000000?{evidence:e,when,alias:name(v.report.alias)}:null};}catch(e){return fresh;}}
  function nextStop(from,to,unlocked){
    if(from===to)return to;
    const visited=new Set([from]),queue=[[from,null]];
    while(queue.length){const [here,first]=queue.shift();for(const path of (['workshop','aux0','aux1','signal'].includes(to)?[paths[1],paths[0]]:paths)){const i=path.indexOf(here);if(i<0)continue;for(const neighbor of [path[i-1],path[i+1]]){if(!neighbor||visited.has(neighbor)||(!unlocked&&!['dock','hall'].includes(neighbor)))continue;const step=first||neighbor;if(neighbor===to)return step;visited.add(neighbor);queue.push([neighbor,step]);}}}
    return null;
  }
  function create(options){
    const $=id=>document.getElementById(id),all=s=>[...document.querySelectorAll(s)];
    let state=load(),lang=Object.hasOwn(WORDS,options.lang)?options.lang:'tr',phase='ready',expanded=false,confirming=false;
    const t=k=>WORDS[lang][k]||WORDS.tr[k]||k, write=(id,value)=>{if($(id).textContent!==value)$(id).textContent=value;}, set=(id,k)=>write(id,t(k)), fmt=(k,vars)=>t(k).replace(/\{(\w+)\}/g,(_,key)=>vars[key]||'—');
    const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state));}catch(e){/* session only */}options.onStatusChange?.();};
    const status=()=>{const raw=options.getRecord()||{};return {evidence:clean(raw),location:Object.hasOwn(codes,raw.location)?raw.location:'dock',cam:raw.cam===true,busy:raw.busy===true};};
    function assignment(r){
      const lab=LABS.find(k=>!r.labs.includes(k));if(lab)return {phase:'terminal',group:'lab',sector:lab,key:'labNext',vars:{code:lab.toUpperCase()}};
      if(!r.endings.length)return {phase:'incident',group:'inc',key:'incNext'};
      const task=FIELD_TASKS.find(([kind,key])=>!r[kind].includes(key));
      if(task)return {phase:'explore',group:task[0]==='logs'?'field':'west',kind:task[0],target:task[2]};
      if(r.files.length<2)return {phase:'os',group:'os',key:'osNext'};
      if(!r.finals.length)return {phase:'final',group:'final',key:'finalNext'};
      return null;
    }
    function guide(a,s){
      if(!a)return t('all');
      if(a.phase==='explore'){
        if(phase!=='explore')return fmt('fieldEnter',{target:codes[a.target]});
        if(s.cam)return t('camera');if(s.busy)return t('moving');
        const target=s.evidence.logs.includes('hall')||['dock','hall'].includes(a.target)?a.target:'hall';
        if(s.location===target)return fmt(target!==a.target?'fieldLog':a.kind==='logs'?'fieldLog':a.kind==='west'?'fieldWest':'fieldEq',{target:codes[target]});
        const next=nextStop(s.location,target,s.evidence.logs.includes('hall'));
        return fmt('fieldNext',{target:codes[target],next:codes[next]||codes.hall});
      }
      return fmt(a.key,a.vars||{});
    }
    function reportText(rep){
      const r=rep.evidence,when=new Date(rep.when).toLocaleString(lang==='ja'?'ja-JP':lang==='en'?'en-GB':'tr-TR');
      return [t('reportName'),'H-017 / SHIFT-17','',t('person')+': '+(rep.alias||'H-017'),t('date')+': '+when,t('outcome'),t('mode')+': '+t(r.mode),'',t('evidence'),
        ...groups(r).map(([k,n,max])=>t(k)+' · '+n+'/'+max),
        '', 'LAB / '+r.labs.map(k=>k.toUpperCase()).join(' · '), 'FIELD / '+r.logs.map(k=>codes[k]).join(' · '), 'WEST / '+r.west.map(k=>codes[k]).join(' · '), 'EQUIP / '+r.equipment.map(k=>({relay:'M-04',scope:'P-06',tape:'S-09'})[k]).join(' · '), 'H/OS / '+r.files.map(k=>k.split('/').at(-1)).join(' · '),
        '',t('bonus'),t('maintenance')+': '+r.maintenance.length+'/4',t('allEndings')+': '+r.endings.map(t).join(' / '),t('annex')+': '+t(r.annex?'yesWord':'noWord'),t('finals')+': '+r.finals.map(k=>t(k+'End')).join(' / '),'',t('reportDisclaimer')].join('\n');
    }
    function render(){
      const s=status(),r=s.evidence,a=assignment(r),rows=groups(r),total=rows.reduce((n,g)=>n+g[1],0),count=rows.filter(g=>g[1]===g[2]).length;
      const shown=phase!=='ready'&&phase!=='running'&&(state.accepted||phase==='terminal');
      $('shift-desk').hidden=!shown;$('shift-panel').hidden=!shown||!expanded;$('shift-toggle').setAttribute('aria-expanded',String(shown&&expanded));set('shift-toggle',expanded?'close':'open');
      write('shift-strip-title',state.accepted?(state.report?t('sealed'):t('active')):t('title'));
      write('shift-strip-status',state.accepted?(count+'/6 · '+(a?(phase==='explore'&&a.phase==='explore'&&!expanded?guide(a,s):t(a.group)):t('all'))):t('invite'));
      $('shift-enrol').hidden=state.accepted;$('shift-work').hidden=!state.accepted;
      if(!state.accepted)return;
      $('shift-person').textContent=state.alias||'H-017';
      $('shift-count').textContent=count+' / 6';$('shift-evidence').textContent=total+' / 17';$('shift-progress').value=total;
      const instruction=guide(a,s);if($('shift-next').textContent!==instruction)$('shift-next').textContent=instruction;
      $('shift-return-hint').hidden=!a||phase==='terminal'||a.phase===phase;
      $('shift-go').hidden=!a||phase!=='terminal';
      rows.forEach(([k,n,max])=>{const row=$('shift-task-'+k);row.dataset.state=n===max?'done':a?.group===k?'current':'pending';row.querySelector('output').textContent=n+' / '+max;row.querySelector('.shift-result').textContent=t(n===max?'done':a?.group===k?'ready':'waiting');if(a?.group===k)row.setAttribute('aria-current','step');else row.removeAttribute('aria-current');});
      $('shift-maintenance').textContent=r.maintenance.length+' / 4';$('shift-endings').textContent=r.endings.length+' / 2';$('shift-annex').textContent=t(r.annex?'yesWord':'noWord');$('shift-finals').textContent=r.finals.length+' / 3';
      $('shift-seal-box').hidden=!!state.report||!complete(r);
      $('shift-report').hidden=!state.report;
      if(state.report){const report=reportText(state.report);if($('shift-report-text').textContent!==report)$('shift-report-text').textContent=report;}
      $('shift-reset-confirm').hidden=!confirming;
    }
    function toggle(value,focus=true){expanded=value;render();if(focus){$(value?'shift-heading':'shift-toggle').focus({preventScroll:true});if(value)$('shift-panel').scrollIntoView({block:'nearest',behavior:'instant'});}}
    function translate(next){lang=Object.hasOwn(WORDS,next)?next:'tr';all('[data-shift-text]').forEach(el=>{el.textContent=t(el.dataset.shiftText);});$('shift-alias').placeholder=t('aliasPlaceholder');$('shift-progress').setAttribute('aria-label',t('checks'));render();}
    $('shift-toggle').addEventListener('click',()=>toggle(!expanded));
    $('shift-accept').addEventListener('click',()=>{if(state.accepted)return;state={accepted:true,alias:name($('shift-alias').value),report:null};save();render();$('shift-heading').focus({preventScroll:true});});
    $('shift-go').addEventListener('click',()=>{const a=assignment(status().evidence);if(!a||phase!=='terminal'||!state.accepted)return;toggle(false,false);options.navigate(a);});
    $('shift-continue').addEventListener('click',()=>toggle(false));
    $('shift-seal').addEventListener('click',()=>{const e=status().evidence;if(!state.accepted||state.report||!complete(e))return;state.report={evidence:e,when:Date.now(),alias:state.alias};save();render();$('shift-report-heading').focus({preventScroll:true});$('shift-report').scrollIntoView({block:'nearest',behavior:'instant'});});
    $('shift-download').addEventListener('click',()=>{if(!state.report)return;const blob=new Blob(['\ufeff'+reportText(state.report)+'\n'],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='H017-shift-report-'+lang+'.txt';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);});
    $('shift-reset').addEventListener('click',()=>{confirming=true;render();$('shift-reset-yes').focus();});
    $('shift-reset-no').addEventListener('click',()=>{confirming=false;render();$('shift-reset').focus();});
    $('shift-reset-yes').addEventListener('click',()=>{state={accepted:false,alias:'',report:null};confirming=false;$('shift-alias').value='';save();if(phase!=='terminal')expanded=false;render();if(phase==='terminal')$('shift-alias').focus();else $('director-strip').querySelector('input').focus({preventScroll:true});});
    translate(lang);
    return {translate,update:render,isSealed:()=>!!state.report,enter(next){phase=next;expanded=false;confirming=false;render();}};
  }
  window.SectorHShift={create};
})();
