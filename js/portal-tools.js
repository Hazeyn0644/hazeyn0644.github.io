/* Hazeyn.net - F11: local search, visitor passport and original screensavers.
   No external services, tracking, assets or executable markup. */
(function () {
  'use strict';
  var root = document.documentElement;
  var eras = ['1998', '2007', '2014'];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var focusBefore = null, active = null, frame = 0, start = 0, lastDraw = 0;
  function $(id) { return document.getElementById(id); }
  function t(key) { return window.HazeynI18n ? window.HazeynI18n.t(key) : key; }
  function era() { return eras.includes(root.dataset.theme) ? root.dataset.theme : '2007'; }
  function title(value) { return value.charAt(0) === '@' ? t(value.slice(1)) : value; }
  var entries = [
    ['index.html','@common.nav.home','index.hero.tagline','main','portal home anasayfa hazeyn.net'],
    ['about.html','@common.nav.about','about.subtitle','education','Hamza Baybars Boyraz'],
    ['about.html#education','@portal.education.title','portal.education.uni.desc','education','OSTİM GDG KOSGEB BTK Windows 11 sertifika certificate 資格'],
    ['projects.html#project-kaguralinux','KaguraLinux','projects.kaguralinux.summary','projects','Debian Linux distro dağıtım'],
    ['projects.html#project-hazeyn','Hazeyn.net','portal.projects.hazeyn.summary','projects','BTO125 HTML CSS JS JavaScript'],
    ['projects.html#project-hafiza','@portal.projects.hafiza.title','portal.projects.hafiza.summary','projects','HAFIZA memory storage depolama RAM HDD SSD'],
    ['projects.html#project-kagurnel','Kagurnel','projects.kagurnel.summary','projects','kernel çekirdek x86'],
    ['projects.html#project-kagulink','KaguLink','projects.kagulink.summary','projects','Mac Android bridge'],
    ['projects.html#project-kaguradroid','KaguraDroid','projects.kaguradroid.summary','projects','ROM Samsung Android'],
    ['projects.html#project-repair','Retro PC Repair Simulator','projects.retropc.summary','projects','Unity game oyun'],
    ['museum.html#retro-macbook','MacBook6,1','museum.macbook.desc','devices','Macbook 2009 Apple XP Snow Leopard'],
    ['museum.html#retro-s3','Samsung Galaxy S3','museum.s3.desc','devices','GT-I9300 Android 4.3'],
    ['museum.html#retro-iphone4','iPhone 4','museum.iphone4.desc','devices','Apple iOS'],
    ['museum.html#retro-iphone6','iPhone 6','museum.iphone6.desc','devices','Apple iOS'],
    ['museum.html#retro-ipad2','iPad 2','museum.ipad2.desc','devices','Apple tablet'],
    ['museum.html#retro-s5','Samsung Galaxy S5','museum.s5.desc','devices','Android'],
    ['cafe.html#tech-journal','@diary.title','diary.intro','articles','電脳日記 Japanese blog diary 日記'],
    ['cafe.html#tech-storage','@diary.tech.storage.title','diary.tech.storage.lead','articles','HAFIZA depolama storage HDD SSD'],
    ['cafe.html#tech-anime','@diary.tech.anime.title','diary.tech.anime.lead','articles','anime Azumanga Daioh Clannad K-ON!'],
    ['cafe.html#tech-daily','@diary.tech.daily.title','diary.tech.daily.lead','articles','iPhone 6 Japanese digital archive'],
    ['cafe.html#diary-link-badge','@diary.link.badge','diary.link.intro','culture','webring 88x31 banner rozet バナー'],
    ['cafe.html#tech-mac','@portal.tech.mac.title','portal.tech.mac.lead','articles','MacBook Snow Leopard XP'],
    ['cafe.html#tech-s3','@portal.tech.s3.title','portal.tech.s3.lead','articles','Samsung Galaxy GT-I9300'],
    ['cafe.html#tech-linux','@portal.tech.linux.title','portal.tech.linux.lead','articles','KaguraLinux Debian'],
    ['cafe.html#tech-kagumi','@portal.tech.kagumi.title','portal.tech.kagumi.lead','articles','Kagu-chan Kagumi Regalia'],
    ['cafe.html#tech-web','@portal.tech.web.title','portal.tech.web.lead','articles','Hazeyn.net BTO125 HTML CSS JS'],
    ['cafe.html#personal-gallery','@personal.gallery.title','','culture','1998 2007 2014 Frutiger Aero Web 1.0 Web 2.0'],
    ['cafe.html#personal-guestbook','@personal.guestbook.title','personal.guestbook.note','culture','ziyaretçi defteri guestbook'],
    ['cafe.html#personal-badges','@personal.badges.title','personal.badges.note','culture','88x31 PNG rozet'],
    ['cafe.html#personal-journal','@personal.journal.title','','articles','changelog güncelleme'],
    ['contact.html#social-hub','Instagram','portal.social.instagram','social','hbboyraz1299'],
    ['contact.html#social-hub','LinkedIn','portal.social.linkedin','social','Hamza Baybars Boyraz'],
    ['contact.html#social-hub','Technopat Sosyal','portal.social.technopat','social','Hazeyn0644 forum'],
    ['contact.html#social-hub','GitHub','portal.social.heading','social','Hazeyn0644 open source'],
    ['contact.html#social-hub','@portal.social.heading','','social','contact iletişim links bağlantılar']
  ];
  function fold(value) {
    return value.normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase().replace(/ı/g,'i').trim();
  }
  function renderSearch() {
    var input = $('portal-search-input'), list = $('portal-search-results'), status = $('portal-search-status');
    if (!input || !list || !status) return;
    var query = fold(input.value);
    list.replaceChildren();
    if (!query) { status.textContent = t('portal.search.start'); return; }
    var words = query.split(/\s+/);
    var results = entries.map(function (item) {
      var name = title(item[1]), description = item[2] ? t(item[2]) : '';
      var group = t('portal.search.'+item[3]);
      return {href:item[0], name:name, description:description, group:group,
        haystack:fold([name,description,group,item[4]].join(' ')), rank:fold(name).includes(query)?1:0};
    }).filter(function (item) {
      return words.every(function (word) { return item.haystack.includes(word); });
    }).sort(function (a,b) { return b.rank-a.rank; });
    status.textContent = results.length ? t('portal.search.results')+': '+(results.length<=12?results.length:'12 / '+results.length) : t('portal.search.empty');
    var fragment = document.createDocumentFragment();
    results.slice(0,12).forEach(function (result) {
      var li = document.createElement('li'), a = document.createElement('a');
      var group = document.createElement('small'), name = document.createElement('strong');
      a.href = result.href; group.textContent = result.group; name.textContent = result.name;
      a.append(group,name);
      if (result.description) {
        var p = document.createElement('p'); p.textContent = result.description; a.appendChild(p);
      }
      li.appendChild(a); fragment.appendChild(li);
    });
    list.appendChild(fragment);
  }
  function journalHash() {
    if (root.dataset.page !== 'cafe') return;
    var item = $(window.location.hash.slice(1));
    if (item && item.matches('details.tech-note')) {
      item.open = true;
      window.requestAnimationFrame(function () { if (item.isConnected) item.scrollIntoView({block:'start',behavior:'instant'}); });
    }
  }
  function count(name, max) {
    var n = Number(root.getAttribute(name));
    return Number.isFinite(n) ? Math.max(0,Math.min(max,Math.floor(n))) : 0;
  }
  function passportData() {
    return {
      visited:(root.getAttribute('data-visited-eras') || '').split(',').filter(function (item) { return eras.includes(item); }),
      main:count('data-discovery-count',3), bonus:count('data-portal-bonus-count',5),
      nickname:($('passport-nickname').value.trim() || t('portal.pass.default')).slice(0,24)
    };
  }
  function drawPassport(c, data) {
    var palette = {
      '1998':['#123b63','#e7e5d9','#20263a','#125c52','#fff'],
      '2007':['#1266a2','#e6f5ff','#20384d','#247b62','#fff'],
      '2014':['#12685e','#eef5f1','#20384d','#12685e','#fff']
    }[era()];
    c.clearRect(0,0,720,440);
    c.fillStyle=palette[1]; c.fillRect(0,0,720,440);
    c.fillStyle=palette[0]; c.fillRect(0,0,720,112);
    c.strokeStyle=palette[0]; c.lineWidth=3; c.strokeRect(9,9,702,422);
    c.textBaseline='middle'; c.textAlign='left';
    c.fillStyle=palette[4]; c.font='bold 34px system-ui,sans-serif'; c.fillText('Hazeyn.net',28,43,660);
    c.font='18px system-ui,sans-serif'; c.fillText(t('portal.pass.title'),28,84,660);
    c.fillStyle=palette[2]; c.font='bold 26px system-ui,sans-serif'; c.fillText(data.nickname,28,148,664);
    eras.forEach(function (year,i) {
      var x=28+i*224, visited=data.visited.includes(year);
      c.fillStyle=visited?'#e0f4e8':'#edeff1'; c.fillRect(x,184,216,126);
      c.strokeStyle=visited?palette[3]:'#8396a5'; c.lineWidth=visited?3:1;
      c.setLineDash(visited?[]:[6,5]); c.strokeRect(x+.5,184.5,215,125); c.setLineDash([]);
      c.fillStyle=visited?palette[3]:palette[2]; c.textAlign='center';
      c.font='bold 34px system-ui,sans-serif'; c.fillText(year,x+108,221);
      c.font='bold 23px system-ui,sans-serif'; c.fillText(visited?'✓':'—',x+108,257);
      c.font='13px system-ui,sans-serif'; c.fillText(t(visited?'portal.pass.visited':'portal.pass.locked'),x+108,288,202);
    });
    c.textAlign='left'; c.fillStyle=palette[2]; c.font='bold 19px system-ui,sans-serif';
    c.fillText(t('personal.widget.discoveries')+': '+data.main+' / 3',28,345,325);
    c.fillText(t('personal.widget.bonus')+': '+data.bonus+' / 5',370,345,325);
    c.fillStyle=palette[3]; c.font='bold 17px system-ui,sans-serif';
    c.fillText(t(data.visited.length===3&&data.main===3&&data.bonus===5?'portal.pass.complete':'portal.pass.progress'),28,396,664);
  }
  function renderPassport() {
    var dialog=$('portal-passport-dialog'), canvas=$('passport-preview');
    if (!dialog || !dialog.open || !canvas) return;
    var data=passportData();
    dialog.querySelectorAll('[data-pass-era]').forEach(function (stamp) {
      var visited=data.visited.includes(stamp.dataset.passEra);
      stamp.classList.toggle('is-visited',visited);
      stamp.querySelector('[data-pass-state]').textContent=t(visited?'portal.pass.visited':'portal.pass.locked');
    });
    $('passport-main-count').textContent=data.main+' / 3';
    $('passport-bonus-count').textContent=data.bonus+' / 5';
    $('passport-status').textContent=t(data.visited.length===3&&data.main===3&&data.bonus===5?'portal.pass.complete':'portal.pass.progress');
    var c=canvas.getContext('2d');
    $('passport-save').disabled=!c||!canvas.toBlob;
    if (c) drawPassport(c,data);
  }
  function savePassport() {
    var canvas=$('passport-preview');
    if (!canvas || !canvas.toBlob) return;
    canvas.toBlob(function (blob) {
      if (!blob) { $('passport-status').textContent=t('portal.pass.error'); return; }
      var url=URL.createObjectURL(blob), anchor=document.createElement('a');
      anchor.href=url; anchor.download='hazeyn-visitor-passport.png';
      document.body.appendChild(anchor); anchor.click(); anchor.remove();
      window.setTimeout(function () { URL.revokeObjectURL(url); },2000);
    },'image/png');
  }
  // Deterministic original scenes: no images, no audio and no external models.
  var particles=Array.from({length:96},function (_,i) {
    return {x:((i*149.37)%960), y:((i*91.61)%540), size:1+i%4, speed:6+(i%11)*4};
  });
  function gradient(c,top,bottom) {
    var g=c.createLinearGradient(0,0,0,540); g.addColorStop(0,top); g.addColorStop(1,bottom);
    c.fillStyle=g; c.fillRect(0,0,960,540);
  }
  function pixelCosmos(c,seconds) {
    gradient(c,'#09152f','#124949');
    c.strokeStyle='#247579'; c.lineWidth=1;
    for(var k=0;k<9;k++){c.beginPath();c.ellipse(480,275,80+k*43,48+k*29,0,0,Math.PI*2);c.stroke();}
    particles.forEach(function(p,i) {
      var x=(p.x+seconds*p.speed)%960, y=p.y;
      c.fillStyle=['#e3f7ff','#91d3ce','#7ba1cf','#f0dba0'][i%4];
      c.fillRect(Math.floor(x/3)*3,Math.floor(y/3)*3,p.size,p.size);
    });
    c.fillStyle='#9dda95'; c.fillRect(470,264,20,20);
    c.fillStyle='#c9efbb'; c.fillRect(470,264,20,4);
    c.fillStyle='#16445a'; c.fillRect(0,490,960,50);
    c.strokeStyle='#337b83'; c.lineWidth=2;
    for(var i=-5;i<25;i++){c.beginPath();c.moveTo(480,425);c.lineTo(i*75,540);c.stroke();}
    for(var j=0;j<7;j++){var y=490+j*j*1.5;c.beginPath();c.moveTo(0,y);c.lineTo(960,y);c.stroke();}
  }
  function aeroLagoon(c,seconds) {
    gradient(c,'#53b9ef','#effcff');
    var sun=c.createRadialGradient(720,90,0,720,90,165);
    sun.addColorStop(0,'#ffffffbd');sun.addColorStop(1,'#ffffff00');
    c.fillStyle=sun;c.fillRect(0,0,960,540);
    c.fillStyle='#7cb547';c.beginPath();c.moveTo(0,342);c.bezierCurveTo(190,210,305,310,480,280);c.bezierCurveTo(680,225,815,235,960,315);c.lineTo(960,540);c.lineTo(0,540);c.fill();
    c.fillStyle='#b9dd73';c.beginPath();c.moveTo(0,357);c.bezierCurveTo(180,265,340,365,480,318);c.bezierCurveTo(680,270,845,285,960,343);c.lineTo(960,540);c.lineTo(0,540);c.fill();
    var water=c.createLinearGradient(0,345,0,540);water.addColorStop(0,'#a7f0f7');water.addColorStop(1,'#2187b8');
    c.fillStyle=water;c.beginPath();c.moveTo(0,406);c.bezierCurveTo(190,333,336,442,540,384);c.bezierCurveTo(750,326,845,377,960,355);c.lineTo(960,540);c.lineTo(0,540);c.fill();
    c.strokeStyle='#e3ffff88';c.lineWidth=2;
    for(var i=0;i<8;i++){c.beginPath();var x=(i*155+seconds*8)%1100-80,y=422+(i%5)*21;c.moveTo(x,y);c.quadraticCurveTo(x+35,y-6,x+110,y);c.stroke();}
    for(var b=0;b<13;b++){
      var bx=35+(b*137)%900, by=560-((b*77+seconds*(14+b%4))%620), r=13+(b%5)*10;
      var bubble=c.createRadialGradient(bx-r*.3,by-r*.35,1,bx,by,r);
      bubble.addColorStop(0,'#ffffffac');bubble.addColorStop(.65,'#dafbff22');bubble.addColorStop(1,'#ffffff9e');
      c.beginPath();c.arc(bx,by,r,0,Math.PI*2);c.fillStyle=bubble;c.fill();c.strokeStyle='#eaffffc9';c.lineWidth=1.2;c.stroke();
    }
  }
  function digitalAfterglow(c,seconds) {
    gradient(c,'#192d43','#253f50');
    var colors=['#3b8f87','#83cabc','#f4d3a5','#d68ca6','#527ba6'];
    for(var i=0;i<20;i++){
      var x=((i*197+seconds*(5+i%3))%1200)-120,y=(i*137)%540,size=34+(i%4)*28;
      c.fillStyle=colors[i%colors.length];
      if(i%3===0){c.beginPath();c.arc(x,y,size*.5,0,Math.PI*2);c.fill();}
      else c.fillRect(x,y,size,size);
    }
    c.fillStyle='#eff6ef';c.fillRect(406,193,148,148);
    c.fillStyle='#12685e';c.fillRect(423,210,114,114);
    c.fillStyle='#eff6ef';c.fillRect(447,234,66,66);
  }
  function paintSaver(seconds) {
    var dialog=$('portal-saver-dialog'), canvas=$('portal-saver-canvas');
    if (!dialog || !dialog.open || !canvas) return;
    var dpr=Math.min(window.devicePixelRatio||1,1.5);
    var w=Math.max(1,Math.round(dialog.clientWidth*dpr)),h=Math.max(1,Math.round(dialog.clientHeight*dpr));
    if(canvas.width!==w)canvas.width=w;if(canvas.height!==h)canvas.height=h;
    var c=canvas.getContext('2d');if(!c)return;
    var scale=Math.max(w/960,h/540);
    c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,w,h);
    c.setTransform(scale,0,0,scale,(w-960*scale)/2,(h-540*scale)/2);
    ({'1998':pixelCosmos,'2007':aeroLagoon,'2014':digitalAfterglow})[era()](c,seconds);
  }
  function stopSaver() { if(frame)window.cancelAnimationFrame(frame); frame=0; }
  function animate(now) {
    frame=0;
    if(active!=='saver'||document.hidden||reduce.matches||!root.classList.contains('motion-on'))return;
    if(now-lastDraw>=32){paintSaver((now-start)/1000);lastDraw=now;}
    frame=window.requestAnimationFrame(animate);
  }
  function refreshSaver() {
    if(active!=='saver')return;
    $('portal-saver-name').textContent=t('portal.saver.'+era());
    stopSaver(); paintSaver(0);
    if (!document.hidden&&!reduce.matches&&root.classList.contains('motion-on')) {
      start=performance.now();lastDraw=0;frame=window.requestAnimationFrame(animate);
    }
  }
  function closeLauncher() {
    var menu=$('desk-launch-menu'), launcher=$('desk-launcher');
    if(menu)menu.hidden=true;if(launcher)launcher.setAttribute('aria-expanded','false');
  }
  function restoreFocus() {
    if(focusBefore&&focusBefore.isConnected&&!focusBefore.closest('[hidden]'))focusBefore.focus({preventScroll:true});
    else if($('desk-launcher'))$('desk-launcher').focus({preventScroll:true});
    focusBefore=null;
  }
  function onClose(dialog) {
    if(dialog.id==='portal-saver-dialog') {
      stopSaver();
      if(document.fullscreenElement===dialog&&document.exitFullscreen)document.exitFullscreen().catch(function(){});
    }
    active=null;restoreFocus();
  }
  function closeTool() {
    if(!active)return;
    var dialog=$('portal-'+active+'-dialog');if(!dialog)return;
    if(typeof dialog.close==='function')dialog.close();
    else {dialog.removeAttribute('open');onClose(dialog);}
  }
  function openTool(name) {
    if(active||document.querySelector('dialog[open]')||!['search','passport','saver'].includes(name))return;
    var dialog=$('portal-'+name+'-dialog');if(!dialog)return;
    focusBefore=document.activeElement;closeLauncher();active=name;
    if(typeof dialog.showModal==='function')dialog.showModal();else dialog.setAttribute('open','');
    if(name==='search'){renderSearch();$('portal-search-input').focus();}
    else {
      if(name==='passport')renderPassport();
      else {
        $('portal-saver-fullscreen').hidden=!(document.fullscreenEnabled&&typeof dialog.requestFullscreen==='function');
        refreshSaver();
      }
      dialog.querySelector('[data-portal-close]').focus();
    }
  }
  ['search','passport','saver'].forEach(function(name){
    var dialog=$('portal-'+name+'-dialog');
    if(dialog)dialog.addEventListener('close',function(){onClose(dialog);});
  });
  document.addEventListener('click',function(event){
    if(!event.target.closest)return;
    var trigger=event.target.closest('[data-portal-tool]');
    if(trigger){openTool(trigger.dataset.portalTool);return;}
    if(event.target.closest('[data-portal-close]')){closeTool();return;}
    var link=event.target.closest('#portal-search-results a');
    if(link&&!event.metaKey&&!event.ctrlKey&&!event.shiftKey&&!event.altKey) {
      closeTool();
      if(link.hash&&link.hash===window.location.hash)window.setTimeout(function(){window.dispatchEvent(new Event('hashchange'));},0);
    }
    if(event.target.closest('#passport-save'))savePassport();
    if(event.target.closest('#portal-saver-fullscreen')){
      var dialog=$('portal-saver-dialog');
      if(document.fullscreenElement===dialog)document.exitFullscreen().catch(function(){});
      else if(dialog.requestFullscreen)dialog.requestFullscreen().catch(function(){});
    }
  });
  document.addEventListener('keydown',function(event){
    if(event.key==='Escape'&&active){event.preventDefault();closeTool();return;}
    if((event.ctrlKey||event.metaKey)&&!event.altKey&&event.key.toLowerCase()==='k'&&
      !event.target.closest('input,textarea,select,[contenteditable]')){
      event.preventDefault();openTool('search');
    }
  });
  document.addEventListener('input',function(event){
    if(event.target.id==='portal-search-input')renderSearch();
    if(event.target.id==='passport-nickname')renderPassport();
  });
  ['hazeyn:discoverychange','hazeyn:bonuschange','hazeyn:discoveriesreset'].forEach(function(name){document.addEventListener(name,renderPassport);});
  document.addEventListener('hazeyn:languagechange',function(){renderSearch();renderPassport();if(active==='saver'){$('portal-saver-name').textContent=t('portal.saver.'+era());}});
  document.addEventListener('hazeyn:themechange',function(){renderPassport();refreshSaver();});
  document.addEventListener('hazeyn:pageleave',closeTool);
  document.addEventListener('hazeyn:pagechange',journalHash);
  document.addEventListener('visibilitychange',refreshSaver);
  window.addEventListener('hashchange',journalHash);
  window.addEventListener('resize',function(){if(active==='saver')paintSaver(0);});
  if(reduce.addEventListener)reduce.addEventListener('change',refreshSaver);
  if(window.MutationObserver)new MutationObserver(refreshSaver).observe(root,{attributes:true,attributeFilter:['class']});
  journalHash();
})();
