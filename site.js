/* ============================================================
   EDIT THESE LINKS — they are used by every page on the site.
   Leave a value as '' and that button will be hidden.
   ============================================================ */
var LINKS = {
  resume:    'resume.pdf',                          // put your résumé PDF in this folder with this name
  linkedin:  'https://www.linkedin.com/in/abigailxwang',  // e.g. 'https://www.linkedin.com/in/your-name'
  instagram: 'https://www.instagram.com/abigailwxx/',     // e.g. 'https://www.instagram.com/your-handle'
  emojinary: 'https://emojidictionary.cargo.site/',  // Emojinary website URL
  between:   'https://readymag.website/u550970229/6202052/',  // Between Languages (Readymag) URL
  krakk:     'https://krakkbeer.cargo.site/',       // KRAKK mobile site URL (the QR code link; made for phones)
  crossorwait: 'https://cross-or-wait.pages.dev/', // Cross or Wait live website (also embedded on the case study)
  menuenglish: 'https://menuenglish.github.io/',    // Menu English website (also embedded on the case study)
  notricks:  'https://notricksjusttips.github.io/', // No Tricks, Just Tips campaign website
  play:      'play.html'                            // the Play page
};

(function () {
  var doc = document, root = doc.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- links from LINKS ---------- */
  doc.querySelectorAll('[data-cfg]').forEach(function (a) {
    var v = LINKS[a.getAttribute('data-cfg')];
    if (v) {
      a.setAttribute('href', v);
      // "Download Resume" saves the file; the other résumé links open it in a new tab
      if (/^download/i.test(a.getAttribute('aria-label') || a.textContent.trim())) a.setAttribute('download', 'Abigail-Wang-Resume.pdf');
      if (!/^(https?:|mailto:)/.test(v) && location.protocol !== 'file:') {   // local file (e.g. resume.pdf): hide if missing
        fetch(v, { method: 'HEAD' }).then(function (r) { if (!r.ok) a.classList.add('nolink'); }).catch(function () {});
      }
    }
    else {
      a.setAttribute('href', '#');
      a.addEventListener('click', function (ev) { ev.preventDefault(); });
      a.setAttribute('title', 'Link coming soon');
      a.classList.add('nolink');
    }
  });

  /* ---------- scale the Figma frame to the window ---------- */
  var compact = matchMedia('(max-width:999px), (max-width:1366px) and (pointer:coarse)');
  var mobileNav = doc.querySelector('.mnav');
  if (mobileNav) {
    var links = mobileNav.querySelector('nav');
    var toggle = doc.createElement('button');
    toggle.type = 'button';
    toggle.className = 'menu-toggle';
    links.id = 'compact-links';
    toggle.setAttribute('aria-controls', links.id);
    mobileNav.insertBefore(toggle, links);
    function menu(open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? 'Close ×' : 'Menu +';
    }
    menu(false);
    toggle.onclick = function () { menu(toggle.getAttribute('aria-expanded') !== 'true'); };
    doc.addEventListener('click', function (e) { if (e.target !== toggle) menu(false); });
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        menu(false); toggle.focus();
      }
    });
    mobileNav.addEventListener('focusout', function (e) {
      if (e.relatedTarget && !mobileNav.contains(e.relatedTarget)) menu(false);
    });
  }

  // The export puts every label before every value. Pair them before measuring collages.
  var pre = doc.querySelector('.flow .m-pre');
  if (pre) {
    var nodes = Array.from(pre.children);
    var first = nodes.findIndex(function (el) {
      return el.matches('.m-cap') && /^(ROLE|Studying)$/.test(el.textContent.trim());
    });
    if (first >= 0) {
      var count = nodes[first + 4].textContent.trim() === 'CATEGORY' ? 5 : 4;
      var facts = doc.createElement('dl');
      facts.className = 'facts';
      nodes[first].before(facts);
      nodes.slice(first, first + count).forEach(function (label, i) {
        var value = nodes[first + count + i], pair = doc.createElement('div');
        var dt = doc.createElement('dt'), dd = doc.createElement('dd');
        dt.textContent = label.textContent;
        dd.textContent = value.textContent;
        pair.append(dt, dd); facts.append(pair);
        label.remove(); value.remove();
      });
    }
  }
  // The mobile export splits case navigation into adjacent button blocks.
  var tabs = doc.querySelectorAll('.flow .m-btns a[href$="#cs"]');
  if (tabs.length) {
    var bar = tabs[0].parentElement;
    bar.setAttribute('data-cs', '');
    tabs.forEach(function (link) {
      if (link.parentElement !== bar && link.parentElement.previousElementSibling === bar) {
        var old = link.parentElement;
        bar.append(link);
        old.remove();
      }
      if (link.pathname === location.pathname) link.setAttribute('aria-current', 'page');
    });
  }
  var playHead = doc.querySelector('.m-play-head');
  if (playHead) {
    var shuffle = doc.createElement('button');
    shuffle.type = 'button';
    shuffle.className = 'm-rollbtn';
    shuffle.dataset.action = 'rearrange';
    shuffle.innerHTML = '<span class="m-wdie playdie"></span>Shuffle the wall';
    shuffle.firstChild.append(doc.querySelector('.main-stage .playdie img').cloneNode());
    playHead.append(shuffle);
    playHead.querySelector('.m-lead').textContent = 'Paintings, prints, posters and experiments. Tap any piece to see more of it.';
  }

  // Keep the project picker usable while the model loads or WebGL is unavailable.
  var rollButton = doc.querySelector('.h3-diebtn');
  if (rollButton) {
    var chip = doc.querySelector('.h3-chip');
    chip.setAttribute('aria-live', 'polite');
    rollButton.addEventListener('click', function () {
      if (!compact.matches || window.__h3) return;
      var number = Math.floor(Math.random() * Math.min(6, window.HERO_PICKS.length));
      var pick = window.HERO_PICKS[number];
      chip.hidden = false;
      chip.querySelector('a').href = pick.href;
      chip.querySelector('a span').textContent = pick.name;
      chip.querySelector('.h3-chip-n').textContent = 'You rolled ' + (number + 1);
      chip.classList.add('in');
    });
  }

  var wraps = [].slice.call(doc.querySelectorAll('.sv-wrap'));
  function fit() {
    var vw = root.clientWidth;
    var s = Math.min(1, vw / 1440);
    var off = (vw - 1440 * s) / 2;
    wraps.forEach(function (w) {
      var st = w.firstElementChild, h = parseFloat(w.getAttribute('data-h'));
      st.style.transform = 'translate(' + off + 'px,0) scale(' + s + ')';
      w.style.height = (h * s) + 'px';
      // full-width colour bands reach the window edges
      st.querySelectorAll('.band').forEach(function (b) {
        b.style.left = (-off / s) + 'px';
        b.style.width = (vw / s) + 'px';
      });
    });
    // 3D hero (home): the scene fills the first screen of the scaled Figma frame; phones use the CSS size
    doc.querySelectorAll('.h3').forEach(function (h) {
      var nav = !compact.matches ? doc.querySelector('.dnav') : doc.querySelector('.mnav');
      var sticky = nav && getComputedStyle(nav).position === 'sticky';
      h.style.setProperty('--navh', (sticky ? nav.offsetHeight : 0) + 'px');
      if (!compact.matches) h.style.setProperty('--h3h', (800 * s) + 'px'); else h.style.removeProperty('--h3h');
    });
    // collages in the small-screen layout
    doc.querySelectorAll('.col').forEach(function (c) {
      var w = +c.getAttribute('data-w'), h = +c.getAttribute('data-h');
      var limit = c.closest('.m-col') && w >= 320 ? Math.max(w, 760) : w;
      var cw = Math.min(limit, (c.closest('.frow') || c.parentElement).clientWidth, c.closest('[data-bigdie]') ? 260 : 1e9);
      var k = cw / w;
      c.style.width = cw + 'px'; c.style.height = (h * k) + 'px';
      c.firstElementChild.style.transform = 'scale(' + k + ')';
    });
  }
  fit();
  window.addEventListener('resize', fit);
  if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fit);

  /* ---------- "Selected Work ↓": jump to the visible Selected Work heading (desktop stage or phone layout) ---------- */
  doc.querySelectorAll('a[href="#work"]').forEach(function (a) {
    a.addEventListener('click', function (ev) {
      var t = [].slice.call(doc.querySelectorAll('[data-work]')).filter(function (e) { return e.offsetParent; })[0];
      if (!t) return;
      ev.preventDefault();
      var nav = !compact.matches ? doc.querySelector('.dnav') : doc.querySelector('.mnav');
      window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - (nav ? nav.offsetHeight : 0) - 24, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  /* ---------- hover groups ---------- */
  doc.querySelectorAll('.hit').forEach(function (h) {
    var g = h.getAttribute('data-g');
    var stage = h.parentElement;
    var mem = stage.querySelectorAll('.g' + g);
    var cls = (h.classList.contains('k-card') || h.classList.contains('k-piece')) ? 'hovcard' : (h.classList.contains('k-cat') ? 'hovcat' : 'hov');
    if (h.classList.contains('k-die')) cls = 'hov';
    function on() { mem.forEach(function (m) { m.classList.add(cls); }); }
    function off() { mem.forEach(function (m) { m.classList.remove(cls); }); }
    h.addEventListener('mouseenter', on); h.addEventListener('mouseleave', off);
    h.addEventListener('focus', on); h.addEventListener('blur', off);
  });

  /* ---------- scroll reveal ---------- */
  doc.querySelectorAll('.flow .frow').forEach(function (r, i) {
    if (i > 1) r.querySelectorAll('.fb').forEach(function (b) { b.classList.add('rv'); });
  });
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    doc.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
    // things at the very bottom (footer links) can never scroll up past the margin: show them at the end of the page
    var atEnd = function () {
      if (innerHeight + scrollY >= root.scrollHeight - 120)
        doc.querySelectorAll('.rv:not(.in)').forEach(function (el) { if (el.getBoundingClientRect().top < innerHeight) { el.classList.add('in'); io.unobserve(el); } });
    };
    window.addEventListener('scroll', atEnd, { passive: true }); atEnd();
  } else {
    doc.querySelectorAll('.rv').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- videos: play only if the file exists ---------- */
  doc.querySelectorAll('video[data-src]').forEach(function (v) {
    var src = v.getAttribute('data-src');
    // Avoid downloading both desktop and compact copies of off-screen videos.
    function loadVideo() {
      if (v.dataset.loaded) return;
      v.dataset.loaded = 'true';
      var check = location.protocol === 'file:' ? Promise.resolve({ok:true}) : fetch(src, { method: 'HEAD' });
      check.then(function (r) {
        if (!r.ok) return;
        var rate = +v.getAttribute('data-rate') || 1;   // e.g. Between Languages plays at 2x
        v.addEventListener('loadedmetadata', function () { v.defaultPlaybackRate = v.playbackRate = rate; });
        v.muted = true; v.setAttribute('muted', ''); v.preload = 'auto';
        v.src = src;
        var go = function () { var p = v.play && v.play(); if (p && p.catch) p.catch(function () {}); };
        v.addEventListener('canplay', go); go();
        if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
          es.forEach(function (e) { if (e.isIntersecting) { if (!v.__user) go(); } else v.pause(); });
        }, { rootMargin: '200px' }).observe(v);
      }).catch(function () {});
    }
    if (compact.matches && 'IntersectionObserver' in window) {
      var lazy = new IntersectionObserver(function (entries) {
        if (entries.some(function (entry) { return entry.isIntersecting; })) {
          lazy.disconnect();
          loadVideo();
        }
      }, {rootMargin:'400px'});
      lazy.observe(v);
    } else loadVideo();
  });

  /* ---------- case-study tabs: land on the tab bar (the tab's own content starts right under it) ---------- */
  function toTabs(smooth) {
    var t = doc.querySelector('.main-stage [data-cs]'); if (!t || !t.offsetParent) t = doc.querySelector('.flow [data-cs]');
    if (!t || !t.offsetParent) return;
    var nav = doc.querySelector('.dnav'), nh = nav && nav.offsetParent ? nav.getBoundingClientRect().height : 64;
    window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - nh - 16, behavior: smooth ? 'smooth' : 'instant' });
  }
  if (location.hash === '#cs') {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    requestAnimationFrame(function () { toTabs(false); });
    window.addEventListener('load', function () { toTabs(false); var moved = false; ['wheel', 'touchstart', 'keydown'].forEach(function (ev) { addEventListener(ev, function () { moved = true; }, { once: true, passive: true }); }); [300, 900].forEach(function (t) { setTimeout(function () { if (!moved) toTabs(false); }, t); }); });
  }

  /* ---------- 'On this page' sidebar: stays in view on the right while you scroll, and follows the section you are in ---------- */
  (function () {
    var mem = [].slice.call(doc.querySelectorAll('.main-stage [data-otp]'));
    if (!mem.length) return;
    var stage = mem[0].parentElement;
    var top0 = Math.min.apply(null, mem.map(function (e) { return parseFloat(e.style.top); }));
    var bot0 = Math.max.apply(null, mem.map(function (e) { return parseFloat(e.style.top) + e.offsetHeight; }));
    var bands = [].slice.call(stage.querySelectorAll('.band')).map(function (b) { return parseFloat(b.style.top); }).filter(function (y) { return y > bot0; });
    var nexts = [].slice.call(stage.querySelectorAll('.e.t')).filter(function (e) { return /^Next project/.test(e.textContent.trim()); }).map(function (e) { return parseFloat(e.style.top); });
    var stopY = Math.min.apply(null, bands.concat(nexts).concat([parseFloat(stage.style.height) || 1e5])) - 48;
    var items = mem.filter(function (e) { return e.hasAttribute('data-otp-item'); });
    var mark = mem.filter(function (e) { return e.hasAttribute('data-otp-mark'); })[0];
    var prog = mem.filter(function (e) { return e.hasAttribute('data-otp-prog'); })[0];
    var track = mem.filter(function (e) { return e.hasAttribute('data-otp-track'); })[0];
    var secs = {}; [].forEach.call(stage.querySelectorAll('[data-sec]'), function (s) { secs[s.getAttribute('data-sec')] = s; });
    items.forEach(function (it) {
      var s = secs[it.getAttribute('data-otp-item')]; if (!s) return;
      it.classList.add('otp-link'); it.setAttribute('role', 'link'); it.tabIndex = 0;
      var go = function () {
        var nav = doc.querySelector('.dnav'), nh = nav ? nav.getBoundingClientRect().height : 64;
        window.scrollTo({ top: s.getBoundingClientRect().top + scrollY - nh - 24, behavior: reduce ? 'auto' : 'smooth' });
      };
      it.addEventListener('click', go); it.addEventListener('keydown', function (e) { if (e.key === 'Enter') go(); });
    });
    var markTop0 = mark ? parseFloat(mark.style.top) : 0, firstItemTop = items.length ? parseFloat(items[0].style.top) : 0;
    var ticking = false;
    function upd() {
      ticking = false;
      if (!stage.offsetParent) return;
      var r = stage.getBoundingClientRect(), sc = r.width / 1440;
      var nav = doc.querySelector('.dnav'), nh = nav ? nav.getBoundingClientRect().height : 64;
      var want = (nh + 32 - r.top) / sc;
      var dy = Math.max(0, Math.min(want - top0, stopY - bot0));
      mem.forEach(function (e) { e.style.translate = dy ? '0 ' + dy.toFixed(1) + 'px' : ''; });
      var cur = null, line = innerHeight * 0.35;
      items.forEach(function (it) { var s = secs[it.getAttribute('data-otp-item')]; if (s && s.getBoundingClientRect().top < line) cur = it; });
      if (!cur && items.length) cur = items[0];
      items.forEach(function (it) { it.classList.toggle('otp-on', it === cur); });
      if (mark && cur) mark.style.top = (markTop0 + parseFloat(cur.style.top) - firstItemTop) + 'px';
      if (prog && track) {
        var a = items.length ? secs[items[0].getAttribute('data-otp-item')] : null;
        var y0 = a ? a.getBoundingClientRect().top + scrollY : 0, y1 = r.top + scrollY + stopY * sc - innerHeight;
        var f = Math.max(0, Math.min(1, (scrollY - y0 + innerHeight * 0.35) / Math.max(1, y1 - y0)));
        prog.style.width = (track.offsetWidth * Math.max(0.06, f)).toFixed(1) + 'px';
      }
    }
    addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    addEventListener('resize', upd); upd();
  })();

  /* ---------- guideline viewers (Menu English System): click a page thumbnail to show it; click the page for the next one ---------- */
  doc.querySelectorAll('.main-stage [data-view]').forEach(function (main) {
    var v = main.getAttribute('data-view'), img = main.querySelector('img');
    var th = [].slice.call(doc.querySelectorAll('.main-stage [data-vthumb="' + v + '"]'));
    if (!img || !th.length) return;
    var cur = -1;
    function showP(i) {
      cur = (i + th.length) % th.length;
      var src = th[cur].getAttribute('data-full');
      img.removeAttribute('srcset'); img.classList.add('vfade');
      var n = new Image(); n.onload = function () { img.src = src; img.classList.remove('vfade'); }; n.src = src;
      th.forEach(function (t, j) { t.classList.toggle('vcur', j === cur); });
    }
    th.forEach(function (t, i) {
      t.classList.add('vthumb'); t.setAttribute('role', 'button'); t.tabIndex = 0; t.setAttribute('aria-label', 'Show page ' + (i + 1));
      t.addEventListener('click', function () { showP(i); });
      t.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); showP(i); } });
    });
    main.classList.add('vmain'); main.setAttribute('title', 'Click for the next page');
    main.addEventListener('click', function () { showP(cur + 1); });
  });

  /* ---------- dice ---------- */
  function roll(el, done) {
    if (!el) { done && done(); return; }
    if (reduce) { done && done(); return; }
    el.classList.remove('rolling'); void el.offsetWidth; el.classList.add('rolling');
    setTimeout(function () { el.classList.remove('rolling'); done && done(); }, 1000);
  }
  /* ---------- projects page: the big die as a real 3D cube ----------
     Drawn to match the Figma illustration (pink body, rounded corners, inset face plates, hot-pink pips);
     each plate is shaded from a light at the upper left, so at rest top = cream, front = blush, right = rose. */
  var PIPS = { 1: [[50, 50]], 2: [[25, 25], [75, 75]], 3: [[25, 25], [50, 50], [75, 75]],
    4: [[25, 25], [75, 25], [25, 75], [75, 75]], 5: [[25, 25], [75, 25], [50, 50], [25, 75], [75, 75]],
    6: [[25, 22], [75, 22], [25, 50], [75, 50], [25, 78], [75, 78]] };
  // value → where that face sits on the cube (opposite faces add up to 7). At rest 3 faces front, 2 right, 1 up.
  var FACES = { 3: '', 4: 'rotateY(180deg)', 2: 'rotateY(90deg)', 5: 'rotateY(-90deg)', 1: 'rotateX(90deg)', 6: 'rotateX(-90deg)' };
  var VIEW = 'rotateZ(-4deg) rotateX(-17deg) rotateY(-33deg)';   // the illustration's three-quarter view
  var LIGHT = (function (v) { var l = Math.hypot(v[0], v[1], v[2]); return v.map(function (c) { return c / l; }); })([-0.35, -0.8, 0.5]);
  function hex(c) { return [1, 3, 5].map(function (i) { return parseInt(c.substr(i, 2), 16); }); }
  function dirOf(m, v) { var a = m.transformPoint(new DOMPoint(v[0], v[1], v[2], 0)); return [a.x, a.y, a.z]; }
  function dot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
  var NORMALS = {}; for (var f in FACES) NORMALS[f] = dirOf(new DOMMatrix(FACES[f] || 'none'), [0, 0, 1]);
  function rot(a, b) { return VIEW + ' rotateX(' + a + 'deg) rotateY(' + b + 'deg)'; }
  // brightness of the three visible faces at rest anchors the colour ramp
  var REST = (function () { var m = new DOMMatrix(rot(0, 0)); return [-1, dot(dirOf(m, NORMALS[2]), LIGHT), dot(dirOf(m, NORMALS[3]), LIGHT), dot(dirOf(m, NORMALS[1]), LIGHT)]; })();
  function shader(cols) {   // colour ramp for one die: [facing away, right, front, top] at rest
    var C = cols.map(hex);
    return function (d) {
      var i = 0; while (i < 2 && d > REST[i + 1]) i++;
      var t = Math.max(0, Math.min(1, (d - REST[i]) / (REST[i + 1] - REST[i])));
      return 'rgb(' + C[i].map(function (x, j) { return Math.round(x + (C[i + 1][j] - x) * t); }).join(',') + ')';
    };
  }
  var LOOKS = {   // matched to each Figma die illustration
    projects: { shades: ['#E4D9D7', '#F7DEE2', '#FEF1FA', '#FFF8F4'], body: '#F1D6D6', pip: '#D5AEA9', rim: 9, size: 0.64 },
    home: { shades: ['#A9837E', '#C29C97', '#D5AEA9', '#F1D6D6'], body: '#CCA59F', pip: '#FFF8F4', rim: 4, size: 0.5 }
  };
  // the (a, b) turn that brings each value to the front, found by trying quarter turns
  var TARGET = {};
  [0, 90, 180, 270].forEach(function (a) { [0, 90, 180, 270].forEach(function (b) {
    var m = new DOMMatrix('rotateX(' + a + 'deg) rotateY(' + b + 'deg)');
    for (var f in FACES) if (!TARGET[f] && dirOf(m, NORMALS[f])[2] > 0.99) TARGET[f] = [a, b];
  }); });
  function bez(x1, y1, x2, y2) {   // CSS-style cubic-bezier easing
    return function (x) {
      var t = x; for (var i = 0; i < 6; i++) {
        var cx = 3 * x1 * t * (1 - t) * (1 - t) + 3 * x2 * t * t * (1 - t) + t * t * t - x;
        var dx = 3 * x1 * (1 - t) * (1 - 3 * t) + 3 * x2 * t * (2 - 3 * t) + 3 * t * t;
        if (Math.abs(dx) < 1e-6) break; t = Math.max(0, Math.min(1, t - cx / dx));
      }
      return 3 * y1 * t * (1 - t) * (1 - t) + 3 * y2 * t * t * (1 - t) + t * t * t;
    };
  }
  var momentum = bez(0.32, 0, 0.12, 1);
  function Die(host, look) {
    look = look || LOOKS.projects;
    var shade = shader(look.shades);
    var w = parseFloat(host.style.width) || host.offsetWidth, s = Math.round(w * look.size), h = s / 2;
    var wrap = doc.createElement('div'); wrap.className = 'die3d';
    wrap.style.cssText = '--body:' + look.body + ';--pip:' + look.pip + ';--rim:' + look.rim + 'px';
    var cube = doc.createElement('div'); cube.className = 'cube';
    cube.style.cssText = 'width:' + s + 'px;height:' + s + 'px;margin:' + (-h) + 'px 0 0 ' + (-h) + 'px';
    var plates = {};
    ['', 'rotateY(180deg)', 'rotateY(90deg)', 'rotateY(-90deg)', 'rotateX(90deg)', 'rotateX(-90deg)'].forEach(function (t) {
      var c = doc.createElement('div'); c.className = 'core';     // solid inside, so the rounded corners never show a gap
      c.style.transform = t + ' translateZ(' + (h * 0.97) + 'px)'; cube.appendChild(c);
    });
    Object.keys(FACES).forEach(function (f) {
      var face = doc.createElement('div'); face.className = 'face';
      face.style.transform = FACES[f] + ' translateZ(' + h + 'px)';
      var plate = doc.createElement('div'); plate.className = 'plate';
      PIPS[f].forEach(function (p) { var d = doc.createElement('i'); d.style.left = p[0] + '%'; d.style.top = p[1] + '%'; plate.appendChild(d); });
      face.appendChild(plate); cube.appendChild(face); plates[f] = plate;
    });
    wrap.appendChild(cube); host.appendChild(wrap); host.classList.add('has3d');
    var A = 0, B = 0, busy = false;
    function pose(a, b, y) {
      var r = rot(a, b), m = new DOMMatrix(r);
      cube.style.transform = 'translateY(' + (y || 0) + 'px) ' + r;
      for (var f in plates) plates[f].style.background = shade(dot(dirOf(m, NORMALS[f]), LIGHT));
    }
    pose(0, 0);
    return {
      value: 3,
      face: function (k) { this.value = k; A = TARGET[k][0]; B = TARGET[k][1]; pose(A, B); },
      roll: function (k, done) {
        if (busy) return; busy = true; this.value = k;
        var tA = TARGET[k][0], tB = TARGET[k][1];
        // land on the target with 1–2 full turns forward on X and a different amount on Y, so it tumbles
        var eA = tA + 360 * Math.ceil((A + 360 - tA) / 360); if (Math.random() < .5) eA += 360;
        var eB = tB + 360 * Math.ceil((B + 180 - tB) / 360);
        if (reduce) { A = tA; B = tB; pose(A, B); busy = false; done && done(); return; }
        var a0 = A, b0 = B, OA = 7, OB = 9, T1 = 220, T2 = 1000, T3 = 460, lift = s * 0.06, hop = s * 0.22, t0 = performance.now();
        (function frame(now) {
          var t = now - t0, a, b, y;
          if (t < T1) {                                   // anticipation: lean back and lift
            var p = t / T1, e = 1 - Math.pow(1 - p, 3);
            a = a0 - 12 * e; b = b0 - 4 * e; y = -lift * e;
          } else if (t < T1 + T2) {                       // tumble: quick start, fluid middle, ease out past the target
            var p = (t - T1) / T2, e = momentum(p);
            a = a0 - 12 + (eA + OA - a0 + 12) * e; b = b0 - 4 + (eB + OB - b0 + 4) * e;
            y = -lift * (1 - p) - hop * Math.sin(Math.PI * Math.min(1, p * 1.08));
          } else if (t < T1 + T2 + T3) {                  // landing: soft bounce, rotation settles back from the overshoot
            var q = (t - T1 - T2) / T3, off = Math.exp(-4.2 * q) * Math.cos(5.4 * q);
            a = eA + OA * off; b = eB + OB * off;
            y = -s * 0.035 * Math.sin(Math.PI * Math.min(1, q * 1.6)) * (1 - q);
          } else {
            A = eA % 360; B = eB % 360; pose(A, B); busy = false; done && done(); return;
          }
          pose(a, b, y);
          requestAnimationFrame(frame);
        })(t0);
      }
    };
  }
  var dice = [].slice.call(doc.querySelectorAll('.bigdie')).map(function (el) { return Die(el); });
  window.__dice = dice;   // hero3d.js swaps in the pearl 3D die and keeps this API
  var cur = 0;

  // home: the die under the name bobs; click rolls it (same 3D roll as Projects) then opens Projects
  doc.querySelectorAll('.k-die').forEach(function (h) {
    var g = h.getAttribute('data-g');
    var el = h.parentElement.querySelector('.g' + g + '.sv') || h.querySelector('.sv');
    var die3 = el ? Die(el, LOOKS.home) : null, face = 3;
    if (el && !reduce) el.classList.add('bob');
    h.addEventListener('click', function (ev) {
      ev.preventDefault();
      var href = h.getAttribute('href');
      if (el) el.classList.remove('bob');
      var k; do { k = 1 + Math.floor(Math.random() * 6); } while (k === face);
      face = k;
      if (die3) die3.roll(k, function () { setTimeout(function () { location.href = href; }, 250); });
      else location.href = href;
    });
  });

  // home: the hero portraits can be picked up and moved around the first screen; they land with a small tilt,
  // and a double-click sends one back to its place in the Figma layout (desktop only; the texts over them are .pass)
  var drags = [].slice.call(doc.querySelectorAll('.drag'));
  function restack(el) {   // the last one moved sits on top (all stay under the link hit areas, z-index 20)
    drags.splice(drags.indexOf(el), 1); drags.push(el);
    drags.forEach(function (d, i) { d.style.zIndex = 10 + i; });
  }
  drags.forEach(function (el) {
    var home = [el.style.left, el.style.top];
    var band = el.parentElement.querySelector('.band');
    el.addEventListener('pointerdown', function (ev) {
      if (ev.button !== 0 || compact.matches) return;
      ev.preventDefault();
      var k = Math.min(1, root.clientWidth / 1440);   // same scale as fit()
      var sx = ev.clientX, sy = ev.clientY, l = el.offsetLeft, t = el.offsetTop, moved = false;
      var maxX = 1440 - el.offsetWidth, maxY = (band ? band.offsetHeight : 736) - el.offsetHeight;
      el.setPointerCapture(ev.pointerId);
      el.classList.add('dragging'); restack(el);
      function move(e) {
        var dx = (e.clientX - sx) / k, dy = (e.clientY - sy) / k;
        if (!moved && Math.abs(dx) + Math.abs(dy) < 3) return;
        moved = true;
        el.style.left = Math.max(0, Math.min(maxX, l + dx)) + 'px';
        el.style.top = Math.max(0, Math.min(maxY, t + dy)) + 'px';
      }
      function up() {
        el.removeEventListener('pointermove', move); el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up);
        el.classList.remove('dragging');
        if (moved) el.style.rotate = ((Math.random() < .5 ? -1 : 1) * (2 + Math.random() * 5)).toFixed(1) + 'deg';
      }
      el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    });
    el.addEventListener('dblclick', function () {
      el.style.left = home[0]; el.style.top = home[1]; el.style.rotate = '';
    });
  });

  /* ---------- Work page: filter by category, the die picks a random project ---------- */
  var NAMES = { 1: 'brand-identity', 2: 'campaign-marketing', 3: 'digital-interactive', 4: 'editorial-print' };
  var deskCards = [], slots = [], flowCards = [], flowRows = [];
  (function () {
    var byCard = {};
    doc.querySelectorAll('.main-stage [data-card]').forEach(function (el) {
      var c = +el.getAttribute('data-card'); (byCard[c] = byCard[c] || []).push(el);
      var g = /\bg(\d+)\b/.exec(el.className), hit = g && doc.querySelector('.main-stage .hit[data-g="' + g[1] + '"]');
      if (hit && byCard[c].indexOf(hit) < 0) byCard[c].push(hit);
    });
    Object.keys(byCard).sort(function (a, b) { return a - b; }).forEach(function (c) {
      var els = byCard[c];
      deskCards.push({ c: +c, els: els,
        x: Math.min.apply(null, els.map(function (e) { return e.offsetParent ? e.offsetLeft : Math.round(parseFloat(e.style.left) || 0); })),
        y: Math.min.apply(null, els.map(function (e) { return e.offsetParent ? e.offsetTop : Math.round(parseFloat(e.style.top) || 0); })) });
    });
    slots = deskCards.map(function (d) { return [d.x, d.y]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; });
    doc.querySelectorAll('.flow .fcard[data-card]').forEach(function (el) {
      flowCards.push(el);
      var row = el.parentElement, r = flowRows.filter(function (x) { return x.row === row; })[0];
      if (r) r.n++; else flowRows.push({ row: row, n: 1 });
    });
  })();
  var curCat = 0;
  function has(c, k) { return !k || ((window.CARD_CATS || [])[c] || []).indexOf(k) >= 0; }
  function arrange(k) {   // matching projects slide up into the first slots; the others fade out
    var order = deskCards.slice().sort(function (a, b) { return (has(b.c, k) - has(a.c, k)) || (a.c - b.c); });
    order.forEach(function (d, j) {
      var dx = slots[j][0] - d.x, dy = slots[j][1] - d.y, inn = has(d.c, k);
      d.els.forEach(function (e) { e.style.translate = dx || dy ? dx + 'px ' + dy + 'px' : ''; e.classList.toggle('out', !inn); });
    });
    var fo = flowCards.slice().sort(function (a, b) {
      var ca = +a.getAttribute('data-card'), cb = +b.getAttribute('data-card');
      return (has(cb, k) - has(ca, k)) || (ca - cb);
    });
    var i = 0;
    flowRows.forEach(function (r) { for (var n = 0; n < r.n; n++) r.row.appendChild(fo[i++]); });
    flowCards.forEach(function (el) { el.classList.toggle('out', !has(+el.getAttribute('data-card'), k)); });
  }
  function filter(k) {
    curCat = k;
    doc.querySelectorAll('[data-cat]').forEach(function (el) { el.classList.toggle('picked', +el.getAttribute('data-cat') === k); });
    // the thin underline sits under the active filter
    var ul = doc.querySelector('.main-stage [data-ul]'), lab = doc.querySelector('.main-stage .e.t[data-cat="' + k + '"]');
    if (ul && lab) { ul.style.left = lab.style.left; ul.style.width = (lab.querySelector('span') || lab).offsetWidth + 'px'; }
    var n = deskCards.filter(function (d) { return has(d.c, k); }).length || flowCards.filter(function (el) { return has(+el.getAttribute('data-card'), k); }).length;
    doc.querySelectorAll('[data-count]').forEach(function (el) { el.firstElementChild ? el.firstElementChild.textContent = n + ' projects' : el.textContent = n + ' projects'; });
    arrange(k);
    try { history.replaceState(null, '', k ? '#' + NAMES[k] : location.pathname); } catch (e) {}
  }
  var lastPick = -1;
  function pickProject() {
    var vis = deskCards.length ? deskCards.filter(function (d) { return has(d.c, curCat); }).map(function (d) { return d.c; })
      : flowCards.filter(function (el) { return has(+el.getAttribute('data-card'), curCat); }).map(function (el) { return +el.getAttribute('data-card'); });
    if (!vis.length) return;
    var c; do { c = vis[Math.floor(Math.random() * vis.length)]; } while (vis.length > 1 && c === lastPick);
    lastPick = c;
    var d3 = [].filter.call(doc.querySelectorAll('.workdie'), function (d) { return d.__roll && d.offsetParent; })[0];
    function reveal() {
      var mem = [].slice.call(doc.querySelectorAll('[data-card="' + c + '"]')).filter(function (e) { return e.offsetParent; });
      if (!mem.length) return;
      var top = Math.min.apply(null, mem.map(function (e) { return e.getBoundingClientRect().top; }));
      window.scrollTo({ top: top + scrollY - innerHeight * 0.22, behavior: reduce ? 'auto' : 'smooth' });
      doc.querySelectorAll('.pick').forEach(function (e) { e.classList.remove('pick'); });
      mem.forEach(function (e) { e.classList.add('pick'); });
      setTimeout(function () { mem.forEach(function (e) { e.classList.remove('pick'); }); }, 2600);
    }
    if (d3 && !reduce) d3.__roll(function () { setTimeout(reveal, 120); });
    else { doc.querySelectorAll('.workdie').forEach(function (d) { roll(d); }); setTimeout(reveal, reduce ? 0 : 900); }
  }

  /* ---------- Play: each piece opens an ivory gallery; the die mirrors the wall into a second composition ---------- */
  var mirrored = false;
  function rearrange() {
    mirrored = !mirrored;
    var wall = doc.querySelector('.m-play');
    if (wall) Array.from(wall.children).reverse().forEach(function (card) { wall.append(card); });
    doc.querySelectorAll('.main-stage [data-piece]').forEach(function (el) {
      var l = parseFloat(el.style.left), w = parseFloat(el.style.width);
      el.style.translate = mirrored ? (1440 - 2 * l - w) + 'px 0' : '';
    });
    doc.querySelectorAll('.main-stage .hit.k-piece').forEach(function (h) {
      var l = parseFloat(h.style.left), w = parseFloat(h.style.width);
      h.style.translate = mirrored ? (1440 - 2 * l - w) + 'px 0' : '';
    });
  }
  var pg = null, pgItem = null, pgI = 0, pgBack = null;
  function gallery(key, opener) {
    var G = (window.PLAY_GALS || {})[key]; if (!G || !G.imgs.length) return;
    pgBack = opener || doc.activeElement;
    if (!pg) {
      pg = doc.createElement('div'); pg.className = 'pg'; pg.setAttribute('role', 'dialog'); pg.setAttribute('aria-modal', 'true');
      pg.innerHTML = '<div class="pg-top"><div><p class="pg-t"></p><p class="pg-m"></p></div><div class="pg-act"><a class="pg-ext" target="_blank" rel="noopener">Explore the website <i class="ar ar-ext" aria-hidden="true"></i></a><button type="button" class="pg-x">Close <span aria-hidden="true">×</span></button></div></div>' +
        '<div class="pg-main"><button type="button" class="pg-prev" aria-label="Previous image"><i class="ar ar-l" aria-hidden="true"></i></button><figure><img class="pg-img" alt=""></figure><button type="button" class="pg-next" aria-label="Next image"><i class="ar ar-r" aria-hidden="true"></i></button></div>' +
        '<div class="pg-bot"><div><p class="pg-n"></p><p class="pg-cap"></p></div><div class="pg-th"></div></div>';
      doc.body.appendChild(pg);
      var start;
      var stage = pg.querySelector('.pg-main');
      stage.addEventListener('touchstart', function (event) {
        start = event.touches.length === 1 ? event.touches[0] : null;
      }, { passive: true });
      stage.addEventListener('touchend', function (event) {
        if (!start || !compact.matches) return;
        var end = event.changedTouches[0], dx = end.clientX - start.clientX;
        if (Math.abs(dx) > Math.max(44, Math.abs(end.clientY - start.clientY) * 1.5)) {
          show(pgI + (dx < 0 ? 1 : -1));
        }
        start = null;
      }, { passive: true });
      pg.querySelector('.pg-x').addEventListener('click', closeGal);
      pg.querySelector('.pg-prev').addEventListener('click', function () { show(pgI - 1); });
      pg.querySelector('.pg-next').addEventListener('click', function () { show(pgI + 1); });
      pg.addEventListener('click', function (e) { if (e.target === pg) closeGal(); });
      doc.addEventListener('keydown', function (e) {
        if (!pg.classList.contains('on')) return;
        if (e.key === 'Escape') closeGal(); else if (e.key === 'ArrowLeft') show(pgI - 1); else if (e.key === 'ArrowRight') show(pgI + 1);
      });
    }
    pgItem = G;
    pg.setAttribute('aria-label', G.title);
    pg.querySelector('.pg-t').textContent = G.title;
    pg.querySelector('.pg-m').textContent = G.meta;
    pg.querySelector('.pg-cap').textContent = G.cap || '';
    var ext = pg.querySelector('.pg-ext');
    if (G.link && LINKS[G.link]) { ext.href = LINKS[G.link]; ext.hidden = false; } else ext.hidden = true;
    var th = pg.querySelector('.pg-th'); th.innerHTML = '';
    G.imgs.forEach(function (src, i) {
      var b = doc.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', 'Image ' + (i + 1));
      b.innerHTML = '<img src="' + src + '" alt="" loading="lazy" decoding="async">'; b.addEventListener('click', function () { show(i); });
      th.appendChild(b);
    });
    var one = G.imgs.length < 2;
    pg.querySelector('.pg-prev').hidden = one; pg.querySelector('.pg-next').hidden = one;
    show(0);
    root.classList.add('pg-open'); pg.classList.add('on');
    pg.querySelector('.pg-x').focus();
    // the artwork grows from its place on the Play page into the gallery
    var src = doc.querySelector('.main-stage [data-piece="' + key + '"] img') || doc.querySelector('[data-piece="' + key + '"] img');
    var im = pg.querySelector('.pg-img');
    if (compact.matches && opener) src = opener.querySelector('img');
    if (src && !reduce && im.animate) {
      var fly = function () {
        var a = src.getBoundingClientRect(), b = im.getBoundingClientRect();
        if (!a.width || !b.width) return;
        im.classList.remove('in');
        im.animate([{ transformOrigin: '0 0', transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + (a.width / b.width) + ',' + (a.height / b.height) + ')', opacity: .6 },
                    { transformOrigin: '0 0', transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.25,.7,.2,1)' });
      };
      if (im.complete && im.naturalWidth) requestAnimationFrame(fly); else im.addEventListener('load', function f() { im.removeEventListener('load', f); fly(); });
    }
  }
  function show(i) {
    var n = pgItem.imgs.length; pgI = (i + n) % n;
    var im = pg.querySelector('.pg-img');
    var thumbs = pg.querySelector('.pg-th');
    var active = thumbs.children[pgI];
    if (compact.matches && active) thumbs.scrollLeft = active.offsetLeft - thumbs.offsetLeft - (thumbs.clientWidth - active.offsetWidth) / 2;
    im.classList.remove('in'); void im.offsetWidth;
    im.src = pgItem.imgs[pgI]; im.alt = pgItem.title + ', image ' + (pgI + 1) + ' of ' + n;
    im.classList.add('in');
    pg.querySelector('.pg-n').textContent = (pgI + 1) + ' / ' + n;
    pg.querySelectorAll('.pg-th button').forEach(function (b, j) { b.classList.toggle('cur', j === pgI); b.setAttribute('aria-current', j === pgI ? 'true' : 'false'); });
  }
  function closeGal() {
    pg.classList.remove('on'); root.classList.remove('pg-open');
    if (pgBack && pgBack.focus) pgBack.focus();
  }

  doc.querySelectorAll('[data-action]').forEach(function (b) {
    var a = b.getAttribute('data-action');
    b.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (a === 'roll') pickProject();
      else if (a === 'rearrange') {
        var p3 = [].filter.call(doc.querySelectorAll('.playdie'), function (d) { return d.__roll && d.offsetParent; })[0];
        if (p3 && !reduce) { p3.__roll(); setTimeout(rearrange, 500); }
        else { doc.querySelectorAll('.playdie').forEach(function (d) { roll(d); }); setTimeout(rearrange, reduce ? 0 : 350); }
      }
      else if (a.indexOf('gal:') === 0) gallery(a.slice(4), b);
      else if (a.indexOf('cat:') === 0) filter(+a.slice(4));
    });
  });
  if (doc.body.getAttribute('data-page') === 'projects.html') {
    doc.querySelectorAll(".m-fbtn").forEach(function (button) {
      var total = flowCards.filter(function (card) { return has(+card.dataset.card, +button.dataset.cat); }).length;
      button.querySelector("sup").textContent = String(total).padStart(2, "0");
      button.setAttribute("aria-label", button.querySelector(".m-fname").textContent + " " + total);
    });
    var hsh = location.hash.slice(1);
    for (var k in NAMES) if (NAMES[k] === hsh) filter(+k);
    if (!curCat) doc.querySelectorAll('[data-cat="0"]').forEach(function (el) { el.classList.add('picked'); });
  }

  /* ---------- real-time 3D (home room + Projects die): loaded after the page, the static image / CSS die show first ---------- */
  if (window.HERO3D && doc.querySelector('[data-hero3d], .bigdie, .workdie, .playdie')) {
    var go = function () {
      var s = doc.createElement('script'); s.src = window.HERO3D; s.async = true; doc.body.appendChild(s);
    };
    var later = function () { (window.requestIdleCallback || setTimeout)(go, { timeout: 1200 }); };
    if (doc.readyState === 'complete') later(); else window.addEventListener('load', later);
  }
})();

