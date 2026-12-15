import type { Agent, Run, Team } from "./agents"
import { Line, Quote, Rev, Row, Rows, Say } from "./agents"

// Adherence Intelligence: its five agents, and what they do in each scenario of the page.
// Everything in a run is synthetic: the patients, the notes and the dates.

export const AD_AGENTS: Agent[] = [
  {
    name: "Refill-gap detection",
    role: "Finds refills that are due and have not shipped.",
    does: [
      "Works out when each refill is due, from the last shipment.",
      "Opens a gap when a refill is due and has not shipped.",
      "Closes it when a late record shows the shipment.",
    ],
    reads: ["Specialty pharmacy shipment records"],
    tools: [
      { name: "Refill calendar", what: "Works out each due date from the last shipment and the days of supply." },
      { name: "Patient timeline", what: "One timeline for each patient, across the records." },
      { name: "Gap flag", what: "Opens a gap, and closes it when a late record arrives." },
    ],
    kpis: ["Missed refills that were flagged", "Days from a missed refill to a flag", "Flags closed by a late record"],
    limit: "Never calls a gap a discontinuation. It reports a date, not a reason.",
    hands: "An open gap, with its dates",
  },
  {
    name: "Barrier extraction",
    role: "Reads the care-team notes for the reason behind a gap.",
    does: [
      "Reads the care-team notes around the gap, shorthand included.",
      "Names the barrier: a missing prescription, a lapsed authorization, a copay or a late shipment.",
      "Attaches the words that say so.",
    ],
    reads: ["Care-team notes", "Authorization and copay records"],
    tools: [
      { name: "RLVK-1", what: "Our pharma model. Reads care-team shorthand." },
      { name: "Knowledge graph", what: "Knows the shorthand, the payers and the pharmacies." },
      { name: "Evidence links", what: "Keep the words each reason rests on." },
    ],
    kpis: ["Gaps with a reason found", "Recall and precision on a question bank", "Reasons with their words attached. The target is all of them."],
    limit: "Never reads a physician's chart. It reads the notes your program already has.",
    hands: "The reason for the gap, with the words that support it",
  },
  {
    name: "Patient-services triage",
    role: "Tells a stalled refill from a patient who quit, and ranks who needs attention.",
    does: [
      "Weighs who said what: the prescriber decides, a caregiver reports.",
      "Tells a stalled refill from a discontinuation.",
      "Scores the risk of stopping, with the drivers behind each score.",
      "Names the owner of the next step.",
    ],
    reads: ["The gap and its reason", "Who said what", "Refill timing"],
    tools: [
      { name: "Speaker weighting", what: "The prescriber's word outranks a caregiver's." },
      { name: "Risk score", what: "The risk of stopping, with its drivers listed." },
      { name: "Owner mapping", what: "Names who owns the next step: the office, the pharmacy or the payer." },
    ],
    kpis: ["Stalled refills told apart from discontinuations", "Risk scores checked against who later stops", "Gaps with a named owner"],
    limit: "Never counts a patient as lost on a caregiver's words alone.",
    hands: "The status, the level of risk and the owner of the next step",
  },
  {
    name: "Outreach preparation",
    role: "Prepares the next step for the case manager, as a draft.",
    does: [
      "Picks the next step your program's rules allow.",
      "Writes it for the case manager, from approved wording.",
      "Holds it until a person approves.",
    ],
    reads: ["Approved wording", "Program rules"],
    tools: [
      { name: "Approved wording", what: "Only the wording your program has cleared." },
      { name: "Program rules", what: "What the program may do, and who does it." },
      { name: "Alerts to the owner", what: "Tell the owner of the next step.", mark: "In development" },
    ],
    kpis: ["Drafts approved without changes", "Time from a flag to an approved next step"],
    limit: "Never contacts a patient, an office or a pharmacy. It drafts, and a person acts.",
    hands: "A draft next step, held for a person",
  },
  {
    name: "Persistence monitoring",
    role: "Watches for the refill to ship, and keeps the outcome.",
    does: [
      "Watches the shipment records for the refill.",
      "Sends the gap back to triage if it does not ship.",
      "Keeps what happened to each flagged patient.",
    ],
    reads: ["Shipment records, as they arrive", "New notes, as they arrive"],
    tools: [
      { name: "Shipment watch", what: "Follows a gap until the refill ships." },
      { name: "Outcome log", what: "Keeps what happened after each flag." },
      { name: "Risk refresh", what: "Works the scores out again as records arrive." },
    ],
    kpis: ["Persistence", "Refills shipped after a flag", "Days from a flag to a shipped refill"],
    limit: "Never closes a gap before the shipment record does.",
    hands: "The finding, its evidence, the draft and the watch",
  },
]

