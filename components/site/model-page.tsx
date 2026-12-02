"use client"

import { useCare } from "./use-care"

// The Model page: RLVK-1, how it is fine-tuned and how it reads a care-team note.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function ModelPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="label">The model</p>
          <h1>RLVK-1, our own pharma model.</h1>
          <p className="lede">Fine-tuned for commercial biopharma, and rewarded only for claims the evidence supports. It reads the records and notes of a patient program and says what happened, with the words that support it.</p>
          <p className="marks"><span className="mark ok">Live in customer programs</span><span className="mark">Still learning</span><span className="mark ok">Runs where your data is</span></p>
        </div>
      </section>

      <section className="tight" id="card">
        <div className="wrap spec-g">
          <div>
            <p className="label">What it is</p>
            <h2>A model for one job: reading a patient program.</h2>
            <p className="lede">A general model is built to answer anything. RLVK-1 is built to read what patient services, pharmacies and payers write down, and to say only what the record supports.</p>
            <ul className="ticks">
              <li>Not a general assistant with a pharma prompt. The model itself is fine-tuned.</li>
              <li>Not a score without a reason. Each claim carries its source.</li>
              <li>Not a route for your data into someone else's model. Customer data trains no model for anyone else.</li>
            </ul>
          </div>
          <div className="spec" role="group" aria-label="RLVK-1 at a glance">
            <div className="spec-h"><b>RLVK-1</b><span>by Graffs.io</span></div>
            <dl>
              <div><dt>Built for</dt><dd>Commercial biopharma: patient finding, access and adherence</dd></div>
              <div><dt>Trained with</dt><dd>RLVK, reinforcement learning from verifiable knowledge</dd></div>
              <div><dt>Grounded in</dt><dd>The Graffs.io knowledge graph, more than 1M nodes</dd></div>
              <div><dt>Reads</dt><dd>Care-team notes, hub and pharmacy records, payer letters</dd></div>
              <div><dt>Returns</dt><dd>Facts with their evidence, open items with an owner, and what it could not settle</dd></div>
              <div><dt>Runs</dt><dd>In the cloud, in your environment or disconnected</dd></div>
              <div><dt>Status</dt><dd>Live in customer programs, and still learning</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="soft" id="tuning">
        <div className="wrap">
          <div className="head">
            <div><p className="label">How it is fine-tuned</p><h2>Rewarded only for what can be checked.</h2></div>
            <p className="lede">RLVK stands for reinforcement learning from verifiable knowledge. It is our own training method, and it changes what the model is rewarded for.</p>
          </div>
          <div className="tune-g">
            <ol className="tune">
              <li><b>The model answers with a claim and its source.</b><span>One claim at a time, each tied to the record or the words it came from.</span></li>
              <li><b>The claim is checked against the record.</b><span>Shipments, authorizations, notes and the knowledge graph either support it or they do not.</span></li>
              <li><b>Only a verified claim is rewarded.</b><span>A confident error is penalized.</span></li>
              <li><b>An expert decides where no record can.</b><span>Some claims have no record to check them against. An expert reviews those.</span></li>
            </ol>
            <div className="tune-fig">
      <div className="ill" role="img" aria-label="Diagram of the RLVK loop: evidence leads to an answer, the answer is checked against the record, and only a verified outcome rewards RLVK-1, our pharma model.">
                <div className="ill-h"><b>The RLVK loop</b><span className="synth">How the model learns</span></div>
                <div className="rl">
                  <svg viewBox="0 0 560 300" aria-hidden="true">
                    <path className="ar" d="M355,39 C420,39 471,70 471,119"/><path className="hd" d="M465,116 L477,116 L471,127 Z"/>
                    <path className="ar" d="M471,177 C471,226 420,261 361,261"/><path className="hd" d="M364,255 L364,267 L353,261 Z"/>
                    <path className="ar" d="M205,261 C140,261 89,230 89,181"/><path className="hd" d="M83,184 L95,184 L89,173 Z"/>
                    <path className="ar" d="M89,123 C89,74 140,39 199,39"/><path className="hd" d="M196,33 L196,45 L207,39 Z"/>
                    <path className="ar rw" d="M166,150 L212,150"/><path className="hd" d="M210,144 L210,156 L221,150 Z"/>
                    <rect x="205" y="14" width="150" height="50" rx="14"/><text x="280" y="36">Evidence</text><text className="s" x="280" y="53">records, notes, graph</text>
                    <rect x="396" y="125" width="150" height="50" rx="14"/><text x="471" y="147">Answer</text><text className="s" x="471" y="164">a claim with its sources</text>
                    <rect x="205" y="236" width="150" height="50" rx="14"/><text x="280" y="258">Check</text><text className="s" x="280" y="275">against the record</text>
                    <rect className="vo" x="14" y="125" width="150" height="50" rx="14"/><text x="89" y="147">Verified outcome</text><text className="s" x="89" y="164">the only reward</text>
                    <circle cx="280" cy="150" r="58"/><text className="w" x="280" y="147">RLVK-1</text><text className="ws" x="280" y="165">our pharma model</text>
                  </svg>
                  <ol className="rl-list" aria-hidden="true">
                    <li><b>Evidence</b><span>records, notes, graph</span></li>
                    <li><b>Answer</b><span>a claim with its sources</span></li>
                    <li><b>Check</b><span>against the record</span></li>
                    <li className="vo"><b>Verified outcome</b><span>the only reward</span></li>
                    <li className="nm"><b>RLVK-1</b><span>our pharma model</span></li>
                  </ol>
                  <div className="rl-vs">
                    <div><small>The usual approach</small>Rewards the answers people approve of.</div>
                    <div><small>RLVK</small>Rewards only the claims the evidence supports.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="language">
        <div className="wrap">
          <div className="head">
            <div><p className="label">What it knows</p><h2>It reads the shorthand your care team writes.</h2></div>
            <p className="lede">A note from a nurse case manager leaves out most of what it means. A knowledge graph of more than 1M nodes supplies the rest: the shorthand, the payers, the pharmacies and the steps between a referral and a first shipment.</p>
          </div>
          <div className="decode" role="group" aria-label="A line from a care-team note, and what each piece of shorthand in it means.">
            <div className="decode-h"><b>One line from a nurse case manager</b><span className="synth">Illustration, synthetic data</span></div>
            <p className="raw">PA apprvd thru 2/28/27 per payer rep. Rx triaged to [SP-1] 3/11 - they need new rx w/ updated wt. LVM for mom.</p>
            <dl className="gloss">
              <div><dt>PA apprvd</dt><dd>Prior authorization approved</dd></div>
              <div><dt>per payer rep</dt><dd>Said on a call, not yet in a letter</dd></div>
              <div><dt>Rx triaged to SP</dt><dd>Prescription routed to the specialty pharmacy</dd></div>
              <div><dt>new rx w/ updated wt</dt><dd>A new prescription is needed, with the current weight</dd></div>
              <div><dt>LVM</dt><dd>Left a voicemail</dd></div>
              <div><dt>d/c</dt><dd>Discontinued, which is not the same as a gap</dd></div>
              <div><dt>P2P</dt><dd>Peer-to-peer review with the payer's medical reviewer</dd></div>
              <div><dt>LMN</dt><dd>Letter of medical necessity</dd></div>
            </dl>
          </div>
        </div>
      </section>

      <section className="soft model" id="notes">
        <div className="wrap">
          <p className="label">How it reads</p>
      <div className="vs-h">
            <div>
              <h3>Three care-team notes, without it and with it</h3>
              <p>Each is a corner case that changes what happens to a patient.</p>
            </div>
            <span className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select a note</span>
          </div>
          <div className="bar-row">
            <div className="seg" id="vsTabs" role="tablist" aria-label="Three care-team notes">
              <button type="button" role="tab" id="vs-t0" aria-controls="vs-0" aria-selected="true"><i>1</i>A gap that reads as quitting</button>
              <button type="button" role="tab" id="vs-t1" aria-controls="vs-1" aria-selected="false"><i>2</i>A reason the letter corrects</button>
              <button type="button" role="tab" id="vs-t2" aria-controls="vs-2" aria-selected="false"><i>3</i>One line, eleven facts</button>
            </div>
          </div>

          <div className="stack">
          <div className="vs on" id="vs-0" role="tabpanel" aria-labelledby="vs-t0">
            <div className="vs-note">
              <div className="vs-note-h"><b>The care-team note</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw">Pt <mark className="x">off therapy</mark> since ~5/19 per mom - ran out, SP said no refills left, <mark>MD office never sent new rx</mark>. Family frustrated, <mark className="x">'ready to give up'</mark>. <mark>Not a d/c per MD - wants to restart ASAP</mark>.</p>
              <p className="vs-key"><span><i className="x"></i>What a general reading leans on</span><span><i></i>What RLVK-1 reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">Without it: a general model</p>
                <p className="vs-read">Discontinued on 19 May.</p>
                <ul>
                  <li>Takes "off therapy" and "ready to give up" as the answer.</li>
                  <li>Does not weigh who said it: the caregiver, or the prescriber.</li>
                </ul>
                <p className="vs-out"><span className="mark">Wrong</span>The patient is counted as lost.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">With RLVK-1 <span>Weighs who said it</span></p>
                <p className="vs-read">A therapy gap, not a discontinuation. The prescriber wants to restart.</p>
                <ul>
                  <li>"Not a d/c per MD": the prescriber's word decides the status.</li>
                  <li>"MD office never sent new rx": the next step sits with the prescriber's office.</li>
                  <li>"SP said no refills left" is the caregiver repeating the pharmacy, so it is held until the pharmacy record confirms it.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">Outcome</span>The office is asked for a new prescription, and the patient can restart.</p>
              </div>
            </div>
          </div>

          <div className="vs" id="vs-1" role="tabpanel" aria-labelledby="vs-t1">
            <div className="vs-note">
              <div className="vs-note-h"><b>Two notes, five days apart</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw"><small>25 Feb, nurse case manager</small>Spoke w/ payer re denial. <mark className="x">Reason given was step therapy not met</mark>, they want documentation of prior treatment.</p>
              <p className="raw"><small>2 Mar, reimbursement specialist</small>Rcvd copy of denial ltr from MD ofc, <mark>dated 02/24</mark>. Text: 'Your request for [THERAPY] has been denied. <mark>Reason: quantity limit exceeded</mark>. You may request a <mark>peer-to-peer review within 14 calendar days</mark> of the date of this notice.'</p>
              <p className="vs-key"><span><i className="x"></i>What a general reading leans on</span><span><i></i>What RLVK-1 reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">Without it: a general model</p>
                <p className="vs-read">Denied: step therapy not met.</p>
                <ul>
                  <li>Reads each note on its own, so the first reason stands.</li>
                  <li>The first note stops in the middle of a sentence, and nothing flags it.</li>
                </ul>
                <p className="vs-out"><span className="mark">Wrong</span>The appeal answers the wrong reason.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">With RLVK-1 <span>Ranks a document above a spoken reason</span></p>
                <p className="vs-read">Denied: quantity limit exceeded. The spoken reason is superseded.</p>
                <ul>
                  <li>A document outranks a spoken reason: the payer's own letter decides.</li>
                  <li>The earlier reason is kept as superseded, so the days it cost stay visible.</li>
                  <li>The letter is dated 24 Feb, so the 14-day window for a peer-to-peer review is already running.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">Outcome</span>The letter of medical necessity answers the quantity limit, inside the window.</p>
              </div>
            </div>
          </div>

          <div className="vs" id="vs-2" role="tabpanel" aria-labelledby="vs-t2">
            <div className="vs-note">
              <div className="vs-note-h"><b>One line from a nurse case manager</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw"><mark className="x">PA apprvd</mark> thru 2/28/27 <mark>per payer rep</mark> (ref 7731942). copay $1,250/fill, ded not met. pt enrolled in copay prog 3/11, ID pending. Rx triaged to [SP-1] 3/11 - <mark>they need new rx w/ updated wt</mark>. <mark>ship date TBD</mark>. LVM for mom.</p>
              <p className="vs-key"><span><i className="x"></i>What a general reading leans on</span><span><i></i>What RLVK-1 reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">Without it: a general model</p>
                <p className="vs-read">Authorization approved.</p>
                <ul>
                  <li>Finds the fact it was asked for.</li>
                  <li>Returns three of the eleven facts in the line, and loses eight.</li>
                </ul>
                <p className="vs-out"><span className="mark">Incomplete</span>The next delay goes unseen. It took 8 of the 13 days that followed.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">With RLVK-1 <span>Keeps every fact, with its evidence</span></p>
                <p className="vs-read">Approved, and the next blocker is already named.</p>
                <ul>
                  <li>Eleven facts, each with the words that support it.</li>
                  <li>"they need new rx w/ updated wt": an open item, owned by the prescriber's office. Until it closes there is no ship date.</li>
                  <li>"per payer rep": the end date is held until the approval letter arrives.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">Outcome</span>The open item has an owner on day one.</p>
              </div>
            </div>
          </div>
          </div>
          <p className="fine vs-fine">Illustrations on synthetic notes. They show how the model is built to read a note, and are not a benchmark.</p>
        </div>
      </section>

      <section id="data">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Your data</p><h2>What carries between programs is method, not data.</h2></div>
            <p className="lede">Customer data trains no model for anyone else.</p>
          </div>
          <div className="two">
            <div>
              <b>Carries from one program to the next</b>
              <ul>
                <li>How to read a note: who said it, and which source decides</li>
                <li>What counts as verified, and what has to be held</li>
                <li>The shorthand and the process, from the knowledge graph</li>
              </ul>
            </div>
            <div className="dk">
              <b>Stays inside your program</b>
              <ul>
                <li>Your records and your care-team notes</li>
                <li>Your rules, next actions and approved content</li>
                <li>The answers and findings drawn from your data</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="measure">
        <div className="wrap">
          <div className="head">
            <div><p className="label">How it is measured</p><h2>Measured on your data before anyone relies on it.</h2></div>
            <p className="lede">We do not ask you to take a benchmark on trust. A pilot scores the model against your own records.</p>
          </div>
          <div className="pillars three">
            <div><b>A question bank.</b><span>Recall and precision are measured against questions with known answers.</span></div>
            <div><b>A backtest.</b><span>Findings are checked against what your own records show happened next.</span></div>
            <div><b>A control group.</b><span>Part of the program is held back, so the lift is measured and not assumed.</span></div>
          </div>
          <p className="fine">The accuracy target is about 99%. It is a target, not a published result.</p>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="wrap">
          <h2>Start with a measured pilot.</h2>
          <p className="lede">A first engagement can start with one brand or one program, in your own environment if you prefer.</p>
          <ol className="pilot">
            <li>Connect the data and set the baseline</li>
            <li>Backtest on past starts</li>
            <li>Pilot with a control group</li>
          </ol>
          <div className="cta">
            <a className="btn" href="sms:+16177759355"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>Message us</a>
            <a className="btn ghost" href="tel:+16177759355"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2L21 14.5v3a2.5 2.5 0 0 1-2.7 2.5A17 17 0 0 1 4 5.7 2.5 2.5 0 0 1 6.5 3z"/></svg>Call us</a>
          </div>
          <p className="fine">Message us opens your messaging app. On a computer without one, <button type="button" className="copy" id="copyNum" aria-live="polite">copy our number</button>.</p>
        </div>
      </section>
    </main>
  )
}
