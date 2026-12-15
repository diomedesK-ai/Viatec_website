"use client"

import Link from "next/link"
import { AgentsBadge, AgentsButton, AgentsDrawer } from "./agents"
import { NI_AGENTS, NI_RUNS, NI_TEAM } from "./agents-notes"
import { useCare } from "./use-care"

// Solution: Notes Intelligence.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function NotesIntelligencePage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="crumb"><Link href="/solutions">Solutions</Link><span>Every stage</span></p>
          <h1>Notes Intelligence</h1>
          <p className="lede">Most of what happens to a patient between a referral and a refill is written down by a nurse or a case manager, in shorthand. Graffs.io reads those notes with the records: who said it, which source decides and what is still open.</p>
          <p className="marks"><span className="mark ok">Reads care-team notes, shorthand included</span><span className="mark ok">Every finding shows its evidence</span><AgentsBadge to="agents-notes" /></p>
          <p className="case-for"><span><b>For</b>Patient services and market access</span><span><b>Metric</b>Time to first shipment, persistence</span></p>
        </div>
      </section>

      <section className="soft" id="examples">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Three notes</p><h2>Three notes that are easy to read wrong.</h2></div>
            <p className="lede">Each one changes what happens to a patient. Select a note, and compare the easy reading with the right one.</p>
          </div>
          <div className="bar-row">
            <div className="seg" id="vsTabs" role="tablist" aria-label="Three care-team notes">
              <button type="button" role="tab" id="vs-t0" aria-controls="vs-0" aria-selected="true"><i>1</i>A gap that reads as quitting</button>
              <button type="button" role="tab" id="vs-t1" aria-controls="vs-1" aria-selected="false"><i>2</i>A reason the letter corrects</button>
              <button type="button" role="tab" id="vs-t2" aria-controls="vs-2" aria-selected="false"><i>3</i>A handoff nobody owned</button>
            </div>
            <span className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select a note</span>
          </div>
          <div className="stack">
          <div className="vs on" id="vs-0" role="tabpanel" aria-labelledby="vs-t0">
            <div className="vs-note">
              <div className="vs-note-h"><b>The care-team note</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw">Pt <mark className="x">off therapy</mark> since ~5/19 per mom - ran out, SP said no refills left, <mark>MD office never sent new rx</mark>. Family frustrated, <mark className="x">'ready to give up'</mark>. <mark>Not a d/c per MD - wants to restart ASAP</mark>.</p>
              <p className="vs-key"><span><i className="x"></i>What the easy reading leans on</span><span><i></i>What Graffs.io reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">The easy reading</p>
                <p className="vs-read">Discontinued on 19 May.</p>
                <ul>
                  <li>"Off therapy" and "ready to give up" sound like an ending.</li>
                  <li>It does not weigh who said it: the caregiver, or the prescriber.</li>
                </ul>
                <p className="vs-out"><span className="mark">What follows</span>The patient is counted as lost and gets no call.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">The right reading <span>Weighs who said it</span></p>
                <p className="vs-read">A therapy gap, not a discontinuation.</p>
                <ul>
                  <li>"Not a d/c per MD": the prescriber's word decides the status.</li>
                  <li>"MD office never sent new rx": the next step sits with the prescriber's office.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">What follows</span>The office is asked for a new prescription, and the patient can restart.</p>
              </div>
            </div>
          </div>
          <div className="vs" id="vs-1" role="tabpanel" aria-labelledby="vs-t1">
            <div className="vs-note">
              <div className="vs-note-h"><b>Two notes, five days apart</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw"><small>25 Feb, nurse case manager</small>Spoke w/ payer re denial. <mark className="x">Reason given was step therapy not met</mark>, they want documentation of prior treatment.</p>
              <p className="raw"><small>2 Mar, reimbursement specialist</small>Rcvd copy of denial ltr from MD ofc, <mark>dated 02/24</mark>. Text: 'Your request for [THERAPY] has been denied. <mark>Reason: quantity limit exceeded</mark>. You may request a <mark>peer-to-peer review within 14 calendar days</mark> of the date of this notice.'</p>
              <p className="vs-key"><span><i className="x"></i>What the easy reading leans on</span><span><i></i>What Graffs.io reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">The easy reading</p>
                <p className="vs-read">Denied: step therapy not met.</p>
                <ul>
                  <li>That is what the payer's representative said on the phone, and it is the first reason on file.</li>
                  <li>Each note is read on its own, so the first reason stands.</li>
                </ul>
                <p className="vs-out"><span className="mark">What follows</span>An appeal that answers the wrong reason, and is denied again.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">The right reading <span>Ranks a document above a spoken reason</span></p>
                <p className="vs-read">Denied: quantity limit exceeded. The clock is running.</p>
                <ul>
                  <li>A document outranks a spoken reason: the payer's own letter decides.</li>
                  <li>The letter is dated 24 February, so the 14-day window for a peer-to-peer review is already open.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">What follows</span>The appeal answers the reason in the letter, inside the window.</p>
              </div>
            </div>
          </div>
          <div className="vs" id="vs-2" role="tabpanel" aria-labelledby="vs-t2">
            <div className="vs-note">
              <div className="vs-note-h"><b>Two notes, a week apart</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw"><small>2 Mar, nurse case manager</small>PA apprvd. <mark className="x">Rx triaged to [SP-1] 3/2</mark>. Mom aware, expects call from SP to set up delivery.</p>
              <p className="raw"><small>9 Mar, nurse case manager</small>Mom called, no contact from SP. Called [SP-1]: <mark>no record of referral, fax not rcvd</mark>. <mark>Resent 3/9</mark>, SP to call pt w/in 48h.</p>
              <p className="vs-key"><span><i className="x"></i>What the easy reading leans on</span><span><i></i>What Graffs.io reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">The easy reading</p>
                <p className="vs-read">With the pharmacy since 2 March.</p>
                <ul>
                  <li>The status says the prescription was sent, and no record has changed it.</li>
                  <li>The week that follows is counted as the pharmacy's processing time.</li>
                </ul>
                <p className="vs-out"><span className="mark">What follows</span>Seven days go missing, and nobody is asked why.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">The right reading <span>Reads the notes with the timeline</span></p>
                <p className="vs-read">A handoff that never arrived. Seven days lost.</p>
                <ul>
                  <li>"No record of referral": the pharmacy never had the prescription, so its time starts on 9 March.</li>
                  <li>The seven days sit between the hub and the pharmacy, and are shown there.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">What follows</span>The lost week is on the timeline with its reason, so the handoff can be fixed.</p>
              </div>
            </div>
          </div>
          </div>
          <div className="agx-cue">
            <AgentsButton drawer="agents-notes" />
            <p className="fine vs-fine">Illustrations on synthetic notes. They show how the notes are read, and are not a benchmark.</p>
          </div>
          <AgentsDrawer lone follow="vs" id="agents-notes" product="Notes Intelligence" team={NI_TEAM} agents={NI_AGENTS} runs={[NI_RUNS.gap, NI_RUNS.letter, NI_RUNS.handoff]} />
        </div>
      </section>

      <section id="record">
        <div className="wrap">
          <div className="head">
            <div><p className="label">What is next</p><h2>One line of a note, kept as a record.</h2><p className="marks"><span className="mark">In development</span></p></div>
            <p className="lede">One line from a nurse case manager can hold eleven facts. The one that decides the ship date is rarely the one that was asked for.</p>
          </div>
          <div className="fig-g">
            <div className="solo-fig">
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
            </div>
            <div>
              <ul className="ticks">
                <li>Each fact tied to the words that support it</li>
                <li>Each fact linked to its event, such as an authorization or a discontinuation</li>
                <li>The right payer and the right pharmacy for the date of the note</li>
                <li>Each record checked before it is kept</li>
              </ul>
              <p className="more-line"><Link href="/resources/what-a-care-team-note-says">Read the field notes: what a care-team note really says</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="reads">
        <div className="wrap">
          <div className="head">
            <div><p className="label">What it reads</p><h2>The notes you already have, read with the records.</h2></div>
            <p className="lede">No team can read 100,000 notes, and a dashboard cannot read one. In one program Graffs.io read more than 100,000, together with the shipment and authorization records.</p>
          </div>
          <div className="two">
            <div>
              <b>What it reads</b>
              <ul>
                <li>Notes from nurse case managers, reimbursement specialists and hub staff</li>
                <li>The shorthand they are written in</li>
                <li>Documents on file, such as a payer's letter</li>
                <li>The hub, pharmacy, authorization and copay records the notes refer to</li>
              </ul>
            </div>
            <div>
              <b>What you get</b>
              <ul>
                <li>Every note on the patient's timeline, next to the records</li>
                <li>The reason behind a gap or a delay, with the words that support it</li>
                <li>Search across the notes, in plain language</li>
                <li>Alerts raised from what the notes say</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="scenarios">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Scenarios</p><h2>What teams use it for.</h2></div>
          </div>
          <div className="scn four">
            <article data-team="services access">
              <h3>Read every note, not a sample</h3>
              <p>In one program more than 100,000 care-team notes were read, with the shipment and authorization records.</p>
              <AgentsButton tile drawer="agents-more" run="run-ni-every" />
            </article>
            <article data-team="services access">
              <h3>Search the notes in plain language</h3>
              <p>Ask what the notes say about a payer, a pharmacy or a reason, and open the notes behind the answer.</p>
              <AgentsButton tile drawer="agents-more" run="run-ni-search" />
            </article>
            <article data-team="access services">
              <h3>Catch the reason the letter corrects</h3>
              <p>A document outranks what was said on the phone, and its date starts the appeal clock.</p>
              <AgentsButton tile drawer="agents-notes" run="run-ni-letter" />
            </article>
            <article data-team="services">
              <h3>Keep every fact in a line</h3>
              <p>One line of a note as a record, each fact tied to the words that support it.</p>
              <p className="scn-m"><span className="mark">In development</span></p>
              <AgentsButton tile drawer="agents-more" run="run-ni-record" />
            </article>
            <AgentsDrawer lone id="agents-more" product="Notes Intelligence" team={NI_TEAM} agents={NI_AGENTS} runs={[NI_RUNS.every, NI_RUNS.search, NI_RUNS.record]} />
          </div>
        </div>
      </section>

      <section className="soft" id="questions">
        <div className="wrap faq-g">
          <div><p className="label">Questions</p><h2>What teams ask about their notes.</h2></div>
          <div className="faq">
            <details>
              <summary>Which notes does it read?</summary>
              <p>The notes your patient services program already has: what nurse case managers, reimbursement specialists and hub staff write after each call. It does not read a physician's chart.</p>
            </details>
            <details>
              <summary>How is it different from a general AI model?</summary>
              <p>A general model tends to take the loudest phrase in a note as the answer. Graffs.io is built on RLVK-1, our own pharma model, which is built to weigh who said something and to rank a document above a spoken reason.</p>
            </details>
            <details>
              <summary>How do we know a reading is right?</summary>
              <p>Each finding shows the words it rests on, so a case manager can check it against the note. Recall and precision are measured on a question bank, and a person approves before anything is sent or done.</p>
            </details>
            <details>
              <summary>Do the notes have to leave our environment?</summary>
              <p>No. Graffs.io can run in your own environment, with no outside connection if you need that. Your data trains no one else's model.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="tight" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/model">
              <span className="res-k">Model</span>
              <h2>RLVK-1, our own pharma model</h2>
              <p>How it is fine-tuned, what it knows and how it is measured.</p>
              <span className="res-m">See the model<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/solutions/adherence-intelligence">
              <span className="res-k">Stay</span>
              <h2>Adherence Intelligence</h2>
              <p>Where reading the notes found more than $20M in three-year savings.</p>
              <span className="res-m">See the solution<i className="arrows"></i></span>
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