export const AD_TEAM: Team = {
  title: "The five agents of Adherence Intelligence",
  lede: "Each has one job, its own tools and its own KPIs. Together they take a refill gap from the feed to the note to a draft next step, and a person approves at the end.",
  person: {
    role: "Approves before anything is sent or done.",
    does: ["Reads each finding with the words it rests on.", "Settles anything marked for review.", "Approves the next step, or holds it."],
    sees: ["The finding", "The words it rests on", "The record behind it"],
    can: [
      { name: "Approve", what: "Lets the next step go to the case manager." },
      { name: "Hold", what: "Keeps it back. Nothing is sent or done." },
      { name: "Correct", what: "Changes a status or a level, with a reason. The change is marked as a person's." },
    ],
    kpis: ["Drafts approved without changes", "Time from a draft to a decision", "Findings corrected by a person"],
    limit: "Nothing reaches a patient, an office or a pharmacy from the agents.",
  },
  proof: {
    lede: "What the agents can reach and what leaves, how each finding is checked, and what is measured on real data.",
    reach: [
      { k: "Reads", v: "Your program's own records: pharmacy shipments, authorizations, copay records and care-team notes." },
      { k: "Does not read", v: "A physician's chart." },
      { k: "Shows", v: "Patients as masked identifiers. Small counts are masked, and access is set by role, down to the row." },
      { k: "Sends", v: "Nothing on its own. A person approves before anything is sent or done." },
      { k: "Your data", v: "Trains no model for anyone else." },
    ],
    testsTitle: "How a finding is checked",
    tests: [
      { k: "Evidence", v: "Each finding carries the words and the record it rests on, so a case manager can check it against the note." },
      { k: "Speaker weighting", v: "The prescriber's word outranks a caregiver's, and the rule is shown with the finding." },
      { k: "Question bank", v: "Recall and precision are measured against a bank of questions with known answers." },
      { k: "Expert review", v: "Where no record can settle a claim, an expert reviews it." },
      { k: "Four layers of checking", v: "Validators, an adversary, a judge and a person.", mark: "In development" },
    ],
    real: [
      { k: "With a customer", v: "At one US rare-disease biopharma, more than 100,000 care-team notes were read with the shipment and authorization records. That found more than $20M in three-year savings, in one month." },
      { k: "Baseline", v: "Refill gaps and persistence, from your own records, before anything changes." },
      { k: "Pilot with a control group", v: "Persistence, refills shipped after a flag and days from a flag to a shipped refill." },
    ],
    realNote: "The customer result is real. Every other measure is taken on your own data.",
    sim: "Every patient, note, level and date in the windows is synthetic.",
  },
}

const CALL = "Approved by a person. This is where the case manager would be told to call the office."

