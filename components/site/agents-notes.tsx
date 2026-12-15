import type { Agent, Run } from "./agents"
import { Bar, Line, REVIEW, Row, Rows, Say } from "./agents"

// Notes Intelligence: its five agents, and what they do in each scenario of the page.
// Everything here is synthetic: the notes, the cases, the counts and the dates.

export const NI_AGENTS: Agent[] = [
  { name: "Note extraction", role: "Reads the note, shorthand included, and pulls out each fact." },
  { name: "Timeline reconciliation", role: "Places each fact on the patient's timeline, next to the records." },
  { name: "Contradiction and uncertainty review", role: "Weighs who said it and which source decides. Marks what is still open." },
  { name: "Evidence linking", role: "Ties each finding to the words and the records that support it." },
  { name: "Handoff preparation", role: "Prepares the next step for its owner, as a draft." },
]

const gap: Run = {
  id: "run-ni-gap",
  where: "A gap that reads as quitting",
  title: "How the gap is read",
  lede: "Five agents read one note. The loudest phrase says the patient quit. The prescriber's word says otherwise, and it decides.",
  starts: "One care-team note",
  turns: [
    {
      agent: 0,
      reads: ["The care-team note"],
      finds: (
        <Rows>
          <Row k="Caregiver"><mark className="x">off therapy since ~5/19</mark></Row>
          <Row k="Pharmacy"><mark>no refills left</mark></Row>
          <Row k="Caregiver"><mark>MD office never sent new rx</mark></Row>
          <Row k="Family"><mark className="x">'ready to give up'</mark></Row>
          <Row k="Prescriber"><mark>Not a d/c per MD - wants to restart ASAP</mark></Row>
        </Rows>
      ),
      passes: "Five facts, each with who said it",
    },
    {
      agent: 1,
      reads: ["Specialty pharmacy shipment records", "Authorization records"],
      finds: (
        <Rows>
          <Row k="~5/19" tag="Matches">The refill due on 19 May that did not ship</Row>
          <Row k="Last shipment">19 Apr</Row>
          <Row k="Authorization" tag="On file">Active</Row>
        </Rows>
      ),
      passes: "The facts on the timeline, next to the records",
    },
    {
      agent: 2,
      reads: ["The five facts", "Who said each one"],
      finds: (
        <Rows>
          <Row k="Caregiver, family" tag="Outranked" off>Point to an ending</Row>
          <Row k="Prescriber" tag="Decides">Not a discontinuation</Row>
          <Row k="Still open">A new prescription</Row>
        </Rows>
      ),
      passes: "The reading: a therapy gap, not a discontinuation",
    },
    {
      agent: 3,
      reads: ["The note", "The shipment record"],
      finds: (
        <Rows>
          <Row k="Status"><mark>Not a d/c per MD - wants to restart ASAP</mark></Row>
          <Row k="Open item"><mark>MD office never sent new rx</mark></Row>
          <Row k="Gap date">Shipment record, 19 May</Row>
        </Rows>
      ),
      passes: "Each finding tied to its words and its record",
    },
    {
      agent: 4,
      reads: ["Approved wording", "Program rules"],
      finds: (
        <Rows>
          <Row k="Owner">The prescriber's office</Row>
          <Row k="Next step" tag="Draft">Ask the office for a new prescription, so the patient can restart</Row>
        </Rows>
      ),
      passes: "The reading, its evidence and a draft next step",
    },
  ],
  outcome: {
    title: "What the note says",
    body: (
      <dl className="agx-lines">
        <Line k="Status" at={3} ev={<mark>Not a d/c per MD - wants to restart ASAP</mark>} evAt={4}>A therapy gap, not a discontinuation</Line>
        <Line k="Since" at={2}>19 May, the refill that did not ship</Line>
        <Line k="Open item" at={3} ev={<mark>MD office never sent new rx</mark>} evAt={4}>A new prescription</Line>
        <Line k="Owner" at={5}>The prescriber's office</Line>
        <Line k="Next step" at={5}>Draft: ask the office for a new prescription</Line>
      </dl>
    ),
  },
  gate: { done: "Approved by a person. In the product, this is where the case manager is told to call the office." },
}

