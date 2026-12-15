import type { Agent, Check, Gate, Run, Team, Wall } from "./agents"
import { Bar, Line, REVIEW, Rev, Row, Rows, Say } from "./agents"

// Patient Find: its five agents, and what they do in each scenario of the page. Everything in a run is synthetic.
// The first four work in the patient layer, on anonymous patients. One thing crosses to the fifth: a tier.
// Patient Find is a preview, and every drawer says so.

export const PF_AGENTS: Agent[] = [
  {
    name: "Cohort signal",
    role: "Finds the anonymous patients who fit the pattern, as tokens.",
    zone: "Patient layer",
    does: [
      "Learns the pattern from patients who already have the diagnosis.",
      "Scans tokenized claims and lab records for patients who fit it and have no diagnosis.",
      "Sets aside anyone who shows one sign only.",
    ],
    reads: ["Tokenized claims", "Lab orders and results"],
    tools: [
      { name: "Token linkage", what: "Follows one anonymous patient across sources, without a name." },
      { name: "Pattern model", what: "Scores how closely a history fits the pattern.", mark: "Preview" },
      { name: "Backtest", what: "Runs the pattern on past data, where the diagnosis is already known." },
    ],
    kpis: ["Recall on diagnosed patients, in a backtest", "Precision of the flag, in a backtest", "Lead time before diagnosis"],
    limit: "Never sees a name, an address or a date of birth. It works on tokens only.",
    hands: "Anonymous patients who fit the pattern, as tokens",
  },
  {
    name: "Phenotype and testing gap",
    role: "Checks which signs are present, and whether a test is missing.",
    zone: "Patient layer",
    does: [
      "Checks each flagged patient against the list of signs.",
      "Looks for a confirming test, and leaves out anyone who has one.",
      "In oncology, places each patient before a treatment choice: first treatment, switch or next line.",
    ],
    reads: ["Diagnosis and procedure codes", "Test orders", "Treatment history"],
    tools: [
      { name: "Sign checklist", what: "The signs your medical team approved for the program." },
      { name: "Test lookup", what: "Finds a confirming test on record, or its absence." },
      { name: "Decision-moment rules", what: "Place a patient before a treatment choice, from the history on record." },
    ],
    kpis: ["Tested patients correctly left out", "Decision moments confirmed in a backtest", "Testing gaps closed after outreach, in aggregate"],
    limit: "Never reads a physician's marketing or sales activity. That data stays in the other layer.",
    hands: "Tokens with a testing gap: the signs are there, the confirming test is not",
  },
  {
    name: "Physician mapping",
    role: "Counts the flagged patients for each physician, in aggregate.",
    zone: "Patient layer",
    does: [
      "Reads the physician named on each claim.",
      "Counts the flagged patients for each physician.",
      "Drops the tokens. Only the count moves on.",
    ],
    reads: ["The physician on each claim", "Each physician's specialty"],
    tools: [
      { name: "Claim attribution", what: "Links a flagged patient to the physician on their most recent claims." },
      { name: "Aggregation", what: "Adds patients up for each physician. No row for a patient survives." },
      { name: "Specialty lookup", what: "Adds each physician's specialty." },
    ],
    kpis: ["Flagged patients linked to a physician", "Patient rows handed on. The target is none."],
    limit: "Never hands on a token or a list of patients.",
    hands: "A count for each physician, and no tokens",
  },
  {
    name: "Tiering",
    role: "Turns each count into a tier. Counts under 11 are never shown.",
    zone: "Patient layer",
    does: [
      "Removes every physician with fewer than 11 flagged patients.",
      "Turns each remaining count into a tier: Strong, Possible or Weak.",
      "Holds back a control group before the first worklist.",
      "Keeps the lower tier when a tier moves back and forth.",
    ],
    reads: ["The count for each physician", "Last week's tiers", "The control-group rule"],
    tools: [
      { name: "Count floor", what: "Removes any physician under 11 before anything else happens." },
      { name: "Tier cut points", what: "Set for each program, with your team." },
      { name: "Control-group holdout", what: "Sets physicians aside before outreach, so lift can be measured." },
      { name: "Release check", what: "Tests every file before it crosses: a tier, and nothing else." },
    ],
    kpis: ["Counts shown to the field. The target is none.", "Tiers that hold from week to week", "Control group kept intact through the pilot"],
    limit: "Never lets a count cross. Only the tier does.",
    hands: "A tier for each physician. The count stays behind.",
  },
  {
    name: "Worklist and brief",
    role: "Adds the physician's own signal, a next step and an approved brief.",
    zone: "Physician layer",
    does: [
      "Receives a tier for each physician, and nothing about a patient.",
      "Adds the physician's own signals, such as a guide they read.",
      "Applies your rules for the next step, and builds each brief from approved content.",
      "Marks a row for a person when its tier is new or not steady.",
    ],
    reads: ["The tier", "The physician's own signals", "Approved content"],
    tools: [
      { name: "Next-step rules", what: "Your company's rules for a visit, a brief or no action." },
      { name: "Approved content library", what: "Only the pieces your review has cleared." },
      { name: "Brief template", what: "Has no field for a patient or a count." },
    ],
    kpis: ["Briefs approved without changes", "Lift against the control group", "Time to diagnosis and new patient starts, in aggregate"],
    limit: "Never sees a patient, a token or a count.",
    hands: "A draft worklist: a physician, a tier, their own signal and a next step",
  },
]

