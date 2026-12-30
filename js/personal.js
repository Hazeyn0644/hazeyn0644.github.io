/* Hazeyn Personal Web — masaüstü, kişisel portal ve bonus keşifler.
   Bütün etkileşimler yereldir; HTML, CSS ve JS bağımsız dosyalardadır. */
(function () {
  'use strict';
  var root = document.documentElement;
  var keys = ['tosbik', 'cd', 'system', 'recovery', 'konami'];
  var accessories = ['crest', 'cassette', 'watch', 'key', 'cd', 'bag'];
  var sequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  var bonusKey = 'hazeyn-bonus', guestKey = 'hazeyn-guestbook', viewKey = 'hazeyn-project-view';
  var found = readBonuses(), guests = readGuests();
  var projectView = read(viewKey) === 'folders' ? 'folders' : 'cards';
  var folderIndex = 0, selectedAccessory = 'crest', turtleAction = '';
  var monthOffset = 0, codePosition = 0, logoClicks = 0, lastLogoClick = 0;
  var toastTimer = 0, rewardTimer = 0, savedDialogFocus = null;
  var guestStatusKey = '';

  function $(id) { return document.getElementById(id); }
  function all(selector) { return document.querySelectorAll(selector); }
  function t(key) { return window.HazeynI18n ? window.HazeynI18n.t(key) : key; }
  function read(key) {
    try { return JSON.parse(window.localStorage.getItem(key)); } catch (error) { return null; }
  }
  function write(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); return true; }
    catch (error) { return false; }
  }
  function readBonuses() {
    var saved = read(bonusKey);
    var result = {};
    keys.forEach(function (key) { result[key] = !!saved && saved[key] === true; });
    return result;
  }
  function readGuests() {
    var value = read(guestKey);
    if (!Array.isArray(value)) return [];
    return value.filter(function (entry) {
      return entry && typeof entry.alias === 'string' && entry.alias.trim() &&
        entry.alias.length <= 30 && typeof entry.message === 'string' && entry.message.trim() &&
        entry.message.length <= 240 && Number.isFinite(entry.date) && Math.abs(entry.date) <= 8640000000000000;
    }).slice(0, 12);
  }
  function updateText(selector, text) {
    all(selector).forEach(function (element) {
      if (element.textContent !== text) element.textContent = text;
    });
  }
  function setHidden(id, value) { var element = $(id); if (element) element.hidden = value; }
  function countBonuses() { return keys.filter(function (key) { return found[key]; }).length; }
  function locale() { return {tr: 'tr-TR', en: 'en-GB', ja: 'ja-JP'}[root.lang] || 'tr-TR'; }
  function fmt(date, options) { return new Intl.DateTimeFormat(locale(), options).format(date); }
  function renderCounts() {
    var count = countBonuses();
    updateText('[data-bonus-count]', count + ' / 5');
    updateText('[data-base-count]', (root.getAttribute('data-discovery-count') || '0') + ' / 3');
    all('[data-bonus-card]').forEach(function (card) {
      var unlocked = found[card.dataset.bonusCard] === true;
      card.classList.toggle('is-unlocked', unlocked);
      var badge = card.querySelector('[data-bonus-state]');
      badge.textContent = t(unlocked ? 'personal.bonus.found' : 'personal.bonus.locked');
      badge.classList.toggle('status-active', unlocked);
      badge.classList.toggle('status-archived', !unlocked);
    });
    setHidden('webmaster-room', count !== keys.length);
    setHidden('tosbik-corner', !found.tosbik);
    all('[data-open-system]').forEach(function (button) { button.hidden = !found.system; });
    setHidden('cd-secret-message', !found.cd || selectedAccessory !== 'cd');
    if (root.getAttribute('data-portal-bonus-count') !== String(count)) {
      root.setAttribute('data-portal-bonus-count', String(count));
      document.dispatchEvent(new CustomEvent('hazeyn:bonuschange', {detail:{count:count}}));
    }
  }
  function unlock(key) {
    if (!keys.includes(key) || found[key]) return false;
    found[key] = true;
    write(bonusKey, found);
    renderCounts();
    var toast = $('bonus-toast');
    if (toast) {
      window.clearTimeout(toastTimer);
      toast.textContent = t('personal.bonus.toast') + t('personal.bonus.' + key) +
        (countBonuses() === keys.length ? ' · ' + t('personal.bonus.room') : '');
      toast.hidden = false;
      toast.classList.add('is-visible');
      toastTimer = window.setTimeout(function () { toast.hidden = true; toast.classList.remove('is-visible'); }, 4500);
    }
    return true;
  }
  function renderEra() {
    var era = root.dataset.theme;
    updateText('[data-current-era]', era);
    updateText('[data-era-track]', { '1998': 'Dial-Up Dreams', '2007': 'Digital Paradise', '2014': 'Tokyo Afterglow' }[era] || 'Digital Paradise');
  }
  function setLauncher(open, restoreFocus) {
    var button = $('desk-launcher'), menu = $('desk-launch-menu');
    if (!button || !menu) return;
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
    if (open) {
      var first = menu.querySelector('button, a');
      if (first) first.focus();
    } else if (restoreFocus) button.focus();
  }
  function renderDock() {
    var page = root.dataset.page;
    var nameKeys = {index:'home', about:'about', projects:'projects', museum:'museum', cafe:'cafe', contact:'contact'};
    updateText('[data-desk-page]', nameKeys[page] ? t('common.nav.'+nameKeys[page]) : '404');
  }
  function showSystem() {
    var dialog = $('desk-system-dialog');
    if (!dialog || dialog.open) return;
    savedDialogFocus = document.activeElement;
    setLauncher(false, false);
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    var close = dialog.querySelector('[data-system-close]');
    if (close) close.focus();
  }
  function restoreDialogFocus() {
    if (savedDialogFocus && savedDialogFocus.isConnected && !savedDialogFocus.closest('[hidden]')) savedDialogFocus.focus();
    else if ($('desk-launcher')) $('desk-launcher').focus();
    savedDialogFocus = null;
  }
  function closeSystem() {
    var dialog = $('desk-system-dialog');
    if (!dialog || !dialog.open) return;
    if (typeof dialog.close === 'function') dialog.close();
    else { dialog.removeAttribute('open'); restoreDialogFocus(); }
  }
  function drawClock(now) {
    var canvas = $('desk-analog-clock');
    if (!canvas || root.dataset.theme !== '2007') return;
    var c = canvas.getContext('2d');
    if (!c) return;
    c.clearRect(0,0,128,128);
    c.save(); c.translate(64,64);
    var rim = c.createLinearGradient(0,-62,0,62);
    rim.addColorStop(0,'#e8faff'); rim.addColorStop(.5,'#5c96b7'); rim.addColorStop(1,'#28475e');
    c.beginPath(); c.arc(0,0,61,0,Math.PI*2); c.fillStyle=rim; c.fill();
    var face=c.createRadialGradient(-20,-25,2,0,0,56);
    face.addColorStop(0,'#ffffff'); face.addColorStop(1,'#d9eef9');
    c.beginPath(); c.arc(0,0,55,0,Math.PI*2); c.fillStyle=face; c.fill();
    for(var i=0;i<60;i++) {
      var a=i*Math.PI/30, outer=51, inner=i%5===0?44:48;
      c.beginPath(); c.moveTo(Math.sin(a)*inner,-Math.cos(a)*inner);
      c.lineTo(Math.sin(a)*outer,-Math.cos(a)*outer);
      c.strokeStyle='#31556d'; c.lineWidth=i%5===0?2:1; c.stroke();
    }
    c.font='bold 11px sans-serif'; c.fillStyle='#20384d'; c.textAlign='center'; c.textBaseline='middle';
    [12,3,6,9].forEach(function (n) {
      var a=n*Math.PI/6; c.fillText(String(n),Math.sin(a)*36,-Math.cos(a)*36);
    });
    function hand(a,length,width,color) {
      c.beginPath(); c.moveTo(0,0); c.lineTo(Math.sin(a)*length,-Math.cos(a)*length); c.lineWidth=width; c.lineCap='round'; c.strokeStyle=color; c.stroke();
    }
    hand((now.getHours()+now.getMinutes()/60)*Math.PI/6,26,4,'#24475f');
    hand((now.getMinutes()+now.getSeconds()/60)*Math.PI/30,40,3,'#24475f');
    if (root.classList.contains('motion-on')) hand(now.getSeconds()*Math.PI/30,45,1.5,'#b34444');
    c.beginPath(); c.arc(0,0,4,0,Math.PI*2); c.fillStyle='#1769aa'; c.fill();
    c.restore();
  }
  var dayStamp = '';
  function updateTime() {
    var now = new Date();
    var time = fmt(now,{hour:'2-digit',minute:'2-digit',hour12:false});
    updateText('[data-local-time]',time);
    updateText('[data-local-date]',fmt(now,{weekday:'long',year:'numeric',month:'long',day:'numeric'}));
    drawClock(now);
    var today = now.toDateString();
    if (dayStamp !== today) { dayStamp=today; renderCalendar(); }
  }
  function renderCalendar() {
    var grid=$('desk-calendar-grid'), title=$('desk-calendar-title');
    if (!grid || !title) return;
    var now=new Date(), first=new Date(now.getFullYear(),now.getMonth()+monthOffset,1);
    title.textContent=fmt(first,{month:'long',year:'numeric'});
    var fragment=document.createDocumentFragment();
    function cell(text, cls) {
      var item=document.createElement('span'); item.textContent=text;
      if (cls) item.className=cls; fragment.appendChild(item); return item;
    }
    for (var w=0;w<7;w++) cell(fmt(new Date(2024,0,1+w),{weekday:'short'}),'calendar-day-name');
    var blank=(first.getDay()+6)%7;
    for (var b=0;b<blank;b++) cell('');
    var max=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
    for(var d=1;d<=max;d++) {
      var isToday=now.getFullYear()===first.getFullYear() && now.getMonth()===first.getMonth() && now.getDate()===d;
      var item=cell(String(d), isToday?'is-today':'');
      if (isToday) item.setAttribute('aria-current','date');
    }
    grid.replaceChildren(fragment);
  }
  function renderProjects() {
    var explorer=$('project-explorer'), preview=$('explorer-preview');
    if (!explorer || !preview) return;
    var folderMode=projectView==='folders';
    explorer.hidden=!folderMode;
    all('.project-original-panel').forEach(function (section) { section.hidden=folderMode; });
    all('[data-project-view]').forEach(function (button) { button.setAttribute('aria-pressed',String(button.dataset.projectView===projectView)); });
    if (!folderMode) { preview.replaceChildren(); return; }
    var list=all('.project-original-panel .project-detail-card');
    var selected=list[folderIndex] || list[0];
    if (!selected) return;
    all('[data-folder-index]').forEach(function (button) {
      var active=Number(button.dataset.folderIndex)===folderIndex;
      button.setAttribute('aria-pressed',String(active));
      if (active && $('explorer-path-name')) $('explorer-path-name').textContent=button.querySelector('b').textContent;
    });
    var clone=selected.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(function (element) { element.removeAttribute('id'); });
    preview.replaceChildren(clone);
  }
  function revealProjectHash() {
    if (root.dataset.page !== 'projects' || projectView !== 'folders') return;
    var hash = window.location.hash.slice(1);
    var list = Array.from(all('.project-original-panel .project-detail-card'));
    var index = list.findIndex(function (card) { return card.id === hash; });
    if (index < 0) return;
    folderIndex = index; renderProjects();
    window.requestAnimationFrame(function () {
      var explorer = $('project-explorer');
      if (!explorer || explorer.hidden) return;
      explorer.setAttribute('tabindex','-1');
      explorer.focus({preventScroll:true});
      explorer.scrollIntoView({block:'start',behavior:'instant'});
    });
  }
  function renderAccessory() {
    var title=$('accessory-name'), desc=$('accessory-desc');
    if (!title || !desc) return;
    all('[data-accessory]').forEach(function (button) {
      button.setAttribute('aria-pressed',String(button.dataset.accessory===selectedAccessory));
    });
    title.textContent=t('personal.asset.'+selectedAccessory);
    desc.textContent=t('personal.asset.'+selectedAccessory+'.desc');
    setHidden('cd-secret-message', selectedAccessory!=='cd'||!found.cd);
  }
  function renderTurtle() {
    var message=document.querySelector('[data-tosbik-message]'), pet=document.querySelector('.tosbik-pet');
    if (!message) return;
    message.textContent=t(turtleAction==='wave'?'personal.tosbik.waveMsg':turtleAction==='rest'?'personal.tosbik.restMsg':'personal.tosbik.hello');
    if (pet) pet.dataset.action=turtleAction;
  }
  function feedCode(key) {
    if (key===sequence[codePosition]) codePosition++;
    else codePosition=key===sequence[0]?1:0;
    if (codePosition!==sequence.length) return;
    codePosition=0;
    if (!unlock('konami')) return;
    var visual=$('konami-visual');
    if (visual && root.classList.contains('motion-on')) {
      window.clearTimeout(rewardTimer);
      visual.hidden=false;
      rewardTimer=window.setTimeout(function(){visual.hidden=true;},1400);
    }
  }
  function renderGuests() {
    var entries=$('guest-entries'), clear=$('guest-clear'), status=$('guest-status');
    if (!entries || !clear || !status) return;
    clear.hidden=guests.length===0;
    status.textContent=guestStatusKey?t(guestStatusKey):'';
    var frag=document.createDocumentFragment();
    if (!guests.length) { var empty=document.createElement('p'); empty.textContent=t('personal.guestbook.empty'); frag.appendChild(empty); }
    guests.forEach(function (entry) {
      var card=document.createElement('article'); card.className='guest-entry';
      var author=document.createElement('b'); author.textContent=entry.alias;
      var time=document.createElement('time'); var date=new Date(entry.date); time.dateTime=date.toISOString();
      time.textContent=fmt(date,{dateStyle:'medium',timeStyle:'short'});
      var message=document.createElement('p'); message.textContent=entry.message;
      card.append(author,time,message); frag.appendChild(card);
    });
    entries.replaceChildren(frag);
  }
  function drawBadge() {
    var canvas=$('badge-canvas'), input=$('badge-label'), select=$('badge-era');
    if (!canvas || !input || !select) return null;
    var c=canvas.getContext('2d');
    if (!c) return null;
    var palette={
      '1998':['#203b3d','#14272b','#c5c7c9','#fff'],
      '2007':['#78cfff','#155486','#bdeaff','#fff'],
      '2014':['#126f66','#126f66','#13465a','#fff']
    }[select.value] || ['#78cfff','#155486','#bdeaff','#fff'];
    var gradient=c.createLinearGradient(0,0,0,31);
    gradient.addColorStop(0,palette[0]); gradient.addColorStop(1,palette[1]);
    c.fillStyle=gradient; c.fillRect(0,0,88,31);
    c.strokeStyle=palette[2]; c.strokeRect(.5,.5,87,30);
    c.fillStyle=palette[3]; c.textAlign='center'; c.textBaseline='middle';
    c.font='bold 10px sans-serif'; c.fillText(input.value.trim().slice(0,12)||'HAZEYN.NET',44,11,82);
    c.font='7px monospace'; c.fillText(select.value,44,23);
    return canvas;
  }
  function initPage() {
    setLauncher(false,false);
    renderDock(); renderEra(); renderCounts(); renderProjects(); revealProjectHash();
    renderAccessory(); renderTurtle(); renderGuests(); drawBadge(); updateTime(); renderCalendar();
  }

  var systemDialog=$('desk-system-dialog');
  if (systemDialog) systemDialog.addEventListener('close',restoreDialogFocus);
  document.addEventListener('click',function(event) {
    var target=event.target;
    if (!target || !target.closest) return;
    var button=target.closest('button');
    var brand=target.closest('a.brand-link');
    if (brand && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey && event.button===0) {
      var now=Date.now();
      logoClicks=now-lastLogoClick<1400?logoClicks+1:1; lastLogoClick=now;
      if (root.dataset.page==='index') { event.preventDefault(); window.scrollTo(0,0); }
      if (logoClicks>=3) { event.preventDefault(); logoClicks=0; unlock('system'); showSystem(); }
    }
    if (button && button.id==='desk-launcher') { setLauncher($('desk-launch-menu').hidden,true); return; }
    if (button && button.hasAttribute('data-open-system')) { showSystem(); return; }
    if (!target.closest('.desk-launcher-wrap') || target.closest('#desk-launch-menu a')) setLauncher(false,false);
    if (!button) return;
    if (button.hasAttribute('data-system-close')) closeSystem();
    else if (button.hasAttribute('data-desk-top')) {
      var brandLink=document.querySelector('a.brand-link');
      if (brandLink) brandLink.focus({preventScroll:true});
      window.scrollTo({top:0, left:0, behavior:root.classList.contains('motion-on')?'smooth':'auto'});
    }
    else if (button.hasAttribute('data-calendar-shift')) {
      monthOffset=Math.max(-120,Math.min(120,monthOffset+Number(button.dataset.calendarShift))); renderCalendar();
    }
    else if (button.hasAttribute('data-project-view')) {
      projectView=button.dataset.projectView==='folders'?'folders':'cards'; write(viewKey,projectView); renderProjects();
    }
    else if (button.hasAttribute('data-folder-index')) {
      folderIndex=Number(button.dataset.folderIndex); renderProjects();
    }
    else if (button.hasAttribute('data-tosbik-discover')) { unlock('tosbik'); renderTurtle(); }
    else if (button.hasAttribute('data-tosbik-action')) {
      turtleAction=button.dataset.tosbikAction; renderTurtle();
    }
    else if (button.hasAttribute('data-accessory') && accessories.includes(button.dataset.accessory)) {
      selectedAccessory=button.dataset.accessory;
      if(selectedAccessory==='cd') unlock('cd');
      renderAccessory();
    }
    else if (button.hasAttribute('data-code-key')) feedCode(button.dataset.codeKey);
    else if (button.id==='guest-clear' && window.confirm(t('personal.guestbook.confirm'))) {
      guests=[]; var persisted=write(guestKey,guests); guestStatusKey=persisted?'personal.guestbook.cleared':'personal.guestbook.memory'; renderGuests(); $('guest-alias').focus();
    }
  });
  document.addEventListener('keydown',function(event) {
    if (event.key==='Escape') {
      var menu=$('desk-launch-menu'); if (menu&&!menu.hidden) setLauncher(false,true);
      if (systemDialog && systemDialog.open && typeof systemDialog.close!=='function') closeSystem();
    }
    if (event.repeat || event.ctrlKey || event.metaKey || event.altKey ||
        (event.target.closest && event.target.closest('input,textarea,select,[contenteditable]'))) return;
    var key=event.key.length===1?event.key.toLowerCase():event.key;
    feedCode(key);
  });
  document.addEventListener('submit',function(event) {
    if(event.target.id==='personal-guest-form') {
      event.preventDefault();
      var alias=$('guest-alias').value.trim(), message=$('guest-message').value.trim();
      if(!alias || !message || alias.length>30 || message.length>240) { guestStatusKey='personal.guestbook.invalid'; renderGuests(); return; }
      guests.unshift({alias:alias,message:message,date:Date.now()}); guests=guests.slice(0,12);
      guestStatusKey=write(guestKey,guests)?'personal.guestbook.saved':'personal.guestbook.memory';
      event.target.reset(); renderGuests(); $('guest-alias').focus();
    } else if(event.target.id==='badge-form') {
      event.preventDefault();
      var canvas=drawBadge();
      if(!canvas || !canvas.toBlob) return;
      canvas.toBlob(function(blob) {
        if(!blob) return;
        var url=URL.createObjectURL(blob), anchor=document.createElement('a');
        anchor.href=url; anchor.download='hazeyn-badge.png'; document.body.appendChild(anchor); anchor.click(); anchor.remove();
        window.setTimeout(function(){URL.revokeObjectURL(url);},2000);
      },'image/png');
    }
  });
  document.addEventListener('input',function(event) { if(event.target.id==='badge-label') drawBadge(); });
  document.addEventListener('change',function(event) { if(event.target.id==='badge-era') drawBadge(); });
  document.addEventListener('hazeyn:pagechange',function() { monthOffset=0; guestStatusKey=''; selectedAccessory='crest'; turtleAction=''; initPage(); });
  window.addEventListener('hashchange',revealProjectHash);
  document.addEventListener('hazeyn:languagechange',function() { renderDock(); renderCounts(); renderProjects(); renderAccessory(); renderTurtle(); renderGuests(); updateTime(); renderCalendar(); });
  document.addEventListener('hazeyn:themechange',function() { renderEra(); updateTime(); });
  document.addEventListener('hazeyn:discoverychange',renderCounts);
  document.addEventListener('hazeyn:bonusfound',function(event) { if(event.detail && event.detail.key==='recovery') unlock('recovery'); });
  document.addEventListener('hazeyn:discoveriesreset',function() {
    keys.forEach(function(key){found[key]=false;}); write(bonusKey,found); selectedAccessory='crest'; turtleAction=''; renderCounts(); renderAccessory(); renderTurtle();
  });
  initPage();
  window.setInterval(function(){if(!document.hidden) updateTime();},1000);
})();
