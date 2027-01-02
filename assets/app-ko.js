/* 지혜의숲학교(wgs.kr) — KR 공용 스크립트 (앱 코드로 생성) */

(function(){
  "use strict";

  /* ---------- hero: book-spine skyline ---------- */
  (function buildSpines(){
    var g = document.getElementById('spines');
    if(!g) return;
    var seed = 20261207;
    function rnd(){
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }
    var palette = ['#D8C5A2','#9BAE9C','#EADFC8','#BE9260','#7E9585','#C9A472'];
    var x = -40, out = '', W = 1500;
    while(x < W){
      var w = 7 + Math.floor(rnd()*15);
      var h = 64 + Math.floor(rnd()*196);
      var c = palette[Math.floor(rnd()*palette.length)];
      var op = (0.10 + rnd()*0.30).toFixed(2);
      out += '<rect x="'+x+'" y="'+(420-h)+'" width="'+w+'" height="'+h+'" fill="'+c+'" opacity="'+op+'"/>';
      if(rnd() > 0.58){
        out += '<rect x="'+(x+2)+'" y="'+(420-h-6)+'" width="'+Math.max(w-4,2)+'" height="3" fill="'+c+'" opacity="'+op+'"/>';
      }
      if(w > 12 && rnd() > 0.6){
        out += '<rect x="'+(x+3)+'" y="'+(420-h+18)+'" width="'+(w-6)+'" height="1.5" fill="#C9A472" opacity=".4"/>';
      }
      x += w + 2 + Math.floor(rnd()*7);
    }
    g.innerHTML = out;
  })();

  /* ---------- mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var mnav = document.getElementById('mnav');
  if(menuBtn && mnav){
    menuBtn.addEventListener('click', function(){
      var open = mnav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      menuBtn.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      document.body.classList.toggle('menu-open', open);
    });
    mnav.addEventListener('click', function(e){
      if(e.target.closest('a')){
        mnav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded','false');
        menuBtn.setAttribute('aria-label','메뉴 열기');
        document.body.classList.remove('menu-open');
      }
    });
  }

  /* ---------- campus map ---------- */
  var SPOTS = {
    library: {
      no:'01', sub:'본교 · 지혜의 숲', name:'지혜의 숲 (본교)', kicker:'지혜의 숲 안에 자리한 학교',
      body:'지혜의숲학교는 지혜의 숲 안에 있습니다. 50만 권의 기증 도서가 모인 지혜의 숲과 강의실·과학실·미술실·음악실·강당·식당·북카페가 한 곳에 어우러져, 아이들은 매일 살아 있는 인문 도서관을 교실처럼 누립니다.',
      photo:'../images/wide-2.webp', alt:'지혜의 숲 서가에서 독서하는 지혜의숲학교 학생들',
      learn:['인문 독서','토론 · 글쓰기 · 서평 워크숍','작가와의 만남','책을 매개로 한 프로젝트 학습','자기주도 탐구 시간'],
      foot:''
    },
    museum: {
      no:'04', sub:'출판도시 · 아시아 인문·예술의 중심', name:'출판도시의 건축과 예술', kicker:'아름다운 건축과 예술이 교실이 됩니다',
      body:'아시아의 인문·예술·정보 중심지인 파주출판도시는 세계적인 건축가들이 설계한 아름다운 건축물과 미술관, 출판사가 모여 있는 곳입니다. 아이들은 파주출판도시를 걸으며 건축과 전시, 공연, 도슨트 체험을 일상으로 만납니다.',
      photo:'../images/bookcity-skyline.webp', alt:'파주출판도시 전경과 문화거리 건축물',
      learn:['도슨트 진로체험','전시 연계 미술 수업','유명 건축물 · 공간 감상','큐레이터·작가 직업 탐구'],
      foot:'출판도시의 세계적 건축과 예술이 정규 수업과 자연스럽게 이어집니다.'
    },
    center: {
      no:'02', sub:'강의동 · 수업 공간', name:'피노키오 강의동', kicker:'배움의 리듬이 흐르는 곳',
      body:'담쟁이덩굴과 나무가 어우러진 피노키오 강의동에서 정규 교과 수업과 토론, 프로젝트 활동이 이뤄집니다. 소명 있는 교사들과 함께 아이들의 하루가 채워지는 공간입니다.',
      photo:'../images/campus-1.webp', alt:'지혜의숲학교 피노키오 강의동 외관',
      learn:['정규 교과 수업','소그룹 토론 · 발표','예배 · 성품교육','자기주도 학습'],
      foot:'출판도시의 고요한 거리와 이어진 강의동입니다.'
    },
    studio: {
      no:'03', sub:'미술실 · 음악실 · 북카페', name:'교내 창작공간', kicker:'만들고 들려주는 곳',
      body:'창작미술과 악기 연주, 전시와 공연이 일상이 되는 공간입니다. 피아노·첼로·바이올린·가야금과 오케스트라, ESG 작품전시와 크리스마스 콘서트가 이곳에서 시작됩니다.',
      photo:'../images/orchestra-1.webp', alt:'첼로·바이올린·기타·드럼이 어우러진 앙상블 합주',
      learn:['창작미술 · 전시','악기 연주 · 합주','공연 기획과 무대','북카페 독서 모임'],
      foot:'자기표현의 기회가 교실 안에서 매일 열립니다.'
    }
  };

  var tabs = Array.prototype.slice.call(document.querySelectorAll('.spot-tab'));
  var pins = Array.prototype.slice.call(document.querySelectorAll('.pin'));
  var detail = document.getElementById('spotDetail');
  var elNo = document.getElementById('sdNo');
  var elSub = document.getElementById('sdSub');
  var elName = document.getElementById('sdName');
  var elKicker = document.getElementById('sdKicker');
  var elBody = document.getElementById('sdBody');
  var elList = document.getElementById('sdList');
  var elFoot = document.getElementById('sdFoot');
  var elPhoto = document.getElementById('sdPhoto');
  var elImg = document.getElementById('sdImg');
  var curSpot = 'library';
  var fadeTimer = null;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function renderSpot(key){
    var s = SPOTS[key];
    if(!s || !elNo || !elSub || !elName || !elBody || !elList) return;
    elNo.textContent = s.no + ' / Campus';
    elSub.textContent = s.sub;
    elName.textContent = s.name;
    elKicker.textContent = s.kicker;
    elBody.textContent = s.body;
    elFoot.textContent = s.foot;
    if(elImg && s.photo){
      elImg.setAttribute('src', s.photo);
      elImg.setAttribute('alt', s.alt || '');
    }
    if(elPhoto && s.name){
      elPhoto.setAttribute('aria-label', s.name + ' 사진 크게 보기');
    }
    var html = '';
    for(var i = 0; i < s.learn.length; i++){
      html += '<li>' + s.learn[i] + '</li>';
    }
    elList.innerHTML = html;
  }

  function selectSpot(key, focusDetail){
    if(!SPOTS[key]) return;
    curSpot = key;
    tabs.forEach(function(t){
      t.setAttribute('aria-selected', t.getAttribute('data-spot') === key ? 'true' : 'false');
    });
    pins.forEach(function(p){
      p.setAttribute('aria-pressed', p.getAttribute('data-spot') === key ? 'true' : 'false');
    });
    var activeTab = document.querySelector('.spot-tab[data-spot="' + key + '"]');
    if(activeTab && detail){
      detail.setAttribute('aria-labelledby', activeTab.id);
    }
    if(fadeTimer){ clearTimeout(fadeTimer); fadeTimer = null; }
    if(reduceMotion || !detail){
      renderSpot(key);
      return;
    }
    detail.classList.add('is-fading');
    fadeTimer = setTimeout(function(){
      renderSpot(key);
      detail.classList.remove('is-fading');
    }, 170);
    if(focusDetail){ detail.scrollIntoView({behavior:'smooth', block:'nearest'}); }
  }

  tabs.forEach(function(t){
    t.addEventListener('click', function(){ selectSpot(t.getAttribute('data-spot')); });
    t.addEventListener('keydown', function(e){
      var i = tabs.indexOf(t), n = tabs.length, next = null;
      if(e.key === 'ArrowRight' || e.key === 'ArrowDown'){ next = tabs[(i+1) % n]; }
      if(e.key === 'ArrowLeft' || e.key === 'ArrowUp'){ next = tabs[(i-1+n) % n]; }
      if(next){
        e.preventDefault();
        next.focus();
        selectSpot(next.getAttribute('data-spot'));
      }
    });
  });
  pins.forEach(function(p){
    p.addEventListener('click', function(){ selectSpot(p.getAttribute('data-spot')); });
  });

  /* hero index links carry ?spot= to about/#campus; select that spot on arrival */
  (function(){
    try {
      var sm = /[?&]spot=([^&#]+)/.exec(window.location.search);
      var skey = sm ? decodeURIComponent(sm[1]) : '';
      if(skey && SPOTS[skey] && elNo){ selectSpot(skey, false); }
    } catch(err){}
  })();

  /* ---------- 스팟 사진 크게 보기 (라이트박스 연결) ---------- */
  if(elPhoto && elImg){
    var fromSpot = false;
    function openSpotLb(){
      var lb = document.getElementById('lb');
      if(!lb) return;
      var s = SPOTS[curSpot];
      var lbImg = document.getElementById('lbImg');
      var lbT = document.getElementById('lbT');
      var lbNo = document.getElementById('lbNo');
      if(!lbImg || !lbT || !lbNo) return;
      lbImg.setAttribute('src', elImg.getAttribute('src'));
      lbImg.setAttribute('alt', elImg.getAttribute('alt') || '');
      lbT.textContent = (s ? s.name + ' — ' : '') + (elImg.getAttribute('alt') || '');
      lbNo.textContent = s ? (s.no + ' · Campus') : 'Campus';
      fromSpot = true;
      lb.classList.add('single');
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(function(){ lb.classList.add('open'); });
    }
    elPhoto.addEventListener('click', openSpotLb);
    elPhoto.addEventListener('keydown', function(e){
      if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); openSpotLb(); }
    });
    function spotLbBack(){
      if(!fromSpot) return;
      fromSpot = false;
      if(detail && detail.scrollIntoView){
        setTimeout(function(){ detail.scrollIntoView({ block: 'nearest' }); }, 300);
      }
    }
    var lbXEl = document.getElementById('lbX');
    var lbBox = document.getElementById('lb');
    if(lbXEl) lbXEl.addEventListener('click', spotLbBack);
    if(lbBox) lbBox.addEventListener('click', spotLbBack);
    document.addEventListener('keydown', function(e){ if(e.key === 'Escape') spotLbBack(); });
  }

  /* ---------- 히어로 와이드 슬라이드 배너 ---------- */
  (function(){
    var band = document.getElementById('heroBand');
    if(!band) return;
    var slides = Array.prototype.slice.call(band.querySelectorAll('.hb-slide'));
    var dots = Array.prototype.slice.call(band.querySelectorAll('.hb-dot'));
    var prevBtn = band.querySelector('.hb-prev');
    var nextBtn = band.querySelector('.hb-next');
    var idx = 0, timer = null, hover = false;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    function go(n){
      idx = ((n % slides.length) + slides.length) % slides.length;
      slides.forEach(function(s, k){ s.classList.toggle('is-on', k === idx); });
      dots.forEach(function(d, k){ d.setAttribute('aria-current', k === idx ? 'true' : 'false'); });
    }
    function stop(){ if(timer){ clearInterval(timer); timer = null; } }
    function arm(){
      if(reduce) return;
      stop();
      timer = setInterval(function(){ if(!hover && !document.hidden) go(idx + 1); }, 5000);
    }
    dots.forEach(function(d, k){ d.addEventListener('click', function(){ go(k); arm(); }); });
    if(prevBtn) prevBtn.addEventListener('click', function(){ go(idx - 1); arm(); });
    if(nextBtn) nextBtn.addEventListener('click', function(){ go(idx + 1); arm(); });
    band.addEventListener('mouseenter', function(){ hover = true; });
    band.addEventListener('mouseleave', function(){ hover = false; });
    document.addEventListener('visibilitychange', function(){ if(document.hidden) stop(); else arm(); });
    arm();
  })();

  /* ---------- program tabs (scoped per tablist: curriculum tables + classes) ---------- */
  var ptabs = Array.prototype.slice.call(document.querySelectorAll('.prog-tab'));
  var currSwitches = Array.prototype.slice.call(document.querySelectorAll('.curr-switch [data-goto]'));

  function tabListOf(tab){
    var g = tab.parentNode;
    while(g && g !== document){
      if(g.getAttribute && g.getAttribute('role') === 'tablist'){ return g; }
      g = g.parentNode;
    }
    return tab.parentNode;
  }
  function tabGroup(tab){
    var g = tabListOf(tab);
    return ptabs.filter(function(t){ return tabListOf(t) === g; });
  }
  function progKeyOf(tab){
    return (tab.getAttribute('aria-controls') || '').replace(/^[a-z]*panel-/, '');
  }
  function selectProg(tab){
    tabGroup(tab).forEach(function(t){
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      var panel = document.getElementById(t.getAttribute('aria-controls'));
      if(panel){ panel.hidden = !on; }
    });
    if((tab.getAttribute('aria-controls') || '').indexOf('ppanel-') === 0){
      var key = progKeyOf(tab);
      currSwitches.forEach(function(b){
        b.setAttribute('aria-pressed', b.getAttribute('data-goto') === key ? 'true' : 'false');
      });
    }
  }
  ptabs.forEach(function(tab){
    tab.addEventListener('click', function(){ selectProg(tab); });
    tab.addEventListener('keydown', function(e){
      var g = tabGroup(tab), i = g.indexOf(tab), n = g.length, next = null;
      if(e.key === 'ArrowRight'){ next = g[(i+1) % n]; }
      if(e.key === 'ArrowLeft'){ next = g[(i-1+n) % n]; }
      if(next){ e.preventDefault(); next.focus(); selectProg(next); }
    });
  });

  /* 편제표 헤더의 초등·중등 전환 버튼: 해당 편제표 탭을 켜고, 바뀐 표가 화면에 남도록 스크롤 */
  currSwitches.forEach(function(btn){
    btn.addEventListener('click', function(){
      var key = btn.getAttribute('data-goto');
      var tab = ptabs.filter(function(t){
        return progKeyOf(t) === key && (t.getAttribute('aria-controls') || '').indexOf('ppanel-') === 0;
      })[0];
      if(!tab){ return; }
      if(tab.getAttribute('aria-selected') !== 'true'){ selectProg(tab); }
      var panel = document.getElementById(tab.getAttribute('aria-controls'));
      var box = panel && panel.querySelector('.curr-box');
      if(box && box.scrollIntoView){ box.scrollIntoView({block: 'nearest', inline: 'nearest'}); }
      var twin = panel && panel.querySelector('.curr-switch [data-goto="' + key + '"]');
      if(twin && twin.focus){
        try{ twin.focus({preventScroll: true}); }catch(err){ twin.focus(); }
      }
    });
  });

  /* ---------- admission accordion ---------- */
  var accItems = Array.prototype.slice.call(document.querySelectorAll('.acc-item'));
  accItems.forEach(function(item){
    var btn = item.querySelector('.acc-btn');
    if(!btn) return;
    btn.addEventListener('click', function(){
      var willOpen = item.getAttribute('data-open') !== 'true';
      accItems.forEach(function(other){
        other.setAttribute('data-open','false');
        var b = other.querySelector('.acc-btn');
        if(b){ b.setAttribute('aria-expanded','false'); }
      });
      if(willOpen){
        item.setAttribute('data-open','true');
        btn.setAttribute('aria-expanded','true');
      }
    });
  });

  /* ---------- reveal ---------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  function revealVisible(){
    var vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach(function(el){
      if(el.classList.contains('in')) return;
      var r = el.getBoundingClientRect();
      if(r.top < vh + 60){ el.classList.add('in'); }
    });
  }
  if('IntersectionObserver' in window && !reduceMotion){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, {threshold:0.01, rootMargin:'0px 0px 80px 0px'});
    reveals.forEach(function(el){ io.observe(el); });
    window.addEventListener('scroll', revealVisible, {passive:true});
    setTimeout(revealVisible, 300);
  } else {
    reveals.forEach(function(el){ el.classList.add('in'); });
  }

  /* ---------- year ---------- */
  var y = document.getElementById('year');
  if(y){ y.textContent = String(new Date().getFullYear()); }

})();

