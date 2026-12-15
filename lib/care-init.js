// Behaviour for one page of the site (components/site).
// Plain DOM code: it wires whatever the page carries, among the tabs, the Back and Next buttons, the map of where the
// platform runs, the brief, the agents in action, the product screens, the figures of a paper and the contact links.
// It runs once for each time a page is put on screen. Everything it listens to is inside the page, apart from one
// scroll listener that removes itself, and it hands back one function that undoes the only thing it changes
// outside the page (the scroll lock while the brief is open) and stops any run of agents that is still playing.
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
    /* a row that runs from top to bottom also answers to the up and down arrows */
    var down = bar.getAttribute('aria-orientation') === 'vertical';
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
      if (e.key === 'ArrowRight' || (down && e.key === 'ArrowDown')) to = (k + 1) % tabs.length;
      else if (e.key === 'ArrowLeft' || (down && e.key === 'ArrowUp')) to = (k + tabs.length - 1) % tabs.length;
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
  /* each page carries only some of these pieces, so each piece is set up only where it is found */
  var lists = {};
  /* set further down, where the agents are wired: the three notes tell the drawer under them which one is showing */
  var onNote = null;

  /* ---------- four examples along the patient journey ---------- */
  if ($('rail')) {
    var cases = root.querySelectorAll('.case'), stay = $('stay');
    lists.cases = tablist($('rail'), cases, function (i) {
      /* the first time the last example is opened, the note lights up phrase by phrase */
      if (stay && cases[i].contains(stay) && stay.classList.contains('wait')) {
        frames(function () { stay.classList.remove('wait'); stay.classList.add('go'); });
      }
    });
  }

  /* ---------- how it works: five steps, each with its own panel ---------- */
  if ($('howTabs')) lists.how = tablist($('howTabs'), root.querySelectorAll('.hw'));

  /* ---------- the model: three care-team notes, read without it and with it ---------- */
  if ($('vsTabs')) lists.vs = tablist($('vsTabs'), root.querySelectorAll('.vs'), function (i) { if (onNote) onNote(i); });

  /* ---------- figures inside a paper: a row of tabs marked data-tabs switches the panels of its own figure,
     and the figure is told which one is showing ---------- */
  each(root.querySelectorAll('.seg[data-tabs]'), function (bar) {
    var fig = bar.closest('[data-tabhost]');
    tablist(bar, fig.querySelectorAll('[data-panel]'), function (i) { fig.setAttribute('data-at', i); });
  });

  /* ---------- scenarios: a row of tabs shows the scenarios of one team ---------- */
  var teams = $('scnTabs');
  if (teams) {
    var tiles = root.querySelectorAll('#scn article');
    tablist(teams, null, function (i) {
      var team = teams.querySelectorAll('[role="tab"]')[i].getAttribute('data-team'), n = 0;
      each(tiles, function (t) { var show = !team || (' ' + t.getAttribute('data-team') + ' ').indexOf(' ' + team + ' ') > -1; t.hidden = !show; if (show) n++; });
      $('scnN').textContent = n + (n === 1 ? ' scenario' : ' scenarios');
    });
  }

  /* ---------- on a solution page the fourth example stands alone: it plays when it comes into view ---------- */
  var lone = $('stay');
  if (lone && !$('rail') && lone.classList.contains('wait')) {
    var play = function () { lone.classList.remove('wait'); lone.classList.add('go'); };
    if ('IntersectionObserver' in window) {
      var seen = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { seen.disconnect(); play(); } }, { threshold: 0.4 });
      seen.observe(lone);
    } else play();
  }

  /* ---------- one line of a note as a record: selecting a fact lights the words it comes from ---------- */
  var xf = $('xf');
  if (xf) {
    var words = xf.querySelectorAll('.xf-note [data-f]'), facts = xf.querySelectorAll('.xf-list button');
    var pick = function (f) {
      each(facts, function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-f') === f ? 'true' : 'false'); });
      each(words, function (w) { w.classList.toggle('hot', (' ' + w.getAttribute('data-f') + ' ').indexOf(' ' + f + ' ') > -1); });
    };
    xf.addEventListener('click', function (e) {
      var b = e.target.closest('[data-f]');
      if (b && xf.contains(b)) pick(b.getAttribute('data-f').split(' ')[0]);
    });
    pick('9');
  }

  /* ---------- what a count becomes: under 11 nothing is shown, from 11 up a tier and never the number ---------- */
  var range = $('cntRange');
  if (range) {
    var TIERS = [[40, 'Strong', 's'], [20, 'Possible', 'p'], [11, 'Weak', 'w']];
    var count = function () {
      var n = +range.value, t = null, out = $('cntOut');
      TIERS.forEach(function (x) { if (!t && n >= x[0]) t = x; });
      $('cnt').setAttribute('data-state', t ? t[2] : 'masked');
      $('cntN').textContent = n;
      $('cntIn').textContent = n === 1 ? '1 patient, as a token' : n + ' patients, as tokens';
      out.textContent = t ? t[1] : 'Nothing';
      out.className = 'tier ' + (t ? t[2] : 'none');
      $('cntWhy').textContent = t ? 'A tier. The count itself is never shown.' : 'Counts under 11 are never shown.';
    };
    range.addEventListener('input', count);
    count();
  }

  /* ---------- the glossary: a filter over the terms, and a path whose steps lead to their terms ---------- */
  var find = $('glFind');
  if (find) {
    var terms = root.querySelectorAll('.terms > div'), groups = root.querySelectorAll('.gl-group');
    var sift = function () {
      var q = find.value.trim().toLowerCase(), n = 0;
      each(terms, function (t) { var hit = !q || t.textContent.toLowerCase().indexOf(q) > -1; t.hidden = !hit; if (hit) n++; });
      each(groups, function (g) { g.hidden = !g.querySelector('.terms > div:not([hidden])'); });
      $('glN').textContent = q ? (n === 1 ? '1 term' : n + ' terms') + ' of ' + terms.length : terms.length + ' terms';
      $('glNone').hidden = n > 0;
    };
    find.addEventListener('input', sift);
    $('gl').addEventListener('click', function (e) {
      var a = e.target.closest('.gl-path a'), to = a && $(a.getAttribute('href').slice(1));
      if (!to) return;
      /* the term is shown again if the filter had hidden it, and marked so that the eye finds it */
      if (find.value) { find.value = ''; sift(); }
      each(terms, function (t) { t.classList.toggle('hit', t === to); });
    });
  }

  /* ---------- a paper's contents rail marks the part that is being read ---------- */
  var toc = $('toc');
  if (toc) {
    var links = toc.querySelectorAll('a'), heads = [];
    each(links, function (a) { heads.push($(a.getAttribute('href').slice(1))); });
    var spy = function () {
      /* once the page is gone, this stops listening */
      if (!toc.isConnected) { window.removeEventListener('scroll', spy); return; }
      var at = 0;
      heads.forEach(function (h, i) { if (h && h.getBoundingClientRect().top < 150) at = i; });
      each(links, function (a, i) { a.classList.toggle('on', i === at); });
    };
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }

  /* ---------- the brief: opened from a worklist row, filled from that row, always with the same fields ---------- */
  var dlg = $('brief'), doc = document.documentElement, held = null, openBrief = null;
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
  if (dlg) {
    var briefTabs = tablist($('briefTabs'), root.querySelectorAll('.bf'));
    var shut = function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); };
    openBrief = function (b) {
      var row = b.closest('.r') || b.closest('.reach'), tier = row.querySelector('.tier'), t = $('bfTier');
      $('bfId').textContent = row.querySelector('code').textContent;
      $('bfSpec').textContent = row.querySelector('small').textContent;
      t.textContent = tier.textContent; t.className = tier.className;
      $('bfWhy').textContent = b.getAttribute('data-why');
      $('bfMsg').textContent = b.getAttribute('data-msg');
      $('bfContent').textContent = b.getAttribute('data-content');
      $('bfChannel').textContent = b.getAttribute('data-channel');
      $('bfMark').className = 'mark'; $('bfMark').textContent = 'Draft';
      $('bfState').textContent = 'A person approves before it is sent.';
      $('bfApprove').disabled = false;
      briefTabs.show(0);
      if (dlg.showModal) { dlg.showModal(); hold(true); } else dlg.setAttribute('open', '');
      dlg.scrollTop = 0;
      briefTabs.place();
    };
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
  }

  /* ---------- the alert in step 4: its two buttons work, and the line under them says what happened ---------- */
  var alertB = $('alertB'), alertSay = $('alertSay');
  if (alertB && alertSay) {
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
  }

  /* ---------- our agents in action. A drawer inside a scenario shows four views, one at a time: the outcome, the
     agents, a run, and privacy and validation. It may hold several runs, of which one shows. A run is a row of tabs:
     the agents in the order they work, and a person at the end. Selecting a tab shows that agent's turn and brings
     the outcome to where it stood by then; playing a run walks along the row ---------- */
  var boxes = root.querySelectorAll('[data-agbox]'), agx = {}, runs = {};
  if (boxes.length) {
    var TURN = 6000, RUN = 2, WAIT = 'One item is waiting for review.';
    /* a run plays only while it can be seen */
    var watch = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
      es.forEach(function (e) { var r = runs[e.target.getAttribute('data-win')]; if (r) r.seen(e.isIntersecting); });
    }, { threshold: 0.15 }) : null;

    each(root.querySelectorAll('[data-agrun]'), function (el) {
      /* the same outcome is shown twice: on its own, as the first view, and beside the agents in the run */
      var res = root.querySelector('[data-agres="' + el.id + '"]'), both = res ? [el, res] : [el],
        win = el.querySelector('.agx-win'), rail = el.querySelector('.agx-rail'), panels = el.querySelectorAll('.agx-turn'),
        parts = el.querySelectorAll('[data-at]'), segs = el.querySelectorAll('.agx-prog i'), nowText = el.querySelector('[data-agx-now]'),
        playB = el.querySelector('[data-agx="play"]'), backB = el.querySelector('[data-agx="back"]'), nextB = el.querySelector('[data-agx="next"]'),
        okWord = el.querySelector('.agx-gate').getAttribute('data-ok'),
        tabs = rail.querySelectorAll('[role="tab"]'), choices = [], last = panels.length - 1, at = 0, playing = false, auto = false, armed = false, away = false, vis = !watch,
        said = false, pick = -1, t = 0, prev = 0, raf = 0;
      function all(sel, fn) { both.forEach(function (x) { each(x.querySelectorAll(sel), fn); }); }
      /* a stop is an agent's turn, a line that work is handed across, or the person. Each says how many agents have
         finished by then: that is how much of the outcome shows */
      function done(i) { return +tabs[i].getAttribute('data-done'); }
      each(panels[last].querySelectorAll('[data-agx="pick"]'), function (b) { choices.push(b.getAttribute('data-said')); });
      if (still) win.classList.add('still');

      function paint() {
        var st = playing ? 'on' : at === last ? 'done' : 'off';
        playB.setAttribute('data-state', st);
        playB.lastChild.textContent = st === 'on' ? 'Pause' : st === 'done' ? 'Play again' : 'Play';
        win.classList.toggle('playing', playing);
      }
      function status() {
        nowText.textContent = at < last ? tabs[at].getAttribute('data-say')
          : said ? okWord + ' by a person' : pick < 0 && choices.length ? 'Waiting for a person: one item to review' : 'Waiting for a person';
      }
      /* the person's part. The item marked for review is settled first. Then the draft can be approved, and in a
         run only once the row has reached the person. Both views of the outcome show where things stand */
      function decide() {
        var open = pick < 0 && choices.length > 0;
        all('[data-agx-rev]', function (m) { m.textContent = pick < 0 ? 'For review' : choices[pick]; m.classList.toggle('done', pick >= 0); });
        all('[data-agx="pick"]', function (b) { b.setAttribute('aria-pressed', +b.getAttribute('data-pick') === pick ? 'true' : 'false'); b.disabled = said; });
        all('[data-agx-draft]', function (d) { d.className = said ? 'mark ok' : 'mark'; d.textContent = said ? okWord : 'Draft'; });
        all('.agx-gate', function (g) {
          g.firstChild.textContent = said ? g.getAttribute('data-done') : open ? WAIT : g.getAttribute('data-say');
          g.classList.toggle('said', said);
          g.querySelector('[data-agx="ok"]').disabled = said || open || (el.contains(g) && at !== last);
        });
        status();
      }
      /* what the outcome holds once the agent at i has done its part. What that agent adds is ringed, and arrives
         late, as it hands on; what the agents after it will add stays faint */
      function draw(i) {
        var n = done(i), kind = tabs[i].getAttribute('data-kind');
        each(parts, function (p) {
          var k = +p.getAttribute('data-at'), now = kind !== 'wall' && k === n;
          p.classList.toggle('late', now && kind === 'agent' && !p.classList.contains('in'));
          p.classList.toggle('in', k <= n);
          p.classList.toggle('now', now);
        });
        each(segs, function (s, k) { s.classList.toggle('done', k < i); s.classList.toggle('now', k === i); });
        win.style.setProperty('--p', i === last ? 1 : 0);
        backB.disabled = i === 0; nextB.disabled = i === last;
        decide();
      }
      function stop() {
        playing = false; prev = 0;
        if (raf) { cancelAnimationFrame(raf); raf = 0; }
        paint();
      }
      function halt() { armed = away = false; stop(); }
      function go(i) { auto = true; list.show(i); auto = false; }
      function tick(ts) {
        raf = 0;
        if (!playing) return;
        /* once the page is gone, this stops */
        if (!el.isConnected) { playing = false; return; }
        if (prev) t += Math.min(ts - prev, 120);
        prev = ts;
        if (t >= TURN) { go(at + 1); if (at >= last) { stop(); return; } }
        else win.style.setProperty('--p', (t / TURN).toFixed(3));
        raf = requestAnimationFrame(tick);
      }
      function play() {
        if (still) return;
        if (at >= last) { start(); return; }
        playing = true; prev = 0; paint();
        if (!raf) raf = requestAnimationFrame(tick);
      }
      /* back to a draft that nobody has looked at yet */
      function reset() { halt(); said = false; pick = -1; decide(); }
      /* from the top: the first agent's turn is drawn again, and the row plays once it is in view */
      function start() {
        stop();
        said = false; pick = -1;
        win.classList.add('reset');
        each(parts, function (p) { p.classList.remove('in', 'now', 'late'); });
        each(panels, function (p) { p.classList.remove('on'); });
        void win.offsetWidth;
        win.classList.remove('reset');
        go(0);
        armed = away = false;
        if (still) return;
        if (vis) play(); else armed = true;
      }
      var list = tablist(rail, panels, function (i) {
        at = i; t = 0;
        draw(i);
        /* a tab chosen by hand stops the row where it is */
        if (!auto) halt(); else paint();
      });
      runs[el.id] = {
        start: start, halt: halt, reset: reset,
        cmd: function (a) {
          if (a === 'play') { if (playing) halt(); else play(); }
          else { halt(); go(Math.max(0, Math.min(last, at + (a === 'next' ? 1 : -1)))); }
        },
        /* the two things a person can do with the item marked for review; choosing the same one again takes it back */
        choose: function (k) { if (said) return; pick = pick === k ? -1 : k; decide(); },
        approve: function () { said = true; decide(); },
        seen: function (v) {
          vis = v;
          if (v && (armed || away)) { armed = away = false; play(); }
          else if (!v && playing) { stop(); away = true; }
        }
      };
      win.setAttribute('data-win', el.id);
      if (watch) watch.observe(win);
    });

    each(boxes, function (box) {
      var mine = box.querySelectorAll('[data-agrun]'), views = box.querySelectorAll('[data-agres]'), cur = mine[0],
        grid = box.parentNode.classList.contains('scn') ? box.parentNode : null,
        whoText = box.querySelector('[data-agx-who]'), whoBack = box.querySelector('[data-agx="who-back"]'), whoNext = box.querySelector('[data-agx="who-next"]'),
        stage = 0, stages, cast;
      function isOpen() { return box.classList.contains('open'); }
      /* the buttons that open this drawer say whether it is open, and a tile whose run is showing is outlined */
      function sync() {
        each(root.querySelectorAll('[data-agents="' + box.id + '"]'), function (b) {
          var want = b.getAttribute('data-run'), on = isOpen() && (!want || want === cur.id), tile = grid && b.closest('article');
          b.setAttribute('aria-expanded', on ? 'true' : 'false');
          if (tile) tile.classList.toggle('agx-on', on);
        });
      }
      /* under a row of tiles the drawer sits right below the row of the tile it belongs to, however many tiles a row holds */
      function place() {
        if (!grid) return;
        var tiles = grid.querySelectorAll(':scope > article'), cols = getComputedStyle(grid).gridTemplateColumns.split(' ').length, k = tiles.length - 1;
        each(tiles, function (tile, i) { tile.style.order = i * 2; if (tile.querySelector('[data-run="' + cur.id + '"]')) k = i; });
        box.style.order = Math.min(tiles.length - 1, Math.floor(k / cols) * cols + cols - 1) * 2 + 1;
      }
      function pick(run) {
        if (run && run !== cur) { runs[cur.id].halt(); cur = run; }
        each(mine, function (r) { r.classList.toggle('on', r === cur); });
        each(views, function (v) { v.classList.toggle('on', v.getAttribute('data-agres') === cur.id); });
        place();
      }
      /* the run plays while its view is the one showing; on any other view the draft goes back to being untouched */
      function settle() { if (stage === RUN) runs[cur.id].start(); else runs[cur.id].reset(); }
      /* the four views */
      stages = tablist(box.querySelector('.agx-stages'), box.querySelectorAll('.agx-stage'), function (i) {
        var was = stage;
        stage = i;
        if (!isOpen() || was === i) return;
        if (i === RUN) { runs[cur.id].start(); frames(function () { if (isOpen() && stage === RUN) bring(agx[box.id], null, false, true); }); }
        else if (was === RUN) runs[cur.id].halt();
      });
      /* the agents to choose from, and the person at the end */
      cast = tablist(box.querySelector('.agx-cast'), box.querySelectorAll('.agx-prof'), function (i, tab) {
        var n = cast ? cast.count - 1 : box.querySelectorAll('.agx-prof').length - 1;
        whoText.textContent = i < n ? 'Agent ' + (i + 1) + ' of ' + n + ': ' + tab.querySelector('b').textContent : 'A person, at the end of every run';
        whoBack.disabled = i === 0; whoNext.disabled = i === n;
      });
      agx[box.id] = {
        el: box, isOpen: isOpen, runs: mine,
        cur: function () { return cur; },
        pick: function (run) { pick(run); sync(); if (isOpen()) settle(); },
        /* a drawer opens on the outcome, unless a link asks for the run itself */
        open: function (run, to) {
          to = to || 0;
          pick(run); box.classList.add('open'); sync();
          if (stage !== to) stages.show(to); else if (to === RUN) runs[cur.id].start();
          if (to !== RUN) runs[cur.id].reset();
        },
        close: function () { box.classList.remove('open'); each(mine, function (r) { runs[r.id].halt(); }); sync(); },
        /* to another view, by one of the buttons under a view: the tab of that view takes the focus */
        stage: function (i) { if (i === undefined) return stage; stages.show(i, true); },
        /* from an agent's turn in a run to what the list of agents says about it */
        about: function (k) { stages.show(1); cast.show(Math.min(k, cast.count - 1), true); },
        who: function (d) { cast.show(Math.max(0, Math.min(cast.count - 1, cast.at() + d))); }
      };
      if (grid && 'ResizeObserver' in window) new ResizeObserver(place).observe(grid);
      /* the drawer under the three notes shows the run of the note that is selected */
      if (box.getAttribute('data-follow') === 'vs') onNote = function (i) { if (mine[i]) agx[box.id].pick(mine[i]); };
      box.addEventListener('keydown', function (e) { if (e.key === 'Escape' && isOpen()) shutBox(box); });
    });

    /* the page goes to the drawer that has just opened, or to the tile it belongs to: its head, which holds the
       four views, comes under the navigation. A run goes further if it has to, far enough to show its whole window
       with its buttons, and never so far that the top of the window goes under the navigation. With soft, the page
       stays where it is if all of that is already on screen */
    var bring = function (box, from, atOnce, soft) {
      var y = window.pageYOffset, top = (from || box.el).getBoundingClientRect().top + y - 84, to = top, w;
      if (box.stage() === RUN) {
        w = box.cur().querySelector('.agx-win').getBoundingClientRect();
        to = Math.max(top, Math.min(w.top + y - 84, w.bottom + y + 14 - window.innerHeight));
      }
      if (soft && Math.abs(to - y) < 4) return;
      if (soft && box.stage() !== RUN && y < to && to - y < window.innerHeight * 0.3) return;
      window.scrollTo({ top: to, behavior: still || atOnce ? 'auto' : 'smooth' });
    };
    /* closing a drawer hands the focus back to the button that opens it */
    var shutBox = function (box) {
      var b = root.querySelector('[data-agents="' + box.id + '"]');
      agx[box.id].close();
      if (b && box.contains(document.activeElement)) b.focus({ preventScroll: true });
    };
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-agents-all],[data-agents],[data-agx]'), a = b && b.getAttribute('data-agx'), box, run, tile, host;
      if (!b) return;
      /* the badge in the opening of the page: every scenario's agents open, and the page goes to the first */
      if (b.hasAttribute('data-agents-all')) {
        e.preventDefault();
        each(boxes, function (x) { if (!agx[x.id].isOpen()) agx[x.id].open(); });
        bring(agx[boxes[0].id]);
        boxes[0].focus({ preventScroll: true });
        return;
      }
      if (a) {
        box = b.closest('[data-agbox]');
        if (!box) return;
        host = b.closest('[data-agrun],[data-agres]');
        run = host && runs[host.id || host.getAttribute('data-agres')];
        if (a === 'close') shutBox(box);
        else if (a === 'to') { agx[box.id].stage(+b.getAttribute('data-stage')); bring(agx[box.id], null, false, true); }
        else if (a === 'about') { agx[box.id].about(+b.getAttribute('data-agent')); bring(agx[box.id], null, false, true); }
        else if (a === 'who-back' || a === 'who-next') agx[box.id].who(a === 'who-next' ? 1 : -1);
        else if (run && a === 'pick') run.choose(+b.getAttribute('data-pick'));
        else if (run && a === 'ok') { run.approve(); (host.querySelector('[data-agx="play"],[data-agx="to"]') || box).focus({ preventScroll: true }); }
        else if (run && (a === 'play' || a === 'next' || a === 'back')) run.cmd(a);
        return;
      }
      box = agx[b.getAttribute('data-agents')];
      if (!box) return;
      run = b.getAttribute('data-run');
      tile = b.closest('.scn article');
      /* a tile whose drawer is under its own row */
      if (tile && tile.parentNode !== box.el.parentNode) tile = null;
      if (box.isOpen() && (!run || box.cur().id === run)) {
        /* the button beside an open drawer closes it; a tile further down the page only goes back up to it */
        if (tile || !b.closest('.scn')) box.close(); else bring(box);
        return;
      }
      /* a run that belongs to one of the three notes brings its note up with it */
      if (run && lists.vs && box.el.getAttribute('data-follow') === 'vs') lists.vs.show(indexOf(box.runs, $(run)));
      box.open(run ? $(run) : null);
      bring(box, tile);
    });
  }

  /* ---------- clicks anywhere on the page: the Back and Next buttons inside a panel, the Next pill on the
     journey line, and anything that opens a brief ---------- */
  root.addEventListener('click', function (e) {
    var b = e.target.closest('[data-list]'), l = b && lists[b.getAttribute('data-list')];
    if (l) {
      var hop = b.hasAttribute('data-step'), to = hop ? l.at() + (+b.getAttribute('data-step')) : +b.getAttribute('data-to');
      to = Math.max(0, Math.min(l.count - 1, to));
      /* the pill stays within reach while it moves along the line, so it keeps the focus until the last stage */
      l.show(to, !hop || to === l.count - 1);
      if (l.host.getBoundingClientRect().top < 70) l.host.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
      return;
    }
    b = e.target.closest('[data-brief]');
    if (b && openBrief) openBrief(b);
  });

  /* ---------- where it runs: one picture with two places, the cloud and your environment. The Graffs.io box
     sits in one of them and glides to the other when the option changes ---------- */
  var map = $('map');
  if (map) {
    var MODES = {
      cloud: { at: 'cloud', tag: 'Managed cloud', env: 'Your environment', lead: 'Cloud.', text: 'A managed service, run for you by Graffs.io, on Azure, AWS, Google Cloud or a private cloud.' },
      box: { at: 'env', tag: 'In a box', env: 'Your environment', mid: 'Your data stays in your environment', lead: 'In a box.', text: 'The whole platform runs inside your own environment. Your data does not leave it.' },
      off: { at: 'env', tag: 'Disconnected', env: 'Your environment', mid: 'No outside connection', lead: 'Disconnected.', text: 'Inside your environment, with no connection to the outside. Your data does not leave it.' },
      cc: { at: 'cloud', tag: 'Confidential compute', env: 'Your environment', lead: 'Confidential compute.', text: 'Data stays protected while it is being processed.' },
      tre: { at: 'env', tag: 'In the research environment', env: 'Trusted research environment', mid: 'A governed research setting', lead: 'Trusted research environment.', text: 'The platform runs inside a governed research setting.' }
    };
    var say = $('runSay'), gbox = $('gbox'), drawn = false;
    var apply = function (mode) {
      var m = MODES[mode], s = document.createElement('span');
      map.setAttribute('data-mode', mode);
      map.setAttribute('data-at', m.at);
      $('boxTag').textContent = m.tag;
      $('envName').textContent = m.env;
      if (m.mid) $('midText').textContent = m.mid;
      say.textContent = m.lead + ' ';
      s.textContent = m.text; say.appendChild(s);
    };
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
  }

  /* ---------- the product: four real screens ---------- */
  if ($('shotTabs')) {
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
  }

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

  /* ---------- a link straight to a place on the page: line it up again once the page has its final layout ---------- */
  if (window.location.hash.length > 1) {
    var at = document.getElementById(window.location.hash.slice(1));
    if (at && root.contains(at)) {
      /* a link to the agents of a scenario opens them on the outcome, and a link to one of their runs opens that run */
      var linked = at.closest('[data-agbox]');
      var asRun = at.hasAttribute('data-agrun');
      if (linked && agx[linked.id]) { agx[linked.id].open(asRun ? at : null, asRun ? RUN : 0); bring(agx[linked.id], null, true); }
      else at.scrollIntoView({ block: 'start' });
    }
  }

  return function () {
    hold(false);
    for (var id in runs) runs[id].halt();
  };
}
