"use client"

import { useEffect, useRef } from "react"
import { initCare } from "@/lib/care-init"

// The healthcare page. Markup only: the styles are in app/healthcare/care.css
// and the behaviour is in lib/care-init.js, which runs once after this is on screen.
export function CareSite() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (root.current) return initCare(root.current)
  }, [])

  return (
    <div className="gxc" ref={root}>
      <nav className="subnav" aria-label="Sections of this page">
        <a href="#cases">Examples</a>
        <a href="#proof">Proof</a>
        <a href="#how">How it works</a>
        <a href="#model">The model</a>
        <a href="#run">Where it runs</a>
        <a href="#trust">Rules</a>
        <a href="#product">Product</a>
        <a className="btn" href="#contact" data-message="">Contact us</a>
      </nav>
      <section className="hero">
        <div className="wrap">
          <p className="pill"><i></i>For commercial biopharma teams</p>
          <h1><span>Find the patients you are missing.</span> <span>Keep them on therapy.</span></h1>
          <p className="lede">Graffs.io shows a brand which physicians to reach, what is blocking a start and why refills stall. Every finding shows its evidence, and patients stay anonymous.</p>
          <div className="cta">
            <a className="btn" href="#contact" data-message="">Contact us</a>
            <a className="btn ghost" href="#cases">See four examples</a>
          </div>
          <p className="hero-proof"><b>Four customers.</b> More than $20M in three-year savings identified at one of them, in one month. Built on our own pharma model. Runs in the cloud, in your environment or disconnected.</p>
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
              <p className="case-k">Patient Find <span className="mark">Preview</span> <span className="ctx">Rare disease</span></p>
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
                  <div className="r"><div><code>1•••••774</code><small>Emergency medicine</small></div><span className="tier s">Strong</span><span className="sig">Read the testing guide</span><button type="button" className="act" data-brief data-why="Strong tier this week. Their own signal: read the testing guide." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button></div>
                  <div className="r"><div><code>1•••••519</code><small>Neurology</small></div><span className="tier s">Strong</span><span className="sig">Asked the MSL about gene panels</span><button type="button" className="act" data-brief data-why="Strong tier this week. Their own signal: asked the MSL about gene panels." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button></div>
                  <div className="r"><div><code>1•••••916</code><small>Nephrology</small></div><span className="tier s">Strong</span><span className="sig">Opened the testing email</span><button type="button" className="act" data-brief data-why="Strong tier this week. Their own signal: opened the testing email." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button></div>
                  <div className="r"><div><code>1•••••128</code><small>Emergency medicine</small></div><span className="tier s">Strong</span><span className="sig">No recent signal</span><button type="button" className="act" data-brief data-why="Strong tier this week, with no recent signal of their own. A visit comes first." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Rep visit, with the approved guide">Rep visit</button></div>
                </div>
                <p className="ill-f">The tier comes from anonymous patients who fit the pattern. <b>1 physician in 10 is held back as a control group</b>, so the lift is measured.</p>
              </div>
            </div>
          </div>

          <div className="case" id="case-1" role="tabpanel" aria-labelledby="stop-1">
            <div className="case-text">
              <p className="case-k">Patient Find <span className="mark">Preview</span> <span className="ctx">Oncology</span></p>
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
                  <div className="r"><div><code>1•••••645</code><small>Medical oncology</small></div><span className="when">First treatment</span><span className="tier s">Strong</span><button type="button" className="brief" data-brief data-why="A first-treatment decision window is open this week." data-msg="What to test before treating." data-content="Testing checklist, approved version" data-channel="Email from the field team">Testing checklist</button></div>
                  <div className="r"><div><code>1•••••731</code><small>Hematology-oncology</small></div><span className="when sw">Switch</span><span className="tier s">Strong</span><button type="button" className="brief" data-brief data-why="A switch decision window is open this week." data-msg="What the approved tolerability data shows." data-content="Tolerability data, approved version" data-channel="Email from the field team">Approved tolerability data</button></div>
                  <div className="r"><div><code>1•••••412</code><small>Hematology-oncology</small></div><span className="when">First treatment</span><span className="tier s">Strong</span><button type="button" className="brief" data-brief data-why="A first-treatment decision window is open this week." data-msg="Which tests to run before the first treatment." data-content="What to test before treating, approved version" data-channel="Email from the field team">What to test before treating</button></div>
                  <div className="r"><div><code>1•••••903</code><small>Medical oncology</small></div><span className="when sw">Switch</span><span className="tier p">Possible</span><button type="button" className="brief" data-brief data-why="A switch decision window is open this week." data-msg="What the approved tolerability data shows." data-content="Tolerability data, approved version" data-channel="Email from the field team">Approved tolerability data</button></div>
                </div>
                <p className="ill-f">Sample figures. <b>A backtest on the brand's own past treatment starts</b> measures the real lead time before any outreach begins.</p>
              </div>
            </div>
          </div>

          <div className="case" id="case-2" role="tabpanel" aria-labelledby="stop-2">
            <div className="case-text">
              <p className="case-k">Market Access Intelligence</p>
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
              <p className="case-k">Adherence Intelligence</p>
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

          <p className="also">Also on the platform: <b>Patient Recruitment</b>, clinical-trial analytics. <span className="mark">Pilot</span></p>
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

      <section className="how" id="how">
        <div className="wrap">
          <div className="head">
            <div><p className="label">How it works</p><h2>Every finding shows its evidence.</h2></div>
            <p className="lede">Five steps take a signal to an action, and the outcome back to the start. A knowledge graph of more than 1M nodes supplies the context at each one.</p>
          </div>
          <div className="bar-row">
            <div className="seg" id="howTabs" role="tablist" aria-label="The five steps">
              <button type="button" role="tab" id="how-t0" aria-controls="how-0" aria-selected="true"><i>1</i>Sense</button>
              <button type="button" role="tab" id="how-t1" aria-controls="how-1" aria-selected="false"><i>2</i>Explain</button>
              <button type="button" role="tab" id="how-t2" aria-controls="how-2" aria-selected="false"><i>3</i>Verify</button>
              <button type="button" role="tab" id="how-t3" aria-controls="how-3" aria-selected="false"><i>4</i>Act</button>
              <button type="button" role="tab" id="how-t4" aria-controls="how-4" aria-selected="false"><i>5</i>Learn<small>RLVK</small></button>
            </div>
            <span className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select a step</span>
          </div>

          <div className="stack">
          <div className="hw on" id="how-0" role="tabpanel" aria-labelledby="how-t0">
            <div className="hw-text">
              <p className="hw-k">Step 1 of 5</p>
              <h3>Sense what changed.</h3>
              <p>A refill is late, a request is denied, a shipment slips. The first job is to notice it, for the right patient.</p>
              <ul className="ticks">
                <li>Hub, pharmacy, authorization and copay records, linked to each patient</li>
                <li>A discontinuation-risk score, with the drivers behind it</li>
                <li>Alerts raised from the care-team notes</li>
                <li>Claims and lab patterns <span className="mark">Preview</span></li>
              </ul>
              <div className="case-nav">
                <button type="button" className="step-btn go" data-list="how" data-to="1">Next: Explain<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
              </div>
            </div>
            <div className="hw-vis">
              <div className="ill" role="img" aria-label="Illustration of the signals in one week: 41 refills past due, 17 authorizations denied, 63 notes that mention a gap and 28 patients at high risk of stopping.">
                <div className="ill-h"><b>Signals this week</b><span className="synth">Illustration, synthetic data</span></div>
                <div className="sigs">
                  <div><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h10v9H3z"/><path d="M13 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg></i><span>Refills past due<small>Pharmacy records</small></span><b>41</b></div>
                  <div><i><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M9 9l6 6M15 9l-6 6"/></svg></i><span>Authorizations denied<small>Authorization status</small></span><b>17</b></div>
                  <div><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 12h7M9 16h5"/></svg></i><span>Notes that mention a gap<small>Care-team notes</small></span><b>63</b></div>
                  <div><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h4l2.5-6 4 12 2.5-6H21"/></svg></i><span>Patients at high risk of stopping<small>Risk score, with its drivers</small></span><b>28</b></div>
                </div>
                <p className="ill-f"><b>A signal says that something changed.</b> It does not yet say why.</p>
              </div>
            </div>
          </div>

          <div className="hw" id="how-1" role="tabpanel" aria-labelledby="how-t1">
            <div className="hw-text">
              <p className="hw-k">Step 2 of 5</p>
              <h3>Explain why it happened.</h3>
              <p>The reason is rarely in a table. It is in what the care team wrote down. Graffs.io reads the notes with a biopharma knowledge graph, which supplies the context the data leaves out.</p>
              <ul className="ticks">
                <li>Notes and documents read and searchable, shorthand included</li>
                <li>One timeline for each patient, from referral to first shipment</li>
                <li>A knowledge graph of more than 1M nodes, for extraction and context</li>
              </ul>
              <div className="case-nav">
                <button type="button" className="step-btn" data-list="how" data-to="0"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>
                <button type="button" className="step-btn go" data-list="how" data-to="2">Next: Verify<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
              </div>
            </div>
            <div className="hw-vis">
              <div className="kgcard">
                <div className="kgcard-h"><b>1M+</b><span>nodes in the knowledge graph</span></div>
                <figure className="kg-fig"><svg viewBox="0 0 560 330" role="img" aria-label="A graph with a patient at the center, linked to a payer, an authorization, a prescriber, a pharmacy, a shipment, a copay program and a hub case. A note attaches to the prescriber and the pharmacy."><g className="bg"><line x1="174" y1="43" x2="198" y2="33"/><line x1="174" y1="43" x2="184" y2="8"/><line x1="371" y1="15" x2="348" y2="42"/><line x1="371" y1="15" x2="309" y2="12"/><line x1="371" y1="15" x2="404" y2="74"/><line x1="302" y1="118" x2="326" y2="129"/><line x1="302" y1="118" x2="333" y2="82"/><line x1="15" y1="168" x2="2" y2="142"/><line x1="15" y1="168" x2="41" y2="117"/><line x1="2" y1="142" x2="41" y2="117"/><line x1="22" y1="22" x2="16" y2="62"/><line x1="22" y1="22" x2="67" y2="31"/><line x1="235" y1="279" x2="195" y2="299"/><line x1="235" y1="279" x2="211" y2="224"/><line x1="54" y1="68" x2="67" y2="31"/><line x1="54" y1="68" x2="16" y2="62"/><line x1="54" y1="68" x2="112" y2="78"/><line x1="356" y1="322" x2="297" y2="332"/><line x1="356" y1="322" x2="295" y2="296"/><line x1="326" y1="129" x2="363" y2="120"/><line x1="326" y1="129" x2="270" y2="170"/><line x1="566" y1="6" x2="555" y2="43"/><line x1="566" y1="6" x2="477" y2="47"/><line x1="566" y1="6" x2="404" y2="74"/><line x1="495" y1="91" x2="477" y2="47"/><line x1="495" y1="91" x2="555" y2="43"/><line x1="495" y1="91" x2="404" y2="74"/><line x1="67" y1="31" x2="54" y2="68"/><line x1="363" y1="120" x2="388" y2="140"/><line x1="309" y1="12" x2="297" y2="41"/><line x1="309" y1="12" x2="348" y2="42"/><line x1="16" y1="62" x2="-20" y2="43"/><line x1="388" y1="140" x2="363" y2="120"/><line x1="388" y1="140" x2="397" y2="198"/><line x1="388" y1="140" x2="404" y2="74"/><line x1="168" y1="195" x2="202" y2="188"/><line x1="168" y1="195" x2="126" y2="191"/><line x1="168" y1="195" x2="158" y2="286"/><line x1="252" y1="95" x2="215" y2="130"/><line x1="252" y1="95" x2="302" y2="118"/><line x1="126" y1="191" x2="120" y2="160"/><line x1="295" y1="296" x2="300" y2="263"/><line x1="295" y1="296" x2="297" y2="332"/><line x1="71" y1="161" x2="120" y2="160"/><line x1="71" y1="161" x2="41" y2="117"/><line x1="4" y1="224" x2="15" y2="259"/><line x1="4" y1="224" x2="72" y2="196"/><line x1="484" y1="321" x2="472" y2="292"/><line x1="484" y1="321" x2="520" y2="263"/><line x1="264" y1="222" x2="289" y2="206"/><line x1="264" y1="222" x2="211" y2="224"/><line x1="211" y1="224" x2="202" y2="188"/><line x1="211" y1="224" x2="168" y2="195"/><line x1="15" y1="259" x2="4" y2="224"/><line x1="15" y1="259" x2="-5" y2="296"/><line x1="472" y1="292" x2="520" y2="263"/><line x1="147" y1="135" x2="131" y2="112"/><line x1="147" y1="135" x2="120" y2="160"/><line x1="195" y1="299" x2="158" y2="286"/><line x1="555" y1="43" x2="566" y2="6"/><line x1="555" y1="43" x2="495" y2="91"/><line x1="120" y1="160" x2="147" y2="135"/><line x1="333" y1="82" x2="348" y2="42"/><line x1="202" y1="188" x2="270" y2="170"/><line x1="552" y1="232" x2="520" y2="263"/><line x1="552" y1="232" x2="498" y2="234"/><line x1="552" y1="232" x2="432" y2="214"/><line x1="289" y1="206" x2="300" y2="263"/><line x1="520" y1="263" x2="498" y2="234"/><line x1="215" y1="130" x2="186" y2="83"/><line x1="184" y1="8" x2="198" y2="33"/><line x1="184" y1="8" x2="262" y2="46"/><line x1="-20" y1="43" x2="16" y2="62"/><line x1="-20" y1="43" x2="22" y2="22"/><line x1="-20" y1="43" x2="112" y2="78"/><line x1="41" y1="117" x2="54" y2="68"/><line x1="-5" y1="296" x2="-6" y2="323"/><line x1="-5" y1="296" x2="15" y2="259"/><line x1="186" y1="83" x2="174" y2="43"/><line x1="186" y1="83" x2="112" y2="78"/><line x1="477" y1="47" x2="495" y2="91"/><line x1="477" y1="47" x2="404" y2="74"/><line x1="297" y1="41" x2="309" y2="12"/><line x1="297" y1="332" x2="356" y2="322"/><line x1="498" y1="234" x2="520" y2="263"/><line x1="498" y1="234" x2="552" y2="232"/><circle cx="174" cy="43" r="2.4"/><circle cx="371" cy="15" r="2.4"/><circle cx="302" cy="118" r="2.4"/><circle cx="15" cy="168" r="1.6"/><circle cx="2" cy="142" r="2.4"/><circle cx="22" cy="22" r="2.0"/><circle cx="235" cy="279" r="2.0"/><circle cx="54" cy="68" r="2.4"/><circle cx="356" cy="322" r="2.4"/><circle cx="326" cy="129" r="2.0"/><circle cx="566" cy="6" r="2.4"/><circle cx="495" cy="91" r="1.6"/><circle cx="67" cy="31" r="2.4"/><circle cx="363" cy="120" r="2.4"/><circle cx="309" cy="12" r="2.0"/><circle cx="16" cy="62" r="2.4"/><circle cx="388" cy="140" r="1.6"/><circle cx="168" cy="195" r="2.0"/><circle cx="252" cy="95" r="1.6"/><circle cx="126" cy="191" r="2.0"/><circle cx="295" cy="296" r="1.6"/><circle cx="71" cy="161" r="2.0"/><circle cx="4" cy="224" r="2.0"/><circle cx="397" cy="198" r="2.0"/><circle cx="484" cy="321" r="1.6"/><circle cx="264" cy="222" r="2.4"/><circle cx="211" cy="224" r="1.6"/><circle cx="15" cy="259" r="2.0"/><circle cx="472" cy="292" r="1.6"/><circle cx="147" cy="135" r="1.6"/><circle cx="195" cy="299" r="2.4"/><circle cx="555" cy="43" r="2.0"/><circle cx="120" cy="160" r="1.6"/><circle cx="333" cy="82" r="1.6"/><circle cx="202" cy="188" r="2.4"/><circle cx="552" cy="232" r="2.4"/><circle cx="289" cy="206" r="2.4"/><circle cx="520" cy="263" r="2.0"/><circle cx="215" cy="130" r="1.6"/><circle cx="184" cy="8" r="2.0"/><circle cx="-20" cy="43" r="1.6"/><circle cx="41" cy="117" r="2.0"/><circle cx="-5" cy="296" r="1.6"/><circle cx="348" cy="42" r="2.4"/><circle cx="131" cy="112" r="1.6"/><circle cx="198" cy="33" r="2.0"/><circle cx="186" cy="83" r="2.0"/><circle cx="477" cy="47" r="1.6"/><circle cx="-6" cy="323" r="2.4"/><circle cx="297" cy="41" r="1.6"/><circle cx="297" cy="332" r="1.6"/><circle cx="498" cy="234" r="2.4"/><circle cx="80" cy="260" r="2.0"/><circle cx="300" cy="263" r="2.4"/></g><g className="ed"><line x1="270" y1="170" x2="112" y2="78"/><line x1="270" y1="170" x2="262" y2="46"/><line x1="270" y1="170" x2="404" y2="74"/><line x1="270" y1="170" x2="432" y2="214"/><line x1="270" y1="170" x2="330" y2="292"/><line x1="270" y1="170" x2="158" y2="286"/><line x1="270" y1="170" x2="72" y2="196"/><line x1="112" y1="78" x2="262" y2="46"/><line x1="262" y1="46" x2="404" y2="74"/><line x1="432" y1="214" x2="330" y2="292"/><line x1="158" y1="286" x2="72" y2="196"/><line x1="112" y1="78" x2="72" y2="196"/></g><g className="hl"><line x1="404" y1="74" x2="432" y2="214"/><line x1="492" y1="124" x2="413" y2="80"/><line x1="492" y1="156" x2="441" y2="208"/></g><g className="nd"><circle className="ctr" cx="270" cy="170" r="11"/><text className="b" x="270" y="200">Patient</text><circle cx="112" cy="78" r="7.5"/><text x="112" y="63">Payer</text><circle cx="262" cy="46" r="7.5"/><text x="262" y="31">Authorization</text><circle className="on" cx="404" cy="74" r="7.5"/><text x="404" y="58">Prescriber</text><circle className="on" cx="432" cy="214" r="7.5"/><text x="432" y="239">Pharmacy</text><circle cx="330" cy="292" r="7.5"/><text x="330" y="316">Shipment</text><circle cx="158" cy="286" r="7.5"/><text x="158" y="310">Copay program</text><circle cx="72" cy="196" r="7.5"/><text x="72" y="220">Hub case</text></g><g className="chip"><rect x="466" y="124" width="72" height="32" rx="9"/><text x="502" y="145">Note</text></g></svg><figcaption>Illustration: one note, read against what the graph holds about the patient's payer, pharmacy and prescriber.</figcaption></figure>
              </div>
            </div>
          </div>

          <div className="hw" id="how-2" role="tabpanel" aria-labelledby="how-t2">
            <div className="hw-text">
              <p className="hw-k">Step 3 of 5</p>
              <h3>Verify before anyone relies on it.</h3>
              <p>An explanation drawn from text can be wrong in ways a calculation cannot. So every finding carries its sources, quality is measured, and a person approves.</p>
              <ul className="ticks">
                <li>Recall and precision measured against a question bank</li>
                <li>A person approves before anything is done</li>
                <li>Four layers of checking <span className="mark">In development</span></li>
              </ul>
              <p className="fine src">The accuracy target is about 99%.</p>
              <div className="case-nav">
                <button type="button" className="step-btn" data-list="how" data-to="1"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>
                <button type="button" className="step-btn go" data-list="how" data-to="3">Next: Act<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
              </div>
            </div>
            <div className="hw-vis">
              <div className="ill" role="img" aria-label="Preview of a checked answer to the question why a first fill took 42 days. It passes four layers: validators, an adversary, a judge and a person. Two claims are verified against their records and one is held because two sources disagree.">
                <div className="ill-h"><b>A checked answer</b><span className="synth">Preview, synthetic data</span></div>
                <p className="ask">Why did this patient's first fill take 42 days?</p>
                <p className="layers"><span>Validators</span><span>Adversary</span><span>Judge</span><span>A person</span></p>
                <ol className="claims">
                  <li><span>The first decision came 14 days after the request.<small>Hub status record, note N-1041</small></span><span className="mark ok">Verified</span></li>
                  <li><span>For 8 days the pharmacy waited for a new prescription.<small>Notes N-1168 and N-1180, pharmacy status record</small></span><span className="mark ok">Verified</span></li>
                  <li><span>Was the test result sent on 13 Feb? Two sources disagree.<small>Note N-1077: no document settles it</small></span><span className="mark">Held</span></li>
                </ol>
                <p className="ill-f"><b>2 claims released, 1 held for evidence.</b> Nothing is shown that the evidence does not support.</p>
              </div>
            </div>
          </div>

          <div className="hw" id="how-3" role="tabpanel" aria-labelledby="how-t3">
            <div className="hw-text">
              <p className="hw-k">Step 4 of 5</p>
              <h3>Act through the owner of the next step.</h3>
              <p>An answer matters when it reaches the person who can act on it, with the evidence attached.</p>
              <ul className="ticks">
                <li>Chat on every screen, and dashboards people build themselves</li>
                <li>Export to PDF, PowerPoint and Excel</li>
                <li>Each company sets the next action and the approved content</li>
                <li>Alerts and worklists by role <span className="mark">In development</span></li>
              </ul>
              <div className="case-nav">
                <button type="button" className="step-btn" data-list="how" data-to="2"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>
                <button type="button" className="step-btn go" data-list="how" data-to="4">Next: Learn<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
              </div>
            </div>
            <div className="hw-vis">
              <div className="ill" role="group" aria-label="Preview of an alert: a stalled refill on case C-10482, with the reason, the evidence and the owner. Two buttons approve the next step or hold it.">
                <div className="ill-h"><b>Alert for patient services</b><span className="synth">Preview, synthetic data</span></div>
                <div className="alert">
                  <h4>Refill stalled: a new prescription is needed</h4>
                  <dl>
                    <div><dt>Case</dt><dd>C-10482</dd></div>
                    <div><dt>Reason</dt><dd>The pharmacy has no refills left, and the prescriber's office has not sent a new prescription.</dd></div>
                    <div><dt>Evidence</dt><dd>Care-team note of 21 May, pharmacy status record</dd></div>
                    <div><dt>Owner</dt><dd>Case manager</dd></div>
                  </dl>
                  <div className="alert-b" id="alertB"><button type="button" data-alert="ok" aria-pressed="false">Approve the call to the office</button><button type="button" data-alert="hold" aria-pressed="false">Hold</button></div>
                </div>
                <p className="ill-f" id="alertSay" aria-live="polite"><b>Nothing is sent or done</b> until a person approves it.</p>
              </div>
            </div>
          </div>

          <div className="hw" id="how-4" role="tabpanel" aria-labelledby="how-t4">
            <div className="hw-text">
              <p className="hw-k">Step 5 of 5</p>
              <h3>Learn only from what can be checked.</h3>
              <p>What is verified goes back into RLVK-1, our own pharma model. It is trained with RLVK, reinforcement learning from verifiable knowledge: the reward comes only from claims the evidence supports, and a confident error is penalized.</p>
              <ul className="ticks">
                <li>Fine-tuned for commercial biopharma</li>
                <li>Expert review where no record can settle a claim</li>
                <li>Live with customers, and still learning</li>
              </ul>
              <p className="fine src">Customer data trains no model for anyone else.</p>
              <div className="case-nav">
                <button type="button" className="step-btn" data-list="how" data-to="3"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>Back</button>
                <a className="step-btn go" href="#model">See the model<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></a>
              </div>
            </div>
            <div className="hw-vis">
              <div className="ill" role="img" aria-label="Diagram of the RLVK loop: evidence leads to an answer, the answer is checked against the record, and only a verified outcome rewards RLVK-1, our pharma model.">
                <div className="ill-h"><b>The RLVK loop</b><span className="synth">How the model learns</span></div>
                <div className="rl">
                  <svg viewBox="0 0 560 300" aria-hidden="true">
                    <path className="ar" d="M355,39 C420,39 471,70 471,119"/><path className="hd" d="M465,116 L477,116 L471,127 Z"/>
                    <path className="ar" d="M471,177 C471,226 420,261 361,261"/><path className="hd" d="M364,255 L364,267 L353,261 Z"/>
                    <path className="ar" d="M205,261 C140,261 89,230 89,181"/><path className="hd" d="M83,184 L95,184 L89,173 Z"/>
                    <path className="ar" d="M89,123 C89,74 140,39 199,39"/><path className="hd" d="M196,33 L196,45 L207,39 Z"/>
                    <path className="ar rw" d="M166,150 L212,150"/><path className="hd" d="M210,144 L210,156 L221,150 Z"/>
                    <rect x="205" y="14" width="150" height="50" rx="14"/><text x="280" y="36">Evidence</text><text className="s" x="280" y="53">records, notes, graph</text>
                    <rect x="396" y="125" width="150" height="50" rx="14"/><text x="471" y="147">Answer</text><text className="s" x="471" y="164">a claim with its sources</text>
                    <rect x="205" y="236" width="150" height="50" rx="14"/><text x="280" y="258">Check</text><text className="s" x="280" y="275">against the record</text>
                    <rect className="vo" x="14" y="125" width="150" height="50" rx="14"/><text x="89" y="147">Verified outcome</text><text className="s" x="89" y="164">the only reward</text>
                    <circle cx="280" cy="150" r="58"/><text className="w" x="280" y="147">RLVK-1</text><text className="ws" x="280" y="165">our pharma model</text>
                  </svg>
                  <ol className="rl-list" aria-hidden="true">
                    <li><b>Evidence</b><span>records, notes, graph</span></li>
                    <li><b>Answer</b><span>a claim with its sources</span></li>
                    <li><b>Check</b><span>against the record</span></li>
                    <li className="vo"><b>Verified outcome</b><span>the only reward</span></li>
                    <li className="nm"><b>RLVK-1</b><span>our pharma model</span></li>
                  </ol>
                  <div className="rl-vs">
                    <div><small>The usual approach</small>Rewards the answers people approve of.</div>
                    <div><small>RLVK</small>Rewards only the claims the evidence supports.</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          </div>

          <p className="also">Our own pharma model: <b>RLVK-1</b>, trained with reinforcement learning from verifiable knowledge. <a className="textlink" href="#model">See the model</a></p>
        </div>
      </section>

      <section className="soft model" id="model">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">The model</p>
              <h2>RLVK-1, our own pharma model.</h2>
              <p className="marks"><span className="mark ok">Live in customer programs</span><span className="mark">Still learning</span></p>
            </div>
            <p className="lede">Fine-tuned for commercial biopharma with RLVK, reinforcement learning from verifiable knowledge. It is built to read what a general model misses: who said it, which source decides and what is still open.</p>
          </div>
          <div className="pillars">
            <div><b>Rewarded only for what can be checked.</b><span>RLVK is our own training method. The reward comes from claims the evidence supports, and a confident error is penalized.</span></div>
            <div><b>Grounded in a knowledge graph.</b><span>More than 1M nodes supply the shorthand, the payers, the pharmacies and the process that a note leaves out.</span></div>
            <div><b>An expert where no record can decide.</b><span>Some claims have no record to check them against. An expert reviews those.</span></div>
            <div><b>Your data stays yours.</b><span>Customer data trains no model for anyone else. What RLVK-1 carries from one program to the next is method, not data.</span></div>
          </div>

          <div className="vs-h">
            <div>
              <h3>Three care-team notes, without it and with it</h3>
              <p>Each is a corner case that changes what happens to a patient.</p>
            </div>
            <span className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select a note</span>
          </div>
          <div className="bar-row">
            <div className="seg" id="vsTabs" role="tablist" aria-label="Three care-team notes">
              <button type="button" role="tab" id="vs-t0" aria-controls="vs-0" aria-selected="true"><i>1</i>A gap that reads as quitting</button>
              <button type="button" role="tab" id="vs-t1" aria-controls="vs-1" aria-selected="false"><i>2</i>A reason the letter corrects</button>
              <button type="button" role="tab" id="vs-t2" aria-controls="vs-2" aria-selected="false"><i>3</i>One line, eleven facts</button>
            </div>
          </div>

          <div className="stack">
          <div className="vs on" id="vs-0" role="tabpanel" aria-labelledby="vs-t0">
            <div className="vs-note">
              <div className="vs-note-h"><b>The care-team note</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw">Pt <mark className="x">off therapy</mark> since ~5/19 per mom - ran out, SP said no refills left, <mark>MD office never sent new rx</mark>. Family frustrated, <mark className="x">'ready to give up'</mark>. <mark>Not a d/c per MD - wants to restart ASAP</mark>.</p>
              <p className="vs-key"><span><i className="x"></i>What a general reading leans on</span><span><i></i>What RLVK-1 reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">Without it: a general model</p>
                <p className="vs-read">Discontinued on 19 May.</p>
                <ul>
                  <li>Takes "off therapy" and "ready to give up" as the answer.</li>
                  <li>Does not weigh who said it: the caregiver, or the prescriber.</li>
                </ul>
                <p className="vs-out"><span className="mark">Wrong</span>The patient is counted as lost.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">With RLVK-1 <span>Weighs who said it</span></p>
                <p className="vs-read">A therapy gap, not a discontinuation. The prescriber wants to restart.</p>
                <ul>
                  <li>"Not a d/c per MD": the prescriber's word decides the status.</li>
                  <li>"MD office never sent new rx": the next step sits with the prescriber's office.</li>
                  <li>"SP said no refills left" is the caregiver repeating the pharmacy, so it is held until the pharmacy record confirms it.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">Outcome</span>The office is asked for a new prescription, and the patient can restart.</p>
              </div>
            </div>
          </div>

          <div className="vs" id="vs-1" role="tabpanel" aria-labelledby="vs-t1">
            <div className="vs-note">
              <div className="vs-note-h"><b>Two notes, five days apart</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw"><small>25 Feb, nurse case manager</small>Spoke w/ payer re denial. <mark className="x">Reason given was step therapy not met</mark>, they want documentation of</p>
              <p className="raw"><small>2 Mar, reimbursement specialist</small>Rcvd copy of denial ltr from MD ofc, <mark>dated 02/24</mark>. Text: 'Your request for [THERAPY] has been denied. <mark>Reason: quantity limit exceeded</mark>. You may request a <mark>peer-to-peer review within 14 calendar days</mark> of the date of this notice.'</p>
              <p className="vs-key"><span><i className="x"></i>What a general reading leans on</span><span><i></i>What RLVK-1 reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">Without it: a general model</p>
                <p className="vs-read">Denied: step therapy not met.</p>
                <ul>
                  <li>Reads each note on its own, so the first reason stands.</li>
                  <li>The first note stops in the middle of a sentence, and nothing flags it.</li>
                </ul>
                <p className="vs-out"><span className="mark">Wrong</span>The appeal answers the wrong reason.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">With RLVK-1 <span>Ranks a document above a spoken reason</span></p>
                <p className="vs-read">Denied: quantity limit exceeded. The spoken reason is superseded.</p>
                <ul>
                  <li>A document outranks a spoken reason: the payer's own letter decides.</li>
                  <li>The earlier reason is kept as superseded, so the days it cost stay visible.</li>
                  <li>The letter is dated 24 Feb, so the 14-day window for a peer-to-peer review is already running.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">Outcome</span>The letter of medical necessity answers the quantity limit, inside the window.</p>
              </div>
            </div>
          </div>

          <div className="vs" id="vs-2" role="tabpanel" aria-labelledby="vs-t2">
            <div className="vs-note">
              <div className="vs-note-h"><b>One line from a nurse case manager</b><span className="synth">Illustration, synthetic data</span></div>
              <p className="raw"><mark className="x">PA apprvd</mark> thru 2/28/27 <mark>per payer rep</mark> (ref 7731942). copay $1,250/fill, ded not met. pt enrolled in copay prog 3/11, ID pending. Rx triaged to [SP-1] 3/11 - <mark>they need new rx w/ updated wt</mark>. <mark>ship date TBD</mark>. LVM for mom.</p>
              <p className="vs-key"><span><i className="x"></i>What a general reading leans on</span><span><i></i>What RLVK-1 reads</span></p>
            </div>
            <div className="vs-cols">
              <div className="vs-col without">
                <p className="vs-k">Without it: a general model</p>
                <p className="vs-read">Authorization approved.</p>
                <ul>
                  <li>Finds the fact it was asked for.</li>
                  <li>Returns three of the eleven facts in the line, and loses eight.</li>
                </ul>
                <p className="vs-out"><span className="mark">Incomplete</span>The next delay goes unseen. It took 8 of the 13 days that followed.</p>
              </div>
              <div className="vs-col with">
                <p className="vs-k">With RLVK-1 <span>Keeps every fact, with its evidence</span></p>
                <p className="vs-read">Approved, and the next blocker is already named.</p>
                <ul>
                  <li>Eleven facts, each with the words that support it.</li>
                  <li>"they need new rx w/ updated wt": an open item, owned by the prescriber's office. Until it closes there is no ship date.</li>
                  <li>"per payer rep": the end date is held until the approval letter arrives.</li>
                </ul>
                <p className="vs-out"><span className="mark ok">Outcome</span>The open item has an owner on day one.</p>
              </div>
            </div>
          </div>
          </div>
          <p className="fine vs-fine">Illustrations on synthetic notes. They show how the model is built to read a note, and are not a benchmark.</p>
        </div>
      </section>

      <section className="run" id="run">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Where it runs</p><h2>Runs where your data is, connected or not.</h2></div>
            <p className="lede">Patient-level data is the most sensitive data a brand holds. Graffs.io can go to the data, so the data does not have to move.</p>
          </div>
          <div className="bar-row">
            <div className="seg dk" id="runTabs" role="tablist" aria-label="Where it runs">
              <button type="button" role="tab" aria-controls="map" aria-selected="true" data-mode="cloud">Cloud</button>
              <button type="button" role="tab" aria-controls="map" aria-selected="false" data-mode="box">In a box</button>
              <button type="button" role="tab" aria-controls="map" aria-selected="false" data-mode="off">Disconnected</button>
              <button type="button" role="tab" aria-controls="map" aria-selected="false" data-mode="cc">Confidential compute</button>
              <button type="button" role="tab" aria-controls="map" aria-selected="false" data-mode="tre">Trusted research environment</button>
            </div>
            <span className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select where it runs</span>
          </div>

          <div className="say">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.5"/></svg>
            <p id="runSay" aria-live="polite">Cloud. <span>A managed service, run for you by Graffs.io, on Azure, AWS, Google Cloud or a private cloud.</span></p>
          </div>

          <div className="map" id="map" data-mode="cloud" data-at="cloud" role="group" aria-label="Where the platform runs: a picture of two places, the cloud and your environment. The Graffs.io box sits in one of them, depending on the option selected.">
            <div className="zone cld"><b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/></svg>Cloud</b></div>
            <div className="zone env"><b><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="4" width="14" height="16" rx="1.5"/><path d="M9 8h2M13 8h2M9 12h2M13 12h2M10 20v-4h4v4"/></svg><span id="envName">Your environment</span></b></div>
            <ul className="clouds l" aria-label="Clouds it runs on">
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/></svg>Azure</li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/></svg>AWS</li>
            </ul>
            <ul className="clouds r" aria-label="More clouds it runs on">
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/></svg>Google Cloud</li>
              <li><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/><rect x="9.7" y="12.3" width="4.6" height="3.4" rx=".8"/><path d="M10.7 12.3v-.8a1.3 1.3 0 0 1 2.6 0v.8"/></svg>Private cloud</li>
            </ul>
            <button type="button" className="dock b" data-go="cloud"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/></svg><b>Cloud</b><span>Run it here</span></button>
            <div className="mnode src">
              <b><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="6" rx="7" ry="3"/><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6"/><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/></svg>Your data</b>
              <ul><li>Pharmacy and hub records</li><li>Care-team notes</li><li>Claims and lab</li></ul>
            </div>
            <button type="button" className="dock a" data-go="box"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/></svg><b>In a box</b><span>Run it here</span></button>
            <div className="mnode out">
              <b><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/></svg>Your teams</b>
              <ul><li>A tier for each physician</li><li>Dashboards and alerts</li><li>The evidence behind each finding</li></ul>
            </div>
            <div className="gbox" id="gbox">
              <p className="where"><svg className="i-cloud" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/></svg><svg className="i-box" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/></svg><svg className="i-off" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg><svg className="i-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><svg className="i-shield" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.5"/></svg><span id="boxTag">Managed cloud</span></p>
              <b><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="17" r="2.2"/><path d="M8 7.6l8-1.2M7.2 8.8l3.6 6.4M16.8 7.8l-3.6 7.4"/></svg>Graffs.io</b>
              <ul><li>Knowledge graph</li><li>Evidence for each finding</li><li>Agents, with human approval</li></ul>
            </div>
            <div className="conn in h" aria-hidden="true"><p>De-identify<i className="arrows dk"></i></p></div>
            <div className="conn out h" aria-hidden="true"><p>Answers<i className="arrows dk"></i></p></div>
            <div className="conn in v" aria-hidden="true"><p>De-identify<i className="arrows dk up"></i></p></div>
            <div className="conn out v" aria-hidden="true"><p>Answers<i className="arrows dk down"></i></p></div>
            <p className="midnote"><svg className="i-lock" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><svg className="i-off" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg><span id="midText">Your data stays in your environment</span></p>
          </div>
          <p className="map-leg"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.5"/></svg>De-identify: patients become tokens, and small counts are masked.</p>
        </div>
      </section>

      <section id="trust">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Rules</p><h2>Rules for regulated work.</h2></div>
            <p className="lede">Patient data and physician data sit in two layers that are never joined. The same four rules hold in every example on this page.</p>
          </div>
          <div className="rules-g">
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
                <button type="button" className="act" data-brief data-why="Strong tier this week. Their own signal: read the testing guide." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button>
                <p>The field sees a physician, a tier and a next step. Never a patient.</p>
              </div>
            </div>
            <div className="rules">
              <div><b>Patients are never targeted.</b><span>Records are tokenized and patients are never contacted. Physicians hear what to look for, never which patient.</span></div>
              <div><b>Only a tier reaches the field.</b><span>A count for each physician crosses to the commercial side, shown as a tier. Counts under 11 are never shown.</span></div>
              <div><b>Your rules decide the next step.</b><span>Each company sets the next action and the approved content. A person approves before anything is done.</span></div>
              <div><b>Customer data trains no model for anyone else.</b><span>What carries from one program to the next is method, not data.</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="product">
        <div className="wrap">
          <div className="head">
            <div><p className="label">The product</p><h2>A question becomes a chart, a dashboard and a slide.</h2></div>
            <p className="lede">Ask in plain language, keep the answers that matter, and present them. These are screens from the product, on sample data.</p>
          </div>
          <div className="prod-bar">
            <div className="seg" id="shotTabs" role="tablist" aria-label="Product screens">
              <button type="button" role="tab" aria-controls="shotFrame" aria-selected="true" data-shot="0"><i>1</i>Ask</button>
              <button type="button" role="tab" aria-controls="shotFrame" aria-selected="false" data-shot="1"><i>2</i>Save</button>
              <button type="button" role="tab" aria-controls="shotFrame" aria-selected="false" data-shot="2"><i>3</i>Track</button>
              <button type="button" role="tab" aria-controls="shotFrame" aria-selected="false" data-shot="3"><i>4</i>Present</button>
            </div>
            <span className="hintline"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 10l9 3.6-3.8 1.5L13.6 19 10 10z"/><path d="M5.5 5.5l2 2M10 3.5V6M3.5 10H6"/></svg>Select a screen, or click the picture</span>
          </div>
          <figure className="shot-frame" id="shotFrame">
            <img id="shotImg" src="/care/shot-chat.webp" width="2000" height="1277" alt="Product screen: a chat question about approvals, with a column chart of open cases by care team beside it." />
            <button type="button" className="shot-next" id="shotNext"><span id="shotNextText">Next: Save</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
          </figure>
          <div className="shot-cap"><p id="shotCap" aria-live="polite">Ask in plain language. The answer comes with a chart you can change, question and add to a dashboard.</p><span className="synth">Product screen, sample data</span></div>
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

      <div className="foot">
        <div className="wrap">
          <p>Illustrations on this page use synthetic data, and product screens show sample data. No patient, customer or product is shown.</p>
        </div>
      </div>
      {/* without scripts the tabs cannot switch, so every panel is shown, one under the other */}
      <noscript>
        <style>{".gxc .stack{display:block}.gxc .stack>*{display:grid;visibility:visible}.gxc .stack>*+*{margin-top:16px}.gxc .stay.wait .stay-raw mark{background:#A6ECCB}.gxc .stay.wait .stay-a{opacity:1}"}</style>
      </noscript>
    </div>
  )
}