export const PF_TEAM: Team = {
  title: "The five agents of Patient Find",
  lede: "Four work on anonymous patients, in the patient layer. One thing crosses to the fifth: a tier. A person approves before anything is sent.",
  mark: "Preview",
  wall: 3,
  person: {
    role: "Approves before anything is sent.",
    does: ["Reads each row of the draft.", "Settles any row marked for review.", "Approves the worklist, or holds it."],
    sees: ["A physician", "A tier", "Their own signal", "A next step"],
    can: [
      { name: "Approve", what: "Lets the worklist go to the field." },
      { name: "Hold", what: "Keeps a row, or the whole list, back. Nothing is sent." },
      { name: "Lower a tier", what: "With a reason. A tier is never raised by hand." },
    ],
    kpis: ["Drafts approved without changes", "Time from a draft to a decision", "Rows held or lowered, with the reason"],
    limit: "Sees no patient and no count. That is why a tier can be lowered or held, and never raised by hand.",
  },
  proof: {
    lede: "Patient data and physician data are kept apart. This is exactly what passes between them, how each release is tested, and what is measured on real data.",
    wall: {
      from: "Patient layer",
      stays: ["Anonymous patients, as tokens", "Claims and lab records", "The list of flagged patients", "The count for each physician", "Every date of care"],
      crosses: ["One tier for each physician: Strong, Possible or Weak", "In oncology, the kind of decision window the tier is for"],
      to: "Physician layer",
      holds: ["Each physician's own signals", "Approved content", "Your rules for the next step"],
      back: "A physician with fewer than 11 flagged patients does not cross at all. To measure lift, the dates of a pilot cross back, and two totals come out at the end, one for each group of physicians.",
    },
    testsTitle: "How the boundary is tested",
    testsMark: "Preview",
    tests: [
      { k: "Field test", v: "Every worklist is checked before release. From the patient layer it may carry a tier, and nothing else." },
      { k: "Floor test", v: "No physician with fewer than 11 flagged patients may be on it. The count is checked again on the file that leaves." },
      { k: "Trace test", v: "The released file is matched against the patient layer. It passes only if no row leads back to a token." },
      { k: "Role test", v: "A field account is tried against the patient layer. It passes only if nothing opens." },
    ],
    testsNote: "A worklist that fails a test does not cross.",
    real: [
      { k: "Backtest", v: "Before any outreach, the pattern is run on the brand's own past data, where the diagnosis is already known. It measures recall, precision and lead time." },
      { k: "Pilot with a control group", v: "One physician in ten is held back before the first worklist. The pilot measures confirming tests ordered, time to diagnosis and new patient starts, in aggregate." },
    ],
    realNote: "Patient Find is a preview. These are measured in your own backtest and pilot, and no result is quoted here.",
    sim: "Every physician, token, tier, count and date in the windows is synthetic. The lift readout shows no figures.",
  },
}

