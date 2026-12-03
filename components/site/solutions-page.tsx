"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// The Solutions page: the three solutions, and what teams use them for.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function SolutionsPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="label">Solutions</p>
          <h1>Three solutions along the patient journey.</h1>
          <p className="lede">Each one answers a question a commercial team asks every week, and shows the evidence behind the answer.</p>
        </div>
      </section>

      <section className="tight" id="list">
        <div className="wrap">
          <div className="res three sol">
            <Link className="res-card" href="/solutions/patient-find">
              <span className="sol-k"><span className="res-k">Find and reach</span><span className="mark">Preview</span></span>
              <h2>Patient Find</h2>
              <p>Which physicians should we reach, and why now? A tier for each physician, from anonymous patients who fit the pattern.</p>
              <span className="case-for"><span><b>For</b>Brand and field teams</span><span><b>Metric</b>Time to diagnosis, new patient starts</span></span>
              <span className="res-m">See Patient Find<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/solutions/market-access-intelligence">
              <span className="sol-k"><span className="res-k">Start</span></span>
              <h2>Market Access Intelligence</h2>
              <p>What is holding up each new start? Every step from referral to first shipment, payer by payer.</p>
              <span className="case-for"><span><b>For</b>Market access and patient services</span><span><b>Metric</b>Time to first shipment</span></span>
              <span className="res-m">See Market Access Intelligence<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/solutions/adherence-intelligence">
              <span className="sol-k"><span className="res-k">Stay</span></span>
              <h2>Adherence Intelligence</h2>
              <p>Why do refills stall? The reason behind each gap, read from the care-team notes.</p>
              <span className="case-for"><span><b>For</b>Patient services</span><span><b>Metric</b>Persistence</span></span>
              <span className="res-m">See Adherence Intelligence<i className="arrows"></i></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="soft" id="scenarios">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Scenarios</p><h2>Twelve things teams use it for.</h2></div>
            <p className="lede">Select a team to see its scenarios. A mark shows what is still in preview.</p>
          </div>
          <div className="bar-row">
            <div className="seg" id="scnTabs" role="tablist" aria-label="Scenarios by team">
              <button type="button" role="tab" aria-controls="scn" aria-selected="true" data-team="">All teams</button>
              <button type="button" role="tab" aria-controls="scn" aria-selected="false" data-team="brand">Brand</button>
              <button type="button" role="tab" aria-controls="scn" aria-selected="false" data-team="field">Field</button>
              <button type="button" role="tab" aria-controls="scn" aria-selected="false" data-team="services">Patient services</button>
              <button type="button" role="tab" aria-controls="scn" aria-selected="false" data-team="access">Market access</button>
            </div>
            <p className="scn-n" id="scnN" aria-live="polite">12 scenarios</p>
          </div>
          <div className="scn" id="scn">
            <article data-team="brand field">
              <p className="scn-k"><span><Link href="/solutions/patient-find">Patient Find</Link> <span className="ctx">Rare disease</span></span><span className="mark">Preview</span></p>
              <h3>Find the physicians of undiagnosed patients</h3>
              <p>Anonymous patients who match the pattern of diagnosed patients are flagged. The field sees a tier for each physician, never a patient.</p>
            </article>
            <article data-team="brand field">
              <p className="scn-k"><span><Link href="/solutions/patient-find">Patient Find</Link> <span className="ctx">Oncology</span></span><span className="mark">Preview</span></p>
              <h3>Reach a physician before the treatment choice</h3>
              <p>Three decision moments are flagged: first treatment, switch and next line.</p>
            </article>
            <article data-team="field brand">
              <p className="scn-k"><span><Link href="/solutions/patient-find">Patient Find</Link></span><span className="mark">Preview</span></p>
              <h3>Give the field a weekly worklist</h3>
              <p>A physician, a tier, their own signal and a next step, with a brief built from approved content only.</p>
            </article>
            <article data-team="brand">
              <p className="scn-k"><span><Link href="/solutions/patient-find">Patient Find</Link></span><span className="mark">Preview</span></p>
              <h3>Measure the lift</h3>
              <p>One physician in ten is held back as a control group, so the lift is measured.</p>
            </article>
            <article data-team="access services">
              <p className="scn-k"><span><Link href="/solutions/market-access-intelligence">Market Access Intelligence</Link></span></p>
              <h3>See where new starts stall</h3>
              <p>Every step from referral to first shipment, and where patients drop.</p>
            </article>
            <article data-team="access">
              <p className="scn-k"><span><Link href="/solutions/market-access-intelligence">Market Access Intelligence</Link></span></p>
              <h3>Compare payers</h3>
              <p>Approvals, denials and the time each decision takes, payer by payer.</p>
            </article>
            <article data-team="access services">
              <p className="scn-k"><span><Link href="/solutions/market-access-intelligence">Market Access Intelligence</Link></span></p>
              <h3>Read what is behind a denial</h3>
              <p>The notes and documents on file, searchable in plain language.</p>
            </article>
            <article data-team="services">
              <p className="scn-k"><span><Link href="/solutions/adherence-intelligence">Adherence Intelligence</Link></span></p>
              <h3>Tell a stalled refill from a patient who quit</h3>
              <p>Care-team notes are read with the shipment and authorization records, on one timeline for each patient.</p>
            </article>
            <article data-team="services">
              <p className="scn-k"><span><Link href="/solutions/adherence-intelligence">Adherence Intelligence</Link></span></p>
              <h3>Know who is at risk of stopping</h3>
              <p>A risk score for each patient, with the drivers behind it.</p>
            </article>
            <article data-team="services">
              <p className="scn-k"><span><Link href="/solutions/adherence-intelligence">Adherence Intelligence</Link></span></p>
              <h3>Catch a gap from the notes</h3>
              <p>Alerts raised from what the care team wrote down.</p>
            </article>
            <article data-team="brand field services access">
              <p className="scn-k"><span><Link href="/platform#product">Every solution</Link></span></p>
              <h3>Ask a question in plain language</h3>
              <p>Chat on every screen. The answer comes with a chart you can change and add to a dashboard.</p>
            </article>
            <article data-team="brand field services access">
              <p className="scn-k"><span><Link href="/platform#product">Every solution</Link></span></p>
              <h3>Take the answer to a meeting</h3>
              <p>Dashboards people build themselves, and export to PDF, PowerPoint and Excel.</p>
            </article>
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
