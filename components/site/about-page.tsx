"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// The About page.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function AboutPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="label">About</p>
          <h1>We build the intelligence layer for commercial biopharma.</h1>
          <p className="lede">Graffs.io helps brand, patient services and market access teams find the patients they are missing and keep them on therapy, with the evidence behind every finding.</p>
        </div>
      </section>

      <section className="tight" id="why">
        <div className="wrap about-g">
          <div className="prose">
            <h2>Why we built it</h2>
            <p>The answers a brand needs most are rarely in a table. Why a start stalled, why a refill did not ship, why a request was denied: the reason is in what a nurse, a pharmacy or a payer wrote down.</p>
            <p>A general tool can read that text and sound sure of itself. In regulated work that is not enough. So we built a platform that reads the record, checks each claim against it and shows its evidence, and a model that is rewarded only for what can be checked.</p>
            <p>Graffs.io is led by people from commercial biopharma and enterprise AI.</p>
          </div>
          <dl className="about-facts">
            <div><dt>Customers</dt><dd>4</dd></div>
            <div><dt>Knowledge graph</dt><dd>1M+ nodes</dd></div>
            <div><dt>Our own model</dt><dd>RLVK-1</dd></div>
            <div><dt>Focus</dt><dd>Rare disease and oncology</dd></div>
          </dl>
        </div>
      </section>

      <section className="soft" id="principles">
        <div className="wrap">
          <div className="head">
            <div><p className="label">What we hold to</p><h2>Four principles, in every program.</h2></div>
            <p className="lede">They are the reason a compliance team can say yes.</p>
          </div>
          <div className="pillars">
            <div><b>Evidence first.</b><span>Every finding shows the record and the words it rests on.</span></div>
            <div><b>Patients stay anonymous.</b><span>Patients are never targeted. The field sees a physician, a tier and a next step.</span></div>
            <div><b>A person approves.</b><span>Nothing is sent or done until a person approves it.</span></div>
            <div><b>We go to the data.</b><span>The platform runs where your data is, so the data does not have to move.</span></div>
          </div>
        </div>
      </section>

      <section className="tight" id="next">
        <div className="wrap">
          <div className="res three">
            <Link className="res-card" href="/solutions">
              <span className="res-k">Solutions</span>
              <h2>Four solutions for the patient journey</h2>
              <p>Patient Find, Market Access Intelligence, Adherence Intelligence and Notes Intelligence.</p>
              <span className="res-m">See the solutions<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/model">
              <span className="res-k">Model</span>
              <h2>RLVK-1, our own pharma model</h2>
              <p>How it is fine-tuned, and how it reads a care-team note.</p>
              <span className="res-m">See the model<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/security">
              <span className="res-k">Security</span>
              <h2>Where it runs, what it sees and who approves</h2>
              <p>The rules for regulated work, and the cloud underneath.</p>
              <span className="res-m">See security<i className="arrows"></i></span>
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