const letter: Run = {
  id: "run-ni-letter",
  where: "A reason the letter corrects",
  title: "How the letter's reason is found",
  lede: "Two notes give two reasons for one denial. The agents work out which source decides, and how long is left to answer.",
  starts: "Two care-team notes, five days apart",
  turns: [
    {
      agent: 0,
      reads: ["The note of 25 Feb", "The note of 2 Mar"],
      finds: (
        <Rows>
          <Row k="25 Feb" tag="Spoken"><mark className="x">step therapy not met</mark></Row>
          <Row k="2 Mar" tag="Letter"><mark>quantity limit exceeded</mark></Row>
          <Row k="2 Mar" tag="Letter"><mark>peer-to-peer review within 14 calendar days</mark></Row>
        </Rows>
      ),
      passes: "Two reasons for one denial, each with its source",
    },
    {
      agent: 1,
      reads: ["Authorization records"],
      finds: (
        <>
          <Rows>
            <Row k="One denial">Both notes refer to the same request</Row>
            <Row k="Its date" tag="On the letter">24 February</Row>
          </Rows>
          <Say>The date on the letter goes on the timeline, not the day its copy arrived.</Say>
        </>
      ),
      passes: "One denial on the timeline, dated 24 February",
    },
    {
      agent: 2,
      reads: ["The two reasons", "The source of each"],
      finds: (
        <Rows>
          <Row k="Spoken" tag="Outranked" off>Step therapy not met</Row>
          <Row k="Document" tag="Decides">Quantity limit exceeded</Row>
          <Row k="Clock" tag="Open">14 calendar days from 24 Feb: until 10 March</Row>
        </Rows>
      ),
      passes: "The deciding reason, and the open clock",
    },
    {
      agent: 3,
      reads: ["The text of the letter", "The two notes"],
      finds: (
        <Rows>
          <Row k="Reason"><mark>Reason: quantity limit exceeded</mark></Row>
          <Row k="Clock"><mark>within 14 calendar days of the date of this notice</mark></Row>
          <Row k="Kept">The spoken reason, marked as outranked</Row>
        </Rows>
      ),
      passes: "Each finding tied to the words of the letter",
    },
    {
      agent: 4,
      reads: ["Approved wording", "Program rules"],
      finds: (
        <Rows>
          <Row k="Owner">The reimbursement specialist</Row>
          <Row k="Next step" tag="Draft">An appeal that answers the letter's reason, with the peer-to-peer request</Row>
          <Row k="Time left">Eight days</Row>
        </Rows>
      ),
      passes: "The reading, its evidence and a draft appeal, with eight days left",
    },
  ],
  outcome: {
    title: "What the notes say",
    body: (
      <dl className="agx-lines">
        <Line k="Denial reason" at={3} ev="The payer's letter, dated 24 Feb" evAt={4}>Quantity limit exceeded</Line>
        <Line k="Outranked" at={3} ev="Said on the phone, 25 Feb" evAt={4}>Step therapy not met</Line>
        <Line k="Clock" at={3}>Peer-to-peer review open until 10 March</Line>
        <Line k="Owner" at={5}>The reimbursement specialist</Line>
        <Line k="Next step" at={5}>Draft: an appeal that answers the letter's reason</Line>
      </dl>
    ),
  },
  gate: { done: "Approved by a person. In the product, this is where the reimbursement specialist sees the draft." },
}

