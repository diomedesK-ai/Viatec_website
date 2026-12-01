"use client"

import { useEffect, useRef } from "react"
import { initCare } from "@/lib/care-init"

// The patient services page. Markup only: the styles are in app/healthcare/care.css
// and the behaviour is in lib/care-init.js, which runs once after this is on screen.
export function CareSite() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (root.current) initCare(root.current)
  }, [])

  return (
    <div className="gxc" ref={root}>
      <nav className="subnav" aria-label="Sections of this page">
        <a href="#how">How it works</a>
        <a href="#product">The product</a>
        <a href="#finding">The finding</a>
        <a href="#platform">Platform</a>
        <a href="#next">Verification</a>
        <a href="#trust">Trust</a>
        <a className="btn" href="#contact" data-message="">Contact us</a>
      </nav>
      <section className="hero">
        <div className="wrap">
          <p className="pill"><i></i>For patient services and market access</p>
          <h1><span>The feed shows a refill gap.</span> <span>The notes say why.</span></h1>
          <p className="lede">A refill gap looks the same in a feed whether the patient quit or the refill stalled. Graffs.io reads the care-team notes behind it and puts them on one patient timeline with the shipment and authorization records, so a team can see which it was.</p>
          <div className="cta">
            <a className="btn" href="#contact" data-message="">Contact us</a>
            <a className="btn ghost" href="#how">See how it works</a>
          </div>
          <div className="duo wait" id="duo" role="group" aria-label="Illustration: one refill gap, as the feed shows it and as the notes explain it">
            <div className="duo-feed">
              <div className="duo-h"><b>The feed shows</b><span className="synth">Illustration, synthetic data</span></div>
              <dl>
                <div><dt>Last shipment</dt><dd>19 Apr</dd></div>
                <div><dt>Refill due</dt><dd>19 May</dd></div>
                <div><dt>Shipped</dt><dd>No</dd></div>
              </dl>
              <p className="duo-q">Quit, or stalled? The feed cannot tell.</p>
            </div>
            <div className="duo-note">
              <div className="duo-h"><b>The notes say</b></div>
              <p className="duo-raw">Pt off therapy since ~5/19 per mom - <mark>ran out</mark>, SP said no refills left, <mark>MD office never sent new rx</mark>. Family frustrated, 'ready to give up'. <mark>Not a d/c per MD - wants to restart ASAP</mark>.</p>
              <p className="duo-a">A stalled refill. The prescriber says it is not a discontinuation and wants to restart.</p>
            </div>
          </div>
          <dl className="facts">
            <div><dt>Customers</dt><dd>4</dd></div>
            <div><dt>Notes read in one program</dt><dd>100,000+</dd></div>
            <div><dt>Knowledge graph</dt><dd>1M+ nodes</dd></div>
            <div><dt>Accuracy target</dt><dd>About 99%</dd></div>
          </dl>
        </div>
      </section>

      <section className="soft" id="how">
        <div className="wrap">
          <div className="head">
            <div><p className="label">How it works</p><h2>How Graffs.io works, and where it differs.</h2></div>
            <p className="lede">Agent platforms on structured data watch commercial tables and act on signals, with tested code behind the calculations. Graffs.io starts in patient services, where most of the record is text, and adds two steps for text: explain and verify.</p>
          </div>
          <div className="flow">
            <div className="flow-steps" id="flowSteps" role="tablist" aria-label="The five steps"></div>
            <div className="flow-pane" id="flowPane" role="tabpanel" aria-live="polite"></div>
          </div>
        </div>
      </section>

      <section id="product">
        <div className="wrap">
          <div className="head">
            <div><p className="label">The product</p><h2>A question becomes a chart, a dashboard and a slide.</h2></div>
            <p className="lede">Ask in plain language, keep the answers that matter, and present them. These are screens from the product, on sample data.</p>
          </div>
          <div className="shots-tabs" id="shotTabs" role="tablist" aria-label="Product screens"></div>
          <figure className="shot-frame"><img id="shotImg" src="/care/shot-chat.webp" width="2000" height="1277" alt="Product screen: a chat question about approvals, with a column chart of open cases by care team beside it." /></figure>
          <div className="shot-cap"><p id="shotCap" aria-live="polite"></p><span className="synth">Product screen, sample data</span></div>
        </div>
      </section>

      <section className="finding" id="finding">
        <div className="wrap">
          <div className="rule">
            <p className="label">The finding</p>
            <h2>At one US rare-disease biopharma, it looked as if patients were quitting therapy. They were not.</h2>
            <div className="finding-body">
              <div>
                <p>Graffs.io read more than 100,000 care-team notes alongside the specialty-pharmacy shipments and payer authorizations for the same patients. Within a month it showed that refills were stalling, for three reasons. The issue was caught and rectified.</p>
                <div className="causes"><span>Shipment delays</span><span>Payer-specific denials</span><span>Hand-offs nobody owned</span></div>
              </div>
              <blockquote>"This is an extremely critical insight for our overall business."<cite>VP of Market Access, rare-disease biopharma</cite></blockquote>
            </div>
            <div className="proof-grid">
              <div className="key"><div className="num">$21M+</div><p>in three-year savings identified.</p><p className="fine">Source: the customer's own model.</p></div>
              <div><div className="num">100,000+</div><p>care-team notes read, with the shipment and authorization records for the same patients.</p></div>
              <div><div className="num">1 month</div><p>to find the cause. The issue was caught and rectified.</p></div>
            </div>
            {/* CONFIRM BEFORE PUBLISHING: the team line below is taken from the investor deck. */}
            <p className="who">Graffs.io is led by a chief executive from commercial biopharma, with a team covering operations, biopharma strategy, quantitative modeling and enterprise AI engineering. It is advised by a former chief compliance officer, a physician and a venture investor.</p>
          </div>
        </div>
      </section>

      <section className="ink" id="patient">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Explain, on one patient</p><h2>One patient, with and without the notes.</h2></div>
            <p className="lede">The same holds before the first fill. A status code can say "denied" or "pending, prescriber response". It does not say that the reason on file for the denial was wrong, or what the pharmacy had asked the prescriber for and who was chasing it. Nurses and case managers write that down every day, in shorthand.</p>
          </div>

          <div className="panel only-feeds" id="tl">
            <div className="bar"><span><b>One patient</b>, from authorization request to first shipment</span><span className="synth">Illustration, synthetic data</span></div>
            <div className="tl">
              <div className="tl-top">
                <div className="tl-cap" id="tlCap" aria-live="polite">Six status changes. 42 days. Codes only.</div>
                <div className="switch" role="group" aria-label="What the timeline is built from">
                  <button type="button" aria-pressed="true" data-mode="feeds">Records only</button>
                  <button type="button" aria-pressed="false" data-mode="notes">Records and notes</button>
                </div>
              </div>
              <div className="track" id="track"><div className="days" id="days"></div></div>
              <div className="ticks" id="ticks" aria-label="Notes on the timeline"></div>
              <p className="tl-hint">Select a dot to read each note.</p>
              <div className="feedtable" id="feedtable"></div>
              <div className="legend" id="legend"></div>
              <div className="reader" id="reader">
                <div className="reader-h"><span id="readerH"></span><span className="reader-nav"><span id="readerN"></span><button type="button" id="prevNote" aria-label="Previous note">&lsaquo;</button><button type="button" id="nextNote" aria-label="Next note">&rsaquo;</button></span></div>
                <div className="reader-b"><div className="raw" id="readerRaw"></div><div className="gist"><b>What it adds to the record</b><span id="readerGist"></span></div></div>
              </div>
            </div>
          </div>
          <p className="fine under">A synthetic case written for this page. The patient timeline is in the product today. The day counts shown with the notes are a preview.</p>
        </div>
      </section>

      <section id="platform">
        <div className="wrap">
          <div className="head">
            <div><p className="label">The platform</p><h2>A knowledge graph, a model for each task, and a place to run.</h2></div>
            <p className="lede">The reading rests on three things: what the product knows, which model does each task, and where it all runs.</p>
          </div>
          <div className="kg">
            <div className="kg-text"><div className="num">1M+</div><p>nodes in the knowledge graph</p><h3>The knowledge graph behind the reading</h3><p>It is what Graffs.io uses to read care-team notes: to extract what a note says, and to supply the context the note leaves out.</p></div>
            <figure className="kg-fig"><svg viewBox="0 0 560 330" role="img" aria-label="A graph with a patient at the center, linked to a payer, an authorization, a prescriber, a pharmacy, a shipment, a copay program and a hub case. A note attaches to the prescriber and the pharmacy."><g className="bg"><line x1="174" y1="43" x2="198" y2="33"/><line x1="174" y1="43" x2="184" y2="8"/><line x1="371" y1="15" x2="348" y2="42"/><line x1="371" y1="15" x2="309" y2="12"/><line x1="371" y1="15" x2="404" y2="74"/><line x1="302" y1="118" x2="326" y2="129"/><line x1="302" y1="118" x2="333" y2="82"/><line x1="15" y1="168" x2="2" y2="142"/><line x1="15" y1="168" x2="41" y2="117"/><line x1="2" y1="142" x2="41" y2="117"/><line x1="22" y1="22" x2="16" y2="62"/><line x1="22" y1="22" x2="67" y2="31"/><line x1="235" y1="279" x2="195" y2="299"/><line x1="235" y1="279" x2="211" y2="224"/><line x1="54" y1="68" x2="67" y2="31"/><line x1="54" y1="68" x2="16" y2="62"/><line x1="54" y1="68" x2="112" y2="78"/><line x1="356" y1="322" x2="297" y2="332"/><line x1="356" y1="322" x2="295" y2="296"/><line x1="326" y1="129" x2="363" y2="120"/><line x1="326" y1="129" x2="270" y2="170"/><line x1="566" y1="6" x2="555" y2="43"/><line x1="566" y1="6" x2="477" y2="47"/><line x1="566" y1="6" x2="404" y2="74"/><line x1="495" y1="91" x2="477" y2="47"/><line x1="495" y1="91" x2="555" y2="43"/><line x1="495" y1="91" x2="404" y2="74"/><line x1="67" y1="31" x2="54" y2="68"/><line x1="363" y1="120" x2="388" y2="140"/><line x1="309" y1="12" x2="297" y2="41"/><line x1="309" y1="12" x2="348" y2="42"/><line x1="16" y1="62" x2="-20" y2="43"/><line x1="388" y1="140" x2="363" y2="120"/><line x1="388" y1="140" x2="397" y2="198"/><line x1="388" y1="140" x2="404" y2="74"/><line x1="168" y1="195" x2="202" y2="188"/><line x1="168" y1="195" x2="126" y2="191"/><line x1="168" y1="195" x2="158" y2="286"/><line x1="252" y1="95" x2="215" y2="130"/><line x1="252" y1="95" x2="302" y2="118"/><line x1="126" y1="191" x2="120" y2="160"/><line x1="295" y1="296" x2="300" y2="263"/><line x1="295" y1="296" x2="297" y2="332"/><line x1="71" y1="161" x2="120" y2="160"/><line x1="71" y1="161" x2="41" y2="117"/><line x1="4" y1="224" x2="15" y2="259"/><line x1="4" y1="224" x2="72" y2="196"/><line x1="484" y1="321" x2="472" y2="292"/><line x1="484" y1="321" x2="520" y2="263"/><line x1="264" y1="222" x2="289" y2="206"/><line x1="264" y1="222" x2="211" y2="224"/><line x1="211" y1="224" x2="202" y2="188"/><line x1="211" y1="224" x2="168" y2="195"/><line x1="15" y1="259" x2="4" y2="224"/><line x1="15" y1="259" x2="-5" y2="296"/><line x1="472" y1="292" x2="520" y2="263"/><line x1="147" y1="135" x2="131" y2="112"/><line x1="147" y1="135" x2="120" y2="160"/><line x1="195" y1="299" x2="158" y2="286"/><line x1="555" y1="43" x2="566" y2="6"/><line x1="555" y1="43" x2="495" y2="91"/><line x1="120" y1="160" x2="147" y2="135"/><line x1="333" y1="82" x2="348" y2="42"/><line x1="202" y1="188" x2="270" y2="170"/><line x1="552" y1="232" x2="520" y2="263"/><line x1="552" y1="232" x2="498" y2="234"/><line x1="552" y1="232" x2="432" y2="214"/><line x1="289" y1="206" x2="300" y2="263"/><line x1="520" y1="263" x2="498" y2="234"/><line x1="215" y1="130" x2="186" y2="83"/><line x1="184" y1="8" x2="198" y2="33"/><line x1="184" y1="8" x2="262" y2="46"/><line x1="-20" y1="43" x2="16" y2="62"/><line x1="-20" y1="43" x2="22" y2="22"/><line x1="-20" y1="43" x2="112" y2="78"/><line x1="41" y1="117" x2="54" y2="68"/><line x1="-5" y1="296" x2="-6" y2="323"/><line x1="-5" y1="296" x2="15" y2="259"/><line x1="186" y1="83" x2="174" y2="43"/><line x1="186" y1="83" x2="112" y2="78"/><line x1="477" y1="47" x2="495" y2="91"/><line x1="477" y1="47" x2="404" y2="74"/><line x1="297" y1="41" x2="309" y2="12"/><line x1="297" y1="332" x2="356" y2="322"/><line x1="498" y1="234" x2="520" y2="263"/><line x1="498" y1="234" x2="552" y2="232"/><circle cx="174" cy="43" r="2.4"/><circle cx="371" cy="15" r="2.4"/><circle cx="302" cy="118" r="2.4"/><circle cx="15" cy="168" r="1.6"/><circle cx="2" cy="142" r="2.4"/><circle cx="22" cy="22" r="2.0"/><circle cx="235" cy="279" r="2.0"/><circle cx="54" cy="68" r="2.4"/><circle cx="356" cy="322" r="2.4"/><circle cx="326" cy="129" r="2.0"/><circle cx="566" cy="6" r="2.4"/><circle cx="495" cy="91" r="1.6"/><circle cx="67" cy="31" r="2.4"/><circle cx="363" cy="120" r="2.4"/><circle cx="309" cy="12" r="2.0"/><circle cx="16" cy="62" r="2.4"/><circle cx="388" cy="140" r="1.6"/><circle cx="168" cy="195" r="2.0"/><circle cx="252" cy="95" r="1.6"/><circle cx="126" cy="191" r="2.0"/><circle cx="295" cy="296" r="1.6"/><circle cx="71" cy="161" r="2.0"/><circle cx="4" cy="224" r="2.0"/><circle cx="397" cy="198" r="2.0"/><circle cx="484" cy="321" r="1.6"/><circle cx="264" cy="222" r="2.4"/><circle cx="211" cy="224" r="1.6"/><circle cx="15" cy="259" r="2.0"/><circle cx="472" cy="292" r="1.6"/><circle cx="147" cy="135" r="1.6"/><circle cx="195" cy="299" r="2.4"/><circle cx="555" cy="43" r="2.0"/><circle cx="120" cy="160" r="1.6"/><circle cx="333" cy="82" r="1.6"/><circle cx="202" cy="188" r="2.4"/><circle cx="552" cy="232" r="2.4"/><circle cx="289" cy="206" r="2.4"/><circle cx="520" cy="263" r="2.0"/><circle cx="215" cy="130" r="1.6"/><circle cx="184" cy="8" r="2.0"/><circle cx="-20" cy="43" r="1.6"/><circle cx="41" cy="117" r="2.0"/><circle cx="-5" cy="296" r="1.6"/><circle cx="348" cy="42" r="2.4"/><circle cx="131" cy="112" r="1.6"/><circle cx="198" cy="33" r="2.0"/><circle cx="186" cy="83" r="2.0"/><circle cx="477" cy="47" r="1.6"/><circle cx="-6" cy="323" r="2.4"/><circle cx="297" cy="41" r="1.6"/><circle cx="297" cy="332" r="1.6"/><circle cx="498" cy="234" r="2.4"/><circle cx="80" cy="260" r="2.0"/><circle cx="300" cy="263" r="2.4"/></g><g className="ed"><line x1="270" y1="170" x2="112" y2="78"/><line x1="270" y1="170" x2="262" y2="46"/><line x1="270" y1="170" x2="404" y2="74"/><line x1="270" y1="170" x2="432" y2="214"/><line x1="270" y1="170" x2="330" y2="292"/><line x1="270" y1="170" x2="158" y2="286"/><line x1="270" y1="170" x2="72" y2="196"/><line x1="112" y1="78" x2="262" y2="46"/><line x1="262" y1="46" x2="404" y2="74"/><line x1="432" y1="214" x2="330" y2="292"/><line x1="158" y1="286" x2="72" y2="196"/><line x1="112" y1="78" x2="72" y2="196"/></g><g className="hl"><line x1="404" y1="74" x2="432" y2="214"/><line x1="492" y1="124" x2="413" y2="80"/><line x1="492" y1="156" x2="441" y2="208"/></g><g className="nd"><circle className="ctr" cx="270" cy="170" r="11"/><text className="b" x="270" y="200">Patient</text><circle cx="112" cy="78" r="7.5"/><text x="112" y="63">Payer</text><circle cx="262" cy="46" r="7.5"/><text x="262" y="31">Authorization</text><circle className="on" cx="404" cy="74" r="7.5"/><text x="404" y="58">Prescriber</text><circle className="on" cx="432" cy="214" r="7.5"/><text x="432" y="239">Pharmacy</text><circle cx="330" cy="292" r="7.5"/><text x="330" y="316">Shipment</text><circle cx="158" cy="286" r="7.5"/><text x="158" y="310">Copay program</text><circle cx="72" cy="196" r="7.5"/><text x="72" y="220">Hub case</text></g><g className="chip"><rect x="466" y="124" width="72" height="32" rx="9"/><text x="502" y="145">Note</text></g></svg><figcaption>Illustration: one note, read against what the graph holds about the patient's payer, pharmacy and prescriber.</figcaption></figure>
          </div>
          <div className="models">
            <div><h3>General models, chosen per task</h3><p>The right model for each task, held behind policy and checks so that a better one can be swapped in.</p></div>
            <div><h3>Fine-tuned models <span className="mark hold">In development</span></h3><p>Small models tuned on verified answers, for the tasks where general models fall short. Customer data trains no model for anyone else.</p></div>
          </div>

          <div className="sub"><h3>Runs where your data is</h3></div>
          <div className="deploy">
            <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5H7z"/></svg><b>Cloud</b><span>As a managed service.</span></div>
            <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/></svg><b>In a box</b><span>Inside your own environment.</span></div>
            <div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M6 6l12 12"/></svg><b>Disconnected</b><span>With no connection to the outside.</span></div>
            <div><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg><b>Confidential compute</b><span>Data stays protected while it is processed.</span></div>
            <div><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.5"/></svg><b>Trusted research environment</b><span>Inside a governed research setting.</span></div>
          </div>
        </div>
      </section>

      <section className="ink" id="next">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Verify, the next step</p><h2>Next: every answer checked before it is released.</h2></div>
            <p className="lede">Why not point a general model at the notes? Three reasons. Shorthand needs the program's glossary and the history of the case. A long chain of steps compounds small errors. And without a test set, nobody knows what was missed. Checking every answer automatically is what Graffs.io is building next. The screens in this section are previews on synthetic data.</p>
          </div>

          <div className="panel">
            <div className="bar"><span><b>Errors compound.</b> Move the sliders.</span><span className="synth">Arithmetic, not a benchmark</span></div>
            <div className="calc">
              <div>
                <label htmlFor="acc">Accuracy at each step <b id="accV">95%</b></label>
                <input type="range" id="acc" min="90" max="99.9" step="0.1" defaultValue="95" />
                <label htmlFor="steps">Steps in the chain <b id="stepsV">20</b></label>
                <input type="range" id="steps" min="1" max="40" step="1" defaultValue="20" />
                <p className="fine">Accuracy per step, raised to the number of steps. It assumes errors are independent and nothing checks the chain along the way.</p>
              </div>
              <div>
                <div className="out" id="out">36%</div>
                <p className="out-cap">of answers arrive with no error anywhere in the chain.</p>
                <svg className="curve" id="curve" viewBox="0 0 520 150" role="img" aria-label="Share of error-free answers falling as the chain gets longer"></svg>
              </div>
            </div>
          </div>

          <div className="sub"><h3>Four layers of checking</h3></div>
          <div className="layers">
            <div className="layer"><h3>Validators</h3><p>Checks that need no model: schema, dates, amounts, the evidence span, the allowed next step in a process.</p></div>
            <div className="layer"><h3>Adversarial review</h3><p>Reviewer agents try to break the answer: a statement with no fact, a fact its evidence does not support, another way to read the words.</p></div>
            <div className="layer"><h3>Judge</h3><p>Rules on every challenge against a fixed checklist, with a reason code: accept, repair, hold, or send to a person.</p></div>
            <div className="layer"><h3>People</h3><p>A person approves before anything is done. Where no record can settle a claim, an expert reviews it.</p></div>
          </div>

          <div className="sub"><h3>What a checked answer will look like</h3></div>
          <div className="panel answer wait" id="answer" aria-label="Example of a checked answer">
            <div className="bar"><span><b>Ask Graffs.io</b></span><span className="synth">Preview, synthetic data</span></div>
            <div className="q">Why did this patient's first fill take 42 days?</div>
            <div className="a">
              <p className="sum">42 days from request to first shipment. 15 of them have a specific problem on record.</p>
              <ol className="claims">
                <li><span className="t">The reason on the case was corrected <b>7 days</b> after the denial: logged wrong on 25 Feb, the payer's letter received on 2 Mar, corrected on 3 Mar.</span><span className="s">Hub status record, note N-1102, the payer's letter in N-1127, correction in N-1131</span><span className="mark ok">Verified</span></li>
                <li><span className="t">For <b>8 days</b> the pharmacy waited for a new prescription it had asked for.</span><span className="s">Notes N-1168, N-1180, N-1187, N-1196, and the pharmacy status record</span><span className="mark ok">Verified</span></li>
                <li><span className="t">The first decision came <b>14 days</b> after the request.</span><span className="s">Hub status record, note N-1041</span><span className="mark ok">Verified</span></li>
                <li><span className="t">Was the genetic test result sent on 13 Feb? The office says yes. The payer says it was missing.</span><span className="s">Note N-1077: two sources disagree, and no document settles it</span><span className="mark hold">Held for evidence</span></li>
              </ol>
            </div>
            <div className="afoot">12 notes and 6 status records read. 3 claims released, 1 held. Nothing is shown that the evidence does not support.</div>
          </div>

          <div className="sub"><h3>One note, eleven facts</h3><span className="fine">Select a highlight.</span></div>
          <div className="panel">
            <div className="bar"><span><b>Fact-level reading of a single note</b></span><span className="synth">Preview, synthetic data</span></div>
            <div className="insp">
              <div className="notebox"><div id="note"></div>
                <div className="keys"><span><i className="f-pa"></i>Authorization</span><span><i className="f-be"></i>Benefits</span><span><i className="f-as"></i>Copay program</span><span><i className="f-sp"></i>Pharmacy and shipment</span><span><i className="f-co"></i>Contact</span></div>
              </div>
              <div className="detail" id="detail" aria-live="polite"></div>
            </div>
            <div className="insp-foot"><span><b>9</b> clauses</span><span><b>11</b> facts</span><span><b>5</b> families</span><span><b>3</b> open items</span><span><b>0</b> clauses left unexplained</span></div>
          </div>
          <p className="fine under">A reading that looks only for the authorization returns three of these facts and loses eight. The pharmacy's request for a new prescription is one of the eight, and it explains 8 of the 13 days that followed.</p>

          <div className="sub"><h3>The note from the top of this page, through the adversary and the judge</h3></div>
          <div className="panel">
            <div className="bar"><span><b>A therapy gap that a first reading calls a discontinuation</b></span><span className="synth">Preview, synthetic data</span></div>
            <div className="trace-note">Pt off therapy since ~5/19 per mom - ran out, SP said no refills left, MD office never sent new rx. Family frustrated, 'ready to give up'. Not a d/c per MD - wants to restart ASAP.</div>
            <div className="tabs" role="tablist" aria-label="Checking steps">
              <button type="button" role="tab" aria-selected="true" data-tab="0">1. First reading</button>
              <button type="button" role="tab" aria-selected="false" data-tab="1">2. Adversary</button>
              <button type="button" role="tab" aria-selected="false" data-tab="2">3. Judge</button>
              <button type="button" role="tab" aria-selected="false" data-tab="3">4. Released record</button>
            </div>
            <div className="tabpane" id="tabpane" role="tabpanel" aria-live="polite"></div>
          </div>

          <div className="two">
            <h3>RLVK: learning from verifiable knowledge</h3>
            <div>
              <p>Reinforcement learning from human feedback rewards the answers people approve of. RLVK is our method for rewarding only the claims the evidence supports: source records, notes and the knowledge graph. A confident error is penalized. Where no record can settle a claim, expert review is added.</p>
              <span className="mark hold">In development</span>
            </div>
          </div>
          <div className="two">
            <h3>Knowledge abstracted once, then reused</h3>
            <div>
              <p>The plan is to package what proves itself in one program, its skills, definitions and checks, as industry packs for the next. What carries over is method. Customer data trains no model for anyone else.</p>
              <span className="mark hold">In development</span>
            </div>
          </div>
        </div>
      </section>

      <section className="soft" id="products">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Products</p><h2>Four products on one base.</h2></div>
            <p className="lede">The first two come straight from the work described at the top of this page. The other two are earlier.</p>
          </div>
          <div className="products">
            <div className="product"><h3>Adherence Intelligence</h3><p>One patient's journey on a page, with a discontinuation-risk score and the drivers behind it, and alerts raised from the notes.</p></div>
            <div className="product"><h3>Market Access Intelligence</h3><p>Authorization events on the patient timeline, and search across the notes behind every denial and approval.</p></div>
            <div className="product"><h3>Patient Find <span className="mark hold">Preview</span></h3><p>For rare diseases where patients go undiagnosed for years: which physicians are likely to be seeing a patient who fits.</p>
              <p className="st">No patient is ever targeted. Data is tokenized. The field team sees a tier for each physician (strong, possible or weak), never a patient, and patient counts under 11 are never shown.</p></div>
            <div className="product"><h3>Patient Recruitment <span className="mark hold">Pilot</span></h3><p>Clinical-trial analytics, running as a pilot.</p></div>
          </div>
        </div>
      </section>

      <section className="ink" id="direction">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Direction</p><h2>Where we are taking it.</h2></div>
            <p className="lede">Eight tracks on one platform. Verified knowledge sits at the center, and everything else is built around it.</p>
          </div>
          <div className="map" role="group" aria-label="The platform as a stack of eight tracks">
            <div className="map-side"><b>Quality framework</b><span>Quality measured on every run, and shown.</span></div>
            <div className="map-stack">
              <div><b>Experience</b><span>Answers inside every screen first, then through an API with no screen at all.</span></div>
              <div><b>Alerts and actions</b><span>Alerts and worklists, measured by outcome.</span></div>
              <div className="map-pair">
                <div><b>Agent runtime</b><span>Policy and checks around general models, so a model can be swapped.</span></div>
                <div><b>Specialized models</b><span>Fine-tuned models trained on verified answers, where general models fall short.</span></div>
              </div>
              <div className="core"><b>Verified knowledge</b><span>Release only what the evidence supports, and keep what is verified.</span></div>
              <div><b>Data</b><span>Every source joined to the patient journey.</span></div>
            </div>
            <div className="map-side"><b>Trust and operations</b><span>Compliance controls as part of the product, wherever it runs.</span></div>
          </div>
          <p className="fine map-note">Read it from the bottom: the data, then the knowledge, then the agents and models that use it, then the people it reaches. Quality and trust run alongside every layer.</p>
        </div>
      </section>

      <section id="trust">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Trust</p><h2>Rules for regulated work.</h2></div>
            <p className="lede">Four rules are in place today. Three more are in development.</p>
          </div>
          <div className="trust">
            <ul className="rules">
              <li><b>A person approves before anything is done.</b><span className="mark ok">In place</span><span className="x">Agents suggest. People decide.</span></li>
              <li><b>Access follows the role.</b><span className="mark ok">In place</span><span className="x">Each person sees only what their role allows.</span></li>
              <li><b>Customer data trains no model for anyone else.</b><span className="mark ok">Policy</span><span className="x">The reading is done by general models and the knowledge graph.</span></li>
              <li><b>Patients are never targeted.</b><span className="mark ok">By design</span><span className="x">In Patient Find, data is tokenized. Only a count for each physician crosses to the commercial side, where the field team sees it as a tier (strong, possible or weak), never as a patient. Patient counts under 11 are never shown. Physicians are told what to look for, never which patient.</span></li>
              <li><b>Safety reports go to the safety team first.</b><span className="mark hold">In development</span><span className="x">Care-team notes contain adverse events. The step being built flags them and routes them to the customer's safety team, which decides what is reportable. Old notes can surface events that were never reported, so those go to the safety team before anyone else.</span></li>
              <li><b>Patient services stay walled off from sales.</b><span className="mark hold">In development</span><span className="x">Only a count for each physician crosses to the commercial side, and a question that would tie a patient's records to a physician-facing use is blocked.</span></li>
              <li><b>Every answer shows its working.</b><span className="mark hold">In development</span><span className="x">The sources consulted and the checks that ran, kept with the answer as an audit trail.</span></li>
            </ul>
            <div className="box">
              <h3>Reads today</h3>
              <div className="chips"><span>Care-team notes</span><span>Documents</span><span>Hub status records</span><span>Specialty-pharmacy data</span><span>Authorization status</span><span>Copay-vendor data</span></div>
              <h3 className="gap">Delivers to</h3>
              <div className="chips"><span>Dashboards</span><span>Chat and voice</span><span>PDF</span><span>PowerPoint</span><span>Excel</span></div>
              <h3 className="gap">Reads with</h3>
              <p>General models and a knowledge graph of more than 1M nodes.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ink contact" id="contact">
        <div className="wrap">
          <h2>Bring one program's notes.</h2>
          <p className="lede">A first engagement can start with one program: its care-team notes and its shipment and authorization records. At one US rare-disease biopharma, one month was enough to identify more than $21M in three-year savings.</p>
          <div className="cta">
            <a className="btn" href="sms:+16177759355"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg>Message us</a>
            <a className="btn ghost" href="tel:+16177759355"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h3l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2L21 14.5v3a2.5 2.5 0 0 1-2.7 2.5A17 17 0 0 1 4 5.7 2.5 2.5 0 0 1 6.5 3z"/></svg>Call +1 (617) 775-9355</a>
          </div>
          <p className="fine">Message us opens your messaging app. Savings figure from the customer's own model.</p>
        </div>
      </section>

      <div className="foot">
        <div className="wrap">
          <p>Every illustration on this page is built on synthetic data, and every product screen shows sample data. No patient, customer or product is shown.</p>
        </div>
      </div>
    </div>
  )
}