// Video scrubbers (Abi's Figma bars under the case-study videos): drag or click the track, click a chapter, Pause/Play, live time
(function () {
  var px = function (el, k) { return parseFloat(el.style[k]) || 0; };
  var fmt = function (t) { t = Math.max(0, Math.round(t || 0)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2); };
  [].forEach.call(document.querySelectorAll('[data-scrub]'), function (tr) {
    var vi = tr.getAttribute('data-scrub'), par = tr.parentElement;
    var root = tr.closest('.m-wrap') || tr.closest('.stage') || document;
    var box = root.querySelector('[data-vid="' + vi + '"]');
    var v = (box && box.querySelector('video')) || root.querySelectorAll('video[data-src]')[+vi];
    if (!v) return;
    var q = function (a) { return [].slice.call(par.querySelectorAll('[' + a + '="' + vi + '"]')); };
    var prog = q('data-sprog'), hand = q('data-shandle'), time = q('data-stime'), pause = q('data-spause'), chs = q('data-sch'), ticks = q('data-stick');
    var x0 = px(tr, 'left'), w = px(tr, 'width');
    var hw = hand[0] ? px(hand[0], 'width') : 0;
    var hit = document.createElement('div'); hit.className = 'scrub-hit';
    hit.style.cssText = 'left:' + x0 + 'px;top:' + (px(tr, 'top') - 14) + 'px;width:' + w + 'px;height:' + (px(tr, 'height') + 28) + 'px';
    hit.setAttribute('role', 'slider'); hit.setAttribute('aria-label', 'Video position'); hit.tabIndex = 0;
    par.appendChild(hit);
    var dragging = false;
    function frac() { return v.duration ? v.currentTime / v.duration : 0; }
    function draw() {
      var f = Math.min(1, Math.max(0, frac()));
      prog.forEach(function (p) { p.style.width = (f * w) + 'px'; });
      hand.forEach(function (h) { h.style.left = (x0 + f * w - hw / 2) + 'px'; });
      if (v.duration) time.forEach(function (t) { var s = t.querySelector('span:last-child') || t; s.textContent = fmt(v.currentTime) + ' / ' + fmt(v.duration); });
      var cur = -1; chs.forEach(function (c, i) { if (f + 1e-3 >= +c.getAttribute('data-f')) cur = i; });
      chs.forEach(function (c, i) { c.classList.toggle('sch-on', i === cur); });
      ticks.forEach(function (t) { t.classList.toggle('sch-on', f + 1e-3 >= +t.getAttribute('data-f')); });
      hit.setAttribute('aria-valuenow', Math.round(f * 100));
    }
    function seekTo(f) { if (!v.duration) return; v.currentTime = Math.min(v.duration - 0.05, Math.max(0, f * v.duration)); draw(); }
    function fx(ev) { var r = hit.getBoundingClientRect(); return (ev.clientX - r.left) / r.width; }
    hit.addEventListener('pointerdown', function (ev) { dragging = true; hit.setPointerCapture(ev.pointerId); hit.classList.add('drag'); seekTo(fx(ev)); ev.preventDefault(); });
    hit.addEventListener('pointermove', function (ev) { if (dragging) seekTo(fx(ev)); });
    var up = function () { dragging = false; hit.classList.remove('drag'); };
    hit.addEventListener('pointerup', up); hit.addEventListener('pointercancel', up);
    hit.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { seekTo(frac() + (ev.key === 'ArrowRight' ? 0.05 : -0.05)); ev.preventDefault(); }
    });
    chs.forEach(function (c) {
      c.classList.add('sch'); c.setAttribute('role', 'button'); c.tabIndex = 0;
      var go = function () { seekTo(+c.getAttribute('data-f') + 0.002); if (v.paused) v.play().catch(function () {}); };
      c.addEventListener('click', go); c.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') go(); });
    });
    pause.forEach(function (p) {
      p.classList.add('spause'); p.setAttribute('role', 'button'); p.tabIndex = 0;
      var lab = function () { var s = p.querySelector('span:last-child') || p; s.textContent = v.paused ? 'Play' : 'Pause'; };
      var go = function () { if (v.paused) { v.__user = 0; v.play().catch(function () {}); } else { v.__user = 1; v.pause(); } };
      p.addEventListener('click', go); p.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') go(); });
      v.addEventListener('play', lab); v.addEventListener('pause', lab);
    });
    v.addEventListener('timeupdate', draw); v.addEventListener('loadedmetadata', draw);
    (function loop() { if (!v.paused || dragging) draw(); requestAnimationFrame(loop); })();
  });
})();

