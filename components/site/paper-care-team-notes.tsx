"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// Field notes: what a care-team note really says.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function CareTeamNotesPaper() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <article className="art">
        <header className="phero art-h">
          <div className="wrap">
            <p className="crumb"><Link href="/resources">Resources</Link><span>Field notes</span></p>
            <h1>What a care-team note really says</h1>
            <p className="lede">Most of what happens to a patient between a referral and a refill is written down by a nurse or a case manager, in shorthand. Three notes show how easily they are read wrong, and what each mistake costs.</p>
            <p className="art-m">4 minute read, with three notes to work through</p>
          </div>
        </header>
        <div className="wrap paper">
          <nav className="toc" id="toc" aria-label="On this page">
            <b>On this page</b>
            <a href="#n-gap">A gap that reads as quitting</a>
            <a href="#n-letter">A reason the letter corrects</a>
            <a href="#n-facts">One line, eleven facts</a>
            <a href="#n-why">Why it matters</a>
          </nav>
          <div className="prose">
            <div className="keys">
              <b>In brief</b>
              <ul>
                <li>A note records who said something, as well as what was said. The two readings can be opposite.</li>
                <li>A document outranks a spoken reason, and it starts a clock.</li>
                <li>One line can hold eleven facts. The one that decides the ship date is rarely the one that was asked for.</li>
              </ul>
            </div>

            <h2 id="n-gap">1. A gap that reads as quitting</h2>
            <p>The caregiver says the patient is off therapy. The prescriber says it is not a discontinuation. Both are in the same note.</p>
            <figure className="fig">
              <div className="rd" data-tabhost="" data-at="0">
                <div className="rd-h"><b>The care-team note</b><span className="synth">Illustration, synthetic data</span></div>
                <p className="raw">Pt <mark className="x">off therapy</mark> since ~5/19 per mom - ran out, SP said no refills left, <mark>MD office never sent new rx</mark>. Family frustrated, <mark className="x">'ready to give up'</mark>. <mark>Not a d/c per MD - wants to restart ASAP</mark>.</p>
                <div className="seg" data-tabs="" role="tablist" aria-label="Two readings of the first note">
                  <button type="button" role="tab" id="rd1-t0" aria-controls="rd1-0" aria-selected="true">The easy reading</button>
                  <button type="button" role="tab" id="rd1-t1" aria-controls="rd1-1" aria-selected="false">The right reading</button>
                </div>
                <div className="stack">
                  <div className="rd-p on" data-panel="" id="rd1-0" role="tabpanel" aria-labelledby="rd1-t0">
                    <b>Discontinued on 19 May.</b>
                    <p>"Off therapy" and "ready to give up" sound like an ending.</p>
                    <p className="rd-out"><span className="mark">What follows</span>The patient is counted as lost and gets no call.</p>
                  </div>
                  <div className="rd-p" data-panel="" id="rd1-1" role="tabpanel" aria-labelledby="rd1-t1">
                    <b>A therapy gap, not a discontinuation.</b>
                    <p>The prescriber says it is not a discontinuation and wants to restart. The next step sits with the prescriber's office, which never sent a new prescription.</p>
                    <p className="rd-out"><span className="mark ok">What follows</span>The office is asked for a new prescription, and the patient can restart.</p>
                  </div>
                </div>
              </div>
              <figcaption><b>Figure 1.</b> Switch between the two readings. The highlight shows the words each one leans on.</figcaption>
            </figure>

            <h2 id="n-letter">2. A reason the letter corrects</h2>
            <p>Two notes, five days apart. The first gives the reason for a denial as it was said on the phone. The second quotes the payer's letter.</p>
            <figure className="fig">
              <div className="rd" data-tabhost="" data-at="0">
                <div className="rd-h"><b>Two notes on one denial</b><span className="synth">Illustration, synthetic data</span></div>
                <p className="raw"><small>25 Feb, nurse case manager</small>Spoke w/ payer re denial. <mark className="x">Reason given was step therapy not met</mark>, they want documentation of prior treatment.</p>
                <p className="raw"><small>2 Mar, reimbursement specialist</small>Rcvd copy of denial ltr from MD ofc, <mark>dated 02/24</mark>. Text: 'Your request for [THERAPY] has been denied. <mark>Reason: quantity limit exceeded</mark>. You may request a <mark>peer-to-peer review within 14 calendar days</mark> of the date of this notice.'</p>
                <div className="seg" data-tabs="" role="tablist" aria-label="Two readings of the second pair of notes">
                  <button type="button" role="tab" id="rd2-t0" aria-controls="rd2-0" aria-selected="true">The easy reading</button>
                  <button type="button" role="tab" id="rd2-t1" aria-controls="rd2-1" aria-selected="false">The right reading</button>
                </div>
                <div className="stack">
                  <div className="rd-p on" data-panel="" id="rd2-0" role="tabpanel" aria-labelledby="rd2-t0">
                    <b>Denied: step therapy not met.</b>
                    <p>That is what the payer's representative said on the phone, and it is the first reason on file.</p>
                    <p className="rd-out"><span className="mark">What follows</span>An appeal that answers the wrong reason, and is denied again.</p>
                  </div>
                  <div className="rd-p" data-panel="" id="rd2-1" role="tabpanel" aria-labelledby="rd2-t1">
                    <b>Denied: quantity limit exceeded. The clock is running.</b>
                    <p>That is what the payer's letter says, and a document outranks a spoken reason. The letter is dated 24 February, so the 14-day window for a peer-to-peer review is already open.</p>
                    <p className="rd-out"><span className="mark ok">What follows</span>The appeal answers the reason in the letter, inside the window.</p>
                  </div>
                </div>
              </div>
              <figcaption><b>Figure 2.</b> The spoken reason and the written reason disagree. The right reading takes the letter, and its date.</figcaption>
            </figure>

            <h2 id="n-facts">3. One line, eleven facts</h2>
            <p>Asked whether the authorization came through, this note answers yes. It also says why the therapy still cannot ship.</p>
            <figure className="fig">
              <div className="xf" id="xf">
                <div className="rd-h"><b>One line from a nurse case manager</b><span className="synth">Illustration, synthetic data</span></div>
                <p className="raw xf-note"><span data-f="1">PA apprvd</span> <span data-f="2">thru 2/28/27</span> <span data-f="1 2">per payer rep</span> (<span data-f="3">ref 7731942</span>). <span data-f="4">copay $1,250/fill</span>, <span data-f="5">ded not met</span>. <span data-f="6">pt enrolled in copay prog 3/11</span>, <span data-f="7">ID pending</span>. <span data-f="8">Rx triaged to [SP-1] 3/11</span> - <span data-f="9">they need new rx w/ updated wt</span>. <span data-f="10">ship date TBD</span>. <span data-f="11">LVM for mom</span>.</p>
                <p className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select a fact to see the words it comes from</p>
                <ol className="xf-list">
                  <li><button type="button" data-f="1" aria-pressed="false"><b>Prior authorization</b><span>Approved</span><small>Said by the payer's representative, not yet in a letter</small></button></li>
                  <li><button type="button" data-f="2" aria-pressed="false"><b>Approved through</b><span>28 Feb 2027</span><small>Held until the approval letter arrives</small></button></li>
                  <li><button type="button" data-f="3" aria-pressed="false"><b>Payer reference</b><span>7731942</span></button></li>
                  <li><button type="button" data-f="4" aria-pressed="false"><b>Copay</b><span>$1,250 for each fill</span></button></li>
                  <li><button type="button" data-f="5" aria-pressed="false"><b>Deductible</b><span>Not met</span></button></li>
                  <li><button type="button" data-f="6" aria-pressed="false"><b>Copay program</b><span>Enrolled on 11 March</span></button></li>
                  <li><button type="button" data-f="7" aria-pressed="false"><b>Copay program ID</b><span>Pending</span><small>Open item</small></button></li>
                  <li><button type="button" data-f="8" aria-pressed="false"><b>Prescription</b><span>Routed to the specialty pharmacy on 11 March</span></button></li>
                  <li><button type="button" data-f="9" aria-pressed="true"><b>Pharmacy requirement</b><span>A new prescription, with the current weight</span><small>Open item, owned by the prescriber's office</small></button></li>
                  <li><button type="button" data-f="10" aria-pressed="false"><b>Ship date</b><span>Not set</span><small>Waits on the open item above</small></button></li>
                  <li><button type="button" data-f="11" aria-pressed="false"><b>Last contact</b><span>Voicemail left for the caregiver</span></button></li>
                </ol>
              </div>
              <figcaption><b>Figure 3.</b> The same line as a record: eleven facts, each tied to the words that support it. The pharmacy's request is the next blocker. In this case it took 8 of the 13 days that followed.</figcaption>
            </figure>

            <h2 id="n-why">Why it matters</h2>
            <p>Each of these is a few words in a note nobody had time to read twice. Across a program they add up to patients counted as lost, appeals that answer the wrong reason and days nobody can explain.</p>

            <p className="fine art-f">The notes on this page are illustrations on synthetic data. They show how RLVK-1 is built to read a note, and are not a benchmark.</p>
          </div>
        </div>
      </article>

      <section className="tight" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/solutions/notes-intelligence">
              <span className="res-k">Solution</span>
              <h2>Notes Intelligence</h2>
              <p>The solution that reads the notes, with the records they refer to.</p>
              <span className="res-m">See the solution<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/resources/the-refill-that-looked-like-quitting">
              <span className="res-k">Case study</span>
              <h2>The refill that looked like a patient quitting</h2>
              <p>How one rare-disease program found more than $20M in three-year savings in a month.</p>
              <span className="res-m">3 minute read<i className="arrows"></i></span>
            </Link>
          </div>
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