const handoff: Run = {
  id: "run-ni-handoff",
  where: "A handoff nobody owned",
  title: "How the lost week is found",
  lede: "The status record says the prescription is with the pharmacy. The notes say it never arrived. The agents put the two side by side.",
  starts: "Two care-team notes, a week apart",
  turns: [
    {
      agent: 0,
      reads: ["The note of 2 Mar", "The note of 9 Mar"],
      finds: (
        <Rows>
          <Row k="2 Mar"><mark className="x">Rx triaged to [SP-1] 3/2</mark></Row>
          <Row k="9 Mar"><mark>no record of referral, fax not rcvd</mark></Row>
          <Row k="9 Mar"><mark>Resent 3/9</mark>, SP to call pt w/in 48h</Row>
        </Rows>
      ),
      passes: "Three facts from two notes",
    },
    {
      agent: 1,
      reads: ["Hub status records", "Specialty pharmacy records"],
      finds: (
        <Rows>
          <Row k="Hub status">With the pharmacy since 2 March</Row>
          <Row k="Pharmacy">No record before 9 March</Row>
        </Rows>
      ),
      passes: "Two records that disagree by seven days",
    },
    {
      agent: 2,
      reads: ["The status record", "The pharmacy's own word"],
      finds: (
        <Rows>
          <Row k="Status record" tag="Outranked" off>Says it was sent</Row>
          <Row k="Pharmacy" tag="Decides">Says it never arrived</Row>
          <Row k="Still open">The pharmacy's call to the family, due by 11 March</Row>
        </Rows>
      ),
      passes: "A handoff that never arrived, and one open item",
    },
    {
      agent: 3,
      reads: ["The two notes", "The two records"],
      finds: (
        <Rows>
          <Row k="Seven days"><mark>no record of referral, fax not rcvd</mark></Row>
          <Row k="New start"><mark>Resent 3/9</mark></Row>
          <Row k="Open item"><mark>SP to call pt w/in 48h</mark></Row>
        </Rows>
      ),
      passes: "Each finding tied to its words",
    },
    {
      agent: 4,
      reads: ["Approved wording", "Program rules"],
      finds: (
        <Rows>
          <Row k="Owner">The case manager</Row>
          <Row k="Next step" tag="Draft">Check on 11 March that the pharmacy has called</Row>
          <Row k="For the program">Confirm receipt on the day a prescription is sent</Row>
        </Rows>
      ),
      passes: "The lost week, its evidence and a draft follow-up",
    },
  ],
  outcome: {
    title: "What the notes say",
    body: (
      <dl className="agx-lines">
        <Line k="Finding" at={3} ev={<mark>no record of referral, fax not rcvd</mark>} evAt={4}>A handoff that never arrived</Line>
        <Line k="Lost" at={2}>Seven days, between the hub and the pharmacy</Line>
        <Line k="Pharmacy's time" at={3}>Starts on 9 March</Line>
        <Line k="Open item" at={3}>The pharmacy's call to the family, by 11 March</Line>
        <Line k="Next step" at={5}>Draft: check on 11 March that the call was made</Line>
      </dl>
    ),
  },
  gate: { done: "Approved by a person. In the product, this is where the case manager sees the follow-up." },
}

const every: Run = {
  id: "run-ni-every",
  where: "Every note in a program",
  title: "How every note is read",
  lede: "The same five agents, over every note in a program instead of one. Each count opens the notes behind it.",
  starts: "2,400 synthetic notes from one program",
  turns: [
    {
      agent: 0,
      reads: ["Every note in the program"],
      finds: (
        <>
          <Rows>
            <Row id="PA apprvd">Prior authorization approved</Row>
            <Row id="LVM for mom">Voicemail left for the caregiver</Row>
            <Row id="fax not rcvd">Fax not received</Row>
          </Rows>
          <Say>All 2,400 notes are read, not a sample.</Say>
        </>
      ),
      passes: "The facts in every note, each with who said it",
    },
    {
      agent: 1,
      reads: ["Shipment records", "Authorization records"],
      finds: (
        <Rows>
          <Row k="Matched">Each note is placed on its patient's timeline</Row>
          <Row k="Not matched" tag="For a person" off>Set aside to be checked</Row>
        </Rows>
      ),
      passes: "Every note on a timeline, next to the records",
    },
    {
      agent: 2,
      reads: ["Notes and records, side by side"],
      finds: (
        <Rows>
          <Row k="Disagreements">The source that decides is marked</Row>
          <Row k="Unclear">Marked as uncertain, never guessed</Row>
          <Row k="Open items" tag="61">Counted, each with its owner</Row>
        </Rows>
      ),
      passes: "Readings that hold, and a list of what is still open",
    },
    {
      agent: 3,
      reads: ["Every reading", "The notes behind it"],
      finds: (
        <Rows>
          <Row k="Shipment delays" tag="212 gaps">Linked to their notes</Row>
          <Row k="Payer denials" tag="148 gaps">Linked to their notes</Row>
          <Row k="Handoffs" tag="96 gaps">Linked to their notes</Row>
        </Rows>
      ),
      passes: "Three reasons, each count linked to its notes",
    },
    {
      agent: 4,
      reads: ["The reasons", "The open items"],
      finds: (
        <Rows>
          <Row k="For">The program lead</Row>
          <Row k="Summary" tag="Draft">The gaps by reason, and the open items by owner</Row>
        </Rows>
      ),
      passes: "A summary of the program, with the notes behind every count",
    },
  ],
  outcome: {
    title: "Reasons behind the gaps",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Notes read" at={1}>2,400 of 2,400</Line>
          <Line k="Still open" at={3}>61 items, each with an owner</Line>
        </dl>
        <div className="agx-bars">
          <Bar k="Shipment delays" n="212" w={100} at={4} />
          <Bar k="Payer-specific denials" n="148" w={69.8} at={4} />
          <Bar k="Handoffs nobody owned" n="96" w={45.3} at={4} />
        </div>
        <p className="agx-foot" data-at={5}>Sample figures on synthetic notes. Each count opens the notes behind it.</p>
      </>
    ),
  },
  gate: REVIEW,
}

