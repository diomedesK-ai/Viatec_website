"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// The Resources page: the list of papers.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function ResourcesPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="label">Resources</p>
          <h1>Papers and guides for commercial biopharma teams.</h1>
          <p className="lede">Short papers for brand, patient services and market access teams, each with figures you can work through. Nothing to sign up for, and nothing to download.</p>
        </div>
      </section>

      <section className="tight" id="list">
        <div className="wrap">
          <div className="res">
            <Link className="res-card" href="/resources/patient-finding-without-patient-targeting">
              <span className="res-art" aria-hidden="true">
                <svg viewBox="0 0 320 132">
                  <rect className="bx" x="24" y="16" width="112" height="62" rx="12"/>
                  <circle className="tk" cx="50" cy="40" r="6"/><circle className="tk" cx="72" cy="40" r="6"/><circle className="tk" cx="94" cy="40" r="6"/><circle className="tk" cx="50" cy="60" r="6"/><circle className="tk" cx="72" cy="60" r="6"/>
                  <path className="dash" d="M160 8v74"/>
                  <circle className="lock" cx="160" cy="46" r="11"/><rect className="ink" x="155.5" y="45" width="9" height="7" rx="1.5"/><path className="ln" d="M157.5 45v-2.4a2.5 2.5 0 0 1 5 0V45"/>
                  <rect className="bx" x="184" y="16" width="112" height="62" rx="12"/>
                  <circle className="ln" cx="212" cy="40" r="7"/><path className="ln" d="M200 64a12 12 0 0 1 24 0"/><path className="bar" d="M236 38h44M236 50h34M236 62h40"/>
                  <path className="go" d="M80 78v20h64"/>
                  <rect className="pill" x="144" y="88" width="152" height="28" rx="14"/><circle className="dot" cx="162" cy="102" r="5"/><path className="bar" d="M176 102h52"/><rect className="ink" x="242" y="95" width="42" height="14" rx="7"/>
                </svg>
              </span>
              <span className="res-k">White paper</span>
              <h2>Patient finding without patient targeting</h2>
              <p>How a brand can reach the physicians of undiagnosed patients and still keep every patient anonymous.</p>
              <span className="res-m">4 minute read, 3 figures<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/resources/what-a-care-team-note-says">
              <span className="res-art" aria-hidden="true">
                <svg viewBox="0 0 320 132">
                  <rect className="bx" x="40" y="14" width="240" height="104" rx="14"/>
                  <rect className="hl x" x="58" y="31" width="58" height="14" rx="4"/><path className="bar" d="M126 38h132"/>
                  <path className="bar" d="M58 60h44"/><rect className="hl" x="112" y="53" width="112" height="14" rx="4"/><path className="bar" d="M234 60h24"/>
                  <rect className="hl x" x="58" y="75" width="74" height="14" rx="4"/><path className="bar" d="M142 82h30"/>
                  <rect className="hl" x="58" y="97" width="150" height="14" rx="4"/>
                </svg>
              </span>
              <span className="res-k">Field notes</span>
              <h2>What a care-team note really says</h2>
              <p>Three notes that are easy to read wrong, and what each mistake costs a patient.</p>
              <span className="res-m">4 minute read, 3 notes to work through<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/resources/the-refill-that-looked-like-quitting">
              <span className="res-art" aria-hidden="true">
                <svg viewBox="0 0 320 132">
                  <path className="ln" d="M36 58h96"/><path className="dash" d="M132 58h92"/><path className="go" d="M224 58h60"/>
                  <circle className="dot" cx="36" cy="58" r="7"/><circle className="dot" cx="84" cy="58" r="7"/><circle className="rng" cx="132" cy="58" r="7"/><circle className="rng g" cx="224" cy="58" r="7"/><circle className="dot" cx="284" cy="58" r="7"/>
                  <rect className="pill" x="143" y="22" width="70" height="22" rx="11"/><path className="bar" d="M155 33h46"/>
                  <path className="bar" d="M24 84h26M70 84h30M118 84h30"/><rect className="hl" x="196" y="78" width="60" height="13" rx="4"/><path className="bar" d="M268 84h30"/>
                  <path className="bar" d="M196 104h44"/>
                </svg>
              </span>
              <span className="res-k">Case study</span>
              <h2>The refill that looked like a patient quitting</h2>
              <p>How one rare-disease program found more than $20M in three-year savings in a month.</p>
              <span className="res-m">3 minute read, 2 figures<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/resources/patient-services-glossary">
              <span className="res-art" aria-hidden="true">
                <svg viewBox="0 0 320 132">
                  <rect className="pill" x="40" y="14" width="240" height="26" rx="13"/><circle className="ln" cx="58" cy="26" r="5"/><path className="ln" d="M62 30l4 4"/><path className="bar" d="M78 27h70"/>
                  <path className="ink-l" d="M40 60h56"/><path className="bar" d="M124 60h156"/>
                  <path className="rule" d="M40 72h240"/>
                  <path className="ink-l" d="M40 84h72"/><rect className="hl" x="124" y="77" width="120" height="14" rx="4"/>
                  <path className="rule" d="M40 96h240"/>
                  <path className="ink-l" d="M40 108h44"/><path className="bar" d="M124 108h132"/>
                </svg>
              </span>
              <span className="res-k">Reference</span>
              <h2>A glossary for patient services data</h2>
              <p>The terms a hub, a specialty pharmacy and a payer use, in plain language.</p>
              <span className="res-m">26 terms, with a filter<i className="arrows"></i></span>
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
