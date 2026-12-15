import type { Agent, Run, Team } from "./agents"
import { Bar, Held, Line, REVIEW, Rev, Row, Rows, Say } from "./agents"

// Notes Intelligence: its five agents, and what they do in each scenario of the page.
// Everything in a run is synthetic: the notes, the cases, the counts and the dates.

export const NI_AGENTS: Agent[] = [
  {
    name: "Note extraction",
    role: "Reads the note, shorthand included, and pulls out each fact.",
    does: [
      "Reads every note, not a sample.",
      "Expands the shorthand, and pulls out each fact.",
      "Keeps who said it: the prescriber, the pharmacy or a caregiver.",
    ],
    reads: ["Care-team notes", "Letters and faxes on file"],
    tools: [
      { name: "RLVK-1", what: "Our pharma model. Reads care-team shorthand." },
      { name: "Knowledge graph", what: "Knows the shorthand, the payers and the pharmacies." },
      { name: "Speaker tagging", what: "Records who said each fact." },
    ],
    kpis: ["Recall and precision on a question bank", "Notes read. The target is all of them.", "Facts with their speaker recorded"],
    limit: "Never reads a physician's chart. It reads the notes your program already has.",
    hands: "The facts in the note, each with who said it",
  },
  {
    name: "Timeline reconciliation",
    role: "Places each fact on the patient's timeline, next to the records.",
    does: [
      "Places each fact on the patient's timeline.",
      "Sets it next to the shipment and authorization records.",
      "Sets aside a note it cannot place.",
    ],
    reads: ["Shipment records", "Authorization records", "Hub status records"],
    tools: [
      { name: "Patient timeline", what: "One timeline for each patient, across notes and records." },
      { name: "Date resolution", what: "Turns a date written as 5/19 into a day on the timeline." },
      { name: "Fact-to-event links", what: "Tie each fact to the event it belongs to.", mark: "In development" },
    ],
    kpis: ["Notes placed on the right timeline", "Dates resolved", "Notes set aside for a person"],
    limit: "Never forces a match. A note it cannot place is set aside.",
    hands: "The facts on the timeline, next to the records",
  },
  {
    name: "Contradiction and uncertainty review",
    role: "Weighs who said it and which source decides. Marks what is still open.",
    does: [
      "Finds where a note and a record disagree.",
      "Applies the rule for which source decides.",
      "Marks what is unclear, and never guesses.",
    ],
    reads: ["The facts, and who said each one", "The records beside them"],
    tools: [
      { name: "Source ranking", what: "A document outranks a spoken reason. The prescriber outranks a caregiver." },
      { name: "Hold", what: "Keeps a claim back until its evidence arrives." },
      { name: "Four layers of checking", what: "Validators, an adversary, a judge and a person.", mark: "In development" },
    ],
    kpis: ["Contradictions settled by a stated rule", "Claims held for evidence", "Accuracy, against a target of about 99%"],
    limit: "Never shows a claim the evidence does not support.",
    hands: "The reading that holds, and a list of what is still open",
  },
  {
    name: "Evidence linking",
    role: "Ties each finding to the words and the records that support it.",
    does: [
      "Ties each finding to the words it rests on.",
      "Adds the record that backs it, where there is one.",
      "Sends a claim no record can settle to an expert.",
    ],
    reads: ["The notes", "The records"],
    tools: [
      { name: "Evidence links", what: "The words and the record behind each finding." },
      { name: "Question bank", what: "Questions with known answers, to measure recall and precision." },
      { name: "Expert review", what: "For a claim no record can settle." },
    ],
    kpis: ["Findings with their evidence attached. The target is all of them.", "Findings a case manager confirms against the note"],
    limit: "Never lets a finding through without its evidence.",
    hands: "Each finding tied to its words and its record",
  },
  {
    name: "Handoff preparation",
    role: "Prepares the next step for its owner, as a draft.",
    does: [
      "Names the owner of each open item.",
      "Writes the next step from approved wording.",
      "Holds it until a person approves.",
    ],
    reads: ["Approved wording", "Program rules", "The open items"],
    tools: [
      { name: "Owner mapping", what: "Names who owns the next step." },
      { name: "Plain-language search", what: "Answers a question from the notes, with the notes behind it." },
      { name: "Alerts and worklists by role", what: "A list for each owner of a next step.", mark: "In development" },
    ],
    kpis: ["Open items with a named owner", "Drafts approved without changes", "Time to first shipment and persistence"],
    limit: "Never sends or does anything before a person approves.",
    hands: "The reading, its evidence and a draft next step",
  },
]