const search: Run = {
  id: "run-ni-search",
  where: "A question about the notes",
  title: "How a question is answered from the notes",
  lede: "Someone asks in plain language. The agents answer from the notes, and every row of the answer opens the note behind it.",
  starts: "A question: which starts were delayed because the pharmacy never received the prescription?",
  turns: [
    {
      agent: 0,
      reads: ["The question", "The facts already pulled from the notes"],
      finds: (
        <Rows>
          <Row k="Matches"><mark>fax not rcvd</mark></Row>
          <Row k="Matches"><mark>no record of referral</mark></Row>
          <Row k="Matches"><mark>rx not on file at SP</mark></Row>
        </Rows>
      ),
      passes: "The notes that say a prescription did not arrive",
    },
    {
      agent: 1,
      reads: ["Hub status records", "Specialty pharmacy records"],
      finds: (
        <Rows>
          <Row id="C•••3187" tag="7 days">Sent 2 Mar, received 9 Mar</Row>
          <Row id="C•••2764" tag="5 days">Sent 5 Mar, received 10 Mar</Row>
          <Row id="C•••3302" tag="6 days">Sent 12 Mar, received 18 Mar</Row>
        </Rows>
      ),
      passes: "The days lost on each timeline",
    },
    {
      agent: 2,
      reads: ["Later notes on the same cases"],
      finds: (
        <Rows>
          <Row id="C•••2990" tag="Left out" off>A later note says the pharmacy had it all along</Row>
          <Row id="C•••3121" tag="Uncertain">The notes do not say where it was lost</Row>
        </Rows>
      ),
      passes: "14 cases that hold, and 1 marked as uncertain",
    },
    {
      agent: 3,
      reads: ["The notes behind each case"],
      finds: (
        <Rows>
          <Row id="C•••3187"><mark>no record of referral, fax not rcvd</mark></Row>
          <Row id="C•••2764"><mark>rx not on file at SP</mark></Row>
          <Row id="C•••3302"><mark>SP never got fax</mark></Row>
        </Rows>
      ),
      passes: "Each case with the note behind it",
    },
    {
      agent: 4,
      reads: ["The answer so far", "Program rules"],
      finds: (
        <Rows>
          <Row k="Answer">14 starts in March, about 6 days lost each</Row>
          <Row k="By pharmacy">[SP-1]: 9. [SP-2]: 5.</Row>
          <Row k="For">The access lead</Row>
        </Rows>
      ),
      passes: "An answer, with the notes behind every row",
    },
  ],
  outcome: {
    title: "Answer from the notes",
    body: (
      <>
        <p className="agx-ask">Which starts were delayed because the pharmacy never received the prescription?</p>
        <dl className="agx-lines">
          <Line k="Answer" at={5}>14 starts in March. About 6 days lost each.</Line>
        </dl>
        <div className="agx-list">
          <div className="agx-r"><div data-at={2}><code>C•••3187</code><small>[SP-1]</small></div><span className="agx-n" data-at={2}>7 days</span><p data-at={4}><mark>no record of referral, fax not rcvd</mark></p></div>
          <div className="agx-r"><div data-at={2}><code>C•••2764</code><small>[SP-1]</small></div><span className="agx-n" data-at={2}>5 days</span><p data-at={4}><mark>rx not on file at SP</mark></p></div>
          <div className="agx-r"><div data-at={2}><code>C•••3302</code><small>[SP-2]</small></div><span className="agx-n" data-at={2}>6 days</span><p data-at={4}><mark>SP never got fax</mark></p></div>
        </div>
        <p className="agx-foot" data-at={3}>And 11 more. One case is marked as uncertain, and one was left out after a later note.</p>
      </>
    ),
  },
  gate: REVIEW,
}

