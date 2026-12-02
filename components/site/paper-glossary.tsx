"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// Reference: a glossary for patient services data.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function GlossaryPaper() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <article className="art">
        <header className="phero art-h">
          <div className="wrap">
            <p className="crumb"><Link href="/resources">Resources</Link><span>Reference</span></p>
            <h1>A glossary for patient services data</h1>
            <p className="lede">The terms a hub, a specialty pharmacy and a payer use, in plain language. Written for people who read the dashboards and never see the notes behind them.</p>
            <p className="art-m">26 terms, in four groups</p>
          </div>
        </header>
        <div className="wrap paper">
          <nav className="toc" id="toc" aria-label="On this page">
            <b>On this page</b>
            <a href="#g-program">The program</a>
            <a href="#g-payer">The payer</a>
            <a href="#g-path">The patient's path</a>
            <a href="#g-data">The data</a>
          </nav>
          <div className="prose gl" id="gl">
            <figure className="fig first">
              <div className="gp">
                <div className="rd-h"><b>From a referral to a refill</b><span className="synth">The usual order. Programs differ.</span></div>
                <ol className="gl-path">
                  <li><a href="#t-referral"><i>1</i>Referral</a></li>
                  <li><a href="#t-benefits-verification"><i>2</i>Benefits verification</a></li>
                  <li><a href="#t-prior-authorization"><i>3</i>Prior authorization</a></li>
                  <li><a href="#t-triage"><i>4</i>Triage</a></li>
                  <li><a href="#t-new-patient-start"><i>5</i>First shipment</a></li>
                  <li><a href="#t-persistence"><i>6</i>Refills</a></li>
                </ol>
              </div>
              <figcaption><b>Figure 1.</b> Where the terms sit on a patient's path. Select a step to go to its term.</figcaption>
            </figure>
            <div className="gl-bar">
              <label className="gl-find"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/></svg><input type="search" id="glFind" placeholder="Filter the terms" aria-label="Filter the terms" autoComplete="off" /></label>
              <p className="gl-n" id="glN" aria-live="polite">26 terms</p>
            </div>
            <p className="gl-none" id="glNone" hidden>No term matches. Try a shorter word.</p>

            <div className="gl-group">
            <h2 id="g-program">The program</h2>
            <dl className="terms">
            <div id="t-hub"><dt>Hub</dt><dd>The patient services program a manufacturer sets up for a specialty therapy. It helps a patient get from prescription to first shipment: checking coverage, supporting the prior authorization and arranging copay help.</dd></div>
            <div id="t-specialty-pharmacy"><dt>Specialty pharmacy (SP)</dt><dd>A pharmacy that dispenses therapies needing special handling or support. It ships the therapy and manages the refills.</dd></div>
            <div id="t-case-manager"><dt>Case manager</dt><dd>The nurse or coordinator who follows one patient through the program, and writes most of the notes.</dd></div>
            <div id="t-referral"><dt>Referral</dt><dd>The prescriber's request that starts a patient in the program.</dd></div>
            <div id="t-benefits-verification"><dt>Benefits verification</dt><dd>Checking what a patient's plan covers and what the patient will pay. Also called a benefits investigation.</dd></div>
            <div id="t-triage"><dt>Triage</dt><dd>Routing a prescription to the pharmacy that can fill it.</dd></div>
            <div id="t-copay-program"><dt>Copay program</dt><dd>Help from the manufacturer with a patient's out-of-pocket cost.</dd></div>
            </dl>
            </div>

            <div className="gl-group">
            <h2 id="g-payer">The payer</h2>
            <dl className="terms">
            <div id="t-prior-authorization"><dt>Prior authorization (PA)</dt><dd>The payer's approval, required before it will cover the therapy.</dd></div>
            <div id="t-step-therapy"><dt>Step therapy</dt><dd>A payer rule that a patient must try another therapy first.</dd></div>
            <div id="t-quantity-limit"><dt>Quantity limit</dt><dd>A payer cap on how much can be dispensed in a period.</dd></div>
            <div id="t-denial"><dt>Denial</dt><dd>The payer's refusal of a request. The reason in the denial letter decides what an appeal has to answer.</dd></div>
            <div id="t-appeal"><dt>Appeal</dt><dd>A request that the payer reconsider a denial.</dd></div>
            <div id="t-peer-to-peer-review"><dt>Peer-to-peer review (P2P)</dt><dd>A call between the prescriber and the payer's medical reviewer about a denial. It usually has to be requested within a set number of days.</dd></div>
            <div id="t-letter-of-medical-necessity"><dt>Letter of medical necessity (LMN)</dt><dd>The prescriber's written case for why this patient needs this therapy.</dd></div>
            </dl>
            </div>

            <div className="gl-group">
            <h2 id="g-path">The patient's path</h2>
            <dl className="terms">
            <div id="t-new-patient-start"><dt>New patient start</dt><dd>A patient's first shipment of the therapy.</dd></div>
            <div id="t-time-to-first-shipment"><dt>Time to first shipment</dt><dd>The days from referral to the first shipment. Also called time to therapy, or time to first fill.</dd></div>
            <div id="t-abandonment"><dt>Abandonment</dt><dd>A prescription that is approved or ready and never picked up or shipped.</dd></div>
            <div id="t-therapy-gap"><dt>Therapy gap</dt><dd>A period without therapy for a patient who has not stopped. Usually a stalled refill.</dd></div>
            <div id="t-discontinuation"><dt>Discontinuation (d/c)</dt><dd>A decision to stop therapy. It is not the same as a gap.</dd></div>
            <div id="t-persistence"><dt>Persistence</dt><dd>How long a patient stays on therapy without a gap that ends it.</dd></div>
            </dl>
            </div>

            <div className="gl-group">
            <h2 id="g-data">The data</h2>
            <dl className="terms">
            <div id="t-care-team-note"><dt>Care-team note</dt><dd>Free text written by a nurse or a case manager after a call or a task.</dd></div>
            <div id="t-token"><dt>Token</dt><dd>A stand-in for a patient's identity. It lets records about the same patient be linked without showing who the patient is.</dd></div>
            <div id="t-tier"><dt>Tier</dt><dd>On a Graffs.io worklist: Strong, Possible or Weak. It stands in for a count of anonymous patients, so the count itself is never shown.</dd></div>
            <div id="t-small-cell-rule"><dt>Small-cell rule</dt><dd>Counts under 11 are never shown, so a number cannot point to a person.</dd></div>
            <div id="t-closed-claims"><dt>Closed claims</dt><dd>Claims sourced from payers after they are settled. They show more of a patient's care than a single pharmacy feed, and they arrive with a lag.</dd></div>
            <div id="t-control-group"><dt>Control group</dt><dd>Physicians or patients held back from an action, so its effect can be measured.</dd></div>
            </dl>
            </div>

            <p className="fine art-f">Definitions are general. A program's own terms and contracts decide what each one means for that program.</p>
          </div>
        </div>
      </article>

      <section className="tight" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/resources/what-a-care-team-note-says">
              <span className="res-k">Field notes</span>
              <h2>What a care-team note really says</h2>
              <p>Three notes that are easy to read wrong, and what each mistake costs a patient.</p>
              <span className="res-m">4 minute read<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/resources/patient-finding-without-patient-targeting">
              <span className="res-k">White paper</span>
              <h2>Patient finding without patient targeting</h2>
              <p>How a brand can reach the physicians of undiagnosed patients and still keep every patient anonymous.</p>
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