// 2D dice wobble on hover (directly, or when hovering the link/button they belong to)
(function () {
  var wob = function (d) { if (d.classList.contains('wob')) return; d.classList.add('wob'); setTimeout(function () { d.classList.remove('wob'); }, 720); };
  [].forEach.call(document.querySelectorAll('.die2d'), function (d) {
    d.addEventListener('pointerenter', function () { wob(d); });
    var g = [].filter.call(d.classList, function (c) { return /^g\d+$/.test(c); })[0];
    if (g) [].forEach.call(document.querySelectorAll('.hit[data-g="' + g.slice(1) + '"]'), function (h) { h.addEventListener('pointerenter', function () { wob(d); }); });
  });
  [].forEach.call(document.querySelectorAll('.m-fdie'), function (d) { d.addEventListener('touchstart', function () { d.style.animation = 'none'; void d.offsetWidth; d.style.animation = ''; }, { passive: true }); });
})();

// one-line Bricolage headings: the browser sets them a little wider than Figma (font hinting/version), so tighten the
// tracking until the ink width matches Abi's design (keeps 'Things I make outside the brief.' clear of the Play die)
(function () {
  var fit = function () {
    [].forEach.call(document.querySelectorAll('.main-stage [data-iw]'), function (t) {
      var iw = +t.getAttribute('data-iw'); if (!iw || !t.textContent.trim()) return;
      t.style.letterSpacing = ''; t.style.whiteSpace = 'nowrap';
      var r = document.createRange(); r.selectNodeContents(t);
      var st = t.closest('.stage'), k = st ? st.getBoundingClientRect().width / 1440 : 1;
      var w = r.getBoundingClientRect().width / (k || 1), n = t.textContent.length;
      if (w > iw * 1.01 && n > 1) {
        var ls = parseFloat(getComputedStyle(t).letterSpacing) || 0;
        t.style.letterSpacing = (ls - (w - iw) / n) + 'px';
      }
    });
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit); else window.addEventListener('load', fit);
})();