// The line between the two layers, and exactly what it lets through.
const WALL: Wall = {
  says: "Only a tier crosses",
  crosses: "One tier for each physician with 11 or more flagged patients.",
  stays: "The tokens, the count, and every claim and lab record.",
  tested: "Before it crosses, the file is tested: a tier and nothing else, no physician under 11, and no row that leads back to a token.",
}

const FIELD: Partial<Gate> = {
  role: "Approves before anything is sent.",
  sees: "A physician, a tier, their own signal and a next step. No patient, and no count.",
  decides: "Approve it, or hold it. Nothing is sent until a person approves.",
  say: "A person approves before anything is sent.",
}

// A tier that moves back and forth: the agents keep the lower one, and a person settles it.
const UNSTEADY = "A person can hold a row or lower a tier, with a reason. A tier is never raised by hand, because the count stays behind."

function unsteady(item: Check["item"], level: string, why: string): Check {
  return {
    item,
    level,
    why,
    did: "Kept the lower tier, and marked the row for a person.",
    can: [{ act: "Keep as Possible", said: "Kept as Possible" }, { act: "Hold this week", said: "Held this week" }],
    rule: UNSTEADY,
  }
}

const rare: Run = {
  id: "run-pf-rare",
  where: "Rare disease worklist",
  title: "How this week's worklist is built",
  lede: "Five agents, each with one job. Four work on anonymous patients. Only a tier crosses to the fifth, which builds the worklist.",
  starts: "The weekly refresh of tokenized claims and lab records",
  turns: [
    {
      agent: 0,
      reads: ["Tokenized claims", "Lab orders and results"],
      finds: (
        <Rows>
          <Row k="Pattern" tag="5 signs">Learned from diagnosed patients</Row>
          <Row id="tok_8f2a" tag="Fits">Repeat emergency visits, two specialties</Row>
          <Row id="tok_c91d" tag="Fits">Repeat emergency visits, three specialties</Row>
          <Row id="tok_5e04" tag="Set aside" off>One sign only</Row>
        </Rows>
      ),
      passes: "Anonymous patients who fit the pattern, as tokens",
    },
    {
      agent: 1,
      reads: ["Diagnosis and procedure codes", "Genetic test orders"],
      finds: (
        <Rows>
          <Row id="tok_8f2a" tag="Testing gap">4 of 5 signs, no confirming test</Row>
          <Row id="tok_c91d" tag="Testing gap">3 of 5 signs, no confirming test</Row>
          <Row id="tok_27be" tag="Left out" off>Confirming test already on record</Row>
        </Rows>
      ),
      passes: "Tokens with a testing gap: the signs are there, the confirming test is not",
    },
    {
      agent: 2,
      reads: ["The physician on each claim"],
      finds: (
        <>
          <Rows>
            <Row id="1•••••774" tag="Count kept here">Emergency medicine</Row>
            <Row id="1•••••519" tag="Count kept here">Neurology</Row>
          </Rows>
          <Say>Patients are counted for each physician. No list of patients leaves this step.</Say>
        </>
      ),
      passes: "A count for each physician, and no tokens",
    },
    {
      agent: 3,
      reads: ["The count for each physician", "Last week's tiers"],
      finds: (
        <Rows>
          <Row k="Under 11" tag="Dropped" off>Nothing is shown</Row>
          <Row k="11 or more" tag="1,600 physicians">A tier: Strong, Possible or Weak</Row>
          <Row k="1 in 10" tag="160 physicians">Held back as a control group</Row>
          <Row id="1•••••362" tag="Lower tier kept">Moved twice in three weeks</Row>
        </Rows>
      ),
      passes: "A tier for each physician. The count stays behind.",
      wall: WALL,
    },
    {
      agent: 4,
      reads: ["The tier", "The physician's own signals", "Approved content"],
      finds: (
        <>
          <Rows>
            <Row id="1•••••774" tag="Send brief">Strong, and read the testing guide</Row>
            <Row id="1•••••128" tag="Rep visit">Strong, with no recent signal</Row>
            <Row id="1•••••362" tag="For review">Possible, tier not steady</Row>
          </Rows>
          <Say>The next step follows your company's rules. Each brief is built from approved content only.</Say>
        </>
      ),
      passes: "A draft worklist: a physician, a tier, their own signal and a next step",
    },
  ],
  outcome: {
    title: "This week's worklist",
    lede: "What the field team opens each week: a physician, a tier, their own signal and a next step. No patient, and no count.",
    body: (
      <>
        <p className="agx-sum" data-at={4}><span>Strong <b>326</b></span><span>Possible <b>634</b></span><span>Weak <b>640</b></span></p>
        <div className="agx-list">
          <div className="agx-r"><div data-at={3}><code>1•••••774</code><small>Emergency medicine</small></div><span className="tier s" data-at={4}>Strong</span><p data-at={5}>Read the testing guide<b>Send brief</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••519</code><small>Neurology</small></div><span className="tier s" data-at={4}>Strong</span><p data-at={5}>Asked the MSL about gene panels<b>Send brief</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••128</code><small>Emergency medicine</small></div><span className="tier s" data-at={4}>Strong</span><p data-at={5}>No recent signal<b>Rep visit</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••362</code><small>Nephrology</small></div><span className="tier p" data-at={4}>Possible</span><p data-at={5}>Tier not steady<Rev /></p></div>
        </div>
        <p className="agx-foot" data-at={5}>No patient and no count is on the worklist.</p>
      </>
    ),
  },
  why: {
    title: <>Why <code>1•••••774</code> is Strong</>,
    points: [
      { k: "Tier", v: "11 or more flagged patients, in the highest band set for this program.", ev: "Set in the patient layer. The count stays there." },
      { k: "Steady", v: "Strong for three weeks running.", ev: "From the last three worklists." },
      { k: "Own signal", v: "Read the testing guide.", ev: "From the physician layer." },
      { k: "Next step", v: "Send brief.", ev: "Your rule: a Strong tier with a recent signal gets a brief." },
    ],
    not: "Not shown, by design: the count, and any patient.",
  },
  check: unsteady(<><code>1•••••362</code> Nephrology</>, "Possible", "Its tier moved between Possible and Strong twice in three weeks."),
  gate: { ...FIELD, done: "Approved by a person. This is where the worklist would go to the field." },
}