const record: Run = {
  id: "run-ni-record",
  where: "One line, kept as a record",
  title: "How one line becomes a record",
  lede: "One line from a nurse case manager can hold eleven facts. This is how the agents are being built to keep each one, with what is still open.",
  starts: "One line from a nurse case manager",
  mark: "In development",
  turns: [
    {
      agent: 0,
      reads: ["The line"],
      finds: (
        <>
          <Rows>
            <Row id="PA apprvd">Prior authorization: approved</Row>
            <Row id="thru 2/28/27">Approved through 28 Feb 2027</Row>
            <Row id="ID pending">Copay program ID: pending</Row>
            <Row id="ship date TBD">Ship date: not set</Row>
          </Rows>
          <Say>Eleven facts in one line.</Say>
        </>
      ),
      passes: "Eleven facts, each with the words it comes from",
    },
    {
      agent: 1,
      reads: ["Authorization records", "Specialty pharmacy records"],
      finds: (
        <Rows>
          <Row k="Each fact">Linked to its event, such as an authorization</Row>
          <Row k="[SP-1]" tag="On file">The pharmacy for this patient on 11 March</Row>
        </Rows>
      ),
      passes: "Each fact linked to its event, with the right payer and pharmacy for the date",
    },
    {
      agent: 2,
      reads: ["Who said each fact"],
      finds: (
        <Rows>
          <Row id="per payer rep" tag="Held">Said on the phone, not yet in a letter</Row>
          <Row id="ID pending" tag="Open item">The copay program ID</Row>
          <Row id="need new rx" tag="Open item">The ship date waits on it</Row>
        </Rows>
      ),
      passes: "Two open items, and one approval held until its letter arrives",
    },
    {
      agent: 3,
      reads: ["The line", "The records"],
      finds: (
        <Rows>
          <Row k="Approved"><mark>PA apprvd thru 2/28/27 per payer rep</mark></Row>
          <Row k="Requirement"><mark>they need new rx w/ updated wt</mark></Row>
          <Row k="Ship date"><mark>ship date TBD</mark></Row>
        </Rows>
      ),
      passes: "Each of the eleven facts tied to its words",
    },
    {
      agent: 4,
      reads: ["The open items"],
      finds: (
        <>
          <Rows>
            <Row k="Owner">The prescriber's office</Row>
            <Row k="Next step" tag="Draft">Ask for a new prescription with the current weight</Row>
          </Rows>
          <Say>Each record is checked before it is kept.</Say>
        </>
      ),
      passes: "A record of eleven facts, with its open items and a draft next step",
    },
  ],
  outcome: {
    title: "One line, kept as a record",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Authorization" at={1} ev="Said by the payer's representative, not yet in a letter" evAt={3}>Approved</Line>
          <Line k="Through" at={1} ev="Held until the approval letter arrives" evAt={3}>28 Feb 2027</Line>
          <Line k="Copay ID" at={1} ev="Open item" evAt={3}>Pending</Line>
          <Line k="Pharmacy needs" at={1} ev="Open item, owned by the prescriber's office" evAt={3}>A new prescription, with the current weight</Line>
          <Line k="Ship date" at={1} ev="Waits on the open item above" evAt={3}>Not set</Line>
        </dl>
        <p className="agx-foot" data-at={4}>And six more facts, each tied to the words it comes from.</p>
      </>
    ),
  },
}

export const NI_RUNS = { gap, letter, handoff, every, search, record }