const stalled: Run = {
  id: "run-ad-stalled",
  where: "One refill gap",
  title: "How a stalled refill is told from a patient who quit",
  lede: "Five agents work on one gap. The feed opens it, the note explains it, and a person decides what happens next.",
  starts: "A refill that was due on 19 May and did not ship",
  turns: [
    {
      agent: 0,
      reads: ["Specialty pharmacy shipment records"],
      finds: (
        <Rows>
          <Row k="Last shipment">19 Apr</Row>
          <Row k="Refill due">19 May</Row>
          <Row k="Shipped" tag="Gap opened">No</Row>
        </Rows>
      ),
      passes: "One open gap, with its dates",
    },
    {
      agent: 1,
      reads: ["Care-team notes", "Authorization and copay records"],
      finds: (
        <>
          <Quote by="The care-team note">Pt off therapy since ~5/19 per mom - <mark>ran out</mark>, SP said no refills left, <mark>MD office never sent new rx</mark>.</Quote>
          <Rows>
            <Row k="Authorization" tag="On file">Active</Row>
          </Rows>
        </>
      ),
      passes: "The reason: no new prescription was sent. The words that say so are attached.",
    },
    {
      agent: 2,
      reads: ["The gap and its reason", "Who said what"],
      finds: (
        <>
          <Quote by="The prescriber's word decides"><mark>Not a d/c per MD - wants to restart ASAP</mark></Quote>
          <Rows>
            <Row k="Status" tag="Not a quit">A stalled refill</Row>
            <Row k="Source" tag="For review">Written down by the nurse</Row>
            <Row k="Owner">The prescriber's office</Row>
          </Rows>
        </>
      ),
      passes: "A stalled refill, and the owner of the next step",
    },
    {
      agent: 3,
      reads: ["Approved wording", "Program rules"],
      finds: (
        <Rows>
          <Row k="For">The case manager</Row>
          <Row k="Next step" tag="Draft">Ask the prescriber's office for a new prescription</Row>
        </Rows>
      ),
      passes: "A draft next step, held for a person",
    },
    {
      agent: 4,
      reads: ["Shipment records, as they arrive"],
      finds: (
        <>
          <Rows>
            <Row k="Watch">Until the refill ships</Row>
            <Row k="If it does not">The gap comes back to triage</Row>
          </Rows>
          <Say>The outcome is kept, so the next finding can build on it.</Say>
        </>
      ),
      passes: "The finding, its evidence, the draft and the watch",
    },
  ],
  outcome: {
    title: "Refill gap, 19 May",
    lede: "One refill gap, read from the feed and the note: what happened, who owns the next step, and a draft for the case manager.",
    body: (
      <dl className="agx-lines">
        <Line k="The feed" at={1}>Refill due 19 May, not shipped</Line>
        <Line k="Reason" at={2} ev={<mark>MD office never sent new rx</mark>}>No new prescription was sent</Line>
        <Line k="Status" at={3} ev={<mark>Not a d/c per MD</mark>}>A stalled refill, not a discontinuation<Rev /></Line>
        <Line k="Owner" at={3}>The prescriber's office</Line>
        <Line k="Next step" at={4}>Draft: ask the office for a new prescription</Line>
        <Line k="Watch" at={5}>Until the refill ships</Line>
      </dl>
    ),
  },
  why: {
    title: "Why this is a stalled refill, not a patient who quit",
    points: [
      { k: "Decides", v: <mark>Not a d/c per MD - wants to restart ASAP</mark>, ev: "The prescriber's word." },
      { k: "Reason", v: <mark>MD office never sent new rx</mark>, ev: "From the care-team note." },
      { k: "Record", v: "The authorization is active.", ev: "From the authorization record." },
      { k: "Outranked", v: <mark className="x">off therapy since ~5/19 per mom</mark>, ev: "A caregiver reports. A caregiver's words do not decide." },
    ],
  },
  check: {
    item: "Status: a stalled refill",
    level: "Second-hand",
    why: "The prescriber's wish to restart was written down by the nurse, not by the prescriber.",
    did: "Read it as a stalled refill, and marked the status for a person.",
    can: [{ act: "Keep as stalled", said: "Kept as stalled" }, { act: "Record as stopped", said: "Stopped, by a person" }],
    rule: "A change made by a person is marked as theirs, and the note stays attached.",
  },
  gate: { done: CALL },
}

