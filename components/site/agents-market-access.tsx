import type { Agent, Run, Team } from "./agents"
import { Bar, Held, Line, Quote, REVIEW, Rev, Row, Rows, Say } from "./agents"

// Market Access Intelligence: its five agents, and what they do in each scenario of the page.
// Everything in a run is synthetic: the cases, the payers, the counts and the dates.

export const MA_AGENTS: Agent[] = [
  {
    name: "Referral intake",
    role: "Opens one timeline for each referral, from the hub status records.",
    does: [
      "Links the records of one referral into one case.",
      "Starts a timeline on the day of the referral.",
      "Notes what is missing from the enrollment form.",
    ],
    reads: ["Hub status records", "Enrollment forms"],
    tools: [
      { name: "Record linking", what: "Joins the hub, the pharmacy and the notes for one case." },
      { name: "Document reader", what: "Reads forms and faxes as text." },
      { name: "Knowledge graph", what: "Knows the steps between a referral and a first shipment." },
    ],
    kpis: ["Referrals opened as one timeline", "Missing information caught at intake", "Days from referral to benefits check"],
    limit: "Never fills in a field the form leaves empty.",
    hands: "One timeline for each referral",
  },
  {
    name: "Benefits and coverage",
    role: "Reads the benefits check: the plan, the coverage rule and the copay.",
    does: [
      "Reads the result of the benefits check.",
      "Names the rule the payer applies: prior authorization, step therapy or a quantity limit.",
      "Notes the copay, and whether a copay program is open.",
    ],
    reads: ["Benefits verification records", "Copay records"],
    tools: [
      { name: "Benefits reader", what: "Reads the plan and its rule from the benefits record." },
      { name: "Knowledge graph", what: "Knows the payers, and the names they go by." },
      { name: "Copay lookup", what: "Finds the copay and any program on record." },
    ],
    kpis: ["Cases with the coverage rule named", "Days from referral to benefits verified", "Copay problems caught before the first fill"],
    limit: "Never decides coverage. It reads what the payer and the hub recorded.",
    hands: "The coverage rule for each case: what the payer will ask for",
  },
  {
    name: "Authorization evidence",
    role: "Compares what the payer asked for with the notes and documents on file.",
    does: [
      "Reads each returned or denied request for its reason.",
      "Compares what the payer asked for with what is on file.",
      "Lets a document outrank a spoken reason.",
    ],
    reads: ["Authorization records", "Care-team notes", "Letters and documents on file"],
    tools: [
      { name: "RLVK-1", what: "Our pharma model. Reads care-team shorthand." },
      { name: "Source ranking", what: "A payer's letter outranks a phone call." },
      { name: "Plain-language search", what: "Finds the note or the letter behind a question." },
    ],
    kpis: ["Returns and denials with a reason found", "Reasons backed by a document", "Requests approved on first submission", "Recall and precision on a question bank"],
    limit: "Never states a reason without the words that support it.",
    hands: "Each decision with its reason, and the words that support it",
  },
  {
    name: "Delay diagnosis and routing",
    role: "Names the step where a start is held, and who owns the next move.",
    does: [
      "Lays every step of every case on one timeline.",
      "Finds the step where starts are held, and the reason.",
      "Names the owner of the next move, and drafts the list.",
    ],
    reads: ["Every step, on one timeline for each case"],
    tools: [
      { name: "Step timeline", what: "The days at each step, case by case." },
      { name: "Payer comparison", what: "The same steps, payer by payer." },
      { name: "Worklists by role", what: "A list for each owner of a next step.", mark: "In development" },
    ],
    kpis: ["Time to first shipment", "Days lost at each step", "Held starts with a named owner"],
    limit: "Never sends anything. It drafts, and a person approves.",
    hands: "The step that holds starts, its reason and a draft list",
  },
  {
    name: "Shipment tracking",
    role: "Follows the pharmacy records through to the first shipment.",
    does: [
      "Reads the pharmacy's status for each approved case.",
      "Checks that the handoff to the pharmacy was received.",
      "Watches each case until a ship date appears.",
    ],
    reads: ["Specialty pharmacy records"],
    tools: [
      { name: "Pharmacy status reader", what: "Reads each pharmacy's status codes as plain steps." },
      { name: "Handoff check", what: "Confirms the pharmacy has the approved case." },
      { name: "Shipment watch", what: "Flags an approved case with no ship date." },
    ],
    kpis: ["Days from approval to first shipment", "Handoffs confirmed by the pharmacy", "Approved cases that reach a first shipment"],
    limit: "Never counts a start before the shipment record shows it.",
    hands: "The ship date for each approved case, or the lack of one",
  },
]

