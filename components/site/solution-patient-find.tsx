"use client"

import Link from "next/link"
import { AgentsBadge, AgentsButton, AgentsDrawer } from "./agents"
import { PF_AGENTS, PF_RUNS, PF_TEAM } from "./agents-patient-find"
import { useCare } from "./use-care"

// Solution: Patient Find.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function PatientFindPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="crumb"><Link href="/solutions">Solutions</Link><span>Find and reach</span></p>
          <h1>Patient Find</h1>
          <p className="lede">Reach the physicians whose patients are still undiagnosed, or about to choose a treatment. The field sees a physician, a tier and a next step. Never a patient.</p>
          <p className="marks"><span className="mark">Preview</span><span className="mark ok">Patients stay anonymous</span><span className="mark ok">Lift measured against a control group</span><AgentsBadge to="agents-rare" /></p>
          <p className="case-for"><span><b>For</b>Brand and field teams</span><span><b>Metric</b>Time to diagnosis, new patient starts</span></p>
        </div>
      </section>

      <section className="tight" id="rare">
        <div className="wrap">
          <p className="label">In rare disease</p>
          <div className="case solo" id="scn-find">
            <div className="case-text">
              <p className="case-for"><span className="mark">Preview</span><span><b>Metric</b>Time to diagnosis</span></p>
              <h3>Find the undiagnosed patient's physician.</h3>
              <p className="case-lead"><b>12.6 years</b>is the average delay from first symptoms to diagnosis in a study of adults with a rare metabolic disorder. The signs are scattered across specialties for years.</p>
              <dl className="case-rows">
                <div><dt>We flag</dt><dd>Anonymous patients who match the pattern of diagnosed patients.</dd></div>
                <div><dt>The field sees</dt><dd>A weekly worklist of physicians, each with a tier. Never a patient.</dd></div>
                <div><dt>Physicians hear</dt><dd>What to look for and when to test.</dd></div>
              </dl>
              <p className="fine src">Source: Rouyer et al., European Journal of Neurology, 2024.</p>
              <p className="case-nav"><AgentsButton drawer="agents-rare" /></p>
            </div>
            <div className="case-ill">
              <div className="ill" role="group" aria-label="Illustration of a weekly worklist: four physicians shown by masked identifier and specialty, each with a tier, their own recent signal and a next step. Each next step opens the brief.">
                <div className="ill-h"><b>This week's worklist</b><span className="synth">Illustration, synthetic data</span></div>
                <div className="tiers"><span>Strong <b>326</b></span><span>Possible <b>634</b></span><span>Weak <b>640</b></span></div>
                <div className="wl">
                  <div className="r hd"><span>Physician</span><span>Tier</span><span>Their own signal this month</span><span>Next step</span></div>
                  <div className="r"><div><code>1•••••774</code><small>Emergency medicine</small></div><span className="tier s">Strong</span><span className="sig">Read the testing guide</span><button type="button" className="act" data-brief="" data-why="Strong tier this week. Their own signal: read the testing guide." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button></div>
                  <div className="r"><div><code>1•••••519</code><small>Neurology</small></div><span className="tier s">Strong</span><span className="sig">Asked the MSL about gene panels</span><button type="button" className="act" data-brief="" data-why="Strong tier this week. Their own signal: asked the MSL about gene panels." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button></div>
                  <div className="r"><div><code>1•••••916</code><small>Nephrology</small></div><span className="tier s">Strong</span><span className="sig">Opened the testing email</span><button type="button" className="act" data-brief="" data-why="Strong tier this week. Their own signal: opened the testing email." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button></div>
                  <div className="r"><div><code>1•••••128</code><small>Emergency medicine</small></div><span className="tier s">Strong</span><span className="sig">No recent signal</span><button type="button" className="act" data-brief="" data-why="Strong tier this week, with no recent signal of their own. A visit comes first." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Rep visit, with the approved guide">Rep visit</button></div>
                </div>
                <p className="ill-f">The tier comes from anonymous patients who fit the pattern. <b>1 physician in 10 is held back as a control group</b>, so the lift is measured.</p>
              </div>
            </div>
            <AgentsDrawer id="agents-rare" product="Patient Find" team={PF_TEAM} agents={PF_AGENTS} runs={[PF_RUNS.rare]} />
          </div>
        </div>
      </section>

      <section className="soft" id="oncology">
        <div className="wrap">
          <p className="label">In oncology</p>
          <div className="case solo" id="scn-reach">
            <div className="case-text">
              <p className="case-for"><span className="mark">Preview</span><span><b>Metric</b>New patient starts</span></p>
              <h3>Reach the physician before the treatment choice.</h3>
              <p className="case-lead"><b>6 to 8 months</b>is the usual lag before closed claims show a treatment start. A list built on them arrives after the choice is made.</p>
              <dl className="case-rows">
                <div><dt>We flag</dt><dd>Three decision moments: first treatment, switch and next line.</dd></div>
                <div><dt>The field sees</dt><dd>The physicians with a decision window open this week, by tier.</dd></div>
                <div><dt>Physicians hear</dt><dd>What to test before treating, in the brand's approved content.</dd></div>
              </dl>
              <p className="fine src">Source: Baser et al., Journal of Health Economics and Outcomes Research, 2023. No oncology result is quoted on this page.</p>
              <p className="case-nav"><AgentsButton drawer="agents-oncology" /></p>
            </div>
            <div className="case-ill">
              <div className="ill" role="group" aria-label="Illustration of decision windows open this week: counts for first treatment, switch and next line, and four physicians shown by masked identifier with their window, tier and approved brief. Each brief can be opened.">
                <div className="ill-h"><b>Decision windows open this week</b><span className="synth">Illustration, synthetic data</span></div>
                <div className="wins"><div><b>118</b><span>First treatment</span></div><div><b>61</b><span>Switch</span></div><div><b>35</b><span>Next line</span></div></div>
                <div className="wl win">
                  <div className="r hd"><span>Physician</span><span>Window</span><span>Tier</span><span>Approved brief</span></div>
                  <div className="r"><div><code>1•••••645</code><small>Medical oncology</small></div><span className="when">First treatment</span><span className="tier s">Strong</span><button type="button" className="brief" data-brief="" data-why="A first-treatment decision window is open this week." data-msg="What to test before treating." data-content="Testing checklist, approved version" data-channel="Email from the field team">Testing checklist</button></div>
                  <div className="r"><div><code>1•••••731</code><small>Hematology-oncology</small></div><span className="when sw">Switch</span><span className="tier s">Strong</span><button type="button" className="brief" data-brief="" data-why="A switch decision window is open this week." data-msg="What the approved tolerability data shows." data-content="Tolerability data, approved version" data-channel="Email from the field team">Approved tolerability data</button></div>
                  <div className="r"><div><code>1•••••412</code><small>Hematology-oncology</small></div><span className="when">First treatment</span><span className="tier s">Strong</span><button type="button" className="brief" data-brief="" data-why="A first-treatment decision window is open this week." data-msg="Which tests to run before the first treatment." data-content="What to test before treating, approved version" data-channel="Email from the field team">What to test before treating</button></div>
                  <div className="r"><div><code>1•••••903</code><small>Medical oncology</small></div><span className="when sw">Switch</span><span className="tier p">Possible</span><button type="button" className="brief" data-brief="" data-why="A switch decision window is open this week." data-msg="What the approved tolerability data shows." data-content="Tolerability data, approved version" data-channel="Email from the field team">Approved tolerability data</button></div>
                </div>
                <p className="ill-f">Sample figures. <b>A backtest on the brand's own past treatment starts</b> measures the real lead time before any outreach begins.</p>
              </div>
            </div>
            <AgentsDrawer id="agents-oncology" product="Patient Find" team={PF_TEAM} agents={PF_AGENTS} runs={[PF_RUNS.oncology]} />
          </div>
        </div>
      </section>

      <section id="anonymous">
        <div className="wrap">
          <div className="head">
            <div><p className="label">How patients stay anonymous</p><h2>Two layers, never joined.</h2></div>
          </div>
          <div className="anon-g">
            <div className="solo-fig">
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
            </div>
            <div>
              <p className="lede">Patient data and physician data are kept apart. One thing crosses between them: a count for each physician, shown as a tier.</p>
              <ul className="ticks">
                <li>Patients stay anonymous: tokens, never names</li>
                <li>Only a tier reaches the field, never the count</li>
                <li>Counts under 11 are never shown</li>
                <li>Physicians hear what to look for, never which patient</li>
              </ul>
              <p className="more-line"><Link href="/resources/patient-finding-without-patient-targeting">Read the white paper: patient finding without patient targeting</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="scenarios">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Scenarios</p><h2>What teams use it for.</h2></div>
          </div>
          <div className="scn">
            <article data-team="brand field">
              <p className="scn-k"><span>Rare disease</span><span className="mark">Preview</span></p>
              <h3>Find the physicians of undiagnosed patients</h3>
              <p>Anonymous patients who match the pattern of diagnosed patients are flagged. The field sees a tier for each physician, never a patient.</p>
              <AgentsButton tile drawer="agents-rare" />
            </article>
            <article data-team="brand field">
              <p className="scn-k"><span>Oncology</span><span className="mark">Preview</span></p>
              <h3>Reach a physician before the treatment choice</h3>
              <p>Three decision moments are flagged: first treatment, switch and next line.</p>
              <AgentsButton tile drawer="agents-oncology" />
            </article>
            <article data-team="field brand">
              <p className="scn-k"><span></span><span className="mark">Preview</span></p>
              <h3>Give the field a weekly worklist</h3>
              <p>A physician, a tier, their own signal and a next step, with a brief built from approved content only.</p>
              <AgentsButton tile drawer="agents-more" run="run-pf-worklist" />
            </article>
            <article data-team="brand">
              <p className="scn-k"><span></span><span className="mark">Preview</span></p>
              <h3>Measure the lift</h3>
              <p>One physician in ten is held back as a control group, so the lift is measured.</p>
              <AgentsButton tile drawer="agents-more" run="run-pf-lift" />
            </article>
            <AgentsDrawer lone id="agents-more" product="Patient Find" team={PF_TEAM} agents={PF_AGENTS} runs={[PF_RUNS.worklist, PF_RUNS.lift]} />
          </div>
        </div>
      </section>

      <section id="questions">
        <div className="wrap faq-g">
          <div><p className="label">Questions</p><h2>What brand teams ask us.</h2></div>
          <div className="faq">
            <details>
              <summary>Is Patient Find available today?</summary>
              <p>As a preview. A first program starts with a backtest on the brand's own past data, before any outreach begins.</p>
            </details>
            <details>
              <summary>Does the field ever see a patient?</summary>
              <p>No. The worklist shows a physician, a tier, the physician's own signal and a next step. There is no patient on it, and no count.</p>
            </details>
            <details>
              <summary>Who decides what a physician hears?</summary>
              <p>Your company. Each company sets the next action and the approved content, and a person approves before anything is sent.</p>
            </details>
            <details>
              <summary>How do we know it worked?</summary>
              <p>One physician in ten is held back as a control group. The lift is the difference between the physicians who were reached and the ones who were not.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="tight soft" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/solutions/market-access-intelligence">
              <span className="res-k">Start</span>
              <h2>Market Access Intelligence</h2>
              <p>What is holding up each new start, payer by payer and step by step.</p>
              <span className="res-m">See the solution<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/solutions/adherence-intelligence">
              <span className="res-k">Stay</span>
              <h2>Adherence Intelligence</h2>
              <p>Why refills stall, read from the care-team notes.</p>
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