const risk: Run = {
  id: "run-ad-risk",
  where: "Patients at risk of stopping",
  title: "How the risk list is built",
  lede: "A score is only useful with its reasons. Each driver here comes from a record or a note, and says which.",
  starts: "Every patient on therapy in the program",
  turns: [
    {
      agent: 0,
      reads: ["Specialty pharmacy shipment records"],
      finds: (
        <Rows>
          <Row id="P•••418" tag="Late">Refill late twice in 90 days</Row>
          <Row id="P•••733" tag="Due soon">Refill due in 6 days, nothing scheduled</Row>
          <Row id="P•••902" tag="On time">Every refill on time</Row>
        </Rows>
      ),
      passes: "Refill timing for each patient on therapy",
    },
    {
      agent: 1,
      reads: ["Care-team notes", "Authorization and copay records"],
      finds: (
        <>
          <Quote by="P•••418, nurse case manager"><mark>PA expires 2/28</mark>, renewal not started.</Quote>
          <Quote by="P•••733, reimbursement specialist">Copay prog enrolled, <mark>ID pending</mark>.</Quote>
        </>
      ),
      passes: "Open barriers, each with the words that support it",
    },
    {
      agent: 2,
      reads: ["Refill timing", "Open barriers"],
      finds: (
        <Rows>
          <Row id="P•••418" tag="High">Late refills, authorization ending</Row>
          <Row id="P•••733" tag="Medium">Copay program ID pending</Row>
          <Row id="P•••733" tag="For review">Its only driver is three weeks old</Row>
          <Row id="P•••902" tag="Low">Nothing open</Row>
        </Rows>
      ),
      passes: "A ranked list, with the drivers behind each score",
    },
    {
      agent: 3,
      reads: ["Approved wording", "Program rules"],
      finds: (
        <Rows>
          <Row id="P•••418" tag="Draft">Start the authorization renewal</Row>
          <Row id="P•••733" tag="Draft">Follow up on the copay program ID</Row>
        </Rows>
      ),
      passes: "A draft next step for the two highest, held for a person",
    },
    {
      agent: 4,
      reads: ["New records and notes, as they arrive"],
      finds: (
        <>
          <Rows>
            <Row id="P•••418" tag="Watched">Until the renewal is on file</Row>
          </Rows>
          <Say>Scores are worked out again as new records and notes arrive. What happened to each flagged patient is kept.</Say>
        </>
      ),
      passes: "The list, its drivers, the drafts and the watch",
    },
  ],
  outcome: {
    title: "At risk of stopping",
    lede: "Who is at risk of stopping, with the reasons behind each level. Every driver comes from a record or a note.",
    body: (
      <>
        <div className="agx-list">
          <div className="agx-r"><div data-at={1}><code>P•••418</code><small>Refill late twice in 90 days</small></div><span className="agx-lvl hi" data-at={3}>High</span><p data-at={2}>Authorization ends 28 Feb<b data-at={4}>Draft: start the renewal</b></p></div>
          <div className="agx-r"><div data-at={1}><code>P•••733</code><small>Refill due in 6 days</small></div><span className="agx-lvl" data-at={3}>Medium</span><p data-at={2}>Copay program ID pending<b data-at={4}>Draft: follow up on the ID</b><span data-at={3}><Rev /></span></p></div>
          <div className="agx-r"><div data-at={1}><code>P•••902</code><small>Every refill on time</small></div><span className="agx-lvl lo" data-at={3}>Low</span><p data-at={2}>Nothing open</p></div>
        </div>
        <p className="agx-foot" data-at={5}>Shown to the patient-services team. Access is set by role, down to the row.</p>
      </>
    ),
  },
  why: {
    title: <>Why <code>P•••418</code> is High</>,
    points: [
      { k: "Refills", v: "Late twice in 90 days.", ev: "From the shipment records." },
      { k: "Barrier", v: <><mark>PA expires 2/28</mark>, renewal not started.</>, ev: "A nurse case manager's note." },
      { k: "Level", v: "High: two drivers, and one of them has a date.", ev: "The drivers are listed with the score." },
      { k: "Next step", v: "Draft: start the authorization renewal.", ev: "From your program rules." },
    ],
  },
  check: {
    item: <code>P•••733</code>,
    level: "Medium",
    why: "Its only driver is a copay ID marked as pending three weeks ago. Nothing newer is on file.",
    did: "Kept it at Medium, and marked the driver as possibly out of date.",
    can: [{ act: "Keep at Medium", said: "Kept at Medium" }, { act: "Lower to Low", said: "Low, by a person" }],
    rule: "A level changed by a person is marked as theirs until new records arrive.",
  },
  gate: { done: "Approved by a person. This is where the case managers would see their next steps." },
}

