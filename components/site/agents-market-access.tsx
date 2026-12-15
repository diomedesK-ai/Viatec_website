import type { Agent, Run } from "./agents"
import { Bar, Line, Quote, REVIEW, Row, Rows, Say } from "./agents"

// Market Access Intelligence: its five agents, and what they do in each scenario of the page.
// Everything here is synthetic: the cases, the payers, the counts and the dates.

export const MA_AGENTS: Agent[] = [
  { name: "Referral intake", role: "Opens one timeline for each referral, from the hub status records." },
  { name: "Benefits and coverage", role: "Reads the benefits check: the plan, the coverage rule and the copay." },
  { name: "Authorization evidence", role: "Compares what the payer asked for with the notes and documents on file." },
  { name: "Delay diagnosis and routing", role: "Names the step where a start is held, and who owns the next move." },
  { name: "Shipment tracking", role: "Follows the pharmacy records through to the first shipment." },
]

const start: Run = {
  id: "run-ma-start",
  where: "Referral to first shipment",
  title: "How the stalled step is found",
  lede: "Five agents follow every referral through the same steps. The last one names where starts are held, and why.",
  starts: "860 referrals in the hub status records",
  turns: [
    {
      agent: 0,
      reads: ["Hub status records", "Enrollment forms"],
      finds: (
        <>
          <Rows>
            <Row id="C•••2041" tag="Day 0">Payer B, referred</Row>
            <Row id="C•••2057" tag="Day 0">Payer A, referred</Row>
          </Rows>
          <Say>860 referrals, each opened as one timeline.</Say>
        </>
      ),
      passes: "860 timelines, each starting at the referral",
    },
    {
      agent: 1,
      reads: ["Benefits verification records", "Copay records"],
      finds: (
        <>
          <Rows>
            <Row id="C•••2041" tag="Day 2">Prior authorization required</Row>
            <Row id="C•••2057" tag="Day 1">Prior authorization required, copay program open</Row>
          </Rows>
          <Say>792 verified, typically by Day 2.</Say>
        </>
      ),
      passes: "The coverage rule for each case: what the payer will ask for",
    },
    {
      agent: 2,
      reads: ["Authorization records", "Care-team notes", "Documents on file"],
      finds: (
        <>
          <Quote by="C•••2041, nurse case manager">PA returned, <mark>payer needs chart notes from last visit</mark>. Called MD ofc, LVM.</Quote>
          <Say>731 submitted, 570 approved. Each returned request is read for its reason.</Say>
        </>
      ),
      passes: "Each decision with its reason, and the words that support it",
    },
    {
      agent: 4,
      reads: ["Specialty pharmacy records"],
      finds: (
        <>
          <Rows>
            <Row id="C•••2057" tag="Day 8">First shipment</Row>
            <Row id="C•••2041" tag="Waiting" off>Nothing scheduled</Row>
          </Rows>
          <Say>512 first shipments, typically on Day 8.</Say>
        </>
      ),
      passes: "The ship date for each approved case, or the lack of one",
    },
    {
      agent: 3,
      reads: ["All five steps, on one timeline for each case"],
      finds: (
        <Rows>
          <Row k="Biggest drop" tag="78% pass">Submitted to approved</Row>
          <Row k="Reason" tag="From the notes">Most returned requests were missing clinical notes</Row>
          <Row k="Routed to" tag="Draft">The case manager, with the missing document named</Row>
        </Rows>
      ),
      passes: "The funnel, its biggest drop, and a draft list of returned requests",
    },
  ],
  outcome: {
    title: "Referral to first shipment",
    body: (
      <>
        <div className="agx-bars">
          <Bar k="Referrals" note="Day 0" n="860" w={100} at={1} />
          <Bar k="Benefits verified" note="Day 2" n="792" w={92.1} at={2} />
          <Bar k="Submitted" note="Day 3" n="731" w={85} at={3} />
          <Bar k="Approved" note="Day 6" n="570" w={66.3} at={3} />
          <Bar k="First shipment" note="Day 8" n="512" w={59.5} at={4} />
        </div>
        <p className="agx-foot" data-at={5}><b>Biggest drop: authorization submitted to approved.</b> Most returned requests were missing clinical notes. Each one is routed to its case manager, as a draft.</p>
      </>
    ),
  },
  gate: { done: "Approved by a person. In the product, this is where the case managers see their list." },
}