export const MA_TEAM: Team = {
  title: "The five agents of Market Access Intelligence",
  lede: "Each has one job, its own tools and its own KPIs. Together they follow a referral to its first shipment, and a person approves at the end.",
  person: {
    role: "Approves before anything is sent or done.",
    does: ["Reads each finding with the words it rests on.", "Settles anything marked for review.", "Approves the draft, or holds it."],
    sees: ["The finding", "The words it rests on", "The record behind it"],
    can: [
      { name: "Approve", what: "Lets the draft go to its owner." },
      { name: "Hold", what: "Keeps it back. Nothing is sent or done." },
      { name: "Correct", what: "Changes a finding, with a reason. The change is marked as a person's." },
    ],
    kpis: ["Drafts approved without changes", "Time from a draft to a decision", "Findings corrected by a person"],
    limit: "Nothing reaches a payer, an office or a pharmacy from the agents.",
  },
  proof: {
    lede: "What the agents can reach and what leaves, how each finding is checked, and what is measured on real data.",
    reach: [
      { k: "Reads", v: "Your program's own records: hub status, benefits checks, authorizations, pharmacy shipments and care-team notes." },
      { k: "Does not read", v: "A physician's chart." },
      { k: "Shows", v: "Patients and cases as masked identifiers. Small counts are masked, and access is set by role, down to the row." },
      { k: "Sends", v: "Nothing on its own. A person approves before anything is sent or done." },
      { k: "Your data", v: "Trains no model for anyone else." },
    ],
    testsTitle: "How a finding is checked",
    tests: [
      { k: "Evidence", v: "Each finding carries the words and the record it rests on, so a person can check it against the source." },
      { k: "Source ranking", v: "A document outranks a spoken reason, and the rule is shown with the finding." },
      { k: "Question bank", v: "Recall and precision are measured against a bank of questions with known answers." },
      { k: "Expert review", v: "Where no record can settle a claim, an expert reviews it." },
      { k: "Four layers of checking", v: "Validators, an adversary, a judge and a person.", mark: "In development" },
    ],
    real: [
      { k: "Baseline", v: "The days at each step, from your own records, before anything changes." },
      { k: "Backtest on past starts", v: "The agents read cases that have already closed, and their findings are checked against what happened." },
      { k: "Pilot with a control group", v: "Time to first shipment, days lost at each step and held starts with a named owner." },
    ],
    realNote: "These are measured on your own data. No result for this product is quoted here.",
    sim: "Every case, payer, count and date in the windows is synthetic.",
  },
}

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
          <Rows>
            <Row id="C•••2066" tag="For review">Returned, no reason on file</Row>
          </Rows>
          <Say>731 submitted, 570 approved. Each return is read for its reason.</Say>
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
    lede: "Where new starts are held between a referral and a first shipment, and why. Each returned request goes to its case manager, as a draft.",
    body: (
      <>
        <div className="agx-bars">
          <Bar k="Referrals" note="Day 0" n="860" w={100} at={1} />
          <Bar k="Benefits verified" note="Day 2" n="792" w={92.1} at={2} />
          <Bar k="Submitted" note="Day 3" n="731" w={85} at={3} />
          <Bar k="Approved" note="Day 6" n="570" w={66.3} at={3} />
          <Bar k="First shipment" note="Day 8" n="512" w={59.5} at={4} />
        </div>
        <Held at={3}><code>C•••2066</code> Returned, with no reason on file</Held>
        <p className="agx-foot" data-at={5}><b>Biggest drop: submitted to approved.</b> Most returns were missing clinical notes. Each goes to its case manager, as a draft.</p>
      </>
    ),
  },
  why: {
    title: "Why the biggest drop is at authorization",
    points: [
      { k: "Drop", v: "731 requests were submitted and 570 approved: the lowest pass rate of the five steps.", ev: "From the hub status records." },
      { k: "Reason", v: "Most returned requests were missing clinical notes.", ev: "Read from the care-team notes." },
      { k: "Example", v: <><code>C•••2041</code> <mark>payer needs chart notes from last visit</mark></>, ev: "A nurse case manager's note." },
      { k: "Owner", v: "The case manager, with the missing document named.", ev: "The role that owns the step." },
    ],
  },
  check: {
    item: <><code>C•••2066</code> Payer B</>,
    level: "No reason on file",
    why: "The request was returned, and no note or letter says why.",
    did: "Left the reason empty, and marked the case for a person.",
    can: [{ act: "Ask the payer", said: "Payer to be asked" }, { act: "Add the reason", said: "Added by a person" }],
    rule: "The agents never guess a reason. One added by a person is marked as theirs.",
  },
  gate: { done: "Approved by a person. This is where the case managers would see their list." },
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
            <Row k="Payer C" tag="For review">Reason rests on 9 letters</Row>
          </Rows>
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
    lede: "The same steps, payer by payer: how often each one approves, how long it takes and the most common reason for a return.",
    body: (
      <>
        <div className="agx-list">
          <div className="agx-r"><div data-at={1}><b>Payer A</b><small data-at={2}>Quantity limit</small></div><span className="agx-n" data-at={3}>86% approved</span><p data-at={3}>Decides in 2 days<b>Most common reason: quantity limit</b></p></div>
          <div className="agx-r"><div data-at={1}><b>Payer B</b><small data-at={2}>Clinical notes required</small></div><span className="agx-n" data-at={3}>67% approved</span><p data-at={3}>Decides in 5 days<b>Most common reason: clinical notes missing</b></p></div>
          <div className="agx-r"><div data-at={1}><b>Payer C</b><small data-at={2}>Step therapy rule</small></div><span className="agx-n" data-at={3}>79% approved</span><p data-at={3}>Decides in 3 days<b>Most common reason: prior treatment not documented</b><Rev /></p></div>
        </div>
        <p className="agx-foot" data-at={5}><b>Payer B is the slowest, and returns the most.</b> Its reason is on file: clinical notes missing.</p>
      </>
    ),
  },
  why: {
    title: "Why Payer B stands out",
    points: [
      { k: "Approves", v: "171 of 254 requests: the lowest share of the three.", ev: "From the authorization records." },
      { k: "Decides", v: "In 5 days, against 2 and 3.", ev: "From the dates of submission and decision." },
      { k: "Reason", v: "Clinical notes missing from the request.", ev: "On file, in the payer's letters and the care-team notes." },
    ],
  },
  check: {
    item: "Payer C",
    level: "Most common reason",
    why: "Its reason rests on 9 letters. The other returns have a spoken reason only.",
    did: "Showed the reason, and marked it as resting on few documents.",
    can: [{ act: "Keep the reason", said: "Reason kept" }, { act: "Show as not established", said: "Not established" }],
    rule: "A spoken reason never outranks a document. A change made by a person is marked as theirs.",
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
          <Row k="Date" tag="For review">24 or 26 Feb on the fax</Row>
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
    lede: "One case and one question. The answer comes with the letter it rests on, and the time left to respond.",
    body: (
      <dl className="agx-lines">
        <Line k="Case" at={1}><code>C•••3187</code> Payer B</Line>
        <Line k="Reason" at={3} ev="The payer's letter, dated 24 Feb">Quantity limit exceeded</Line>
        <Line k="Outranked" at={3} ev="Said on the phone, 25 Feb">Step therapy not met</Line>
        <Line k="Clock" at={4} ev="Counted from 24 Feb, the earlier reading of the date">Peer-to-peer review open until 10 March<Rev /></Line>
        <Line k="Next step" at={4}>Draft appeal, for the reimbursement specialist</Line>
        <Line k="First shipment" at={5}>Not scheduled</Line>
      </dl>
    ),
  },
  why: {
    title: "Why the reason is the quantity limit",
    points: [
      { k: "Letter", v: <mark>quantity limit exceeded</mark>, ev: "The payer's letter, dated 24 Feb." },
      { k: "Phone", v: <mark className="x">step therapy not met</mark>, ev: "Said on the phone on 25 Feb, and outranked." },
      { k: "Rule", v: "A document outranks a spoken reason.", ev: "Shown with the finding." },
      { k: "Plan", v: "Prior authorization, with a quantity limit.", ev: "The benefits record agrees with the letter." },
    ],
  },
  check: {
    item: "The date on the letter",
    level: "Hard to read",
    why: "The letter arrived as a fax copy, and its date reads as 24 or 26 Feb.",
    did: "Used the earlier date, so the window cannot be missed, and marked it for a person.",
    can: [{ act: "Confirm 24 Feb", said: "24 Feb confirmed" }, { act: "Correct the date", said: "Corrected by a person" }],
    rule: "A correction is marked as a person's, and the clock is worked out again from it.",
  },
  gate: { done: "Approved by a person. This is where the reimbursement specialist would see the draft." },
}

export const MA_RUNS = { start, payers, denial }