const oncology: Run = {
  id: "run-pf-oncology",
  where: "Oncology decision windows",
  title: "How the open decision windows are found",
  lede: "The same five agents, looking for a different moment: the time before a treatment choice. Patients stay anonymous throughout.",
  starts: "The weekly refresh of tokenized claims and lab records",
  turns: [
    {
      agent: 0,
      reads: ["Tokenized claims", "Lab and test orders"],
      finds: (
        <Rows>
          <Row k="Early signs">A new diagnosis, a test ordered, a change in treatment</Row>
          <Row id="tok_51ae" tag="Early sign">Newly diagnosed, no treatment yet</Row>
          <Row id="tok_b07c" tag="Early sign">On a first treatment, a change is coming</Row>
        </Rows>
      ),
      passes: "Anonymous patients with an early sign, as tokens",
    },
    {
      agent: 1,
      reads: ["Diagnosis and treatment history", "Test orders"],
      finds: (
        <Rows>
          <Row id="tok_51ae" tag="Test not on record">First treatment</Row>
          <Row id="tok_b07c" tag="Test on record">Switch</Row>
          <Row id="tok_e3f9" tag="Test not on record">Next line</Row>
        </Rows>
      ),
      passes: "Tokens sorted into three decision moments, with the testing gap marked",
    },
    {
      agent: 2,
      reads: ["The physician on each claim"],
      finds: (
        <>
          <Rows>
            <Row id="1•••••645" tag="Count kept here">Medical oncology</Row>
            <Row id="1•••••731" tag="Count kept here">Hematology-oncology</Row>
          </Rows>
          <Say>Counted for each physician and each decision moment. No list of patients leaves this step.</Say>
        </>
      ),
      passes: "A count for each physician and decision moment, and no tokens",
    },
    {
      agent: 3,
      reads: ["The count for each physician", "Last week's tiers"],
      finds: (
        <Rows>
          <Row k="Under 11" tag="Dropped" off>Nothing is shown</Row>
          <Row k="Open this week" tag="214 windows">First treatment, switch or next line</Row>
          <Row k="1 in 10">Held back as a control group</Row>
          <Row id="1•••••903" tag="Lower tier kept">Moved twice in three weeks</Row>
        </Rows>
      ),
      passes: "A tier and an open window for each physician. The count stays behind.",
      wall: {
        says: "Only a tier and its window cross",
        crosses: "A tier and the kind of window, for each physician with 11 or more flagged patients.",
        stays: "The tokens, the count, and every claim, lab record and date of care.",
        tested: "Before it crosses, the file is tested: a tier and a kind of window and nothing else, no physician under 11, and no row that leads back to a token.",
      },
    },
    {
      agent: 4,
      reads: ["The tier and the window", "Approved content"],
      finds: (
        <>
          <Rows>
            <Row k="First treatment" tag="Approved version">Testing checklist</Row>
            <Row k="Switch" tag="Approved version">The piece your company set for a switch</Row>
            <Row id="1•••••903" tag="For review">Possible, tier not steady</Row>
          </Rows>
          <Say>Which piece goes with which window is set by your company.</Say>
        </>
      ),
      passes: "A draft list: a physician, an open window, a tier and an approved brief",
    },
  ],
  outcome: {
    title: "Open decision windows",
    lede: "The physicians with a decision window open this week, the kind of window and the brief approved for it. No patient, and no count.",
    body: (
      <>
        <p className="agx-sum" data-at={4}><span>First treatment <b>118</b></span><span>Switch <b>61</b></span><span>Next line <b>35</b></span></p>
        <div className="agx-list">
          <div className="agx-r"><div data-at={3}><code>1•••••645</code><small>Medical oncology</small></div><span className="tier s" data-at={4}>Strong</span><p><span className="when" data-at={4}>First treatment</span><b data-at={5}>Testing checklist</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••731</code><small>Hematology-oncology</small></div><span className="tier s" data-at={4}>Strong</span><p><span className="when sw" data-at={4}>Switch</span><b data-at={5}>Approved brief</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••903</code><small>Medical oncology</small></div><span className="tier p" data-at={4}>Possible</span><p><span className="when sw" data-at={4}>Switch</span><span data-at={5}><Rev /></span></p></div>
        </div>
        <p className="agx-foot" data-at={5}>Sample figures. A backtest measures the real lead time before any outreach begins.</p>
      </>
    ),
  },
  why: {
    title: <>Why <code>1•••••645</code> is Strong, first treatment</>,
    points: [
      { k: "Tier", v: "11 or more flagged patients before a first treatment choice, in the highest band set for this program.", ev: "Set in the patient layer. The count stays there." },
      { k: "Window", v: "First treatment: newly diagnosed, with no treatment on record yet.", ev: "Read from tokenized claims, in aggregate." },
      { k: "Brief", v: "Testing checklist.", ev: "Your rule for a first-treatment window, from approved content." },
    ],
    not: "Not shown, by design: the count, any patient, and any date of care.",
  },
  check: unsteady(<><code>1•••••903</code> Medical oncology</>, "Possible, switch", "Its tier for the switch window moved between Possible and Strong twice in three weeks."),
  gate: { ...FIELD, sees: "A physician, an open window, a tier and an approved brief. No patient, and no count.", done: "Approved by a person. This is where the list would go to the field." },
}