const payers: Run = {
  id: "run-ma-payers",
  where: "Payer comparison",
  title: "How payers are compared",
  lede: "The same five agents, with every case grouped by payer. Each figure keeps a link to the cases behind it.",
  starts: "The same referrals, grouped by payer",
  turns: [
    {
      agent: 0,
      reads: ["Hub status records"],
      finds: (
        <>
          <Rows>
            <Row k="Payer A" tag="Tagged">3 plans</Row>
            <Row k="Payer B" tag="Tagged">2 plans</Row>
            <Row k="Payer C" tag="Tagged">2 plans</Row>
          </Rows>
          <Say>Each timeline is tagged with the payer and plan on the day of the referral.</Say>
        </>
      ),
      passes: "Every timeline, tagged with its payer and plan",
    },
    {
      agent: 1,
      reads: ["Benefits verification records"],
      finds: (
        <Rows>
          <Row k="Payer A">Prior authorization, with a quantity limit</Row>
          <Row k="Payer B">Prior authorization, clinical notes required</Row>
          <Row k="Payer C">Prior authorization, with a step therapy rule</Row>
        </Rows>
      ),
      passes: "The coverage rule each payer applies",
    },
    {
      agent: 2,
      reads: ["Authorization records", "Denial letters on file", "Care-team notes"],
      finds: (
        <>
          <Rows>
            <Row k="Payer A" tag="2 days">268 of 312 approved</Row>
            <Row k="Payer B" tag="5 days">171 of 254 approved</Row>
            <Row k="Payer C" tag="3 days">131 of 165 approved</Row>
          </Rows>
          <Say>The reason for a return or a denial is taken from the letter, where there is one.</Say>
        </>
      ),
      passes: "Decisions, decision times and reasons, payer by payer",
    },
    {
      agent: 4,
      reads: ["Specialty pharmacy records"],
      finds: (
        <Rows>
          <Row k="Payer A" tag="2 days">Approval to first shipment</Row>
          <Row k="Payer B" tag="2 days">Approval to first shipment</Row>
          <Row k="Payer C" tag="3 days">Approval to first shipment</Row>
        </Rows>
      ),
      passes: "Days from approval to first shipment, payer by payer",
    },
    {
      agent: 3,
      reads: ["Every step, payer by payer"],
      finds: (
        <Rows>
          <Row k="Payer B" tag="Stands out">Slowest to decide, and the most requests returned</Row>
          <Row k="Reason" tag="On file">Clinical notes missing from the request</Row>
          <Row k="Routed to" tag="Draft">The access lead, with the cases behind each figure</Row>
        </Rows>
      ),
      passes: "A payer comparison, each figure linked to its cases",
    },
  ],
  outcome: {
    title: "Payers, side by side",
    body: (
      <>
        <div className="agx-list">
          <div className="agx-r"><div data-at={1}><b>Payer A</b><small data-at={2}>Quantity limit</small></div><span className="agx-n" data-at={3}>86% approved</span><p data-at={3}>Decides in 2 days<b>Most common reason: quantity limit</b></p></div>
          <div className="agx-r"><div data-at={1}><b>Payer B</b><small data-at={2}>Clinical notes required</small></div><span className="agx-n" data-at={3}>67% approved</span><p data-at={3}>Decides in 5 days<b>Most common reason: clinical notes missing</b></p></div>
          <div className="agx-r"><div data-at={1}><b>Payer C</b><small data-at={2}>Step therapy rule</small></div><span className="agx-n" data-at={3}>79% approved</span><p data-at={3}>Decides in 3 days<b>Most common reason: prior treatment not documented</b></p></div>
        </div>
        <p className="agx-foot" data-at={5}><b>Payer B is the slowest to decide and returns the most.</b> The reason is on file: clinical notes missing from the request.</p>
      </>
    ),
  },
  gate: REVIEW,
}

const denial: Run = {
  id: "run-ma-denial",
  where: "Behind a denial",
  title: "How a denial is read",
  lede: "One case and one question, asked in plain language. The answer comes with the note and the letter it rests on.",
  starts: "A question in plain language: what is behind this denial?",
  turns: [
    {
      agent: 0,
      reads: ["Hub status records"],
      finds: (
        <Rows>
          <Row id="C•••3187" tag="11 Feb">Payer B, referred</Row>
          <Row id="C•••3187" tag="18 Feb">Authorization submitted</Row>
          <Row id="C•••3187" tag="24 Feb">Denied</Row>
        </Rows>
      ),
      passes: "The case timeline, with the denial on it",
    },
    {
      agent: 1,
      reads: ["Benefits verification record"],
      finds: (
        <Rows>
          <Row k="Plan rule" tag="On file">Prior authorization, with a quantity limit</Row>
        </Rows>
      ),
      passes: "The coverage rule the denial has to be read against",
    },
    {
      agent: 2,
      reads: ["Care-team notes", "The denial letter on file"],
      finds: (
        <>
          <Quote by="25 Feb, said on the phone">Reason given was <mark className="x">step therapy not met</mark></Quote>
          <Quote by="The payer's letter, dated 02/24">Reason: <mark>quantity limit exceeded</mark></Quote>
          <Say>A document outranks a spoken reason. The payer's own letter decides.</Say>
        </>
      ),
      passes: "The deciding reason, with the letter as its evidence",
    },
    {
      agent: 3,
      reads: ["The date on the letter", "The case timeline"],
      finds: (
        <Rows>
          <Row k="Clock" tag="From 24 Feb">Peer-to-peer review within 14 calendar days</Row>
          <Row k="Open until" tag="Already running">10 March</Row>
          <Row k="Owner" tag="Draft">The reimbursement specialist</Row>
        </Rows>
      ),
      passes: "A draft appeal that answers the letter's reason, inside the window",
    },
    {
      agent: 4,
      reads: ["Specialty pharmacy records"],
      finds: (
        <>
          <Rows>
            <Row k="First shipment" tag="Waiting" off>Not scheduled</Row>
          </Rows>
          <Say>The case is watched until the decision changes and a ship date appears.</Say>
        </>
      ),
      passes: "The answer, its evidence, the open clock and the draft",
    },
  ],
  outcome: {
    title: "What is behind this denial",
    body: (
      <dl className="agx-lines">
        <Line k="Case" at={1}><code>C•••3187</code> Payer B</Line>
        <Line k="Reason" at={3} ev="The payer's letter, dated 24 Feb">Quantity limit exceeded</Line>
        <Line k="Outranked" at={3} ev="Said on the phone, 25 Feb">Step therapy not met</Line>
        <Line k="Clock" at={4}>Peer-to-peer review open until 10 March</Line>
        <Line k="Next step" at={4}>Draft appeal, for the reimbursement specialist</Line>
        <Line k="First shipment" at={5}>Not scheduled</Line>
      </dl>
    ),
  },
  gate: { done: "Approved by a person. In the product, this is where the reimbursement specialist sees the draft." },
}

export const MA_RUNS = { start, payers, denial }
