"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// Case study: the refill that looked like a patient quitting.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function StalledRefillsPaper() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <article className="art">
        <header className="phero art-h">
          <div className="wrap">
            <p className="crumb"><Link href="/resources">Resources</Link><span>Case study</span></p>
            <h1>The refill that looked like a patient quitting</h1>
            <p className="lede">At one US rare-disease biopharma it looked as if patients were quitting therapy. They were not. Finding out took one month.</p>
            <p className="art-m">3 minute read, with two figures</p>
          </div>
        </header>
        <div className="wrap paper">
          <nav className="toc" id="toc" aria-label="On this page">
            <b>On this page</b>
            <a href="#c-saw">What the team saw</a>
            <a href="#c-read">What was read</a>
            <a href="#c-showed">What it showed</a>
            <a href="#c-worth">What it was worth</a>
            <a href="#c-why">Why it was not seen before</a>
          </nav>
          <div className="prose">
            <dl className="art-facts">
              <div><dt>Three-year savings identified</dt><dd>$20M+</dd></div>
              <div><dt>Care-team notes read</dt><dd>100,000+</dd></div>
              <div><dt>Time to the finding</dt><dd>1 month</dd></div>
            </dl>

            <h2 id="c-saw">What the team saw</h2>
            <p>Refills that were due and had not shipped. In a shipment feed, a patient who has quit and a patient whose refill is stalled look exactly the same: a date that passes with no shipment.</p>
            <figure className="fig">
              <div className="rd tl" data-tabhost="" data-at="0">
                <div className="rd-h"><b>One late refill, seen two ways</b><span className="synth">Illustration, synthetic data</span></div>
                <div className="seg" data-tabs="" role="tablist" aria-label="Two views of one late refill">
                  <button type="button" role="tab" id="tl-t0" aria-controls="tl-0" aria-selected="true">The shipment feed</button>
                  <button type="button" role="tab" id="tl-t1" aria-controls="tl-1" aria-selected="false">With the notes</button>
                </div>
                <div className="stack">
                  <div className="rd-p on" data-panel="" id="tl-0" role="tabpanel" aria-labelledby="tl-t0">
                    <ol className="tl-line">
                      <li className="ok"><b>Shipped</b><span>The last refill</span></li>
                      <li><b>Refill due</b><span>19 May</span></li>
                      <li className="miss"><b>No shipment</b><span>The date passes</span></li>
                      <li className="stop"><b>Counted as discontinued</b><span>After a set number of days</span></li>
                    </ol>
                    <p className="rd-out"><span className="mark">Looks like</span>A patient who quit therapy.</p>
                  </div>
                  <div className="rd-p" data-panel="" id="tl-1" role="tabpanel" aria-labelledby="tl-t1">
                    <ol className="tl-line five">
                      <li className="ok"><b>Shipped</b><span>The last refill</span></li>
                      <li><b>Refill due</b><span>19 May</span></li>
                      <li className="note"><b>No refills left</b><span>The pharmacy, in a note</span></li>
                      <li className="note"><b>New prescription not sent</b><span>The prescriber's office, in a note</span></li>
                      <li className="go"><b>Wants to restart</b><span>The prescriber: not a discontinuation</span></li>
                    </ol>
                    <p className="rd-out"><span className="mark ok">It is</span>A stalled refill, waiting on a new prescription.</p>
                  </div>
                </div>
              </div>
              <figcaption><b>Figure 1.</b> Switch between the two views. The shipment feed ends at a missing shipment. The notes say why. This is an illustration on synthetic data, not a record from the program.</figcaption>
            </figure>

            <h2 id="c-read">What was read</h2>
            <p>More than 100,000 care-team notes, together with the specialty pharmacy's shipment records and the payer authorizations. For each patient they were put on one timeline, in order.</p>
            <figure className="fig dk">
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
              <figcaption><b>Figure 2.</b> Three sources were read together as one timeline for each patient. That is what separated a stalled refill from a patient who had stopped.</figcaption>
            </figure>

            <h2 id="c-showed">What it showed</h2>
            <p>Patients were not quitting. Their refills were stalling, for three reasons that could be fixed.</p>
            <ul>
              <li><b>Shipment delays.</b></li>
              <li><b>Payer-specific denials.</b></li>
              <li><b>Handoffs nobody owned.</b></li>
            </ul>

            <h2 id="c-worth">What it was worth</h2>
            <p>More than $20M in three-year savings, identified within one month. The figure comes from the customer's own model. The issue was caught and rectified.</p>
            <blockquote>"This is an extremely critical insight for our overall business."<cite>VP of Market Access, rare-disease biopharma</cite></blockquote>

            <h2 id="c-why">Why it had not been seen before</h2>
            <p>The reason was never in a table. It was in what nurses and case managers wrote after each call. No team can read 100,000 notes, and a dashboard cannot read one.</p>

            <p className="fine art-f">The customer and the therapy are not named. The savings figure is the customer's own.</p>
          </div>
        </div>
      </article>

      <section className="tight" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/solutions/adherence-intelligence">
              <span className="res-k">Solution</span>
              <h2>Adherence Intelligence</h2>
              <p>The solution behind this finding: why refills stall, read from the care-team notes.</p>
              <span className="res-m">See the solution<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/resources/what-a-care-team-note-says">
              <span className="res-k">Field notes</span>
              <h2>What a care-team note really says</h2>
              <p>Three notes that are easy to read wrong, and what each mistake costs a patient.</p>
              <span className="res-m">4 minute read<i className="arrows"></i></span>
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
