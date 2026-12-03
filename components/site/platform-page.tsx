"use client"

import Link from "next/link"
import { useCare } from "./use-care"

// The Platform page: the five steps behind every finding, the product, where it runs and the model.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function PlatformPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="label">Platform</p>
          <h1>One platform under every solution.</h1>
          <p className="lede">Graffs.io reads the records and the care-team notes of a patient program together. It notices what changed, explains why, checks the answer, and takes it to the person who can act.</p>
          <p className="marks"><span className="mark ok">A knowledge graph of 1M+ nodes</span><span className="mark ok">RLVK-1, our own pharma model</span><span className="mark ok">A person approves</span></p>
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
                <Link className="step-btn go" href="/model">See the model<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></Link>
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
          <div className="trustline">
            <ul>
              <li>Patients are never targeted</li>
              <li>Only a tier reaches the field</li>
              <li>A person approves</li>
              <li>Your data trains no one else's model</li>
            </ul>
            <Link className="step-btn" href="/security">See security<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></Link>
          </div>
        </div>
      </section>

      <section className="soft model" id="model">
        <div className="wrap">
          <div className="head">
            <div>
              <p className="label">The model</p>
              <h2>Built on RLVK-1, our own pharma model.</h2>
              <p className="marks"><span className="mark ok">Live in customer programs</span><span className="mark">Still learning</span></p>
            </div>
            <p className="lede">Fine-tuned for commercial biopharma, and rewarded only for claims the evidence supports. It is built to read what a general model misses: who said it, which source decides and what is still open.</p>
          </div>
          <div className="vs">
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
          <div className="more">
            <Link className="step-btn go" href="/model">See the model<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></Link>
            <span>How it is fine-tuned, what it knows, and two more notes.</span>
          </div>
          <p className="fine vs-fine">Illustration on a synthetic note. It shows how the model is built to read a note, and is not a benchmark.</p>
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
