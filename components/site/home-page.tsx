"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// The front page: what the platform does, in four examples along the patient journey, and who it is for.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function HomePage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="hero">
        <div className="wrap">
          <p className="pill"><i></i>For brand, patient services and market access teams</p>
          <h1><span>Find the patients you are missing.</span> <span>Keep them on therapy.</span></h1>
          <p className="lede">Graffs.io shows your brand which physicians to reach, what is holding up each new start and why refills stall. Every finding shows its evidence, and patients stay anonymous.</p>
          <div className="cta">
            <a className="btn" href="#contact" data-message="">Contact us</a>
            <a className="btn ghost" href="#cases">See four examples</a>
          </div>
          <dl className="nums">
            <div><dt>in three-year savings identified at one customer, in one month</dt><dd>$20M+</dd></div>
            <div><dt>care-team notes read in that program</dt><dd>100,000+</dd></div>
            <div><dt>nodes in our biopharma knowledge graph</dt><dd>1M+</dd></div>
            <div><dt>customers</dt><dd>4</dd></div>
          </dl>
          <p className="hero-proof">The savings figure comes from the customer's own model. Built on <span className="nb">RLVK-1</span>, our own pharma model. Runs in the cloud, in your environment or disconnected.</p>
        </div>
      </section>

      <section className="cases" id="cases">
        <div className="wrap">
          <div className="cases-h">
            <h2>Four examples along the patient journey</h2>
            <span className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select a stage</span>
          </div>
          <div className="railwrap" id="railwrap">
          <span className="thumb" aria-hidden="true"></span>
          <div className="rail" id="rail" role="tablist" aria-label="Four examples along the patient journey">
            <button type="button" role="tab" id="stop-0" aria-controls="case-0" aria-selected="true"><b>Find</b><span>Before the diagnosis</span></button>
            <button type="button" role="tab" id="stop-1" aria-controls="case-1" aria-selected="false"><b>Reach</b><span>Before the treatment choice</span></button>
            <button type="button" role="tab" id="stop-2" aria-controls="case-2" aria-selected="false"><b>Start</b><span>Referral to first shipment</span></button>
            <button type="button" role="tab" id="stop-3" aria-controls="case-3" aria-selected="false"><b>Stay</b><span>On therapy</span></button>
          </div>
          <button type="button" className="hop" data-list="cases" data-step="1" aria-label="Go to the next example"><span>Next</span><i className="arrows"></i></button>
          </div>

          <div className="stack">
          <div className="case on" id="case-0" role="tabpanel" aria-labelledby="stop-0">
            <div className="case-text">
              <p className="case-k"><Link href="/solutions/patient-find">Patient Find</Link> <span className="mark">Preview</span> <span className="ctx">Rare disease</span></p>
              <p className="case-for"><span><b>For</b>Brand and field teams</span><span><b>Metric</b>Time to diagnosis</span></p>
              <h3>Find the undiagnosed patient's physician.</h3>
              <p className="case-lead"><b>12.6 years</b>is the average delay from first symptoms to diagnosis in a study of adults with a rare metabolic disorder. The signs are scattered across specialties for years.</p>
              <dl className="case-rows">
                <div><dt>We flag</dt><dd>Anonymous patients who match the pattern of diagnosed patients.</dd></div>
                <div><dt>The field sees</dt><dd>A weekly worklist of physicians, each with a tier. Never a patient.</dd></div>
                <div><dt>Physicians hear</dt><dd>What to look for and when to test.</dd></div>
              </dl>
              <p className="fine src">Source: Rouyer et al., European Journal of Neurology, 2024.</p>
              <div className="case-nav">
                <button type="button" className="step-btn go" data-list="cases" data-to="1">Next: Reach<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
                <span className="count">1 of 4</span>
              </div>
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
          </div>

          <div className="case" id="case-1" role="tabpanel" aria-labelledby="stop-1">
            <div className="case-text">
              <p className="case-k"><Link href="/solutions/patient-find">Patient Find</Link> <span className="mark">Preview</span> <span className="ctx">Oncology</span></p>
              <p className="case-for"><span><b>For</b>Brand and field teams</span><span><b>Metric</b>New patient starts</span></p>
              <h3>Reach the physician before the treatment choice.</h3>
              <p className="case-lead"><b>6 to 8 months</b>is the usual lag before closed claims show a treatment start. A list built on them arrives after the choice is made.</p>
              <dl className="case-rows">
                <div><dt>We flag</dt><dd>Three decision moments: first treatment, switch and next line.</dd></div>
                <div><dt>The field sees</dt><dd>The physicians with a decision window open this week, by tier.</dd></div>
                <div><dt>Physicians hear</dt><dd>What to test before treating, in the brand's approved content.</dd></div>
              </dl>
              <p className="fine src">Source: Baser et al., Journal of Health Economics and Outcomes Research, 2023. No oncology result is quoted on this page.</p>
              <div className="case-nav">
                <button type="button" className="step-btn" data-list="cases" data-to="0"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>
                <button type="button" className="step-btn go" data-list="cases" data-to="2">Next: Start<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
                <span className="count">2 of 4</span>
              </div>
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
          </div>

          <div className="case" id="case-2" role="tabpanel" aria-labelledby="stop-2">
            <div className="case-text">
              <p className="case-k"><Link href="/solutions/market-access-intelligence">Market Access Intelligence</Link></p>
              <p className="case-for"><span><b>For</b>Market access and patient services</span><span><b>Metric</b>Time to first shipment</span></p>
              <h3>See what blocks a new start.</h3>
              <p className="case-lead">Between the referral and the first shipment a start can stall at any step. Graffs.io shows where starts are held up, payer by payer and step by step.</p>
              <dl className="case-rows">
                <div><dt>We show</dt><dd>Every step from referral to first shipment, and where patients drop.</dd></div>
                <div><dt>By payer</dt><dd>Approvals, denials and the time each decision takes.</dd></div>
                <div><dt>Behind a denial</dt><dd>The notes and documents on file, searchable in plain language.</dd></div>
              </dl>
              <div className="case-nav">
                <button type="button" className="step-btn" data-list="cases" data-to="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>
                <button type="button" className="step-btn go" data-list="cases" data-to="3">Next: Stay<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
                <span className="count">3 of 4</span>
              </div>
            </div>
            <div className="case-ill">
              <div className="ill" role="img" aria-label="Illustration of a funnel from referral to first shipment: 860 referrals, 792 benefits verified, 731 authorizations submitted, 570 approved and 512 first shipments. The biggest drop is between submitted and approved.">
                <div className="ill-h"><b>Referral to first shipment</b><span className="synth">Illustration, synthetic data</span></div>
                <div className="fn">
                  <div className="fn-bars">
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M10,20 C20,20 20,26.3 30,26.3 C40,26.3 40,32 50,32 C60,32 60,47 70,47 C80,47 80,52.4 90,52.4 L90,100 L10,100 Z"/></svg>
                    <div><b>860</b><i></i><em>92%</em></div>
                    <div><b>792</b><i></i><em>92%</em></div>
                    <div><b>731</b><i></i><em className="low">78%</em></div>
                    <div><b>570</b><i></i><em>90%</em></div>
                    <div><b>512</b><i></i></div>
                  </div>
                  <div className="fn-lab"><span>Referrals<small>Day 0</small></span><span>Benefits verified<small>Day 2</small></span><span>Submitted<small>Day 3</small></span><span>Approved<small>Day 6</small></span><span>First shipment<small>Day 8</small></span></div>
                </div>
                <p className="ill-f"><b>Biggest drop: authorization submitted to approved.</b> Most returned requests were missing clinical notes.</p>
              </div>
            </div>
          </div>

          <div className="case" id="case-3" role="tabpanel" aria-labelledby="stop-3">
            <div className="case-text">
              <p className="case-k"><Link href="/solutions/adherence-intelligence">Adherence Intelligence</Link></p>
              <p className="case-for"><span><b>For</b>Patient services</span><span><b>Metric</b>Persistence</span></p>
              <h3>See why refills stall.</h3>
              <p className="case-lead">At one US rare-disease biopharma it looked as if patients were quitting therapy. Their refills were stalling, for three fixable reasons.</p>
              <div className="causes"><span>Shipment delays</span><span>Payer-specific denials</span><span>Handoffs nobody owned</span></div>
              <dl className="case-rows">
                <div><dt>We read</dt><dd>Care-team notes with the shipment and authorization records.</dd></div>
                <div><dt>We show</dt><dd>The reason behind each gap, on the patient's timeline.</dd></div>
                <div><dt>The team gets</dt><dd>A risk score for each patient, with the drivers behind it.</dd></div>
              </dl>
              <div className="case-nav">
                <button type="button" className="step-btn" data-list="cases" data-to="2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>
                <a className="step-btn go" href="#proof">See the proof<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>
                <span className="count">4 of 4</span>
              </div>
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
          </div>

          </div>

          <p className="also">Behind every stage: <Link href="/solutions/notes-intelligence">Notes Intelligence</Link> reads the care-team notes. Also on the platform: <b>Patient Recruitment</b>, clinical-trial analytics. <span className="mark">Pilot</span></p>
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

          <p className="fine">Savings figure from the customer's own model.</p>
        </div>
      </section>

      <section className="soft" id="teams">
        <div className="wrap" data-tabhost="" data-at="0">
          <div className="head">
            <div><p className="label">By team</p><h2>Built for the teams that own the patient journey.</h2></div>
            <p className="lede">Each team asks a different question of the same program. Select yours.</p>
          </div>
          <div className="bar-row">
            <div className="seg" id="teamTabs" data-tabs="" role="tablist" aria-label="Teams">
              <button type="button" role="tab" id="team-t0" aria-controls="team-0" aria-selected="true">Brand</button>
              <button type="button" role="tab" id="team-t1" aria-controls="team-1" aria-selected="false">Field</button>
              <button type="button" role="tab" id="team-t2" aria-controls="team-2" aria-selected="false">Patient services</button>
              <button type="button" role="tab" id="team-t3" aria-controls="team-3" aria-selected="false">Market access</button>
              <button type="button" role="tab" id="team-t4" aria-controls="team-4" aria-selected="false">IT and security</button>
            </div>
          </div>
          <div className="stack">
            <div className="team on" data-panel="" id="team-0" role="tabpanel" aria-labelledby="team-t0">
              <div>
                <h3>Know which physicians to reach, and why now.</h3>
                <p className="case-for"><span><b>Solution</b>Patient Find <span className="mark">Preview</span></span><span><b>Metric</b>Time to diagnosis, new patient starts</span></p>
                <Link className="step-btn go" href="/solutions/patient-find">See Patient Find<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></Link>
              </div>
              <ul className="ticks">
                <li>Physicians ranked by tier, from anonymous patients who fit the pattern</li>
                <li>In oncology, three decision moments: first treatment, switch and next line</li>
                <li>The lift measured against a control group</li>
              </ul>
            </div>
            <div className="team" data-panel="" id="team-1" role="tabpanel" aria-labelledby="team-t1">
              <div>
                <h3>A weekly worklist, with the reason for each visit.</h3>
                <p className="case-for"><span><b>Solution</b>Patient Find <span className="mark">Preview</span></span><span><b>Metric</b>Time to diagnosis, new patient starts</span></p>
                <Link className="step-btn go" href="/solutions/patient-find">See Patient Find<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></Link>
              </div>
              <ul className="ticks">
                <li>A physician, a tier, their own signal and a next step</li>
                <li>A brief built from approved content only</li>
                <li>Never a patient, and never a count</li>
              </ul>
            </div>
            <div className="team" data-panel="" id="team-2" role="tabpanel" aria-labelledby="team-t2">
              <div>
                <h3>See why a refill is late, patient by patient.</h3>
                <p className="case-for"><span><b>Solution</b>Adherence Intelligence</span><span><b>Metric</b>Persistence</span></p>
                <Link className="step-btn go" href="/solutions/adherence-intelligence">See Adherence Intelligence<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></Link>
              </div>
              <ul className="ticks">
                <li>One timeline for each patient, from referral to first shipment</li>
                <li>The reason behind each gap, from the care-team notes</li>
                <li>A risk score for each patient, with the drivers behind it</li>
              </ul>
            </div>
            <div className="team" data-panel="" id="team-3" role="tabpanel" aria-labelledby="team-t3">
              <div>
                <h3>See where new starts stall, payer by payer.</h3>
                <p className="case-for"><span><b>Solution</b>Market Access Intelligence</span><span><b>Metric</b>Time to first shipment</span></p>
                <Link className="step-btn go" href="/solutions/market-access-intelligence">See Market Access Intelligence<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></Link>
              </div>
              <ul className="ticks">
                <li>Every step from referral to first shipment, and where patients drop</li>
                <li>Approvals, denials and the time each decision takes, by payer</li>
                <li>The notes and documents behind a denial, searchable in plain language</li>
              </ul>
            </div>
            <div className="team" data-panel="" id="team-4" role="tabpanel" aria-labelledby="team-t4">
              <div>
                <h3>Run it where your data is.</h3>
                <p className="case-for"><span><b>Runs</b>In the cloud, in your environment or disconnected</span></p>
                <Link className="step-btn go" href="/security">See security<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></Link>
              </div>
              <ul className="ticks">
                <li>Cloud, in a box, disconnected, confidential compute or a trusted research environment</li>
                <li>Access set by role, down to the row</li>
                <li>A person approves before anything is sent or done</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section id="under">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Under every solution</p><h2>One platform, our own model, and your choice of where it runs.</h2></div>
          </div>
          <div className="res three">
            <Link className="res-card" href="/platform">
              <span className="res-art" aria-hidden="true">
                <svg viewBox="0 0 320 132">
                  <path className="ln" d="M44 42h232"/>
                  <circle className="dot" cx="44" cy="42" r="8"/><circle className="rng" cx="102" cy="42" r="8"/><circle className="rng g" cx="160" cy="42" r="9"/><circle className="rng" cx="218" cy="42" r="8"/><circle className="dot" cx="276" cy="42" r="8"/>
                  <path className="go" d="M156 42l3 3 5.5-6"/>
                  <path className="bar" d="M31 66h26M89 66h26M147 66h26M205 66h26M263 66h26"/>
                  <path className="go" d="M276 82v8a12 12 0 0 1-12 12H56a12 12 0 0 1-12-12v-6"/><path className="go" d="M38 89l6-6 6 6"/>
                </svg>
              </span>
              <span className="res-k">Platform</span>
              <h2>Sense, explain, verify, act, learn</h2>
              <p>The five steps behind every finding, and the product your teams work in.</p>
              <span className="res-m">See the platform<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/model">
              <span className="res-art" aria-hidden="true">
                <svg viewBox="0 0 320 132">
                  <rect className="bx" x="26" y="16" width="168" height="100" rx="14"/>
                  <path className="bar" d="M42 38h26"/><rect className="hl x" x="76" y="31" width="58" height="14" rx="4"/><path className="bar" d="M142 38h36"/>
                  <path className="bar" d="M42 62h50"/><rect className="hl" x="100" y="55" width="78" height="14" rx="4"/>
                  <rect className="hl" x="42" y="79" width="92" height="14" rx="4"/><path className="bar" d="M142 86h36"/>
                  <path className="go" d="M194 66h24"/><path className="go" d="M212 60l6 6-6 6"/>
                  <rect className="pill" x="226" y="32" width="70" height="26" rx="13"/><circle className="rng" cx="241" cy="45" r="5"/><path className="bar" d="M254 45h30"/>
                  <rect className="pill" x="226" y="74" width="70" height="26" rx="13"/><circle className="dot" cx="241" cy="87" r="5"/><path className="ink-l" d="M254 87h30"/>
                </svg>
              </span>
              <span className="res-k">Model</span>
              <h2>RLVK-1, our own pharma model</h2>
              <p>Fine-tuned for commercial biopharma, and rewarded only for claims the evidence supports.</p>
              <span className="res-m">See the model<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/security">
              <span className="res-art" aria-hidden="true">
                <svg viewBox="0 0 320 132">
                  <path className="ln" d="M86 86H58.8a22.4 22.4 0 1 1 21.5-28.8H86a14.4 14.4 0 1 1 0 28.8Z"/>
                  <path className="dash" d="M112 66h42"/>
                  <rect className="dash" x="166" y="14" width="130" height="104" rx="18"/>
                  <rect className="bx" x="196" y="36" width="72" height="60" rx="12"/>
                  <path className="go" d="M232 50l15 8v16l-15 8-15-8V58z"/><path className="go" d="M217 58l15 8 15-8M232 66v16"/>
                  <circle className="lock" cx="166" cy="66" r="11"/><rect className="ink" x="161.5" y="65" width="9" height="7" rx="1.5"/><path className="ln" d="M163.5 65v-2.4a2.5 2.5 0 0 1 5 0V65"/>
                </svg>
              </span>
              <span className="res-k">Security</span>
              <h2>Cloud, in a box or disconnected</h2>
              <p>Five ways to run it, four rules that hold in every program, and a person who approves.</p>
              <span className="res-m">See security<i className="arrows"></i></span>
            </Link>
          </div>
        </div>
      </section>
      <section className="soft" id="questions">
        <div className="wrap faq-g">
          <div><p className="label">Questions</p><h2>What teams ask first.</h2></div>
          <div className="faq">
            <details>
              <summary>What is Graffs.io?</summary>
              <p>A commercial intelligence platform for biopharma. It reads the records and the care-team notes of a patient program together, and shows which physicians to reach, what is holding up each new start and why refills stall. Every finding shows its evidence.</p>
            </details>
            <details>
              <summary>Who is it for?</summary>
              <p>Brand, field, patient services and market access teams at biopharma companies. Our focus is rare disease and oncology.</p>
            </details>
            <details>
              <summary>How is it different from a dashboard or a general AI assistant?</summary>
              <p>A dashboard shows that something changed. Graffs.io reads the notes behind it and says why, with the sources attached, and a person approves before anything is done. It is built on RLVK-1, our own pharma model, and a biopharma knowledge graph of more than 1M nodes.</p>
            </details>
            <details>
              <summary>Does it work with the data we already have?</summary>
              <p>Yes. It reads hub, pharmacy, authorization and copay records, linked to each patient, together with care-team notes and documents. Claims and lab patterns are in preview.</p>
            </details>
            <details>
              <summary>How does it handle compliance?</summary>
              <p>Patients are never targeted and stay anonymous. Only a tier for each physician reaches the field, and counts under 11 are never shown. It can run in your own environment, with no outside connection if you need that.</p>
            </details>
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
