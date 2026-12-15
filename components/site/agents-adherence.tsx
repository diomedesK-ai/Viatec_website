import type { Agent, Run } from "./agents"
import { Line, Quote, Row, Rows, Say } from "./agents"

// Adherence Intelligence: its five agents, and what they do in each scenario of the page.
// Everything here is synthetic: the patients, the notes and the dates.

export const AD_AGENTS: Agent[] = [
  { name: "Refill-gap detection", role: "Finds refills that are due and have not shipped." },
  { name: "Barrier extraction", role: "Reads the care-team notes for the reason behind a gap." },
  { name: "Patient-services triage", role: "Tells a stalled refill from a patient who quit, and ranks who needs attention." },
  { name: "Outreach preparation", role: "Prepares the next step for the case manager, as a draft." },
  { name: "Persistence monitoring", role: "Watches for the refill to ship, and keeps the outcome." },
]

const CALL = "Approved by a person. In the product, this is where the case manager is told to call the office."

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
    body: (
      <dl className="agx-lines">
        <Line k="The feed" at={1}>Refill due 19 May, not shipped</Line>
        <Line k="Reason" at={2} ev={<mark>MD office never sent new rx</mark>}>No new prescription was sent</Line>
        <Line k="Status" at={3} ev={<mark>Not a d/c per MD</mark>}>A stalled refill, not a discontinuation</Line>
        <Line k="Owner" at={3}>The prescriber's office</Line>
        <Line k="Next step" at={4}>Draft: ask the office for a new prescription</Line>
        <Line k="Watch" at={5}>Until the refill ships</Line>
      </dl>
    ),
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
    body: (
      <>
        <div className="agx-list">
          <div className="agx-r"><div data-at={1}><code>P•••418</code><small>Refill late twice in 90 days</small></div><span className="agx-lvl hi" data-at={3}>High</span><p data-at={2}>Authorization ends 28 Feb<b data-at={4}>Draft: start the renewal</b></p></div>
          <div className="agx-r"><div data-at={1}><code>P•••733</code><small>Refill due in 6 days</small></div><span className="agx-lvl" data-at={3}>Medium</span><p data-at={2}>Copay program ID pending<b data-at={4}>Draft: follow up on the ID</b></p></div>
          <div className="agx-r"><div data-at={1}><code>P•••902</code><small>Every refill on time</small></div><span className="agx-lvl lo" data-at={3}>Low</span><p data-at={2}>Nothing open</p></div>
        </div>
        <p className="agx-foot" data-at={5}>Shown to the patient-services team. Access is set by role, down to the row.</p>
      </>
    ),
  },
  gate: { done: "Approved by a person. In the product, this is where the case managers see their next steps." },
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
    body: (
      <dl className="agx-lines">
        <Line k="Alert" at={3}>A refill will stall on 20 March</Line>
        <Line k="Evidence" at={1} ev="Nurse case manager, 11 March"><mark>they need new rx w/ updated wt</mark></Line>
        <Line k="The feed" at={2}>No gap yet. Refill due 20 March.</Line>
        <Line k="Owner" at={3}>The prescriber's office</Line>
        <Line k="Next step" at={4}>Draft: ask for a new prescription with the current weight</Line>
        <Line k="Watch" at={5}>Until the 20 March refill ships</Line>
      </dl>
    ),
  },
  gate: { done: CALL },
}

export const AD_RUNS = { stalled, risk, notes }