const worklist: Run = {
  id: "run-pf-worklist",
  where: "Weekly worklist",
  title: "How one row becomes a brief",
  lede: "Each week the five agents run again. This is one physician's row, from a change of tier to a brief that waits for a person.",
  starts: "This week's refresh of tokenized claims and lab records",
  turns: [
    {
      agent: 0,
      reads: ["Tokenized claims", "Lab orders and results"],
      finds: (
        <Rows>
          <Row k="Added" tag="This week">Tokens that fit the pattern for the first time</Row>
          <Row k="Removed" tag="This week" off>Tokens with a confirming test since last week</Row>
        </Rows>
      ),
      passes: "This week's tokens, and what changed since last week",
    },
    {
      agent: 1,
      reads: ["Genetic test orders"],
      finds: (
        <Rows>
          <Row id="tok_a44e" tag="Testing gap">4 of 5 signs, no confirming test</Row>
          <Row id="tok_27be" tag="Left out" off>Confirming test now on record</Row>
        </Rows>
      ),
      passes: "The tokens that still have a testing gap",
    },
    {
      agent: 2,
      reads: ["The physician on each claim"],
      finds: (
        <>
          <Rows>
            <Row id="1•••••519" tag="Count kept here">Neurology, counted again</Row>
          </Rows>
          <Say>Counted again for each physician. No list of patients leaves this step.</Say>
        </>
      ),
      passes: "A new count for each physician, and no tokens",
    },
    {
      agent: 3,
      reads: ["The count for each physician", "Last week's tiers"],
      finds: (
        <Rows>
          <Row id="1•••••519" tag="Moved up">Possible last week, Strong this week</Row>
          <Row id="1•••••207" tag="Taken off" off>Under 11 this week: nothing is shown</Row>
        </Rows>
      ),
      passes: "This week's tier for each physician. The count stays behind.",
      wall: WALL,
    },
    {
      agent: 4,
      reads: ["The tier", "The physician's own signals", "Approved content"],
      finds: (
        <Rows>
          <Row k="Their signal">Asked the MSL about gene panels</Row>
          <Row k="Next step" tag="Your rules">Send brief</Row>
          <Row k="Content" tag="Approved version">Testing guide</Row>
          <Row k="Tier" tag="For review">First week at Strong</Row>
        </Rows>
      ),
      passes: "A draft brief for one physician, with the same fields as every other brief",
    },
  ],
  outcome: {
    title: "This week's brief",
    lede: "One physician's brief: who it is for, why now and what they hear. Built from approved content only.",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Physician" at={3}><code>1•••••519</code> Neurology</Line>
          <Line k="Tier" at={4}><span className="tier s">Strong</span></Line>
          <Line k="Why now" at={5}>Strong tier this week. Their own signal: asked the MSL about gene panels.</Line>
          <Line k="What they hear" at={5}>What to look for and when to test.</Line>
          <Line k="Content" at={5}>Testing guide, approved version</Line>
          <Line k="For review" at={5}>First week at Strong<Rev /></Line>
        </dl>
        <p className="agx-foot" data-at={5}>Never included: a patient, a count, or anything from a patient's record.</p>
      </>
    ),
  },
  why: {
    title: <>Why <code>1•••••519</code> gets a brief this week</>,
    points: [
      { k: "Tier", v: "Moved up from Possible to Strong this week.", ev: "Set in the patient layer. The count stays there." },
      { k: "Own signal", v: "Asked the MSL about gene panels.", ev: "From the physician layer." },
      { k: "Next step", v: "Send brief.", ev: "Your rule: a Strong tier with a recent signal gets a brief." },
      { k: "Content", v: "Testing guide, approved version.", ev: "From the approved content library." },
    ],
    not: "Never in a brief: a patient, a count, or anything from a patient's record.",
  },
  check: {
    item: <><code>1•••••519</code> Neurology</>,
    level: "Strong",
    why: "This is its first week at Strong.",
    did: "Drafted the brief, and marked it for a person.",
    can: [{ act: "Send this week", said: "To send this week" }, { act: "Wait a week", said: "Waiting a week" }],
    rule: "Waiting sends nothing and keeps the row on the list. A tier is never raised by hand.",
  },
  gate: { ...FIELD, done: "Approved by a person. This is where the brief would be sent." },
}