const notes: Run = {
  id: "run-ad-notes",
  where: "A gap caught from a note",
  title: "How a gap is caught from a note",
  lede: "Here the note comes first. It names a problem days before the shipment feed can show one.",
  starts: "A new note from a nurse case manager, on 11 March",
  turns: [
    {
      agent: 1,
      reads: ["The new care-team note"],
      finds: (
        <>
          <Quote by="11 Mar, nurse case manager">Rx triaged to [SP-1] 3/11 - <mark>they need new rx w/ updated wt</mark>. ship date TBD.</Quote>
          <Rows>
            <Row k="Open item">A new prescription, with the current weight</Row>
          </Rows>
        </>
      ),
      passes: "An open item that will hold the next shipment",
    },
    {
      agent: 0,
      reads: ["Specialty pharmacy shipment records"],
      finds: (
        <Rows>
          <Row k="Next refill due">20 March</Row>
          <Row k="Scheduled">No</Row>
          <Row k="Gap in the feed" tag="Not yet">None</Row>
        </Rows>
      ),
      passes: "The feed shows no gap yet. The refill is due in nine days.",
    },
    {
      agent: 2,
      reads: ["The open item", "The refill date"],
      finds: (
        <Rows>
          <Row k="Reading" tag="Ahead of the feed">A refill that will stall on 20 March</Row>
          <Row k="Owner">The prescriber's office</Row>
          <Row k="Time left">Nine days to get the prescription</Row>
        </Rows>
      ),
      passes: "A gap that has not happened yet, with its owner and its date",
    },
    {
      agent: 3,
      reads: ["Approved wording", "Program rules"],
      finds: (
        <Rows>
          <Row k="Alert">Raised for the case manager</Row>
          <Row k="Next step" tag="Draft">Ask the office for a new prescription with the current weight</Row>
          <Row k="Weight" tag="For review">Not on file, left empty</Row>
        </Rows>
      ),
      passes: "An alert and a draft next step, held for a person",
    },
    {
      agent: 4,
      reads: ["Shipment records, as they arrive"],
      finds: (
        <>
          <Rows>
            <Row k="Watch">For the new prescription, then the 20 March refill</Row>
          </Rows>
          <Say>If the refill ships on time, the alert is closed and the outcome is kept.</Say>
        </>
      ),
      passes: "The alert, its evidence, the draft and the watch",
    },
  ],
  outcome: {
    title: "Alert raised from a note",
    lede: "An alert raised from a note, nine days before the feed could show a gap, with its evidence and a draft next step.",
    body: (
      <dl className="agx-lines">
        <Line k="Alert" at={3}>A refill will stall on 20 March</Line>
        <Line k="Evidence" at={1} ev="Nurse case manager, 11 March"><mark>they need new rx w/ updated wt</mark></Line>
        <Line k="The feed" at={2}>No gap yet. Refill due 20 March.</Line>
        <Line k="Owner" at={3}>The prescriber's office</Line>
        <Line k="Next step" at={4} ev="The current weight is not on file">Draft: ask for a new prescription with the current weight<Rev /></Line>
        <Line k="Watch" at={5}>Until the 20 March refill ships</Line>
      </dl>
    ),
  },
  why: {
    title: "Why an alert was raised before any gap",
    points: [
      { k: "Note", v: <mark>they need new rx w/ updated wt</mark>, ev: "A nurse case manager, 11 March." },
      { k: "Feed", v: "The next refill is due on 20 March, and nothing is scheduled.", ev: "From the shipment records." },
      { k: "Reading", v: "The refill will stall unless the prescription arrives.", ev: "The open item holds the next shipment." },
    ],
  },
  check: {
    item: "The current weight",
    level: "Not on file",
    why: "The pharmacy asks for an updated weight, and the one on file is a year old.",
    did: "Drafted the request without a weight, and marked it for a person.",
    can: [{ act: "Ask the office for it", said: "Office to be asked" }, { act: "Hold the alert", said: "Held by a person" }],
    rule: "The agents never fill in a clinical value. Only a record or a person can.",
  },
  gate: { done: CALL },
}

export const AD_RUNS = { stalled, risk, notes }
