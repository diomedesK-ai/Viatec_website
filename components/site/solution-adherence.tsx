"use client"

import Link from "next/link"
import { AgentsBadge, AgentsButton, AgentsDrawer } from "./agents"
import { AD_AGENTS, AD_RUNS, AD_TEAM } from "./agents-adherence"
import { useCare } from "./use-care"

// Solution: Adherence Intelligence.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function AdherencePage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="crumb"><Link href="/solutions">Solutions</Link><span>Stay</span></p>
          <h1>Adherence Intelligence</h1>
          <p className="lede">Tell a stalled refill from a patient who quit, and see the reason behind each gap. At one customer this found more than $20M in three-year savings, in one month.</p>
          <p className="marks"><span className="mark ok">Reads the care-team notes</span><span className="mark ok">Every finding shows its evidence</span><AgentsBadge to="agents-stay" /></p>
          <p className="case-for"><span><b>For</b>Patient services</span><span><b>Metric</b>Persistence</span></p>
        </div>
      </section>

      <section className="tight" id="example">
        <div className="wrap">
          <p className="label">One refill gap</p>
          <div className="case solo" id="scn-stay">
            <div className="case-text">
              <h3>See why refills stall.</h3>
              <p className="case-lead">In a shipment feed, a refill that stalled and a patient who quit look the same. The care-team note tells them apart.</p>
              <dl className="case-rows">
                <div><dt>We read</dt><dd>Care-team notes with the shipment and authorization records.</dd></div>
                <div><dt>We show</dt><dd>The reason behind each gap, on the patient's timeline.</dd></div>
                <div><dt>The team gets</dt><dd>A risk score for each patient, with the drivers behind it.</dd></div>
              </dl>
              <p className="case-nav"><AgentsButton drawer="agents-stay" /></p>
            </div>
            <div className="case-ill">
              <div className="stay wait" id="stay" role="img" aria-label="Illustration: one refill gap, as the feed shows it and as the care-team note explains it, followed by the loop from a flagged gap to a shipped refill.">
                <div className="stay-feed">
                  <div className="stay-h"><b>The feed shows</b></div>
                  <dl><div><dt>Last shipment</dt><dd>19 Apr</dd></div><div><dt>Refill due</dt><dd>19 May</dd></div><div><dt>Shipped</dt><dd>No</dd></div></dl>
                  <p className="stay-q">Quit, or stalled? The feed cannot tell.</p>
                </div>
                <div className="stay-note">
                  <div className="stay-h"><b>The note says</b><span className="synth">Illustration, synthetic data</span></div>
                  <p className="stay-raw">Pt off therapy since ~5/19 per mom - <mark className="one">ran out</mark>, SP said no refills left, <mark className="one">MD office never sent new rx</mark>. <mark>Not a d/c per MD - wants to restart ASAP</mark>.</p>
                  <p className="stay-a">A stalled refill. The prescriber wants to restart.</p>
                </div>
                <div className="loop">
                  <ol>
                    <li>Gap flagged</li>
                    <li>Reason found</li>
                    <li>Owner alerted</li>
                    <li>Refill shipped</li>
                  </ol>
                  <div className="loop-back"></div>
                  <p className="loop-cap"><span>The outcome is kept, so the next finding can build on it.</span></p>
                </div>
              </div>
            </div>
            <AgentsDrawer id="agents-stay" product="Adherence Intelligence" team={AD_TEAM} agents={AD_AGENTS} runs={[AD_RUNS.stalled]} />
          </div>
        </div>
      </section>

      <section className="proof" id="proof">
        <div className="wrap">
          <p className="label">Proof</p>
          <div className="proof-main">
            <div>
              <h2><b>$20M+</b>in three-year savings, identified in one month.</h2>
              <p className="txt">At one US rare-disease biopharma it looked as if patients were quitting therapy. Graffs.io read more than 100,000 care-team notes with the shipment and authorization records, and showed that refills were stalling instead. The issue was caught and rectified.</p>
            </div>
            <blockquote>"This is an extremely critical insight for our overall business."<cite>VP of Market Access, rare-disease biopharma</cite></blockquote>
          </div>

          <div className="found" role="img" aria-label="How the issue was found: care-team notes, pharmacy shipments and payer authorizations were read together as one timeline for each patient, which showed three causes: shipment delays, payer-specific denials and handoffs nobody owned.">
            <div className="found-h"><b>How the issue was found</b><span>Three sources, one timeline, three causes</span></div>
            <div className="found-g">
              <div className="fd-col">
                <span>Care-team notes<small>More than 100,000 read</small></span>
                <span>Pharmacy shipments<small>Specialty pharmacy records</small></span>
                <span>Payer authorizations<small>Approvals and denials</small></span>
              </div>
              <svg className="fd-wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,15 C55,15 45,50 100,50"/><path d="M0,50 L100,50"/><path d="M0,85 C55,85 45,50 100,50"/></svg>
              <div className="fd-core">One timeline for each patient<small>Notes, shipments and authorizations, in order</small></div>
              <svg className="fd-wire" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,50 C55,50 45,15 100,15"/><path d="M0,50 L100,50"/><path d="M0,50 C55,50 45,85 100,85"/></svg>
              <div className="fd-col fd-out">
                <span>Shipment delays</span>
                <span>Payer-specific denials</span>
                <span>Handoffs nobody owned</span>
              </div>
            </div>
            <div className="found-r"><p>It looked like patients quitting therapy. <b>It was refills stalling, for three fixable reasons.</b></p><span className="mark">Caught and rectified</span></div>
          </div>

          <dl className="proof-facts">
            <div><dt>Customers</dt><dd>4</dd></div>
            <div><dt>Notes read in that program</dt><dd>100,000+</dd></div>
            <div><dt>Fixable causes found</dt><dd>3</dd></div>
          </dl>
          <p className="fine">Savings figure from the customer's own model.</p>
        </div>
      </section>

      <section className="soft" id="gets">
        <div className="wrap">
          <div className="head">
            <div><p className="label">What the team gets</p><h2>The reason, the risk and the next step.</h2></div>
            <p className="lede">It works from the care-team notes and the records a program already has, on one timeline for each patient.</p>
          </div>
          <div className="two">
            <div>
              <b>What it reads</b>
              <ul>
                <li>Care-team notes, shorthand included</li>
                <li>Specialty pharmacy shipment records</li>
                <li>Authorization and copay records</li>
              </ul>
            </div>
            <div>
              <b>What you get</b>
              <ul>
                <li>The reason behind each gap, on the patient's timeline</li>
                <li>A risk score for each patient, with the drivers behind it</li>
                <li>Alerts raised from the care-team notes</li>
                <li>Alerts sent to the owner of the next step <span className="mark">In development</span></li>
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
          <div className="scn">
            <article data-team="services">
              <h3>Tell a stalled refill from a patient who quit</h3>
              <p>Care-team notes are read with the shipment and authorization records, on one timeline for each patient.</p>
              <AgentsButton tile drawer="agents-stay" />
            </article>
            <article data-team="services">
              <h3>Know who is at risk of stopping</h3>
              <p>A risk score for each patient, with the drivers behind it.</p>
              <AgentsButton tile drawer="agents-more" run="run-ad-risk" />
            </article>
            <article data-team="services">
              <h3>Catch a gap from the notes</h3>
              <p>Alerts raised from what the care team wrote down.</p>
              <AgentsButton tile drawer="agents-more" run="run-ad-notes" />
            </article>
            <AgentsDrawer lone id="agents-more" product="Adherence Intelligence" team={AD_TEAM} agents={AD_AGENTS} runs={[AD_RUNS.risk, AD_RUNS.notes]} />
          </div>
        </div>
      </section>

      <section className="soft" id="questions">
        <div className="wrap faq-g">
          <div><p className="label">Questions</p><h2>What patient services teams ask us.</h2></div>
          <div className="faq">
            <details>
              <summary>How is this different from a persistency dashboard?</summary>
              <p>A dashboard counts the patients who stopped. Graffs.io reads the notes behind each gap, so a refill that is waiting on a prescription is not counted as a patient who quit.</p>
            </details>
            <details>
              <summary>Does it need new data?</summary>
              <p>No. It reads the care-team notes and the pharmacy, authorization and copay records a program already has.</p>
            </details>
            <details>
              <summary>How is the risk score built?</summary>
              <p>From drivers you can read. Each score comes with the drivers behind it, so a case manager can see why a patient was flagged.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="tight" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/resources/the-refill-that-looked-like-quitting">
              <span className="res-k">Case study</span>
              <h2>The refill that looked like a patient quitting</h2>
              <p>How one rare-disease program found more than $20M in three-year savings in a month.</p>
              <span className="res-m">3 minute read<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/solutions/notes-intelligence">
              <span className="res-k">Every stage</span>
              <h2>Notes Intelligence</h2>
              <p>How the care-team notes are read: who said it, which source decides and what is still open.</p>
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