export const NI_TEAM: Team = {
  title: "The five agents of Notes Intelligence",
  lede: "Each has one job, its own tools and its own KPIs. Together they turn a care-team note into a finding with its evidence, and a person approves at the end.",
  person: {
    role: "Approves before anything is sent or done.",
    does: ["Reads each finding with the words it rests on.", "Settles anything marked for review.", "Approves the draft, or holds it."],
    sees: ["The finding", "The words it rests on", "The record behind it"],
    can: [
      { name: "Approve", what: "Lets the draft go to its owner." },
      { name: "Hold", what: "Keeps it back. Nothing is sent or done." },
      { name: "Correct", what: "Changes a reading, with a reason. The change is marked as a person's." },
    ],
    kpis: ["Drafts approved without changes", "Time from a draft to a decision", "Readings corrected by a person"],
    limit: "Nothing reaches a patient, an office or a pharmacy from the agents.",
  },
  proof: {
    lede: "What the agents can reach and what leaves, how each reading is checked, and what is measured on real data.",
    reach: [
      { k: "Reads", v: "The notes your patient services program already has: what nurse case managers, reimbursement specialists and hub staff write after each call." },
      { k: "Does not read", v: "A physician's chart." },
      { k: "Shows", v: "Patients and cases as masked identifiers. Small counts are masked, and access is set by role, down to the row." },
      { k: "Sends", v: "Nothing on its own. A person approves before anything is sent or done." },
      { k: "Your data", v: "Trains no model for anyone else." },
    ],
    testsTitle: "How a reading is checked",
    tests: [
      { k: "Evidence", v: "Each finding shows the words it rests on, so a case manager can check it against the note." },
      { k: "Source ranking", v: "A document outranks a spoken reason, and the rule is shown with the finding." },
      { k: "Question bank", v: "Recall and precision are measured against a bank of questions with known answers." },
      { k: "Expert review", v: "Where no record can settle a claim, an expert reviews it." },
      { k: "Four layers of checking", v: "Validators, an adversary, a judge and a person.", mark: "In development" },
    ],
    real: [
      { k: "With a customer", v: "In one program more than 100,000 care-team notes were read, with the shipment and authorization records." },
      { k: "Accuracy", v: "The target is about 99%. It is a target, not a published result." },
      { k: "Pilot with a control group", v: "Time to first shipment and persistence, with recall and precision on your own notes." },
    ],
    realNote: "The count of notes is real. Every other measure is taken on your own data.",
    sim: "Every note, case, count and date in the windows is synthetic.",
  },
}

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
          <Row k="Family" tag="For review">Could mean therapy or paperwork</Row>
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
    lede: "What one note says once every phrase has been weighed: a therapy gap, not a discontinuation, with the words that show it.",
    body: (
      <dl className="agx-lines">
        <Line k="Status" at={3} ev={<mark>Not a d/c per MD - wants to restart ASAP</mark>} evAt={4}>A therapy gap, not a discontinuation</Line>
        <Line k="Since" at={2}>19 May, the refill that did not ship</Line>
        <Line k="Open item" at={3} ev={<mark>MD office never sent new rx</mark>} evAt={4}>A new prescription</Line>
        <Line k="Unclear" at={3}><mark className="x">'ready to give up'</mark><Rev /></Line>
        <Line k="Owner" at={5}>The prescriber's office</Line>
        <Line k="Next step" at={5}>Draft: ask the office for a new prescription</Line>
      </dl>
    ),
  },
  why: {
    title: "Why this reads as a gap, not as quitting",
    points: [
      { k: "Decides", v: <mark>Not a d/c per MD - wants to restart ASAP</mark>, ev: "The prescriber's word." },
      { k: "Outranked", v: <mark className="x">off therapy since ~5/19</mark>, ev: "A caregiver reports. A caregiver's words do not decide." },
      { k: "Record", v: "The refill due on 19 May did not ship.", ev: "From the shipment record." },
    ],
  },
  check: {
    item: <mark className="x">'ready to give up'</mark>,
    level: "Family's words",
    why: "They could mean the therapy or the paperwork. The note does not say which.",
    did: "Kept the phrase with the finding, and marked it as unclear.",
    can: [{ act: "Keep as unclear", said: "Kept as unclear" }, { act: "Flag for a call", said: "Flagged for a call" }],
    rule: "An unclear phrase is never turned into a reason.",
  },
  gate: { done: "Approved by a person. This is where the case manager would be told to call the office." },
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
            <Row k="One denial" tag="For review">Matched by payer and date</Row>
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
    lede: "Two notes, two reasons, one denial. The reading says which source decides, and how long is left to answer.",
    body: (
      <dl className="agx-lines">
        <Line k="Denial reason" at={3} ev="The payer's letter, dated 24 Feb" evAt={4}>Quantity limit exceeded</Line>
        <Line k="Outranked" at={3} ev="Said on the phone, 25 Feb" evAt={4}>Step therapy not met</Line>
        <Line k="Matched" at={2}>The note of 2 Mar, to the denial of 24 Feb<Rev /></Line>
        <Line k="Clock" at={3}>Peer-to-peer review open until 10 March</Line>
        <Line k="Owner" at={5}>The reimbursement specialist</Line>
        <Line k="Next step" at={5}>Draft: an appeal that answers the letter's reason</Line>
      </dl>
    ),
  },
  why: {
    title: "Why the letter's reason decides",
    points: [
      { k: "Letter", v: <mark>quantity limit exceeded</mark>, ev: "The payer's letter, dated 24 Feb." },
      { k: "Phone", v: <mark className="x">step therapy not met</mark>, ev: "Said on the phone, 25 Feb." },
      { k: "Rule", v: "A document outranks a spoken reason.", ev: "The spoken reason is kept, marked as outranked." },
    ],
  },
  check: {
    item: "The note of 2 Mar",
    level: "Matched by date",
    why: "It names no request. It was matched to the denial by payer and date.",
    did: "Treated both notes as one denial, and marked the match.",
    can: [{ act: "Confirm the match", said: "Match confirmed" }, { act: "Split into two", said: "Split by a person" }],
    rule: "A match made by date is always shown as one.",
  },
  gate: { done: "Approved by a person. This is where the reimbursement specialist would see the draft." },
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
          <Row k="Cause" tag="For review">Not stated in any note</Row>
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
    lede: "A week that no record shows as lost. The notes and the two records are put side by side, and a follow-up is drafted.",
    body: (
      <dl className="agx-lines">
        <Line k="Finding" at={3} ev={<mark>no record of referral, fax not rcvd</mark>} evAt={4}>A handoff that never arrived</Line>
        <Line k="Lost" at={2}>Seven days, between the hub and the pharmacy</Line>
        <Line k="Cause" at={3}>Not stated in any note or record<Rev /></Line>
        <Line k="Pharmacy's time" at={3}>Starts on 9 March</Line>
        <Line k="Open item" at={3}>The pharmacy's call to the family, by 11 March</Line>
        <Line k="Next step" at={5}>Draft: check on 11 March that the call was made</Line>
      </dl>
    ),
  },
  why: {
    title: "Why the week counts as lost",
    points: [
      { k: "Hub", v: "With the pharmacy since 2 March.", ev: "The hub status record." },
      { k: "Pharmacy", v: <mark>no record of referral, fax not rcvd</mark>, ev: "The pharmacy's own word, in the note of 9 March." },
      { k: "Rule", v: "The receiver's word outranks the sender's status.", ev: "Shown with the finding." },
    ],
  },
  check: {
    item: "Where the fax was lost",
    level: "Not known",
    why: "The notes say it never arrived. They do not say whether it was sent.",
    did: "Recorded the lost week, and left the cause open.",
    can: [{ act: "Leave the cause open", said: "Cause left open" }, { act: "Ask the hub", said: "Hub to be asked" }],
    rule: "The agents never name a cause that no note or record states.",
  },
  gate: { done: "Approved by a person. This is where the case manager would see the follow-up." },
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
          <Row k="Placed" tag="2,362 notes">Each on its patient's timeline</Row>
          <Row k="Not placed" tag="For review">38 notes fit no timeline</Row>
        </Rows>
      ),
      passes: "Every note that could be placed, next to the records",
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
    lede: "Every note in a program, read and grouped by the reason behind each gap. Each count opens the notes behind it.",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Notes read" at={1}>2,400 of 2,400</Line>
          <Line k="Set aside" at={2}>38 notes that fit no timeline<Rev /></Line>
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
  why: {
    title: "Why 212 gaps count as shipment delays",
    points: [
      { k: "Words", v: "Each has a note that names a late or missing shipment.", ev: "The notes open from the count." },
      { k: "Record", v: "Each matches a refill that shipped late.", ev: "From the shipment records." },
      { k: "Left out", v: "A note that fits no timeline is never counted.", ev: "Set aside for a person." },
    ],
  },
  check: {
    item: "38 notes",
    level: "Not placed",
    why: "They could not be matched to a patient's timeline.",
    did: "Set them aside, and left them out of every count.",
    can: [{ act: "Keep them out", said: "Kept out" }, { act: "Send for review", said: "Sent for review" }],
    rule: "A note is never forced onto a timeline.",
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
          <Row id="C•••3121" tag="For review">The notes do not say where it was lost</Row>
        </Rows>
      ),
      passes: "14 cases that hold, and 1 marked for review",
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
    lede: "An answer to a question asked in plain language. Every row opens the note behind it.",
    body: (
      <>
        <p className="agx-ask">Which starts were delayed because the pharmacy never received the prescription?</p>
        <dl className="agx-lines">
          <Line k="Answer" at={5}>14 starts in March, about 6 days lost each. Three are shown.</Line>
        </dl>
        <div className="agx-list">
          <div className="agx-r"><div data-at={2}><code>C•••3187</code><small>[SP-1]</small></div><span className="agx-n" data-at={2}>7 days</span><p data-at={4}><mark>no record of referral, fax not rcvd</mark></p></div>
          <div className="agx-r"><div data-at={2}><code>C•••2764</code><small>[SP-1]</small></div><span className="agx-n" data-at={2}>5 days</span><p data-at={4}><mark>rx not on file at SP</mark></p></div>
          <div className="agx-r"><div data-at={2}><code>C•••3302</code><small>[SP-2]</small></div><span className="agx-n" data-at={2}>6 days</span><p data-at={4}><mark>SP never got fax</mark></p></div>
        </div>
        <Held at={3}><code>C•••3121</code> Late, cause not in the notes</Held>
      </>
    ),
  },
  why: {
    title: <>Why <code>C•••3187</code> is in the answer</>,
    points: [
      { k: "Note", v: <mark>no record of referral, fax not rcvd</mark>, ev: "The note of 9 March." },
      { k: "Records", v: "Sent 2 March, received 9 March: seven days.", ev: "The hub and pharmacy records." },
      { k: "Checked", v: "No later note says otherwise.", ev: "Later notes on the case were read." },
    ],
  },
  check: {
    item: <code>C•••3121</code>,
    level: "Not in the 14",
    why: "The notes say the start was late. They do not say where the prescription was lost.",
    did: "Left it out of the 14, and listed it for a person.",
    can: [{ act: "Leave it out", said: "Left out" }, { act: "Count it", said: "Counted by a person" }],
    rule: "A case counted by a person is marked as theirs in the answer.",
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
          <Row id="per payer rep" tag="For review">Said on the phone, not yet in a letter</Row>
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
    lede: "One line of a note, kept as a record of eleven facts, each tied to its words, with what is still open.",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Authorization" at={1} ev="Said on the phone, not yet in a letter" evAt={3}>Approved</Line>
          <Line k="Through" at={1}>28 Feb 2027</Line>
          <Line k="Copay ID" at={1}>Pending</Line>
          <Line k="Pharmacy needs" at={1} ev="Open item, for the prescriber's office" evAt={3}>A new prescription, with the current weight</Line>
          <Line k="Ship date" at={1}>Not set</Line>
        </dl>
        <Held at={3}>The approval is held until its letter arrives</Held>
        <p className="agx-foot" data-at={4}>And six more facts, each tied to its words.</p>
      </>
    ),
  },
  why: {
    title: "Why the approval is held",
    points: [
      { k: "Words", v: <mark>PA apprvd thru 2/28/27 per payer rep</mark>, ev: "The nurse case manager's line." },
      { k: "Source", v: "Said by the payer's representative, on the phone.", ev: "No letter is on file yet." },
      { k: "Rule", v: "A spoken approval is kept as held until its letter arrives.", ev: "Shown with the record." },
    ],
  },
  check: {
    item: "The approval",
    level: "Held",
    why: "It was given on the phone. The letter has not arrived.",
    did: "Kept it in the record as held, with its source.",
    can: [{ act: "Keep as held", said: "Kept as held" }, { act: "Accept it now", said: "Accepted by a person" }],
    rule: "An approval accepted by a person is marked as theirs until the letter is on file.",
  },
}

export const NI_RUNS = { gap, letter, handoff, every, search, record }