(function(){
  "use strict";
  var form = document.getElementById('applyForm');
  if(!form) return;
  var grid = document.querySelector('.apply-grid');
  var receipt = document.getElementById('afReceipt');
  var msg = document.getElementById('afMsg');
  var savedBadge = document.getElementById('afSaved');
  var KEY = 'wgsform.';
  var record = null;
  var fields = Array.prototype.slice.call(form.querySelectorAll('input,select,textarea'));
  function allFields(){ return Array.prototype.slice.call(form.querySelectorAll('input,select,textarea')); }

  /* ---------- 2026-12-20: FormSubmit 자동 접수 · 인라인 검증 ---------- */
  var ENDPOINT = 'https://formsubmit.co/ajax/admissions@wgs.kr';
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn ? submitBtn.textContent.trim() : '';
  var phoneEl = document.getElementById('h-phone');
  var emailEl = document.getElementById('h-email');
  var sending = false;
  var sendSeq = 0;
  var touched = false;
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;
  var PHONE_KR_RE = /^01[016789]\d{7,8}$/;
  var MSG = {
    formError: '필수 항목을 확인해 주세요.',
    phoneRequired: '연락처를 입력해 주세요.',
    phoneInvalid: '휴대폰 번호를 정확히 입력해 주세요. (예: 010-1234-5678)',
    emailRequired: '이메일을 입력해 주세요.',
    emailInvalid: '이메일 주소를 정확히 입력해 주세요. (예: name@example.com)',
    sendingBtn: '제출 중…',
    okMain: '입학상담 신청서가 학교 입학처(admissions@wgs.kr)로 자동 접수되었습니다. 확인 후 개별 연락드리겠습니다.',
    okSub: '입학처에서 확인한 뒤 연락드려 대면 상담 일정을 안내해 드립니다. 아래 접수 내용은 인쇄하거나 복사해 두실 수 있습니다.',
    warnMain: '자동 접수를 완료하지 못했습니다. 아래 방법으로 신청서를 보내 주세요.',
    warnSub: '지금은 자동 발송 서버에 연결하지 못했습니다. 아래 ‘학교 메일로 보내기’ 버튼으로 보내 주시거나 031-955-1995로 전화해 주세요.',
    warnActivation: '처음 사용하는 경우 학교 메일함에서 발송 확인(인증)이 한 번 필요할 수 있습니다. 인증이 끝나면 자동 접수가 시작됩니다. 지금은 아래 ‘학교 메일로 보내기’ 버튼으로 보내 주시거나 031-955-1995로 전화해 주세요.',
    warnInterrupted: '전송 결과를 확인하지 못했습니다. 아래 ‘학교 메일로 보내기’ 버튼으로 신청서를 꼭 보내 주시거나 031-955-1995로 전화해 주세요.'
  };
  var TEXT = {
    legacyTitle: '상담 신청이 접수되었습니다.',
    legacyLead: '아래 내용을 확인하신 뒤 학교 메일로 보내 주세요. 입학처에서 확인한 뒤 연락드려 대면 상담 일정을 안내해 드립니다.',
    legacyAttach: '최근 학기 생활기록부(PDF 또는 사진)가 준비되어 있으시면 메일에 함께 첨부해 주세요. 더 깊이 있는 상담에 도움이 됩니다.',
    okTitle: '상담 신청이 접수되었습니다.',
    okLead: '입학상담 신청서가 입학처(admissions@wgs.kr)로 자동 접수되었습니다. 아래 접수 내용을 확인해 주세요.',
    okAttach: '최근 학기 생활기록부(PDF 또는 사진)가 준비되어 있으시면 admissions@wgs.kr로 보내 주세요. 더 깊이 있는 상담에 도움이 됩니다.',
    warnTitle: '상담 신청서를 전송해 주세요.',
    warnLead: '아래 내용을 확인하신 뒤 ‘학교 메일로 보내기’ 또는 ‘내용 복사’로 admissions@wgs.kr에 보내 주시면 접수가 완료됩니다.'
  };

  function g(k){ try { return window.localStorage.getItem(KEY + k); } catch(e){ return null; } }
  function s(k, v){ try { window.localStorage.setItem(KEY + k, v); } catch(e){} }
  function d(k){ try { window.localStorage.removeItem(KEY + k); } catch(e){} }

  function count(){
    var t = form.elements['hMotive'];
    var c = document.getElementById('hMotiveCount');
    if(t && c){ c.textContent = t.value.length + ' / 1000'; }
    var t2 = form.elements['hMotive2'];
    var c2 = document.getElementById('hMotive2Count');
    if(t2 && c2){ c2.textContent = t2.value.length + ' / 1000'; }
  }

  function flash(){
    savedBadge.classList.add('on');
    clearTimeout(flash._t);
    flash._t = setTimeout(function(){ savedBadge.classList.remove('on'); }, 1600);
  }

  function digitsOf(v){ return String(v == null ? '' : v).replace(/\D/g, ''); }
  function setErr(boxId, message){
    var box = document.getElementById(boxId);
    if(!box) return;
    box.textContent = message || '';
    box.hidden = !message;
  }
  function errVisible(boxId){
    var b = document.getElementById(boxId);
    return !!(b && !b.hidden);
  }
  function validatePhone(v){
    var s2 = String(v || '').trim();
    if(!s2) return MSG.phoneRequired;
    if(!/^[0-9+\-().\s]+$/.test(s2)) return MSG.phoneInvalid;
    if(PHONE_KR_RE.test(digitsOf(s2))) return '';
    return MSG.phoneInvalid;
  }
  function validateEmail(v){
    var s2 = String(v || '').trim();
    if(!s2) return MSG.emailRequired;
    if(/[^\x00-\x7F]/.test(s2) || s2.length > 254) return MSG.emailInvalid;
    if(!EMAIL_RE.test(s2) || s2.indexOf('..') >= 0) return MSG.emailInvalid;
    return '';
  }
  function checkPhone(show){
    var m = validatePhone(phoneEl ? phoneEl.value : '');
    if(show || m) setErr('hPhoneErr', m);
    if(phoneEl){ if(m) phoneEl.setAttribute('aria-invalid', 'true'); else phoneEl.removeAttribute('aria-invalid'); }
    return !m;
  }
  function checkEmail(show){
    var m = validateEmail(emailEl ? emailEl.value : '');
    if(show || m) setErr('hEmailErr', m);
    if(emailEl){ if(m) emailEl.setAttribute('aria-invalid', 'true'); else emailEl.removeAttribute('aria-invalid'); }
    return !m;
  }
  function liveCheck(el){
    if(!el) return;
    if(el === phoneEl && (touched || errVisible('hPhoneErr'))) checkPhone(true);
    else if(el === emailEl && (touched || errVisible('hEmailErr'))) checkEmail(true);
  }

  function onEdit(e){
    var el = e.target;
    if(!el.name) return;
    if(el.name === 'hArtsFocus' || el.name === 'hArtsFocus2'){ s(el.name, checkedList(el.name).join(',')); }
    else { s(el.name, el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value); }
    if(el.name === 'hMotive' || el.name === 'hMotive2'){ count(); }
    if(el.getAttribute('aria-invalid') === 'true' && el !== phoneEl && el !== emailEl && el.checkValidity()){
      el.removeAttribute('aria-invalid');
    }
    if(el.name === 'hGrade' || el.name === 'hGrade2' || el.name === 'hTrack' || el.name === 'hTrack2'){ syncTrackFields(); }
    liveCheck(el);
    flash();
  }

  form.addEventListener('input', onEdit);
  form.addEventListener('change', onEdit);
  [phoneEl, emailEl].forEach(function(el){
    if(!el) return;
    el.addEventListener('blur', function(){
      if(!(el.value || '').trim()) return;
      if(el === phoneEl) checkPhone(false);
      else checkEmail(false);
    });
  });

  function restore(){
    if(g('hSibOpen') === '1'){ addSibling(true); }
    fields = allFields();
    fields.forEach(function(el){
      if(!el.name) return;
      var v = g(el.name);
      if(v === null) return;
      if(el.type === 'radio'){ el.checked = (el.value === v); }
      else if(el.type === 'checkbox'){
        if(el.name === 'hArtsFocus' || el.name === 'hArtsFocus2'){ el.checked = v.split(',').indexOf(el.value) >= 0; }
        else { el.checked = (v === '1'); }
      }
      else { el.value = v; }
    });
    syncTrackFields();
    count();
  }

  var DRAFT_KEYS = ['hType','hGrade','hTrack','hArtsFocus','hStudent','hBirth','hSchool','hParent','hPhone','hEmail','hWhen','hMotive','hAgree',
    'hSibOpen','hType2','hGrade2','hTrack2','hArtsFocus2','hStudent2','hBirth2','hSchool2','hMotive2'];
  function clearDraft(){
    DRAFT_KEYS.forEach(function(k){ d(k); });
    removeSibling(true);
    form.reset();
    fields = allFields();
    syncTrackFields();
    count();
  }

  function val(n){
    var el = form.elements[n];
    if(!el) return '';
    return String(el.value || '').trim();
  }

  function pad(n){ return ('0' + n).slice(-2); }

  function build(){
    var dt = new Date();
    var rnd = '';
    for(var i = 0; i < 4; i++){ rnd += String(Math.floor(Math.random() * 10)); }
    var t1 = trackInfo('hGrade','hTrack','hArtsFocus');
    var sibling = null;
    if(document.getElementById('hSibBlock')){
      var t2 = trackInfo('hGrade2','hTrack2','hArtsFocus2');
      sibling = {
        type: val('hType2'),
        grade: val('hGrade2'),
        track: t2.track,
        artsFocus: t2.arts,
        studentName: val('hStudent2'),
        birth: val('hBirth2').replace(/-/g, '.'),
        school: val('hSchool2'),
        motive: val('hMotive2')
      };
    }
    return {
      no: 'WGS-' + dt.getFullYear() + pad(dt.getMonth() + 1) + pad(dt.getDate()) + '-' + rnd,
      date: dt.getFullYear() + '.' + pad(dt.getMonth() + 1) + '.' + pad(dt.getDate()),
      type: val('hType'),
      grade: val('hGrade'),
      track: t1.track,
      artsFocus: t1.arts,
      studentName: val('hStudent'),
      birth: val('hBirth').replace(/-/g, '.'),
      school: val('hSchool'),
      parentName: val('hParent'),
      phone: val('hPhone'),
      email: val('hEmail'),
      when: val('hWhen'),
      motive: val('hMotive'),
      sibling: sibling
    };
  }

  function esc(t){
    return String(t).replace(/[&<>"']/g, function(c){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  function rowsOf(r){
    var rows = [
      ['접수일', r.date],
      ['지원 구분', r.type],
      ['희망 학년', r.grade]
    ];
    if(r.track) rows.push(['관심 트랙', r.track]);
    if(r.artsFocus) rows.push(['아트트랙 세부 분야', r.artsFocus]);
    rows.push(
      ['학생 성명', r.studentName],
      ['생년월일', r.birth || '—'],
      ['현 재학(예정) 학교', r.school || '—']);
    if(r.sibling){
      var s = r.sibling;
      rows.push(
        ['형제·자매 지원 구분', s.type || '—'],
        ['형제·자매 희망 학년', s.grade || '—']);
      if(s.track) rows.push(['형제·자매 관심 트랙', s.track]);
      if(s.artsFocus) rows.push(['형제·자매 아트트랙 세부 분야', s.artsFocus]);
      rows.push(
        ['형제·자매 학생 성명', s.studentName || '—'],
        ['형제·자매 생년월일', s.birth || '—'],
        ['형제·자매 현 재학(예정) 학교', s.school || '—'],
        ['형제·자매 학생 소개 및 지원 동기', s.motive || '—']);
    }
    rows.push(
      ['보호자 성명', r.parentName],
      ['연락처', r.phone],
      ['이메일', r.email],
      ['희망 대면 상담 일시', r.when || '—'],
      ['학생 소개 및 지원 동기', r.motive || '—'],
      ['개인정보 동의', '동의함']);
    return rows;
  }

  function mailBody(r){
    var motive = r.motive || '—';
    if(motive.length > 1200){ motive = motive.slice(0, 1200) + ' …(이하 생략)'; }
    var lines = [
      '[지혜의숲학교 입학상담 신청서]',
      '접수번호: ' + r.no,
      '접수일: ' + r.date,
      '',
      '지원 구분: ' + r.type,
      '희망 학년: ' + r.grade
    ];
    if(r.track) lines.push('관심 트랙: ' + r.track);
    if(r.artsFocus) lines.push('아트트랙 세부 분야: ' + r.artsFocus);
    lines.push(
      '학생 성명: ' + r.studentName,
      '생년월일: ' + (r.birth || '—'),
      '현 재학(예정) 학교: ' + (r.school || '—')
    );
    if(r.sibling){
      var s = r.sibling;
      lines.push('', '[형제·자매]',
        '지원 구분: ' + (s.type || '—'),
        '희망 학년: ' + (s.grade || '—'));
      if(s.track) lines.push('관심 트랙: ' + s.track);
      if(s.artsFocus) lines.push('아트트랙 세부 분야: ' + s.artsFocus);
      lines.push(
        '학생 성명: ' + (s.studentName || '—'),
        '생년월일: ' + (s.birth || '—'),
        '현 재학(예정) 학교: ' + (s.school || '—'));
      var sm = s.motive || '—';
      if(sm.length > 1200){ sm = sm.slice(0, 1200) + ' …(이하 생략)'; }
      lines.push('', '학생 소개 및 지원 동기:', sm);
    }
    lines.push(
      '',
      '보호자 성명: ' + r.parentName,
      '연락처: ' + r.phone,
      '이메일: ' + r.email,
      '희망 상담: 대면 상담',
      '희망 대면 상담 일시: ' + (r.when || '—'),
      '',
      '학생 소개 및 지원 동기:',
      motive,
      '',
      '개인정보 수집·이용 동의: 동의함');
    return lines.join('\n');
  }

  function buildPayload(r){
    var p = {
      _subject: '지혜의숲학교 입학상담 신청서 (' + [r.studentName, r.sibling && r.sibling.studentName].filter(Boolean).join(', ') + ')',
      _template: 'table',
      _captcha: 'false',
      _replyto: r.email || '',
      _honey: ''
    };
    p['접수번호'] = r.no;
    p['접수일'] = r.date;
    p['지원 구분'] = r.type;
    p['희망 학년'] = r.grade;
    if(r.track) p['관심 트랙'] = r.track;
    if(r.artsFocus) p['아트트랙 세부 분야'] = r.artsFocus;
    p['학생 성명'] = r.studentName;
    if(r.birth) p['생년월일'] = r.birth;
    if(r.school) p['현 재학(예정) 학교'] = r.school;
    if(r.sibling){
      var sl = r.sibling;
      p['형제·자매 지원 구분'] = sl.type;
      p['형제·자매 희망 학년'] = sl.grade;
      if(sl.track) p['형제·자매 관심 트랙'] = sl.track;
      if(sl.artsFocus) p['형제·자매 아트트랙 세부 분야'] = sl.artsFocus;
      p['형제·자매 학생 성명'] = sl.studentName;
      if(sl.birth) p['형제·자매 생년월일'] = sl.birth;
      if(sl.school) p['형제·자매 현 재학(예정) 학교'] = sl.school;
      if(sl.motive) p['형제·자매 학생 소개 및 지원 동기'] = sl.motive;
    }
    p['보호자 성명'] = r.parentName;
    p['연락처'] = r.phone;
    p['이메일'] = r.email;
    p['희망 상담'] = '대면 상담';
    if(r.when) p['희망 대면 상담 일시'] = r.when;
    if(r.motive) p['학생 소개 및 지원 동기'] = r.motive;
    p['개인정보 수집·이용 동의'] = '동의함';
    return p;
  }

  function applySendState(state, detail){
    var st = document.getElementById('afStatus');
    var h2 = receipt.querySelector('h2');
    var lead = receipt.querySelector('.rc-lead');
    var attach = receipt.querySelector('.rc-attach span:last-child');
    if(!st || !h2 || !lead) return;
    if(state === 'legacy' || state === 'sending'){
      st.hidden = true;
      h2.textContent = TEXT.legacyTitle;
      lead.textContent = TEXT.legacyLead;
      if(attach) attach.textContent = TEXT.legacyAttach;
      return;
    }
    st.hidden = false;
    st.className = 'rc-status ' + (state === 'ok' ? 'is-ok' : 'is-warn');
    st.innerHTML = '';
    var main = document.createElement('strong');
    main.className = 'rc-status-main';
    var sub = document.createElement('span');
    sub.className = 'rc-status-sub';
    if(state === 'ok'){
      main.textContent = MSG.okMain;
      sub.textContent = MSG.okSub;
      h2.textContent = TEXT.okTitle;
      lead.textContent = TEXT.okLead;
      if(attach) attach.textContent = TEXT.okAttach;
    } else {
      main.textContent = MSG.warnMain;
      if(detail === 'activation') sub.textContent = MSG.warnActivation;
      else if(detail === 'interrupted' || detail === 'timeout') sub.textContent = MSG.warnInterrupted;
      else sub.textContent = MSG.warnSub;
      h2.textContent = TEXT.warnTitle;
      lead.textContent = TEXT.warnLead;
      if(attach) attach.textContent = TEXT.legacyAttach;
    }
    st.appendChild(main);
    st.appendChild(sub);
  }

  function paint(r){
    record = r;
    document.getElementById('afNo').textContent = r.no;
    var html = '';
    rowsOf(r).forEach(function(row){
      html += '<div class="rc-row"><dt>' + esc(row[0]) + '</dt><dd>' + esc(row[1]) + '</dd></div>';
    });
    document.getElementById('afRows').innerHTML = html;
    var subject = '지혜의숲학교 입학상담 신청서 (' + r.studentName + ')';
    document.getElementById('afMail').setAttribute('href',
      'mailto:admissions@wgs.kr?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(mailBody(r)));
    applySendState(r.sendStatus || 'legacy', r.sendDetail || '');
  }

  function showReceipt(r){
    paint(r);
    grid.hidden = true;
    receipt.hidden = false;
    var top = document.getElementById('apply').getBoundingClientRect().top + window.pageYOffset - 70;
    window.scrollTo({ top: top, behavior: 'smooth' });
  }

  function setSubmitting(on){
    if(submitBtn){
      submitBtn.disabled = !!on;
      if(on) submitBtn.setAttribute('aria-disabled', 'true');
      else submitBtn.removeAttribute('aria-disabled');
      submitBtn.textContent = on ? MSG.sendingBtn : submitLabel;
    }
    if(on) form.setAttribute('aria-busy', 'true');
    else form.removeAttribute('aria-busy');
  }

  function clearInvalid(){
    allFields().forEach(function(f){ f.removeAttribute('aria-invalid'); });
    setErr('hPhoneErr', '');
    setErr('hEmailErr', '');
  }

  function focusFirst(el){
    if(!el) return;
    var box = (el.closest && el.closest('.field')) || el;
    try { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
    catch(err){ try { box.scrollIntoView(); } catch(e2){} }
    if(el.focus){
      try { el.focus({ preventScroll: true }); } catch(err){ try { el.focus(); } catch(e2){} }
    }
  }

  function validateAll(){
    var bad = null;
    function first(el){ if(!bad) bad = el; }
    var typeEl = form.querySelector('input[name="hType"]:checked');
    if(!typeEl){
      var radios = form.querySelectorAll('input[name="hType"]');
      for(var i = 0; i < radios.length; i++){ radios[i].setAttribute('aria-invalid', 'true'); }
      if(radios[0]) first(radios[0]);
    }
    ['hGrade','hStudent','hParent'].forEach(function(n){
      var el = form.elements[n];
      if(!el) return;
      if(!String(el.value || '').trim()){ el.setAttribute('aria-invalid', 'true'); first(el); }
    });
    if(document.getElementById('hSibBlock')){
      var sibType = form.querySelector('input[name="hType2"]:checked');
      if(!sibType){
        var sibRadios = form.querySelectorAll('input[name="hType2"]');
        for(var ri = 0; ri < sibRadios.length; ri++){ sibRadios[ri].setAttribute('aria-invalid', 'true'); }
        if(sibRadios[0]) first(sibRadios[0]);
      }
      ['hGrade2','hStudent2'].forEach(function(n){
        var el = form.elements[n];
        if(!el) return;
        if(!String(el.value || '').trim()){ el.setAttribute('aria-invalid', 'true'); first(el); }
      });
    }
    if(!checkPhone(true)) first(phoneEl);
    if(!checkEmail(true)) first(emailEl);
    var agree = form.elements['hAgree'];
    if(agree && !agree.checked){ agree.setAttribute('aria-invalid', 'true'); first(agree); }
    return bad;
  }

  form.addEventListener('submit', function(e){
    e.preventDefault();
    if(sending) return;
    clearInvalid();
    touched = true;
    var bad = validateAll();
    if(bad){
      msg.hidden = false;
      msg.textContent = MSG.formError;
      focusFirst(bad);
      return;
    }
    msg.hidden = true;
    var rec = build();
    rec.sendStatus = 'sending';
    record = rec;
    try { window.localStorage.setItem(KEY + 'receipt', JSON.stringify(rec)); } catch(err){}
    sending = true;
    var seq = ++sendSeq;
    setSubmitting(true);
    var finish = function(state, detail){
      if(seq !== sendSeq) return;
      sending = false;
      setSubmitting(false);
      rec.sendStatus = state;
      rec.sendDetail = detail || '';
      if(state === 'ok'){ clearDraft(); }
      try { window.localStorage.setItem(KEY + 'receipt', JSON.stringify(rec)); } catch(err){}
      showReceipt(rec);
    };
    var payload = buildPayload(rec);
    var ctrl = null, timer = null;
    var opts = {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload)
    };
    if(typeof AbortController !== 'undefined'){
      ctrl = new AbortController();
      opts.signal = ctrl.signal;
      timer = setTimeout(function(){ try { ctrl.abort(); } catch(err){} }, 25000);
    }
    fetch(ENDPOINT, opts).then(function(res){
      return res.text().then(function(text){
        if(timer) clearTimeout(timer);
        var data = null;
        try { data = JSON.parse(text); } catch(err){}
        var success = res.ok && data && (data.success === true || String(data.success).toLowerCase() === 'true');
        if(success){ finish('ok'); return; }
        var hay = String(text || '') + ' ' + ((data && data.message) ? data.message : '');
        finish('fallback', /activation/i.test(hay) ? 'activation' : 'response');
      });
    }).catch(function(err){
      if(timer) clearTimeout(timer);
      var aborted = err && (err.name === 'AbortError' || String(err).toLowerCase().indexOf('abort') >= 0);
      finish('fallback', aborted ? 'timeout' : 'network');
    });
  });

  document.getElementById('afPrint').addEventListener('click', function(){
    try { window.print(); } catch(err){}
  });

  var copyBtn = document.getElementById('afCopy');
  copyBtn.addEventListener('click', function(){
    if(!record) return;
    var area = document.getElementById('afCopyArea');
    area.hidden = false;
    area.value = mailBody(record);
    area.focus();
    try { area.select(); } catch(err){}
    copyBtn.textContent = '길게 눌러 복사하세요';
  });

  document.getElementById('afMail').addEventListener('click', function(){
    var left = false;
    function onVis(){ if(document.hidden){ left = true; } }
    document.addEventListener('visibilitychange', onVis);
    setTimeout(function(){
      document.removeEventListener('visibilitychange', onVis);
      if(!left){
        var area = document.getElementById('afCopyArea');
        if(area.hidden){
          area.hidden = false;
          if(record){ area.value = mailBody(record); }
        }
        try { area.select(); } catch(err){}
        copyBtn.textContent = '길게 눌러 복사하세요';
      }
    }, 1500);
  });

  /* ---------- 2027-01-02: Secondary track of interest + sibling application ---------- */
  var ARTS_TRACK_VALUE = '아트트랙';
  var sibTpl = document.getElementById('hSibTpl');
  var sibAddBtn = document.getElementById('hSibAdd');
  var studentSec = sibAddBtn ? sibAddBtn.closest('.af-sec') : null;
  var sibAddRow = sibAddBtn ? sibAddBtn.closest('.sib-add-row') : null;

  function checkedList(name){
    var list = form.querySelectorAll('input[name="' + name + '"]:checked');
    var out = [];
    for(var i = 0; i < list.length; i++){ out.push(list[i].value); }
    return out;
  }
  function gradeIsMiddle(sel){
    if(!sel) return false;
    var opt = sel.options[sel.selectedIndex];
    var lv = opt ? (opt.getAttribute('data-level') || '') : '';
    if(lv) return lv === 'secondary';
    return /중등/.test(String(sel.value || ''));
  }
  function showSmooth(box, show){
    if(!box) return;
    if(show === !box.hidden) return;
    box.hidden = !show;
    if(show){
      box.classList.remove('is-open');
      void box.offsetWidth;
      box.classList.add('is-open');
    }
  }
  function syncTrack(gradeName, fieldId, trackName, artsFieldId, artsName){
    var box = document.getElementById(fieldId);
    if(!box) return;
    var show = gradeIsMiddle(form.elements[gradeName]);
    showSmooth(box, show);
    if(!show){
      var radios = form.querySelectorAll('input[name="' + trackName + '"]');
      for(var i = 0; i < radios.length; i++){ radios[i].checked = false; }
    }
    var artsBox = document.getElementById(artsFieldId);
    if(!artsBox) return;
    var picked = form.querySelector('input[name="' + trackName + '"]:checked');
    var artsShow = show && !!picked && picked.value === ARTS_TRACK_VALUE;
    showSmooth(artsBox, artsShow);
    if(!artsShow){
      var boxes = form.querySelectorAll('input[name="' + artsName + '"]');
      for(var j = 0; j < boxes.length; j++){ boxes[j].checked = false; }
    }
  }
  function syncTrackFields(){
    syncTrack('hGrade','hTrackField','hTrack','hArtsFocusField','hArtsFocus');
    if(document.getElementById('hSibBlock')){
      syncTrack('hGrade2','hTrack2Field','hTrack2','hArtsFocus2Field','hArtsFocus2');
    }
  }
  function trackInfo(gradeName, trackName, artsName){
    if(!gradeIsMiddle(form.elements[gradeName])) return { track: '', arts: '' };
    var picked = form.querySelector('input[name="' + trackName + '"]:checked');
    var track = picked ? picked.value : '';
    var arts = (track === ARTS_TRACK_VALUE) ? checkedList(artsName).join(', ') : '';
    return { track: track, arts: arts };
  }
  function addSibling(silent){
    if(document.getElementById('hSibBlock') || !sibTpl || !studentSec) return;
    var block = sibTpl.content.firstElementChild.cloneNode(true);
    studentSec.parentNode.insertBefore(block, studentSec.nextSibling);
    fields = allFields();
    var rm = block.querySelector('#hSibRemove');
    if(rm){ rm.addEventListener('click', function(){ removeSibling(false); }); }
    if(sibAddRow) sibAddRow.hidden = true;
    if(sibAddBtn){ sibAddBtn.hidden = true; sibAddBtn.setAttribute('aria-expanded', 'true'); }
    s('hSibOpen', '1');
    syncTrackFields();
    count();
    if(!silent){
      block.classList.add('is-open');
      try { block.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch(err){ try { block.scrollIntoView(); } catch(e2){} }
      var firstField = block.querySelector('input[name="hType2"]');
      if(firstField && firstField.focus){ try { firstField.focus({ preventScroll: true }); } catch(err){} }
    }
  }
  function removeSibling(silent){
    var block = document.getElementById('hSibBlock');
    if(block && block.parentNode) block.parentNode.removeChild(block);
    if(sibAddRow) sibAddRow.hidden = false;
    if(sibAddBtn){ sibAddBtn.hidden = false; sibAddBtn.setAttribute('aria-expanded', 'false'); }
    ['hSibOpen','hType2','hGrade2','hTrack2','hArtsFocus2','hStudent2','hBirth2','hSchool2','hMotive2'].forEach(function(k){ d(k); });
    fields = allFields();
    count();
    if(!silent && sibAddBtn && sibAddBtn.focus){ try { sibAddBtn.focus({ preventScroll: true }); } catch(err){} }
  }
  if(sibAddBtn){ sibAddBtn.addEventListener('click', function(){ addSibling(false); }); }

  restore();
  var stored = null;
  try { stored = window.localStorage.getItem(KEY + 'receipt'); } catch(err){}
  if(stored){
    try {
      var saved = JSON.parse(stored);
      if(saved && saved.no){
        if(saved.sendStatus === 'sending'){ saved.sendStatus = 'fallback'; saved.sendDetail = 'interrupted'; }
        paint(saved);
        grid.hidden = true;
        receipt.hidden = false;
      }
    } catch(err){ record = null; }
  }
})();

(function(){
  var pop = document.getElementById('admPop');
  if(!pop) return;
  var HIDE_KEY = 'wgs_adm_pop_2027_hide';
  /* "today" is always the KST calendar date, so the one-day hide expires at 00:00 KST */
  var today = new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
  try { if(window.localStorage.getItem(HIDE_KEY) === today) return; } catch(err){}

  var chk = document.getElementById('admPopToday');
  var closing = false;

  function closePop(){
    if(closing) return;
    closing = true;
    pop.classList.remove('open');
    window.setTimeout(function(){ pop.hidden = true; }, 260);
  }

  pop.hidden = false;
  window.requestAnimationFrame(function(){ pop.classList.add('open'); });

  /* checking "오늘 하루 보지 않기" remembers today (KST) and closes the popup */
  if(chk){
    chk.addEventListener('change', function(){
      if(!chk.checked) return;
      try { window.localStorage.setItem(HIDE_KEY, today); } catch(err){}
      closePop();
    });
  }
  document.getElementById('admPopX').addEventListener('click', closePop);
  document.getElementById('admPopClose').addEventListener('click', closePop);
  /* CTA links go straight to the page: close the popup at once and let the link navigate */
  document.getElementById('admPopInfo').addEventListener('click', closePop);
  document.getElementById('admPopApply').addEventListener('click', closePop);
  pop.addEventListener('click', function(e){ if(e.target === pop) closePop(); });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape' && pop.classList.contains('open')) closePop();
  });
})();

/* ---------- school gallery: 행사별 필터 ---------- */
(function(){
  "use strict";
  var grid = document.getElementById('galGrid');
  if(!grid) return;
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.gal-tab'));
  var note = document.getElementById('galNote');
  var head = document.getElementById('galCount');
  var items = Array.prototype.slice.call(grid.querySelectorAll('.gal-item'));

  var LABEL = {
    all:'School Gallery', xmas:'Christmas Concert', thanksgiving:'Thanksgiving', bio:'School ESG',
    camp:'Life & Universe Camp', culture:'Arts & School Days',
    service:'Samaritan’s Purse OCC',
    exhibit2026:'2026 Exhibition · Paju Book City'
  };
  var NOTES = {
    all:'행사마다 따로 묶어 둔 학교생활의 순간들',
    xmas:'12월의 크리스마스 콘서트 — 무대 전경과 앙상블, 합창, 전교생 무대 인사, 도서관 트리 포토존',
    thanksgiving:'추수감사절 — 오너먼트 만들기와 감사의 식탁, 가을 열매 모자와 우리들의 Thanksgiving',
    bio:'School ESG — 5월의 UN 생물다양성의 날과 ESG 사회공헌세미나, 오케스트라와 앙상블·미술전시, 우리 동네 플로깅',
    camp:'생명우주캠프 · 과학 — 용액과 회로 실험, 세포 수송 발표',
    culture:'문화예술 · 학교생활 — 봄 단체사진, 미술작품과 문자 디자인, 채플, 플리마켓, 수확체험',
    service:'봉사 · 사마리안퍼스 OCC — 선물상자 나눔과 공식 드롭센터 부스에서의 봉사',
    exhibit2026:'2026 전시 · 파주출판도시 — 2026 크리스마스 콘서트와 함께 선보인 아이들의 그림, 협업 벽화와 콜라주, 개별 작품'
  };

  var tally = { all: 0 };
  items.forEach(function(el){
    tally.all++;
    var k = el.getAttribute('data-gal');
    tally[k] = (tally[k] || 0) + 1;
  });
  tabs.forEach(function(t){
    var c = t.querySelector('.c');
    if(c) c.textContent = tally[t.getAttribute('data-gal')] || 0;
  });

  var reduce = false;
  try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch(err){}

  function apply(key, animate){
    items.forEach(function(el){ el.classList.remove('is-in'); });
    var n = 0;
    items.forEach(function(el){
      var on = (key === 'all') || (el.getAttribute('data-gal') === key);
      el.hidden = !on;
      if(on) n++;
    });
    if(animate && !reduce){
      void grid.offsetWidth;
      var i = 0;
      items.forEach(function(el){
        if(el.hidden) return;
        el.style.setProperty('--gi', Math.min(i, 12));
        el.classList.add('is-in');
        i++;
      });
    }
    tabs.forEach(function(t){
      t.setAttribute('aria-pressed', t.getAttribute('data-gal') === key ? 'true' : 'false');
    });
    if(note) note.textContent = NOTES[key] || NOTES.all;
    if(head) head.textContent = (LABEL[key] || LABEL.all) + ' · ' + n + ' Moments';
  }

  function syncTabUrl(key){
    try {
      var q = (key && key !== 'all') ? ('?gal=' + encodeURIComponent(key)) : '';
      history.replaceState(null, '', location.pathname + q + location.hash);
    } catch(err){}
  }
  tabs.forEach(function(t){
    t.addEventListener('click', function(){
      var k = t.getAttribute('data-gal');
      apply(k, true);
      syncTabUrl(k);
    });
  });

  /* 좁은 화면에서 필터가 옆으로 넘칠 때 가장자리를 흐리게 */
  var bar = document.querySelector('.gal-filter');
  function syncEdge(){
    if(!bar) return;
    bar.classList.toggle('can-l', bar.scrollLeft > 4);
    bar.classList.toggle('can-r', bar.scrollLeft + bar.clientWidth < bar.scrollWidth - 4);
  }
  if(bar){
    bar.addEventListener('scroll', function(){ window.requestAnimationFrame(syncEdge); }, { passive: true });
    window.addEventListener('resize', syncEdge);
  }
  syncEdge();

  var startTab = 'all';
  try {
    var galParam = new RegExp('[?&]gal=([a-z0-9]+)').exec(location.search);
    if(galParam && tabs.some(function(t){ return t.getAttribute('data-gal') === galParam[1]; })) startTab = galParam[1];
  } catch(err){}
  apply(startTab, false);
  function revealTab(t){
    if(!bar || !t) return;
    var br = bar.getBoundingClientRect(), tr = t.getBoundingClientRect();
    if(tr.left < br.left || tr.right > br.right){
      bar.scrollLeft += (tr.left - br.left) - Math.round((bar.clientWidth - tr.width) / 2);
    }
  }
  if(startTab !== 'all') revealTab(tabs.filter(function(t){ return t.getAttribute('data-gal') === startTab; })[0]);
  syncEdge();
  window.addEventListener('load', function(){ if(startTab !== 'all') revealTab(tabs.filter(function(t){ return t.getAttribute('data-gal') === startTab; })[0]); syncEdge(); });
})();

/* ---------- school gallery + campus spot: lightbox ---------- */
(function(){
  "use strict";
  var grid = document.getElementById('galGrid');
  var lb = document.getElementById('lb');
  if(!lb) return;
  var imgEl = document.getElementById('lbImg');
  var tEl = document.getElementById('lbT');
  var noEl = document.getElementById('lbNo');
  var xBtn = document.getElementById('lbX');
  var prevBtn = document.getElementById('lbPrev');
  var nextBtn = document.getElementById('lbNext');
  var shown = [], idx = 0, lastFocus = null;

  function visibleItems(){
    if(!grid) return [];
    return Array.prototype.slice.call(grid.querySelectorAll('.gal-item')).filter(function(f){ return !f.hidden; });
  }
  function render(i){
    if(!shown.length) return;
    idx = ((i % shown.length) + shown.length) % shown.length;
    var fig = shown[idx];
    var im = fig.querySelector('img');
    var cap = fig.querySelector('figcaption');
    if(im){
      imgEl.setAttribute('src', im.getAttribute('src'));
      imgEl.setAttribute('alt', im.getAttribute('alt') || '');
    }
    tEl.textContent = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
    noEl.textContent = (idx + 1) + ' / ' + shown.length;
  }
  function open(fig){
    shown = visibleItems();
    var i = shown.indexOf(fig);
    lastFocus = fig;
    lb.classList.remove('single');
    render(i < 0 ? 0 : i);
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(function(){ lb.classList.add('open'); });
    setTimeout(function(){ try{ xBtn.focus({preventScroll:true}); }catch(e){ xBtn.focus(); } }, 80);
  }
  function close(){
    lb.classList.remove('open');
    if(window.wgsUnlockScroll){ window.wgsUnlockScroll(); } else { document.body.style.overflow = ''; }
    setTimeout(function(){ lb.hidden = true; }, 280);
    if(lastFocus && lastFocus.focus){
      try{ lastFocus.focus({preventScroll:true}); }catch(e){ lastFocus.focus(); }
    }
  }

  if(grid){
    Array.prototype.slice.call(grid.querySelectorAll('.gal-item')).forEach(function(fig){
      fig.setAttribute('tabindex', '0');
      fig.setAttribute('role', 'button');
      var cap = fig.querySelector('figcaption');
      if(cap){ fig.setAttribute('aria-label', cap.textContent.replace(/\s+/g, ' ').trim() + ' — 크게 보기'); }
    });

    grid.addEventListener('click', function(e){
      var fig = e.target && e.target.closest ? e.target.closest('.gal-item') : null;
      if(fig && !fig.hidden){ open(fig); }
    });
    grid.addEventListener('keydown', function(e){
      if(e.key !== 'Enter' && e.key !== ' ') return;
      var fig = e.target && e.target.closest ? e.target.closest('.gal-item') : null;
      if(!fig) return;
      e.preventDefault();
      open(fig);
    });
  }

  if(xBtn) xBtn.addEventListener('click', close);
  if(prevBtn) prevBtn.addEventListener('click', function(){ render(idx - 1); });
  if(nextBtn) nextBtn.addEventListener('click', function(){ render(idx + 1); });
  lb.addEventListener('click', function(e){ if(e.target === lb) close(); });
  document.addEventListener('keydown', function(e){
    if(!lb.classList.contains('open')) return;
    if(e.key === 'Escape'){ e.preventDefault(); close(); }
    else if(e.key === 'ArrowLeft'){ e.preventDefault(); render(idx - 1); }
    else if(e.key === 'ArrowRight'){ e.preventDefault(); render(idx + 1); }
  });
})();

/* ---------- mobile admissions chip: gentle fade-out as the footer comes into view (2026-12-20) ---------- */
(function(){
  "use strict";
  var chip = document.querySelector('.float-adm');
  var foot = document.querySelector('footer.site-foot');
  if(!chip || !foot) return;
  var ticking = false;
  function setHidden(hidden){
    if(chip.classList.contains('is-hidden') === hidden) return;
    chip.classList.toggle('is-hidden', hidden);
    if(hidden){
      chip.setAttribute('aria-hidden', 'true');
      chip.setAttribute('tabindex', '-1');
    } else {
      chip.removeAttribute('aria-hidden');
      chip.removeAttribute('tabindex');
    }
  }
  function update(){
    ticking = false;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var doc = document.documentElement;
    var footTop = foot.getBoundingClientRect().top;
    var atEnd = (window.pageYOffset || doc.scrollTop || 0) + vh >= doc.scrollHeight - 8;
    setHidden(footTop < vh + 8 || atEnd);
  }
  function request(){
    if(ticking) return;
    ticking = true;
    if(window.requestAnimationFrame){ window.requestAnimationFrame(update); }
    else { window.setTimeout(update, 16); }
  }
  window.addEventListener('scroll', request, {passive:true});
  window.addEventListener('resize', request, {passive:true});
  window.addEventListener('orientationchange', function(){ window.setTimeout(request, 120); });
  window.addEventListener('load', update);
  if('IntersectionObserver' in window){
    var io = new IntersectionObserver(function(){ update(); }, {threshold:0, rootMargin:'0px 0px 8px 0px'});
    io.observe(foot);
  }
  update();
})();

/* Secondary Arts Track — 3-year curriculum slide-over drawer (2026-12-27) */
(function () {
  var dr = document.getElementById('sasDrawer');
  if (!dr) { return; }
  var panel = dr.querySelector('.sas-dr-panel');
  var scroll = dr.querySelector('.sas-dr-scroll');
  var tracks = Array.prototype.slice.call(dr.querySelectorAll('[data-sas-dr-panel]'));
  var keys = tracks.map(function (t) { return t.getAttribute('data-sas-dr-panel'); });
  var cur = null;
  var lastFocus = null;

  function activeTrack() {
    return dr.querySelector('[data-sas-dr-panel="' + cur + '"]');
  }
  function show(key) {
    if (keys.indexOf(key) < 0) { key = keys[0]; }
    cur = key;
    tracks.forEach(function (t) {
      if (t.getAttribute('data-sas-dr-panel') === key) { t.removeAttribute('hidden'); }
      else { t.setAttribute('hidden', ''); }
    });
    var act = activeTrack();
    if (act) {
      var h = act.querySelector('.sas-dr-title');
      if (h) { panel.setAttribute('aria-labelledby', h.id); }
    }
    if (scroll) { scroll.scrollTop = 0; }
  }
  function focusables() {
    var out = [];
    var x = dr.querySelector('.sas-dr-x');
    if (x) { out.push(x); }
    if (scroll && scroll.getAttribute('tabindex') === '0') { out.push(scroll); }
    var act = activeTrack();
    if (act) {
      Array.prototype.forEach.call(act.querySelectorAll('a[href], button:not([disabled])'), function (el) {
        out.push(el);
      });
    }
    return out;
  }
  function open(key) {
    lastFocus = document.activeElement;
    show(key);
    dr.removeAttribute('aria-hidden');
    dr.classList.add('open');
    panel.removeAttribute('inert');
    document.documentElement.classList.add('sas-dr-lock');
    document.body.classList.add('sas-dr-lock');
    window.setTimeout(function () {
      if (scroll && scroll.focus) { scroll.focus({ preventScroll: true }); }
      else if (panel.focus) { panel.focus({ preventScroll: true }); }
    }, 60);
  }
  function close() {
    dr.classList.remove('open');
    dr.setAttribute('aria-hidden', 'true');
    panel.setAttribute('inert', '');
    document.documentElement.classList.remove('sas-dr-lock');
    document.body.classList.remove('sas-dr-lock');
    cur = null;
    if (lastFocus && lastFocus.focus) { lastFocus.focus({ preventScroll: true }); }
  }
  function step(dir) {
    if (!cur) { return; }
    var i = keys.indexOf(cur);
    var n = (i + dir + keys.length) % keys.length;
    show(keys[n]);
    if (scroll) { scroll.focus({ preventScroll: true }); }
  }
  document.addEventListener('click', function (e) {
    var el = e.target;
    if (!el || !el.closest) { return; }
    var op = el.closest('[data-sas-track]');
    if (op) { e.preventDefault(); open(op.getAttribute('data-sas-track')); return; }
    if (!dr.classList.contains('open')) { return; }
    if (el.closest('[data-sas-dr-close]')) { e.preventDefault(); close(); return; }
    var go = el.closest('[data-sas-dr-go]');
    if (go) { e.preventDefault(); step(parseInt(go.getAttribute('data-sas-dr-go'), 10) || 1); }
  });
  document.addEventListener('keydown', function (e) {
    if (!dr.classList.contains('open')) { return; }
    if (e.key === 'Escape' || e.key === 'Esc') { e.preventDefault(); close(); return; }
    if (e.key === 'Tab') {
      var f = focusables();
      if (!f.length) { return; }
      var a = document.activeElement;
      var inside = panel.contains(a);
      if (!inside) { e.preventDefault(); f[0].focus(); return; }
      if (e.shiftKey && a === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && a === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
})();
