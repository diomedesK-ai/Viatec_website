// Behaviour for the healthcare page (components/care-site.tsx).
// Plain DOM code: it wires the tabs, the Back and Next buttons, the product screens and the contact links.
// It runs once for each time the page is put on screen. Everything it listens to is inside the page,
// so nothing is left behind when a visitor moves to another page of the site.
export function initCare(root) {
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  var $ = function (id) { return document.getElementById(id); };
  function each(list, fn) { Array.prototype.forEach.call(list, fn); }
  function indexOf(list, el) { return Array.prototype.indexOf.call(list, el); }
  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- one helper for every row of tabs: it marks the selected tab, the ones before it,
     and the one that comes next, which glows so that the next click is obvious ---------- */
  function tablist(bar, panels, onShow) {
    var tabs = bar.querySelectorAll('[role="tab"]'), at = 0;
    function show(i, focus) {
      at = i;
      each(tabs, function (b, k) {
        b.setAttribute('aria-selected', k === i ? 'true' : 'false');
        b.tabIndex = k === i ? 0 : -1;
        b.classList.toggle('done', k < i);
        b.classList.toggle('next', k === i + 1);
      });
      if (panels) each(panels, function (p, k) { p.classList.toggle('on', k === i); });
      bar.setAttribute('data-at', i);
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
    return { show: show, count: tabs.length, at: function () { return at; }, bar: bar };
  }
  var lists = {};

  /* ---------- four examples along the patient journey ---------- */
  var cases = root.querySelectorAll('.case'), stay = $('stay');
  lists.cases = tablist($('rail'), cases, function (i) {
    /* the first time the last example is opened, the note lights up phrase by phrase */
    if (cases[i].contains(stay) && stay.classList.contains('wait')) {
      requestAnimationFrame(function () { requestAnimationFrame(function () { stay.classList.remove('wait'); stay.classList.add('go'); }); });
    }
  });

  /* ---------- how it works: five steps, each with its own panel ---------- */
  lists.how = tablist($('howTabs'), root.querySelectorAll('.hw'));

  /* ---------- the Back and Next buttons inside a panel ---------- */
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-list]'), l = b && lists[b.getAttribute('data-list')];
    if (!l) return;
    l.show(+b.getAttribute('data-to'), true);
    if (l.bar.getBoundingClientRect().top < 130) l.bar.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
  });

  /* ---------- where it runs: a boundary is drawn around the data path when the platform runs inside
     the customer's environment; cloud and confidential compute show as a badge on the Graffs.io box ---------- */
  var MODES = {
    cloud: { name: 'Your environment', lead: 'Cloud.', text: 'A managed service, run for you by Graffs.io.' },
    box: { name: 'Your environment', lead: 'In a box.', text: 'The whole platform runs inside your own environment. Your data does not leave it.' },
    off: { name: 'Your environment', lead: 'Disconnected.', text: 'Inside your environment, with no connection to the outside. Your data does not leave it.' },
    cc: { name: 'Your environment', lead: 'Confidential compute.', text: 'Data stays protected while it is being processed.' },
    tre: { name: 'Trusted research environment', lead: 'Trusted research environment.', text: 'The platform runs inside a governed research setting.' }
  };
  var path = $('path'), say = $('runSay');
  tablist($('runTabs'), null, function (i, tab) {
    var mode = tab.getAttribute('data-mode'), m = MODES[mode];
    path.setAttribute('data-mode', mode);
    $('boundName').textContent = m.name;
    say.textContent = m.lead + ' ';
    var s = document.createElement('span'); s.textContent = m.text; say.appendChild(s);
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
}
