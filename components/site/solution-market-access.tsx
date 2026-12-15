"use client"

import Link from "next/link"
import { AgentsBadge, AgentsButton, AgentsDrawer } from "./agents"
import { MA_AGENTS, MA_RUNS, MA_TEAM } from "./agents-market-access"
import { useCare } from "./use-care"

// Solution: Market Access Intelligence.
// Markup only: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.
export function MarketAccessPage() {
  const root = useCare()

  return (
    <main id="top" ref={root}>
      <section className="phero">
        <div className="wrap">
          <p className="crumb"><Link href="/solutions">Solutions</Link><span>Start</span></p>
          <h1>Market Access Intelligence</h1>
          <p className="lede">See where new starts are held up between the referral and the first shipment, payer by payer and step by step, with the notes and documents behind each decision.</p>
          <p className="marks"><span className="mark ok">Every finding shows its evidence</span><span className="mark ok">A person approves</span><AgentsBadge to="agents-start" /></p>
          <p className="case-for"><span><b>For</b>Market access and patient services</span><span><b>Metric</b>Time to first shipment</span></p>
        </div>
      </section>

      <section className="tight" id="example">
        <div className="wrap">
          <p className="label">From referral to first shipment</p>
          <div className="case solo" id="scn-start">
            <div className="case-text">
              <h3>See what blocks a new start.</h3>
              <p className="case-lead">Between the referral and the first shipment a start can stall at any step. Graffs.io shows where starts are held up, payer by payer and step by step.</p>
              <dl className="case-rows">
                <div><dt>We show</dt><dd>Every step from referral to first shipment, and where patients drop.</dd></div>
                <div><dt>By payer</dt><dd>Approvals, denials and the time each decision takes.</dd></div>
                <div><dt>Behind a denial</dt><dd>The notes and documents on file, searchable in plain language.</dd></div>
              </dl>
              <p className="case-nav"><AgentsButton drawer="agents-start" /></p>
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
            <AgentsDrawer id="agents-start" product="Market Access Intelligence" team={MA_TEAM} agents={MA_AGENTS} runs={[MA_RUNS.start]} />
          </div>
        </div>
      </section>

      <section className="soft" id="reads">
        <div className="wrap">
          <div className="head">
            <div><p className="label">What it reads</p><h2>The records you already receive, read together.</h2></div>
            <p className="lede">Authorization status reaches a manufacturer through the hub or the pharmacy, not from the payer. Graffs.io reads those records with the care-team notes, on one timeline for each patient.</p>
          </div>
          <div className="two">
            <div>
              <b>What it reads</b>
              <ul>
                <li>Hub status records</li>
                <li>Specialty pharmacy records</li>
                <li>Authorization and copay records</li>
                <li>Care-team notes and documents</li>
              </ul>
            </div>
            <div>
              <b>What you get</b>
              <ul>
                <li>One timeline for each patient, from referral to first shipment</li>
                <li>Where starts drop, step by step</li>
                <li>Approvals, denials and decision times, by payer</li>
                <li>The notes behind a denial, searchable in plain language</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="scenarios">
        <div className="wrap">
          <div className="head">
            <div><p className="label">Scenarios</p><h2>What teams use it for.</h2></div>
          </div>
          <div className="scn">
            <article data-team="access services">
              <h3>See where new starts stall</h3>
              <p>Every step from referral to first shipment, and where patients drop.</p>
              <AgentsButton tile drawer="agents-start" />
            </article>
            <article data-team="access">
              <h3>Compare payers</h3>
              <p>Approvals, denials and the time each decision takes, payer by payer.</p>
              <AgentsButton tile drawer="agents-more" run="run-ma-payers" />
            </article>
            <article data-team="access services">
              <h3>Read what is behind a denial</h3>
              <p>The notes and documents on file, searchable in plain language.</p>
              <AgentsButton tile drawer="agents-more" run="run-ma-denial" />
            </article>
            <AgentsDrawer lone id="agents-more" product="Market Access Intelligence" team={MA_TEAM} agents={MA_AGENTS} runs={[MA_RUNS.payers, MA_RUNS.denial]} />
          </div>
        </div>
      </section>

      <section className="soft" id="questions">
        <div className="wrap faq-g">
          <div><p className="label">Questions</p><h2>What market access teams ask us.</h2></div>
          <div className="faq">
            <details>
              <summary>Does it need a feed from the payer?</summary>
              <p>No. It reads authorization status as it already reaches you, through the hub or the pharmacy, together with the care-team notes.</p>
            </details>
            <details>
              <summary>How is this different from a hub report?</summary>
              <p>A report shows how long a step took. Graffs.io also reads the notes behind it, so the reason for a delay is on the same timeline as the delay.</p>
            </details>
            <details>
              <summary>Who sees patient-level detail?</summary>
              <p>Access is set by role, down to the row, and each company defines its own roles.</p>
            </details>
          </div>
        </div>
      </section>

      <section className="tight" id="more">
        <div className="wrap">
          <div className="res two">
            <Link className="res-card" href="/solutions/adherence-intelligence">
              <span className="res-k">Stay</span>
              <h2>Adherence Intelligence</h2>
              <p>Why refills stall, read from the care-team notes.</p>
              <span className="res-m">See the solution<i className="arrows"></i></span>
            </Link>
            <Link className="res-card" href="/solutions/notes-intelligence">
              <span className="res-k">Every stage</span>
              <h2>Notes Intelligence</h2>
              <p>How the care-team notes are read, including a denial reason the letter corrects.</p>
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
    </main>
  )
}