const lift: Run = {
  id: "run-pf-lift",
  where: "Lift against a control group",
  title: "How the lift is measured",
  lede: "The control group is set before the first worklist goes out. The readout then compares two groups of physicians, in aggregate.",
  starts: "The first tiered list, before any outreach",
  turns: [
    {
      agent: 3,
      reads: ["The tiered list", "The control-group rule"],
      finds: (
        <Rows>
          <Row k="1 in 10" tag="Control">160 physicians are held back, and stay in this layer</Row>
          <Row k="The rest" tag="Reached">1,440 physicians can be reached</Row>
          <Row k="Control size" tag="For review">160 gives a wide range</Row>
        </Rows>
      ),
      passes: "A tier for each physician who can be reached. The control group is kept back.",
      wall: WALL,
    },
    {
      agent: 4,
      reads: ["The tier", "The physician's own signals", "Approved content"],
      finds: (
        <Rows>
          <Row k="Reached" tag="Worklist">A brief or a visit, once a person approves</Row>
          <Row k="Control" tag="Nothing sent" off>Never on the worklist</Row>
        </Rows>
      ),
      passes: "The dates of the pilot, and nothing else",
      wall: {
        says: "Only the dates cross back",
        crosses: "The start and end dates of the pilot.",
        stays: "Who was visited, what was sent, and every signal of a physician.",
        tested: "The file holds two dates. Nothing in it names a physician.",
      },
    },
    {
      agent: 0,
      reads: ["Tokenized claims and lab records, after the pilot"],
      finds: (
        <>
          <Rows>
            <Row id="tok_8f2a" tag="Changed">A new test order on record</Row>
            <Row id="tok_c91d" tag="No change">Nothing new on record</Row>
          </Rows>
          <Say>The same anonymous patients are read again once the pilot has ended.</Say>
        </>
      ),
      passes: "What changed for the flagged tokens during the pilot",
    },
    {
      agent: 1,
      reads: ["Genetic test orders"],
      finds: (
        <Rows>
          <Row id="tok_8f2a" tag="Gap closed">Confirming test ordered during the pilot</Row>
          <Row id="tok_c91d" tag="Gap open">No confirming test yet</Row>
        </Rows>
      ),
      passes: "The tokens whose testing gap closed",
    },
    {
      agent: 2,
      reads: ["The physician on each claim", "The two groups, as the Tiering agent set them"],
      finds: (
        <>
          <Rows>
            <Row k="Reached">Closed gaps, added up across 1,440 physicians</Row>
            <Row k="Control">Closed gaps, added up across 160 physicians</Row>
          </Rows>
          <Say>Added up by group. No patient and no single physician is in the readout.</Say>
        </>
      ),
      passes: "Two totals, one for each group",
      wall: {
        says: "Only two totals cross",
        crosses: "Two totals, one for each group of physicians, with the size of each group.",
        stays: "The tokens, the counts, and any figure for one physician.",
        tested: "Each total covers a whole group. No figure for one physician, and no token, is in the file.",
      },
    },
  ],
  outcome: {
    title: "Lift readout",
    lede: "How a pilot is read: two groups of physicians and one measure, in aggregate. The figures come from your own pilot, and none is shown here.",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Reached" at={1}>1,440 physicians</Line>
          <Line k="Control" at={1}>160 physicians, 1 in 10</Line>
          <Line k="For review" at={1}>A control group of 160<Rev /></Line>
          <Line k="Measure" at={4}>Confirming tests ordered, in aggregate</Line>
        </dl>
        <div className="agx-bars">
          <Bar k="Reached" at={5} open="Measured in your pilot" />
          <Bar k="Control" at={5} open="Measured in your pilot" />
        </div>
        <p className="agx-foot" data-at={5}><b>The lift is the difference between the two.</b> No result is shown in this preview.</p>
      </>
    ),
  },
  why: {
    title: "Why the comparison can be trusted",
    points: [
      { k: "Set first", v: "The control group is drawn before the first worklist goes out.", ev: "By the Tiering agent, in the patient layer." },
      { k: "Same list", v: "1 physician in 10 is held back, drawn at random from the same tiered list.", ev: "Nobody chooses who is reached." },
      { k: "One measure", v: "Confirming tests ordered for the flagged patients, added up by group.", ev: "Read from tokenized claims, after the pilot." },
    ],
    not: "Not shown, by design: any patient, and any figure for one physician.",
  },
  check: {
    item: "The control group",
    level: "160 physicians",
    why: "With 160 physicians in it, a small lift cannot be told from chance.",
    did: "Kept the rule of 1 in 10, and marked the readout.",
    can: [{ act: "Accept as it is", said: "Accepted as it is" }, { act: "Extend the pilot", said: "Pilot to be extended" }],
    rule: "Nobody moves a physician between the two groups once the pilot has started.",
  },
  gate: { ...REVIEW, sees: "Two groups of physicians and one measure, in aggregate. No patient, and no count for a physician." },
}

export const PF_RUNS = { rare, oncology, worklist, lift }
