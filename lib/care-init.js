// Behaviour for the patient services page (components/care-site.tsx).
// Plain DOM code: it fills the interactive panels, wires their controls and starts the two small animations.
// It runs once for each time the page is put on screen. Everything it listens to is inside the page,
// so nothing is left behind when a visitor moves to another page of the site.
export function initCare(root) {
  if (!root || root.dataset.ready) return;
  root.dataset.ready = '1';
  var $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  /* ---------- one patient: records only, then records and notes (synthetic case) ---------- */
  var TOTAL = 42;
  var SEGS = [
    { n: 14, l: 'Request to first decision' },
    { n: 7, l: 'Denial to corrected reason', cause: true },
    { n: 6, l: 'Correction to peer-to-peer review' },
    { n: 2, l: 'Peer-to-peer review to approval' },
    { n: 8, l: 'Waiting for a new prescription', cause: true },
    { n: 5, l: 'Prescription to shipment' }
  ];
  var FEED = [
    { d: 0, l: 'Submitted', date: '10 Feb', src: 'Hub status: PA submitted' },
    { d: 14, l: 'Denied', date: '24 Feb', src: 'Hub status: PA denied. Reason code, set 25 Feb: step therapy' },
    { d: 29, l: 'Approved', date: '11 Mar', src: 'Hub status: PA approved' },
    { d: 29, l: 'Pending', date: '11 Mar', src: 'Pharmacy status: pending, prescriber response', mark: false },
    { d: 37, l: 'Pending', date: '19 Mar', src: 'Pharmacy status: pending, scheduling delivery', mark: false },
    { d: 42, l: 'Shipped', date: '24 Mar', src: 'Pharmacy status: shipped' }
  ];
  var MARKS = FEED.filter(function (e) { return e.mark !== false; });
  var NOTES = [
    { d: 2, id: 'N-1041', date: '12 Feb', who: 'Reimbursement specialist', t: 'Called MD office, spoke with [NAME], MA. Office submitted PA for [THERAPY] via payer portal on 02/10, ref# 7731942. Payer: [PAYER A] commercial PPO. Status: pending clinical review, TAT 5-7 business days. Office to fax chart notes and genetic test result by 02/13. Next f/u 02/17.', g: "The prescriber's office submitted the request on 10 Feb, two days before the note. The office still owes the payer chart notes and a genetic test result." },
    { d: 8, id: 'N-1077', date: '18 Feb', who: 'Reimbursement specialist', t: 'payer sts PA pended - missing genetic test result. md ofc says already sent 2/13?? ofc refaxed 2/18. new TAT 72h per rep. ref 7731942', g: 'The request is pended. Payer and office disagree about the test result, so that point is held, not asserted.' },
    { d: 15, id: 'N-1102', date: '25 Feb', who: 'Nurse case manager', t: 'Spoke w/ payer re denial. Reason given was step therapy not met, they want documentation of', g: 'A denial reason, given verbally. The sentence stops, and nothing is added to finish it. The reason later proves wrong.' },
    { d: 16, id: 'N-1109', date: '26 Feb', who: 'Call-center agent', t: 'LVM #3. No ans. Will retry tmrw.', g: 'A third voicemail with no answer. The note looks empty, but it records that someone was chasing and nobody replied.' },
    { d: 20, id: 'N-1127', date: '2 Mar', who: 'Reimbursement specialist', t: "Rcvd copy of denial ltr from MD ofc, dated 02/24. Text: 'Your request for [THERAPY] has been denied. Reason: quantity limit exceeded. You may request a peer-to-peer review within 14 calendar days of the date of this notice. Ref 7731942.'", g: "The payer's own letter gives a different reason: quantity limit. A document outranks a spoken reason, and a 14-day clock is already running." },
    { d: 21, id: 'N-1131', date: '3 Mar', who: 'Nurse case manager', t: 'CORRECTION to note of 2/25: denial was for quantity limit exceeded, NOT step therapy. MD ofc informed, LMN must address QL. Ofc scheduled P2P 3/9 2pm, Dr [NAME].', g: 'The earlier reason is superseded and kept, so the week stays visible: seven days from the denial to the corrected reason.' },
    { d: 22, id: 'N-1140', date: '4 Mar', who: 'Reimbursement specialist', t: 'MD ofc faxed LMN addressing QL to payer ahead of P2P. P2P confirmed 3/9 2pm.', g: "The prescriber's office sends its letter of medical necessity, against the right reason this time." },
    { d: 27, id: 'N-1159', date: '9 Mar', who: 'Nurse case manager', t: 'P2P completed per MD ofc, Dr [NAME] spoke w/ payer med director. Decision expected 48-72h.', g: "Peer-to-peer review held, inside the payer's 14-day window." },
    { d: 29, id: 'N-1168', date: '11 Mar', who: 'Nurse case manager', t: 'PA apprvd thru 2/28/27 per payer rep (ref 7731942). copay $1,250/fill, ded not met. pt enrolled in copay prog 3/11, ID pending. Rx triaged to [SP-1] 3/11 - they need new rx w/ updated wt. ship date TBD. LVM for mom.', g: 'Approval, and ten more facts. One of them is the next delay: the pharmacy needs a new prescription.' },
    { d: 31, id: 'N-1180', date: '13 Mar', who: 'Call-center agent', t: 'LVM for MD ofc re new rx w/ updated wt.', g: 'First chase for the prescription.' },
    { d: 34, id: 'N-1187', date: '16 Mar', who: 'Call-center agent', t: "LVM x2 MD ofc. Sent SP's rx request to ofc by fax.", g: "Second chase, with the pharmacy's request sent by fax. The open item now has a history." },
    { d: 37, id: 'N-1196', date: '19 Mar', who: 'Reimbursement specialist', t: 'MD ofc sent new rx to [SP-1]. SP confirms receipt. Ship scheduled 3/24.', g: 'The prescription arrives after eight days. The pharmacy record shows the shipment five days later.' }
  ];
  var cur = 0;
  var pct = function (d) { return (100 * d / TOTAL).toFixed(3) + '%'; };

  $('days').innerHTML = SEGS.map(function (s) { return '<span class="' + (s.cause ? 'cause' : '') + '" style="flex:' + s.n + '" title="' + esc(s.l) + ': ' + s.n + ' days"></span>'; }).join('');
  $('track').insertAdjacentHTML('afterbegin', MARKS.map(function (e, i) {
    var cls = i === 0 ? ' first' : (i === MARKS.length - 1 ? ' last' : ' mid');
    return '<div class="pt' + cls + '" style="left:' + pct(e.d) + '"><b>' + e.l + '</b>' + e.date + '</div>';
  }).join(''));
  $('feedtable').innerHTML = FEED.map(function (e) { return '<div><b>' + e.l + ', ' + e.date + '</b>' + e.src + '</div>'; }).join('');
  $('legend').innerHTML = SEGS.map(function (s) { return '<div class="' + (s.cause ? 'cause' : '') + '"><span>' + s.l + '</span><span>' + s.n + (s.n === 1 ? ' day' : ' days') + '</span></div>'; }).join('');
  $('ticks').innerHTML = NOTES.map(function (n, i) { return '<button type="button" data-i="' + i + '" style="left:' + pct(n.d) + '" aria-label="Note ' + n.id + ', ' + n.date + '"></button>'; }).join('');

  function showNote(i) {
    cur = (i + NOTES.length) % NOTES.length;
    var n = NOTES[cur];
    $('readerH').innerHTML = '<b>' + n.id + '</b> &nbsp;' + n.date + ', ' + n.who;
    $('readerN').textContent = (cur + 1) + ' of ' + NOTES.length;
    $('readerRaw').textContent = n.t;
    $('readerGist').textContent = n.g;
    Array.prototype.forEach.call($('ticks').children, function (b, k) { b.classList.toggle('on', k === cur); });
  }
  $('ticks').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showNote(+b.dataset.i); });
  $('prevNote').addEventListener('click', function () { showNote(cur - 1); });
  $('nextNote').addEventListener('click', function () { showNote(cur + 1); });
  showNote(cur);

  var tl = $('tl');
  tl.querySelector('.switch').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var notes = b.dataset.mode === 'notes';
    tl.classList.toggle('with', notes); tl.classList.toggle('only-feeds', !notes);
    Array.prototype.forEach.call(this.children, function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    $('tlCap').textContent = notes ? '12 notes added. 15 of the 42 days have a specific problem on record.' : 'Six status changes. 42 days. Codes only.';
  });

  /* ---------- one note, eleven facts (synthetic preview) ---------- */
  var NOTE = NOTES[8].t;
  var FACTS = [
    { s: 'PA apprvd', f: 'pa', a: 'Authorization status', v: 'Approved', by: 'Payer representative', e: 'Payer A decided', l: 'Authorization request: updates its state', st: ['ok', 'Matches the hub status record'] },
    { s: 'thru 2/28/27', f: 'pa', a: 'Authorization valid to', v: '28 February 2027', by: 'Payer representative', e: 'Payer A decided', l: 'Authorization request: sets the renewal date', st: ['hold', 'Stated by the payer representative: held until the approval letter arrives'] },
    { s: 'ref 7731942', f: 'pa', a: 'Authorization reference', v: '7731942', by: 'The author', e: 'Payer A issued it', l: 'Authorization request: the key that ties four notes together', st: ['ok', 'Matches three earlier notes'] },
    { s: 'copay $1,250/fill', f: 'be', a: 'Copay per fill', v: 'USD 1,250', by: 'Not stated in the note', e: "Payer A's plan", l: 'Benefits record: updates the earlier benefits investigation', st: ['hold', 'Source not stated: held until confirmed'] },
    { s: 'ded not met', f: 'be', a: 'Deductible', v: 'Not met', by: 'Not stated in the note', e: "Payer A's plan", l: 'Benefits record: updates the earlier benefits investigation', st: ['hold', 'Source not stated: held until confirmed'] },
    { s: 'pt enrolled in copay prog 3/11', f: 'as', a: 'Copay program enrollment', v: 'Enrolled on 11 March 2026', by: 'The author', e: 'Copay program', l: 'Program enrollment: opens it', st: ['ok', 'Matches the copay-vendor record'] },
    { s: 'ID pending', f: 'as', a: 'Copay program member ID', v: 'Pending', by: 'The author', e: 'Copay program owes the next step', l: 'Program enrollment: open item', st: ['plain', 'Open item, tracked'] },
    { s: 'Rx triaged to [SP-1] 3/11', f: 'sp', a: 'Prescription routed', v: 'To SP-1 on 11 March 2026', by: 'The author', e: 'SP-1 received it', l: 'First fill: opens the episode', st: ['ok', 'Matches the pharmacy record'] },
    { s: 'they need new rx w/ updated wt', f: 'sp', a: 'Pharmacy requirement', v: 'A new prescription with the updated weight', by: 'SP-1, relayed by the author', e: "SP-1 asked. The prescriber's office owes the next step", l: 'First fill: opens the 8-day wait for a new prescription', st: ['ok', 'Confirmed by three later notes'] },
    { s: 'ship date TBD', f: 'sp', a: 'Shipment date', v: 'Not scheduled', by: 'The author', e: 'SP-1 ships', l: 'First fill: open item', st: ['plain', 'Open item, closed on 19 March'] },
    { s: 'LVM for mom', f: 'co', a: 'Contact attempt', v: 'Voicemail left', by: 'The author', e: 'Caregiver was contacted', l: 'Contact log', st: ['ok', 'Recorded'] }
  ];
  var QUAL = 'per payer rep';
  (function buildNote() {
    var marks = FACTS.map(function (f, i) { return { a: NOTE.indexOf(f.s), b: NOTE.indexOf(f.s) + f.s.length, i: i }; });
    marks.push({ a: NOTE.indexOf(QUAL), b: NOTE.indexOf(QUAL) + QUAL.length, i: -1 });
    marks.sort(function (x, y) { return x.a - y.a; });
    var out = '', pos = 0;
    marks.forEach(function (m) {
      out += esc(NOTE.slice(pos, m.a));
      out += m.i < 0 ? '<span class="q-src" title="Who said it: stored on the two facts before it">' + esc(NOTE.slice(m.a, m.b)) + '</span>'
        : '<button type="button" class="f-' + FACTS[m.i].f + '" data-i="' + m.i + '">' + esc(NOTE.slice(m.a, m.b)) + '</button>';
      pos = m.b;
    });
    $('note').innerHTML = out + esc(NOTE.slice(pos));
  })();
  function showFact(i) {
    var f = FACTS[i];
    $('detail').innerHTML = '<h3>' + esc(f.a) + '</h3><dl>' +
      '<dt>Value</dt><dd>' + esc(f.v) + '</dd>' +
      '<dt>Evidence</dt><dd><code>' + esc(f.s) + '</code></dd>' +
      '<dt>Stated by</dt><dd>' + esc(f.by) + '</dd>' +
      '<dt>Concerns</dt><dd>' + esc(f.e) + '</dd>' +
      '<dt>Linked to</dt><dd>' + esc(f.l) + '</dd>' +
      '<dt>Check</dt><dd><span class="mark ' + f.st[0] + '">' + esc(f.st[1]) + '</span></dd></dl>';
    Array.prototype.forEach.call($('note').querySelectorAll('button'), function (b) { b.classList.toggle('on', +b.dataset.i === i); });
  }
  $('note').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showFact(+b.dataset.i); });
  showFact(8);

  /* ---------- compounding error ---------- */
  function calc() {
    var p = parseFloat($('acc').value) / 100, n = parseInt($('steps').value, 10);
    var r = Math.pow(p, n);
    $('accV').textContent = (p * 100).toFixed(1).replace(/\.0$/, '') + '%';
    $('stepsV').textContent = n;
    $('out').textContent = Math.round(r * 100) + '%';
    var W = 520, H = 150, L = 34, R = 10, T = 10, B = 26, pts = [], k;
    var x = function (k) { return L + (W - L - R) * k / 40; }, y = function (v) { return T + (H - T - B) * (1 - v); };
    for (k = 0; k <= 40; k++) pts.push(x(k).toFixed(1) + ',' + y(Math.pow(p, k)).toFixed(1));
    $('curve').innerHTML =
      '<line x1="' + L + '" y1="' + y(0) + '" x2="' + (W - R) + '" y2="' + y(0) + '" stroke="rgba(255,255,255,.25)"/>' +
      '<line x1="' + L + '" y1="' + y(1) + '" x2="' + (W - R) + '" y2="' + y(1) + '" stroke="rgba(255,255,255,.12)" stroke-dasharray="3 4"/>' +
      '<text x="0" y="' + (y(1) + 4) + '" font-size="11" fill="rgba(255,255,255,.55)">100%</text>' +
      '<text x="8" y="' + (y(0) + 4) + '" font-size="11" fill="rgba(255,255,255,.55)">0%</text>' +
      '<text x="' + L + '" y="' + (H - 4) + '" font-size="11" fill="rgba(255,255,255,.55)">0 steps</text>' +
      '<text x="' + (W - R) + '" y="' + (H - 4) + '" font-size="11" text-anchor="end" fill="rgba(255,255,255,.55)">40 steps</text>' +
      '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/>' +
      '<line x1="' + x(n) + '" y1="' + y(r) + '" x2="' + x(n) + '" y2="' + y(0) + '" stroke="rgba(255,255,255,.35)"/>' +
      '<circle cx="' + x(n) + '" cy="' + y(r) + '" r="6" fill="#3FC08E" stroke="#0F0F0F" stroke-width="2"/>';
  }
  $('acc').addEventListener('input', calc); $('steps').addEventListener('input', calc); calc();

  /* ---------- one note through the adversary and the judge (synthetic preview) ---------- */
  var row = function (b, d, m) { return '<li><span><b>' + b + '</b><span class="d">' + d + '</span></span>' + (m ? '<span class="mark ' + m[0] + '">' + m[1] + '</span>' : '') + '</li>'; };
  var PANES = [
    '<p class="pane-cap">A fast first reading by a small model. It gets the headline wrong.</p><ul class="rows">' +
      row('Therapy status: discontinued', 'From 19 May.', ['block', 'Wrong']) +
      row('Reason: ran out of medication', '', ['plain', 'Incomplete']) +
      row('Sentiment: family frustrated', '', ['plain', 'Incomplete']) + '</ul>',
    '<p class="pane-cap">The adversary reads the note and the record, and raises seven challenges.</p><ul class="rows">' +
      row('Wrong status', '"Not a d/c per MD" contradicts the first fact. This is an unplanned gap, still open.') +
      row('Possible safety item', 'Missed doses since about 19 May. Many sponsors ask for these to be sent to the safety team.') +
      row('Unconfirmed source', '"SP said no refills left" is the caregiver repeating the pharmacy. The pharmacy has not said it here.') +
      row('Missed fact', '"MD office never sent new rx." The next step sits with the prescriber\'s office.') +
      row('Missed signal', '"ready to give up": a risk of abandonment, held by the family.') +
      row('Wrong time', '"~5/19 per mom" is approximate and reported, not exact.') +
      row('Wrong meaning', '"d/c" could mean discharge.') + '</ul>',
    '<p class="pane-cap">The judge rules on each challenge, with a reason.</p><ul class="rows">' +
      row('Status repaired', 'Therapy gap, unplanned, from about 19 May. The prescriber says it is not a discontinuation and intends to restart.', ['ok', 'Upheld']) +
      row('Sent to the safety team', 'Missed doses are routed to the customer\'s safety team, which decides what is reportable.', ['ok', 'Upheld']) +
      row('Fact held', 'No refills remaining: reported by the caregiver. Held until the pharmacy record confirms it.', ['hold', 'Held']) +
      row('Open item added', 'New prescription not sent, as the caregiver reports. Owner: the prescriber\'s office.', ['ok', 'Upheld']) +
      row('Signal added', 'Stored with its quote, as a signal and not as a therapy status.', ['ok', 'Upheld']) +
      row('Date flagged', 'Marked approximate, stated by the caregiver.', ['ok', 'Upheld']) +
      row('Reading rejected', 'The context is therapy, and the glossary gives "discontinue" for d/c in this program.', ['block', 'Rejected']) + '</ul>',
    '<p class="pane-cap">The record that is released, and where each part goes.</p><ul class="rows">' +
      row('A therapy gap, not a discontinuation', 'From about 19 May, as the caregiver reports. The prescriber says it is not a stop.', ['ok', 'Released']) +
      row('The cause, as reported', 'No refills left and no new prescription, in the caregiver\'s words.', ['hold', 'Held for the pharmacy record']) +
      row('A possible safety item', 'With the customer\'s safety team, before anyone else.', ['ok', 'Routed']) +
      row('A family at risk of giving up', 'Raised for follow-up, with the words that support it.', ['ok', 'Released as a signal']) +
      row('Shown on the judge dashboard', 'Every challenge and ruling above, with its reason, for a reviewer to audit.', ['plain', 'Logged']) + '</ul>'
  ];
  function showTab(i) {
    $('tabpane').innerHTML = PANES[i];
    Array.prototype.forEach.call(document.querySelectorAll('.tabs button'), function (b) { b.setAttribute('aria-selected', +b.dataset.tab === i ? 'true' : 'false'); });
  }
  document.querySelector('.tabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) showTab(+b.dataset.tab); });
  showTab(0);

  /* ---------- hints: show what can be selected, until it has been ---------- */
  function hint(els, stagger) { Array.prototype.forEach.call(els, function (el, k) { el.classList.add('hint'); if (stagger) el.style.animationDelay = (k * stagger).toFixed(2) + 's'; }); }
  function clearHints(root) { Array.prototype.forEach.call(root.querySelectorAll('.hint'), function (el) { el.classList.remove('hint'); el.style.animationDelay = ''; }); }
  var notesBtn = tl.querySelector('.switch [data-mode="notes"]'), ticksHinted = false;
  hint([notesBtn]);
  notesBtn.addEventListener('click', function () {
    clearHints(tl.querySelector('.switch'));
    if (!ticksHinted) { ticksHinted = true; hint($('ticks').querySelectorAll('button:not(.on)'), 0.14); }
  });
  ['ticks', 'prevNote', 'nextNote'].forEach(function (id) { $(id).addEventListener('click', function () { clearHints($('ticks')); }); });
  hint($('note').querySelectorAll('button:not(.on)'), 0.16);
  $('note').addEventListener('click', function (e) { if (e.target.closest('button')) clearHints($('note')); });
  hint(document.querySelectorAll('.tabs button[aria-selected="false"]'));
  document.querySelector('.tabs').addEventListener('click', function (e) { if (e.target.closest('button')) clearHints(this); });

  /* ---------- the hero picture: the note lights up once, on load ---------- */
  var duo = $('duo');
  requestAnimationFrame(function () { requestAnimationFrame(function () { duo.classList.remove('wait'); duo.classList.add('go'); }); });

  /* ---------- how it works: five steps ---------- */
  var FLOW = [
    { k: 'Sense', s: 'Something changes.', h: 'Sense: something changes.',
      d: 'A refill is late, a request is denied, a shipment slips. The first job is to notice it, for the right patient.',
      alone: 'A status code changes in a table.',
      ours: 'Four kinds of record, linked to each patient: hub status, pharmacy data, authorization status and copay-vendor data.',
      now: ['A discontinuation-risk score for each patient, with the drivers behind it', 'Alerts raised from the notes'],
      next: ['Anomaly detection'] },
    { k: 'Explain', s: 'The notes say why.', tag: true, h: 'Explain: the notes say why.',
      d: 'The reason is rarely in a table. It is in what the nurse, the case manager and the pharmacy wrote down.',
      alone: 'What moved and why, as far as the tables show.',
      ours: "The care-team notes, read with the knowledge graph and placed on the patient's timeline next to the records.",
      now: ['Notes and documents read and searchable, shorthand included', 'One timeline for each patient, from referral to first shipment', 'A knowledge graph of more than 1M nodes, for extraction and context'],
      next: ['Every note split into facts, each with the words that support it'] },
    { k: 'Verify', s: 'Every answer is checked.', tag: true, h: 'Verify: every answer is checked.',
      d: 'An explanation drawn from text can be wrong in ways a calculation cannot. So it has to be tested, and approved by a person, before anyone relies on it.',
      alone: 'Calculations locked in tested code.',
      ours: "A test bank that measures what was missed, an accuracy target of about 99%, and a person's approval.",
      now: ['A bank of test questions', 'Recall and precision measured on notes search and alerts', 'A person approves'],
      next: ['Validators, an adversarial review and a judge on every answer'] },
    { k: 'Act', s: 'The owner gets the next step.', h: 'Act: the owner gets the next step.',
      d: 'An answer matters when it reaches the person who can act on it, with the evidence attached.',
      alone: 'The owner approves a move in a workflow built on tables.',
      ours: 'Answers on every screen, and a person who approves before anything is done.',
      now: ['Chat and voice on every screen', 'Dashboards people build themselves', 'Export to PDF, PowerPoint and Excel'],
      next: ['Alerts and worklists for the role that owns the next step'] },
    { k: 'Learn', s: 'What is verified is kept.', h: 'Learn: what is verified is kept.',
      d: "Each checked answer should make the next one better, without one customer's data training a model for another.",
      alone: 'The result feeds the next run.',
      ours: 'Verified knowledge, kept and reused as method: skills, definitions and checks.',
      nowLabel: 'The rule', now: ['Customer data trains no model for anyone else'],
      nextLabel: 'In development', next: ['RLVK: learning from verifiable knowledge', 'Fine-tuned models trained on verified answers', 'Industry packs that carry method to the next program'] }
  ];
  var lis = function (a) { return a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join(''); };
  $('flowSteps').innerHTML = FLOW.map(function (f, i) {
    return '<button type="button" role="tab" aria-selected="false" data-step="' + i + '"><i>' + (i + 1) + '</i><b>' + f.k + '</b><span>' + esc(f.s) + '</span>' + (f.tag ? '<em>Graffs.io adds</em>' : '') + '</button>';
  }).join('');
  function showStep(i) {
    var f = FLOW[i];
    $('flowPane').innerHTML = '<div class="flow-main"><h3>' + esc(f.h) + '</h3><p>' + esc(f.d) + '</p><div class="flow-lists">' +
      '<div><h4>' + esc(f.nowLabel || 'In the product') + '</h4><ul>' + lis(f.now) + '</ul></div>' +
      '<div class="nx"><h4>' + esc(f.nextLabel || 'Next') + '</h4><ul>' + lis(f.next) + '</ul></div></div></div>' +
      '<div class="flow-vs"><div class="alone"><b>On structured data alone</b><p>' + esc(f.alone) + '</p></div><div class="ours"><b>With Graffs.io</b><p>' + esc(f.ours) + '</p></div></div>';
    Array.prototype.forEach.call($('flowSteps').children, function (b) { b.setAttribute('aria-selected', +b.dataset.step === i ? 'true' : 'false'); });
  }
  $('flowSteps').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; clearHints(this); showStep(+b.dataset.step); });
  showStep(1);
  hint([$('flowSteps').children[2]]);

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
  $('shotTabs').innerHTML = SHOTS.map(function (x, i) { return '<button type="button" role="tab" aria-selected="false" data-shot="' + i + '">' + x.k + '</button>'; }).join('');
  function showShot(i) {
    var x = SHOTS[i], img = $('shotImg');
    if (img.getAttribute('src') !== x.src) { img.setAttribute('height', x.h); img.setAttribute('alt', x.alt); img.setAttribute('src', x.src); }
    $('shotCap').textContent = x.cap;
    Array.prototype.forEach.call($('shotTabs').children, function (b) { b.setAttribute('aria-selected', +b.dataset.shot === i ? 'true' : 'false'); });
  }
  $('shotTabs').addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; clearHints(this); showShot(+b.dataset.shot); });
  showShot(0);
  hint([$('shotTabs').children[1]]);
  setTimeout(function () { SHOTS.slice(1).forEach(function (x) { var im = new Image(); im.src = x.src; }); }, 1500);

  /* ---------- contact: on a phone or a Mac, "Contact us" opens the messaging app ---------- */
  if (/iPhone|iPad|iPod|Macintosh|Android/.test(navigator.userAgent)) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-message]'), function (a) { a.setAttribute('href', 'sms:+16177759355'); });
  }

  /* ---------- nav highlight, and the one staged reveal on the page ---------- */
  var ans = $('answer');
  if ('IntersectionObserver' in window) {
    var links = {};
    Array.prototype.forEach.call(root.querySelectorAll('.subnav a:not(.btn)'), function (a) { links[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (en.isIntersecting) { Object.keys(links).forEach(function (k) { links[k].classList.toggle('on', k === en.target.id); }); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Array.prototype.forEach.call(root.querySelectorAll('section'), function (s) { io.observe(s); });
    var once = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { ans.classList.remove('wait'); ans.classList.add('go'); once.disconnect(); } });
    }, { threshold: 0.35 });
    once.observe(ans);
  } else { ans.classList.remove('wait'); }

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
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    to.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    to.setAttribute('tabindex', '-1');
    to.focus({ preventScroll: true });
    window.history.replaceState(null, '', '#' + id);
  });

  /* ---------- a link straight to a section: the panels above it were filled in a moment ago, so line it up again ---------- */
  if (window.location.hash.length > 1) {
    var at = document.getElementById(window.location.hash.slice(1));
    if (at && root.contains(at)) at.scrollIntoView({ block: 'start' });
  }
}
