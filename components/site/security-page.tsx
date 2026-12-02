"use client"

import { useCare } from "./use-care"

// The Security page: where the platform runs, the rules, the controls and the cloud underneath.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function SecurityPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="label">Security</p>
          <h1>Where it runs, what it sees and who approves.</h1>
          <p className="lede">How Graffs.io handles patient-level data, stated plainly: which protections are ours, and which are our cloud provider's.</p>
          <p className="marks"><span className="mark ok">Patients stay anonymous</span><span className="mark ok">A person approves</span><span className="mark ok">In a box or disconnected</span><span className="mark ok">Trusted research environments</span></p>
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

      <section className="soft" id="options">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Deployment options</p><h2>Five ways to run it, side by side.</h2></div>
            <p className="lede">The platform is the same in each. What changes is where it runs, and what that means for your data.</p>
          </div>
          <div className="opts" role="table" aria-label="Five ways to run Graffs.io">
            <div className="opts-h" role="row"><span role="columnheader">Option</span><span role="columnheader">Where the platform runs</span><span role="columnheader">Your data</span><span role="columnheader">A fit when</span></div>
            <div role="row">
              <b role="cell"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10.5a3.75 3.75 0 0 1-.5 7.5H7z"/></svg>Cloud</b>
              <span role="cell" data-l="Where the platform runs">A managed service, run for you by Graffs.io, on Azure, AWS, Google Cloud or a private cloud.</span>
              <span role="cell" data-l="Your data">De-identified on the way in: patients become tokens, and small counts are masked.</span>
              <span role="cell" data-l="A fit when">You want a managed service.</span>
            </div>
            <div role="row">
              <b role="cell"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/></svg>In a box</b>
              <span role="cell" data-l="Where the platform runs">The whole platform, inside your own environment.</span>
              <span role="cell" data-l="Your data">Does not leave your environment.</span>
              <span role="cell" data-l="A fit when">Your policy keeps patient-level data in house.</span>
            </div>
            <div role="row">
              <b role="cell"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M8.5 9.5l7 5M15.5 9.5l-7 5"/></svg>Disconnected</b>
              <span role="cell" data-l="Where the platform runs">Inside your environment, with no connection to the outside.</span>
              <span role="cell" data-l="Your data">Does not leave your environment, and nothing connects out.</span>
              <span role="cell" data-l="A fit when">The network is closed.</span>
            </div>
            <div role="row">
              <b role="cell"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l7 3v5.5c0 4.4-2.9 7.9-7 9.5-4.1-1.6-7-5.1-7-9.5V6l7-3z"/><path d="M9 12l2.2 2.2L15 10.4"/></svg>Confidential compute</b>
              <span role="cell" data-l="Where the platform runs">In the cloud, with confidential computing.</span>
              <span role="cell" data-l="Your data">Stays protected while it is being processed.</span>
              <span role="cell" data-l="A fit when">You want the cloud, with protection while data is in use.</span>
            </div>
            <div role="row">
              <b role="cell"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3v6.2L4.6 17.4A2.4 2.4 0 0 0 6.7 21h10.6a2.4 2.4 0 0 0 2.1-3.6L15 9.2V3"/><path d="M8 3h8M7.5 14.5h9"/></svg>Trusted research environment</b>
              <span role="cell" data-l="Where the platform runs">Inside a governed research setting.</span>
              <span role="cell" data-l="Your data">Stays in the research environment. The platform comes to it.</span>
              <span role="cell" data-l="A fit when">The data is held for research and cannot be moved.</span>
            </div>
          </div>
          <p className="fine opts-n">In every option the same four rules hold, and a person approves before anything is sent or done.</p>
        </div>
      </section>

      <section id="trust">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Rules</p><h2>Rules for regulated work.</h2></div>
            <p className="lede">Patient data and physician data sit in two layers that are never joined. The same four rules hold in every program.</p>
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
                <button type="button" className="act" data-brief="" data-why="Strong tier this week. Their own signal: read the testing guide." data-msg="What to look for and when to test." data-content="Testing guide, approved version" data-channel="Email from the field team">Send brief</button>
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

      <section className="soft" id="controls">
        <div className="wrap">
          <div className="head">
            <div><p className="label">The controls</p><h2>Six questions, answered plainly.</h2></div>
            <p className="lede">What a security or compliance team asks first, and the answer to each.</p>
          </div>
          <div className="ctl">
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
              <h3>Who can see what</h3>
              <p>Sign-in supports single sign-on through your identity provider, with multi-factor authentication. Inside the product, access is set by role, down to the row, and each customer defines its own roles.</p>
            </article>
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.6"/></svg>
              <h3>What the field can see</h3>
              <p>A physician, a tier and a next step. Patient records are tokenized, only a count for each physician crosses to the commercial side, and counts under 11 are never shown.</p>
            </article>
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.3l2.4 2.4 4.6-5"/></svg>
              <h3>Who approves</h3>
              <p>Nothing is sent or done until a person approves it. Each company sets the next action and the approved content.</p>
            </article>
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="7" r="2.2"/><circle cx="18" cy="6" r="2.2"/><circle cx="12" cy="17" r="2.2"/><path d="M8 7.6l8-1.2M7.2 8.8l3.6 6.4M16.8 7.8l-3.6 7.4"/></svg>
              <h3>What the model learns from</h3>
              <p>Customer data trains no model for anyone else. What carries from one program to the next is method, not data.</p>
            </article>
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z"/><path d="M4 7.5l8 4.5 8-4.5"/><path d="M12 12v9"/></svg>
              <h3>Where the data sits</h3>
              <p>In the managed cloud, in your own environment, or in an environment with no outside connection. In the last two, your data does not leave it.</p>
            </article>
            <article>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4"/><path d="M9 12h6M9 16h6"/></svg>
              <h3>How a finding is traced</h3>
              <p>Every finding carries its sources: the record, the note and the words it rests on. A reviewer can follow each one back.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="cloud">
        <div className="wrap">
          <div className="head">
            <div><p className="label">The cloud underneath</p><h2>Hosted on Microsoft Azure and Microsoft Fabric.</h2></div>
            <p className="lede">Our managed service runs on Microsoft's cloud today. Microsoft's infrastructure is audited by independent third parties, and the list below is Microsoft's own.</p>
          </div>
          <div className="certs">
            <div className="cert">
              <b>Microsoft Azure</b>
              <ul>
                <li>SOC 2 Type 2 reports from an independent audit firm</li>
                <li>ISO/IEC 27001 certification</li>
                <li>A HIPAA business associate agreement for services in scope</li>
              </ul>
            </div>
            <div className="cert">
              <b>Microsoft Fabric</b>
              <ul>
                <li>ISO/IEC 27001, 27017, 27018 and 27701</li>
                <li>HIPAA business associate agreement coverage</li>
                <li>Data encrypted at rest, and in transit with TLS 1.2 or later</li>
              </ul>
            </div>
            <div className="cert note">
              <b>What this means, and what it does not</b>
              <p>These certifications are Microsoft's, for its own cloud services. They do not certify Graffs.io or the application we run on top. Our own controls are the ones on this page. Before a pilot starts we answer your security questionnaire and walk your team through the architecture.</p>
              <p>In a box, disconnected or in a trusted research environment, the platform runs on your infrastructure instead, under your own controls and certifications.</p>
            </div>
          </div>
          <p className="fine cert-src">Sources: Microsoft's documentation for <a href="https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-soc-2" target="_blank" rel="noopener noreferrer">Azure SOC 2 Type 2</a>, <a href="https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-iso-27001" target="_blank" rel="noopener noreferrer">Azure ISO/IEC 27001</a>, <a href="https://learn.microsoft.com/en-us/azure/compliance/offerings/offering-hipaa-us" target="_blank" rel="noopener noreferrer">Azure and HIPAA</a>, <a href="https://learn.microsoft.com/en-us/fabric/governance/governance-compliance-overview" target="_blank" rel="noopener noreferrer">Fabric compliance</a> and <a href="https://learn.microsoft.com/en-us/fabric/security/security-fundamentals" target="_blank" rel="noopener noreferrer">Fabric security</a>. Read in December 2026.</p>
        </div>
      </section>

      <section className="soft" id="faq">
        <div className="wrap faq-g">
          <div>
            <p className="label">Questions</p>
            <h2>What security teams ask us.</h2>
          </div>
          <div className="faq">
            <details>
              <summary>Can a pilot run on de-identified data only?</summary>
              <p>Yes. A pilot can run on de-identified data, with patients as tokens and no names or contact details.</p>
            </details>
            <details>
              <summary>Does Graffs.io contact patients?</summary>
              <p>No. Patients are never targeted or contacted. Physicians hear what to look for, never which patient.</p>
            </details>
            <details>
              <summary>Can the sales team see patient-level data?</summary>
              <p>No. Only a count for each physician crosses to the commercial side, shown as a tier. Counts under 11 are never shown.</p>
            </details>
            <details>
              <summary>Does our data train your model?</summary>
              <p>Customer data trains no model for anyone else. What carries from one program to the next is method, not data.</p>
            </details>
            <details>
              <summary>Can it run with no connection to the outside?</summary>
              <p>Yes. The platform can run inside your environment with no outside connection. Your data does not leave it.</p>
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