// case-study progress bar: once it reaches the nav it is handed to a position:fixed copy (the stage is scaled with a
// transform, so nothing inside it can be fixed), so it sits still under the nav and only its fill moves
(function () {
  var bar = document.querySelector('.main-stage [data-csprog]'); if (!bar) return;
  var st = bar.closest('.stage');
  var top0 = parseFloat(bar.style.top) || 0, left0 = parseFloat(bar.style.left) || 0, w0 = parseFloat(bar.style.width) || 1344, h0 = parseFloat(bar.style.height) || 4;
  var fx = document.createElement('div'); fx.className = 'csprog-fix'; fx.setAttribute('aria-hidden', 'true'); fx.innerHTML = '<i></i>';
  document.body.appendChild(fx);
  var fills = [bar.querySelector('i'), fx.querySelector('i')], k = 1, stuck = null, queued = false;
  var place = function () {
    var r = st.getBoundingClientRect(); k = r.width / 1440 || 1;
    fx.style.left = (r.left + left0 * k) + 'px'; fx.style.width = (w0 * k) + 'px';
    fx.style.top = (80 * k) + 'px'; fx.style.height = Math.max(2, h0 * k) + 'px';   // Figma: 16 px under the 64 px nav
    fx.style.setProperty('--k', k);
  };
  var tick = function () {
    queued = false;
    var on = st.getBoundingClientRect().top + top0 * k < 80 * k + 0.5;   // the bar has scrolled up to its spot under the nav
    if (on !== stuck) { stuck = on; fx.classList.toggle('on', on); bar.style.visibility = on ? 'hidden' : ''; }
    var max = document.documentElement.scrollHeight - innerHeight;
    var pc = (max > 0 ? Math.min(100, Math.max(0, scrollY / max * 100)) : 0) + '%';
    fills[0].style.width = pc; fills[1].style.width = pc;
  };
  var req = function () { if (!queued) { queued = true; requestAnimationFrame(tick); } };
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', function () { place(); tick(); });
  place(); tick();
})();
