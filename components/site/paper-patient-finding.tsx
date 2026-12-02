"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// White paper: patient finding without patient targeting.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function PatientFindingPaper() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <article className="art">
        <header className="phero art-h">
          <div className="wrap">
            <p className="crumb"><Link href="/resources">Resources</Link><span>White paper</span></p>
            <h1>Patient finding without patient targeting</h1>
            <p className="lede">A rare-disease brand has to find patients who have not been diagnosed yet. It must also never target a patient. Both are possible when the two kinds of data are kept apart.</p>
            <p className="art-m">4 minute read, with three figures to work through</p>
          </div>
        </header>
        <div className="wrap paper">
          <nav className="toc" id="toc" aria-label="On this page">
            <b>On this page</b>
            <a href="#p-gap">The diagnosis gap</a>
            <a href="#p-rule">Two layers, never joined</a>
            <a href="#p-count">What crosses the line</a>
            <a href="#p-field">What the field sees</a>
            <a href="#p-proof">Knowing it worked</a>
            <a href="#p-ask">Questions for a vendor</a>
          </nav>
          <div className="prose">
            <div className="keys">
              <b>In brief</b>
              <ul>
                <li>Patient data and physician data sit in two layers that are never joined.</li>
                <li>One thing crosses between them: a count for each physician, shown as a tier. Counts under 11 are never shown.</li>
                <li>The field sees a physician, a tier and a next step. Never a patient.</li>
              </ul>
            </div>

            <h2 id="p-gap">The patients exist. The diagnosis does not.</h2>
            <p>In one study of adults with a rare metabolic disorder, the average delay from first symptoms to diagnosis was 12.6 years. For most of that time the signs are scattered across specialties: an emergency visit here, a specialist referral there. No single physician sees the whole pattern, so nobody orders the test.</p>
            <p>A brand cannot fix that by looking for patients. It can help the physicians who are already seeing them.</p>

            <h2 id="p-rule">The rule: a physician, never a patient</h2>
            <p>A commercial team may educate physicians. It may not target a patient, and it may not learn which patient is behind a signal. So the work is done in two layers that are never joined.</p>
            <figure className="fig">
      <div className="wall" role="group" aria-label="Illustration of two layers that are never joined. The patient layer holds anonymous patients in aggregate; the physician layer holds each physician's own signals by identifier. Only a tier crosses to the field worklist, which shows a physician, a tier and a next step.">
              <div className="wall-h"><b>Two layers, never joined</b><span className="synth">Illustration, synthetic data</span></div>
              <div className="lanes">
                <div className="lane pat">
                  <div className="lane-h"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Patient layer</div>
                  <span>Anonymous, in aggregate</span>
                  <ul><li>Patients who fit the pattern, as tokens</li><li>A count for each physician</li><li>Counts under 11 are never shown</li></ul>
                </div>
                <div className="never"><span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>Never joined</span></div>
                <div className="lane hcp">
                  <div className="lane-h"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>Physician layer</div>
                  <span>By identifier</span>
                  <ul><li>Read the testing guide</li><li>Asked the MSL about gene panels</li><li>Opened the testing email</li></ul>
                </div>
              </div>
              <div className="down">
                <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>A tier, in aggregate</span>
                <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>Their own signals</span>
              </div>
              <div className="reach">
                <div><code>1•••••774</code><small>Emergency medicine</small></div>
                <span className="tier s">Strong</span>
                <button type="button" className="act" data-brief="" data-why="Strong tier this week. Their own signal: read the testing guide." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button>
                <p>The field sees a physician, a tier and a next step. Never a patient.</p>
              </div>
            </div>
              <figcaption><b>Figure 1.</b> The patient layer is anonymous and in aggregate. The physician layer holds only what a physician did themselves. Select Send brief to see what a brief contains, and the fields behind it.</figcaption>
            </figure>
            <ul>
              <li><b>The patient layer is anonymous.</b> Records are tokenized, so the same patient can be followed across sources without anyone knowing who the patient is. In this layer, patients who match the pattern of diagnosed patients are flagged.</li>
              <li><b>The physician layer is by identifier.</b> It holds what a physician has done themselves: read a testing guide, asked a medical science liaison a question, opened an email.</li>
            </ul>

            <h2 id="p-count">What crosses the line, and what never does</h2>
            <p>One thing crosses from the first layer to the second: a count for each physician, shown as a tier. Strong, Possible or Weak. Counts under 11 are never shown, so a number can never point to a person.</p>
            <figure className="fig">
              <div className="cnt" id="cnt" data-state="masked">
                <div className="rd-h"><b>What a count becomes</b><span className="synth">Illustration, example cut points</span></div>
                <label className="cnt-l" htmlFor="cntRange">Anonymous patients who fit the pattern, for one physician</label>
                <div className="cnt-r"><input type="range" id="cntRange" min="1" max="60" step="1" defaultValue="7" /><output id="cntN" htmlFor="cntRange">7</output></div>
                <div className="cnt-g">
                  <div className="cnt-c"><span className="cnt-k">In the patient layer</span><b id="cntIn">7 patients, as tokens</b><small>Anonymous. Nobody on the commercial side sees this number.</small></div>
                  <div className="never"><span><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>A tier only</span></div>
                  <div className="cnt-c" aria-live="polite"><span className="cnt-k">On the field worklist</span><b><span className="tier none" id="cntOut">Nothing</span></b><small id="cntWhy">Counts under 11 are never shown.</small></div>
                </div>
              </div>
              <figcaption><b>Figure 2.</b> Move the slider. Under 11, the commercial side sees nothing. From 11 up it sees a tier, and never the number. The cut points between tiers here are examples.</figcaption>
            </figure>

            <h2 id="p-field">What the field sees</h2>
            <p>A weekly worklist. Each row is a physician, a tier, the physician's own recent signal and a next step. There is no patient on it, and no count.</p>
            <figure className="fig">
              <div className="sch">
                <div className="rd-h"><b>One row of the worklist</b><span className="synth">Illustration</span></div>
                <dl className="schema">
                  <div><dt>physician</dt><dd>masked identifier</dd></div>
                  <div><dt>specialty</dt><dd>text</dd></div>
                  <div><dt>tier</dt><dd>Strong, Possible or Weak</dd></div>
                  <div><dt>own_signal</dt><dd>what the physician did themselves</dd></div>
                  <div><dt>next_step</dt><dd>set by your rules</dd></div>
                  <div><dt>content</dt><dd>an approved piece, with its version</dd></div>
                  <div><dt>approved_by</dt><dd>a person, before anything is sent</dd></div>
                  <div className="no"><dt>patient</dt><dd>not a field</dd></div>
                  <div className="no"><dt>count</dt><dd>not a field</dd></div>
                </dl>
              </div>
              <figcaption><b>Figure 3.</b> The fields of one worklist row. A patient and a count are not among them, so neither can be shown by mistake.</figcaption>
            </figure>
            <p>What the physician hears is education, in approved content: what to look for, and when to test. Never which patient.</p>

            <h2 id="p-proof">How you know it worked</h2>
            <p>One physician in ten is held back as a control group. The lift is the difference between the physicians who were reached and the ones who were not. It is measured, not assumed.</p>

            <h2 id="p-ask">Four questions to ask any vendor</h2>
            <p>Select a question to see what a good answer sounds like.</p>
            <div className="faq">
              <details>
                <summary>Can a patient's record ever appear next to a physician's name?</summary>
                <p>It should not be possible. Look for two layers that are never joined, with only an aggregate crossing between them.</p>
              </details>
              <details>
                <summary>What is the smallest count you will show?</summary>
                <p>There should be a floor. Ours is 11: counts under 11 are never shown, and the field sees a tier, not the number.</p>
              </details>
              <details>
                <summary>Who approves the content and the next step before anything is sent?</summary>
                <p>A person, working from content your company has already approved. Nothing should be sent on its own.</p>
              </details>
              <details>
                <summary>How is the lift measured, and against what?</summary>
                <p>Against a control group that was held back. Ours is one physician in ten.</p>
              </details>
            </div>

            <p className="fine art-f">Patient Find is available as a preview. Source for the delay to diagnosis: Rouyer et al., European Journal of Neurology, 2024.</p>
          </div>
        </div>
      </article>

      <section className="tight" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/security">
              <span className="res-k">Security</span>
              <h2>Where it runs, what it sees and who approves</h2>
              <p>The four rules that hold in every program, and five ways to run the platform.</p>
              <span className="res-m">See security<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/resources/patient-services-glossary">
              <span className="res-k">Reference</span>
              <h2>A glossary for patient services data</h2>
              <p>The terms a hub, a specialty pharmacy and a payer use, in plain language.</p>
              <span className="res-m">26 terms<i className="arrows"></i></span>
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
      <dialog className="brief" id="brief" aria-labelledby="briefTitle">
        <div className="brief-in">
          <div className="brief-h">
            <p className="brief-k">Brief <span className="synth">Preview, synthetic data</span></p>
            <button type="button" className="brief-x" id="briefClose" aria-label="Close the brief"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          </div>
          <h3 id="briefTitle">Brief for <code id="bfId">1•••••774</code></h3>
          <p className="brief-sub"><span id="bfSpec">Emergency medicine</span><span className="tier s" id="bfTier">Strong</span></p>
          <div className="seg" id="briefTabs" role="tablist" aria-label="The brief, or the fields behind it">
            <button type="button" role="tab" id="bf-t0" aria-controls="bf-0" aria-selected="true">Brief</button>
            <button type="button" role="tab" id="bf-t1" aria-controls="bf-1" aria-selected="false">Schema</button>
          </div>
          <div className="stack bstack">
            <div className="bf on" id="bf-0" role="tabpanel" aria-labelledby="bf-t0">
              <dl className="bf-rows">
                <div><dt>Why now</dt><dd id="bfWhy">Strong tier this week. Their own signal: read the testing guide.</dd></div>
                <div><dt>What they hear</dt><dd id="bfMsg">What to look for and when to test.</dd></div>
                <div><dt>Approved content</dt><dd id="bfContent">Testing guide, approved version</dd></div>
                <div><dt>Channel</dt><dd id="bfChannel">Email from the field team</dd></div>
                <div><dt>Never included</dt><dd>A patient, a count, or anything from a patient's record.</dd></div>
              </dl>
            </div>
            <div className="bf" id="bf-1" role="tabpanel" aria-labelledby="bf-t1">
              <dl className="schema">
                <div><dt>physician</dt><dd>masked identifier</dd></div>
                <div><dt>specialty</dt><dd>text</dd></div>
                <div><dt>tier</dt><dd>Strong, Possible or Weak</dd></div>
                <div><dt>trigger</dt><dd>the physician's own signal, or an open decision window</dd></div>
                <div><dt>message</dt><dd>from approved content only</dd></div>
                <div><dt>content</dt><dd>an approved piece, with its version</dd></div>
                <div><dt>channel</dt><dd>email or rep visit</dd></div>
                <div><dt>approved_by</dt><dd>a person, before anything is sent</dd></div>
                <div className="no"><dt>patient</dt><dd>not a field</dd></div>
              </dl>
            </div>
          </div>
          <p className="fine brief-n">Every brief has the same fields. Illustration: nothing is sent from this page.</p>
          <div className="brief-f">
            <p className="brief-st" aria-live="polite"><span className="mark" id="bfMark">Draft</span><span id="bfState">A person approves before it is sent.</span></p>
            <div className="brief-b"><button type="button" className="step-btn go" id="bfApprove">Approve</button><button type="button" className="step-btn" id="bfDone">Close</button></div>
          </div>
        </div>
      </dialog>
    </main>
  )
}
