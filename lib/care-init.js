// Behaviour for the healthcare page (components/care-site.tsx).
// Plain DOM code: it wires the tabs, the Back and Next buttons, the map of where the platform runs, the brief,
// the product screens and the contact links. It runs once for each time the page is put on screen.
// Everything it listens to is inside the page, and it hands back one function that undoes the only thing
// it changes outside the page (the scroll lock while the brief is open).
export function initCare(root) {
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  var $ = function (id) { return document.getElementById(id); };
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function indexOf(list, el) { return Array.prototype.indexOf.call(list, el); }
  function frames(fn) { requestAnimationFrame(function () { requestAnimationFrame(fn); }); }
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- one helper for every row of tabs. The selected tab is one dark capsule that slides from tab
     to tab. The tab that comes next is not highlighted: a row of lit arrows runs from the capsule to it ---------- */
  function tablist(bar, panels, onShow) {
    var tabs = bar.querySelectorAll('[role="tab"]'), at = 0, host = bar.closest('.railwrap') || bar, thumb = null;
    if (bar.classList.contains('seg')) {
      thumb = document.createElement('span'); thumb.className = 'thumb'; thumb.setAttribute('aria-hidden', 'true');
      bar.appendChild(thumb);
    }
    function place() {
      if (!thumb || !tabs[at].offsetWidth) return;
      thumb.style.setProperty('--x', tabs[at].offsetLeft + 'px');
      thumb.style.setProperty('--w', tabs[at].offsetWidth + 'px');
      bar.classList.add('live');
    }
    /* after a change of size the capsule is put back where it belongs without gliding there */
    function settle() { bar.classList.remove('moving'); place(); frames(function () { bar.classList.add('moving'); }); }
    function show(i, focus) {
      at = i;
      each(tabs, function (b, k) {
        b.setAttribute('aria-selected', k === i ? 'true' : 'false');
        b.tabIndex = k === i ? 0 : -1;
        b.classList.toggle('done', k < i);
        b.classList.toggle('next', k === i + 1);
      });
      if (panels) each(panels, function (p, k) { p.classList.toggle('on', k === i); });
      host.style.setProperty('--at', i);
      if (i === tabs.length - 1) host.setAttribute('data-last', ''); else host.removeAttribute('data-last');
      place();
      /* a row of tabs that scrolls sideways on a phone keeps the selected tab, and the next one, in view */
      if (bar.scrollWidth > bar.clientWidth + 1) {
        var left = tabs[i].offsetLeft - (bar.clientWidth - tabs[i].offsetWidth) / 2;
        if (bar.scrollTo) bar.scrollTo({ left: left, behavior: still ? 'auto' : 'smooth' }); else bar.scrollLeft = left;
      }
      if (onShow) onShow(i, tabs[i]);
      if (focus) tabs[i].focus({ preventScroll: true });
    }
    bar.addEventListener('click', function (e) {
      var b = e.target.closest('[role="tab"]');
      if (b && bar.contains(b)) show(indexOf(tabs, b));
    });
    bar.addEventListener('keydown', function (e) {
      var k = indexOf(tabs, document.activeElement), to = -1;
      if (k < 0) return;
      if (e.key === 'ArrowRight') to = (k + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') to = (k + tabs.length - 1) % tabs.length;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = tabs.length - 1;
      if (to < 0) return;
      e.preventDefault(); show(to); tabs[to].focus();
    });
    show(0);
    if (thumb) {
      frames(function () { bar.classList.add('moving'); });
      if ('ResizeObserver' in window) { var ro = new ResizeObserver(settle); ro.observe(bar); each(tabs, function (t) { ro.observe(t); }); }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(settle);
    }
    return { show: show, place: settle, count: tabs.length, at: function () { return at; }, bar: bar, host: host };
  }
  var lists = {};

  /* ---------- four examples along the patient journey ---------- */
  var cases = root.querySelectorAll('.case'), stay = $('stay');
  lists.cases = tablist($('rail'), cases, function (i) {
    /* the first time the last example is opened, the note lights up phrase by phrase */
    if (cases[i].contains(stay) && stay.classList.contains('wait')) {
      frames(function () { stay.classList.remove('wait'); stay.classList.add('go'); });
    }
  });

  /* ---------- how it works: five steps, each with its own panel ---------- */
  lists.how = tablist($('howTabs'), root.querySelectorAll('.hw'));

  /* ---------- the model: three care-team notes, read without it and with it ---------- */
  lists.vs = tablist($('vsTabs'), root.querySelectorAll('.vs'));

  /* ---------- the brief: opened from a worklist row, filled from that row, always with the same fields ---------- */
  var dlg = $('brief'), doc = document.documentElement, held = null;
  var briefTabs = tablist($('briefTabs'), root.querySelectorAll('.bf'));
  /* the page behind does not scroll while the brief is open, and does not shift sideways either */
  function hold(on) {
    if (on && !held) {
      held = [doc.style.overflow, doc.style.scrollbarGutter];
      /* where the scrollbar takes up room, that room is kept, so nothing moves when the scrollbar goes */
      if (window.innerWidth > doc.clientWidth) doc.style.scrollbarGutter = 'stable';
      doc.style.overflow = 'hidden';
    }
    else if (!on && held) { doc.style.overflow = held[0]; doc.style.scrollbarGutter = held[1]; held = null; }
  }
  function draft() {
    $('bfMark').className = 'mark'; $('bfMark').textContent = 'Draft';
    $('bfState').textContent = 'A person approves before it is sent.';
    $('bfApprove').disabled = false;
  }
  function openBrief(b) {
    var row = b.closest('.r') || b.closest('.reach'), tier = row.querySelector('.tier'), t = $('bfTier');
    $('bfId').textContent = row.querySelector('code').textContent;
    $('bfSpec').textContent = row.querySelector('small').textContent;
    t.textContent = tier.textContent; t.className = tier.className;
    $('bfWhy').textContent = b.getAttribute('data-why');
    $('bfMsg').textContent = b.getAttribute('data-msg');
    $('bfContent').textContent = b.getAttribute('data-content');
    $('bfChannel').textContent = b.getAttribute('data-channel');
    draft();
    briefTabs.show(0);
    if (dlg.showModal) { dlg.showModal(); hold(true); } else dlg.setAttribute('open', '');
    dlg.scrollTop = 0;
    briefTabs.place();
  }
  function shut() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  dlg.addEventListener('close', function () { hold(false); });
  /* a click on the dimmed page around the brief closes it */
  dlg.addEventListener('click', function (e) {
    if (e.target !== dlg) return;
    var r = dlg.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) shut();
  });
  $('briefClose').addEventListener('click', shut);
  $('bfDone').addEventListener('click', shut);
  $('bfApprove').addEventListener('click', function () {
    $('bfMark').className = 'mark ok'; $('bfMark').textContent = 'Approved';
    $('bfState').textContent = 'Approved by a person. In the product, this is where it is sent.';
    this.disabled = true;
    $('bfDone').focus();
  });

  /* ---------- the alert in step 4: its two buttons work, and the line under them says what happened ---------- */
  var alertB = $('alertB'), alertSay = $('alertSay');
  var SAID = {
    none: ['Nothing is sent or done', ' until a person approves it.'],
    ok: ['Approved by a person.', ' In the product, this is where the case manager is told to call the office.'],
    hold: ['Held.', ' Nothing is sent or done.']
  };
  alertB.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var on = b.getAttribute('aria-pressed') !== 'true', said = SAID[on ? b.getAttribute('data-alert') : 'none'], lead = document.createElement('b');
    each(alertB.querySelectorAll('button'), function (x) { x.setAttribute('aria-pressed', x === b && on ? 'true' : 'false'); });
    lead.textContent = said[0];
    alertSay.textContent = ''; alertSay.appendChild(lead); alertSay.appendChild(document.createTextNode(said[1]));
  });

  /* ---------- clicks anywhere on the page: the Back and Next buttons inside a panel, the Next pill on the
     journey line, and anything that opens a brief ---------- */
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-list]'), l = b && lists[b.getAttribute('data-list')];
    if (l) {
      var hop = b.hasAttribute('data-step'), to = hop ? l.at() + (+b.getAttribute('data-step')) : +b.getAttribute('data-to');
      to = Math.max(0, Math.min(l.count - 1, to));
      /* the pill stays under the pointer's reach while it moves along the line, so it keeps the focus until the last stage */
      l.show(to, !hop || to === l.count - 1);
      if (l.host.getBoundingClientRect().top < 130) l.host.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    b = e.target.closest('[data-brief]');
    if (b) openBrief(b);
  });

  /* ---------- where it runs: one picture with two places, the cloud and your environment. The Graffs.io box
     sits in one of them and glides to the other when the option changes ---------- */
  var MODES = {
    cloud: { at: 'cloud', tag: 'Managed cloud', env: 'Your environment', lead: 'Cloud.', text: 'A managed service, run for you by Graffs.io, on Azure, AWS, Google Cloud or a private cloud.' },
    box: { at: 'env', tag: 'In a box', env: 'Your environment', mid: 'Your data stays in your environment', lead: 'In a box.', text: 'The whole platform runs inside your own environment. Your data does not leave it.' },
    off: { at: 'env', tag: 'Disconnected', env: 'Your environment', mid: 'No outside connection', lead: 'Disconnected.', text: 'Inside your environment, with no connection to the outside. Your data does not leave it.' },
    cc: { at: 'cloud', tag: 'Confidential compute', env: 'Your environment', lead: 'Confidential compute.', text: 'Data stays protected while it is being processed.' },
    tre: { at: 'env', tag: 'In the research environment', env: 'Trusted research environment', mid: 'A governed research setting', lead: 'Trusted research environment.', text: 'The platform runs inside a governed research setting.' }
  };
  var map = $('map'), say = $('runSay'), gbox = $('gbox'), drawn = false;
  function apply(mode) {
    var m = MODES[mode], s = document.createElement('span');
    map.setAttribute('data-mode', mode);
    map.setAttribute('data-at', m.at);
    $('boxTag').textContent = m.tag;
    $('envName').textContent = m.env;
    if (m.mid) $('midText').textContent = m.mid;
    say.textContent = m.lead + ' ';
    s.textContent = m.text; say.appendChild(s);
  }
  var runTabs = tablist($('runTabs'), null, function (i, tab) {
    var mode = tab.getAttribute('data-mode'), from = gbox.getBoundingClientRect();
    apply(mode);
    if (!drawn) { drawn = true; return; }
    var to = gbox.getBoundingClientRect(), dx = from.left - to.left, dy = from.top - to.top;
    if (still || !gbox.animate || (Math.abs(dx) < 1 && Math.abs(dy) < 1)) return;
    gbox.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }],
      { duration: 640, easing: 'cubic-bezier(.3,.85,.25,1)' });
  });
  /* the empty place in the picture can be clicked too: it selects the matching option */
  map.addEventListener('click', function (e) {
    var b = e.target.closest('[data-go]');
    if (!b) return;
    var tab = runTabs.bar.querySelector('[data-mode="' + b.getAttribute('data-go') + '"]');
    runTabs.show(indexOf(runTabs.bar.querySelectorAll('[role="tab"]'), tab), true);
  });

  /* ---------- the product: four real screens ---------- */
  var SHOTS = [
    { k: 'Ask', src: '/care/shot-chat.webp', h: 1277, alt: 'Product screen: a chat question about approvals, with a column chart of open cases by care team beside it.',
      cap: 'Ask in plain language. The answer comes with a chart you can change, question and add to a dashboard.' },
    { k: 'Save', src: '/care/shot-dashboards.webp', h: 1277, alt: 'Product screen: a list of six dashboards, each with a headline number and a small chart.',
      cap: 'Saved answers in one place, for each person and each team.' },
    { k: 'Track', src: '/care/shot-dashboard.webp', h: 1257, alt: 'Product screen: a care team performance dashboard with four headline numbers and five charts.',
      cap: 'Care team performance: new cases, approval rate, days to first shipment, and approval rate by payer and month.' },
    { k: 'Present', src: '/care/shot-stories.webp', h: 1257, alt: 'Product screen: outcomes selected on the left, and a six-slide outline on the right.',
      cap: 'Pick the outcomes that matter, get an outline, and open it as slides in your own template.' }
  ];
  var shots = tablist($('shotTabs'), null, function (i) {
    var x = SHOTS[i], img = $('shotImg'), last = i === SHOTS.length - 1;
    if (img.getAttribute('src') !== x.src) {
      img.setAttribute('height', x.h); img.setAttribute('alt', x.alt); img.setAttribute('src', x.src);
      img.classList.remove('swap'); void img.offsetWidth; img.classList.add('swap');
    }
    $('shotCap').textContent = x.cap;
    $('shotNextText').textContent = last ? 'Back to ' + SHOTS[0].k : 'Next: ' + SHOTS[i + 1].k;
  });
  /* the picture and the button on it both move to the next screen */
  $('shotFrame').addEventListener('click', function () { shots.show((shots.at() + 1) % shots.count); });
  setTimeout(function () { SHOTS.slice(1).forEach(function (x) { var im = new Image(); im.src = x.src; }); }, 1500);

  /* ---------- contact: on a phone or a Mac, "Contact us" opens the messaging app ---------- */
  if (/iPhone|iPad|iPod|Macintosh|Android/.test(navigator.userAgent)) {
    each(root.querySelectorAll('[data-message]'), function (a) { a.setAttribute('href', 'sms:+16177759355'); });
  }

  /* ---------- the number is not printed on the page; this copies it for a visitor with no messaging app ---------- */
  var copy = $('copyNum');
  if (copy) copy.addEventListener('click', function () {
    var num = '+1 617 775 9355';
    function done(ok) {
      copy.textContent = ok ? 'number copied' : 'copying is blocked here, use Call us';
      setTimeout(function () { copy.textContent = 'copy our number'; }, 2600);
    }
    function old() {
      var t = document.createElement('textarea'), ok = false;
      t.value = num; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select();
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(t); done(ok);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(num).then(function () { done(true); }, old);
    else old();
  });

  /* ---------- mark the section in view in the navigation ---------- */
  if ('IntersectionObserver' in window) {
    var links = {};
    each(root.querySelectorAll('.subnav a:not(.btn)'), function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === en.target.id); }); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    each(root.querySelectorAll('section'), function (s) { io.observe(s); });
  }

  /* ---------- inside the website: the section bar appears once the opening screen has scrolled away ---------- */
  var bar = root.querySelector('.subnav'), lead = root.querySelector('.hero .cta');
  if (bar && lead && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      es.forEach(function (en) { bar.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.top < 80); });
    }, { rootMargin: '-64px 0px 0px 0px' }).observe(lead);
  } else if (bar) { bar.classList.add('show'); }

  /* ---------- links to a section glide there, without changing how the rest of the site scrolls ---------- */
  root.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    var id = a && a.getAttribute('href').slice(1), to = id && document.getElementById(id);
    if (!to) return;
    e.preventDefault();
    to.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    to.setAttribute('tabindex', '-1');
    to.focus({ preventScroll: true });
    window.history.replaceState(null, '', '#' + id);
  });

  /* ---------- a link straight to a section: line it up again once the page has its final layout ---------- */
  if (window.location.hash.length > 1) {
    var at = document.getElementById(window.location.hash.slice(1));
    if (at && root.contains(at)) at.scrollIntoView({ block: 'start' });
  }

  return function () { hold(false); };
}
