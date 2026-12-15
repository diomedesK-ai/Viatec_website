import type { Agent, Gate, Run } from "./agents"
import { Bar, Line, REVIEW, Row, Rows, Say } from "./agents"

// Patient Find: its five agents, and what they do in each scenario of the page. Everything here is synthetic.
// The first four work in the patient layer, on anonymous patients. One thing crosses to the fifth: a tier.

export const PF_AGENTS: Agent[] = [
  { name: "Cohort signal", role: "Finds the anonymous patients who fit the pattern, as tokens.", zone: "Patient layer" },
  { name: "Phenotype and testing gap", role: "Checks which signs are present, and whether a test is missing.", zone: "Patient layer" },
  { name: "Physician mapping", role: "Counts the flagged patients for each physician, in aggregate.", zone: "Patient layer" },
  { name: "Tiering", role: "Turns each count into a tier. Counts under 11 are never shown.", zone: "Patient layer" },
  { name: "Worklist and brief", role: "Adds the physician's own signal, a next step and an approved brief.", zone: "Physician layer" },
]

const WALL = "Only a tier crosses"

const FIELD: Partial<Gate> = {
  role: "Approves before anything is sent.",
  sees: "A physician, a tier, their own signal and a next step. No patient, and no count.",
  decides: "Approve it, or hold it. Nothing is sent until a person approves.",
  say: "A person approves before anything is sent.",
}

const rare: Run = {
  id: "run-pf-rare",
  where: "Rare disease worklist",
  title: "How this week's worklist is built",
  lede: "Five agents, each with one job. Four work on anonymous patients. Only a tier crosses to the fifth, which builds the worklist.",
  starts: "The weekly refresh of tokenized claims and lab records",
  mark: "Preview",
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
      reads: ["The count for each physician", "The control-group rule"],
      finds: (
        <Rows>
          <Row k="Under 11" tag="Dropped" off>Nothing is shown</Row>
          <Row k="11 or more" tag="1,600 physicians">A tier: Strong, Possible or Weak</Row>
          <Row k="1 in 10" tag="160 physicians">Held back as a control group</Row>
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
          </Rows>
          <Say>The next step follows your company's rules. Each brief is built from approved content only.</Say>
        </>
      ),
      passes: "A draft worklist: a physician, a tier, their own signal and a next step",
    },
  ],
  outcome: {
    title: "This week's worklist",
    body: (
      <>
        <p className="agx-sum" data-at={4}><span>Strong <b>326</b></span><span>Possible <b>634</b></span><span>Weak <b>640</b></span></p>
        <div className="agx-list">
          <div className="agx-r"><div data-at={3}><code>1•••••774</code><small>Emergency medicine</small></div><span className="tier s" data-at={4}>Strong</span><p data-at={5}>Read the testing guide<b>Send brief</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••519</code><small>Neurology</small></div><span className="tier s" data-at={4}>Strong</span><p data-at={5}>Asked the MSL about gene panels<b>Send brief</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••916</code><small>Nephrology</small></div><span className="tier s" data-at={4}>Strong</span><p data-at={5}>Opened the testing email<b>Send brief</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••128</code><small>Emergency medicine</small></div><span className="tier s" data-at={4}>Strong</span><p data-at={5}>No recent signal<b>Rep visit</b></p></div>
        </div>
        <p className="agx-foot" data-at={5}>No patient and no count is on the worklist.</p>
      </>
    ),
  },
  gate: { ...FIELD, done: "Approved by a person. In the product, this is where the worklist goes to the field." },
}

const oncology: Run = {
  id: "run-pf-oncology",
  where: "Oncology decision windows",
  title: "How the open decision windows are found",
  lede: "The same five agents, looking for a different moment: the time before a treatment choice. Patients stay anonymous throughout.",
  starts: "The weekly refresh of tokenized claims and lab records",
  mark: "Preview",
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
      reads: ["The count for each physician", "The control-group rule"],
      finds: (
        <Rows>
          <Row k="Under 11" tag="Dropped" off>Nothing is shown</Row>
          <Row k="Open this week" tag="214 windows">First treatment, switch or next line</Row>
          <Row k="1 in 10">Held back as a control group</Row>
        </Rows>
      ),
      passes: "A tier and an open window for each physician. The count stays behind.",
      wall: WALL,
    },
    {
      agent: 4,
      reads: ["The tier and the window", "Approved content"],
      finds: (
        <>
          <Rows>
            <Row k="First treatment" tag="Approved version">Testing checklist</Row>
            <Row k="Switch" tag="Approved version">The piece your company set for a switch</Row>
          </Rows>
          <Say>Which piece goes with which window is set by your company.</Say>
        </>
      ),
      passes: "A draft list: a physician, an open window, a tier and an approved brief",
    },
  ],
  outcome: {
    title: "Open decision windows",
    body: (
      <>
        <p className="agx-sum" data-at={4}><span>First treatment <b>118</b></span><span>Switch <b>61</b></span><span>Next line <b>35</b></span></p>
        <div className="agx-list">
          <div className="agx-r"><div data-at={3}><code>1•••••645</code><small>Medical oncology</small></div><span className="tier s" data-at={4}>Strong</span><p><span className="when" data-at={4}>First treatment</span><b data-at={5}>Testing checklist</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••731</code><small>Hematology-oncology</small></div><span className="tier s" data-at={4}>Strong</span><p><span className="when sw" data-at={4}>Switch</span><b data-at={5}>Approved brief</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••412</code><small>Hematology-oncology</small></div><span className="tier s" data-at={4}>Strong</span><p><span className="when" data-at={4}>First treatment</span><b data-at={5}>What to test before treating</b></p></div>
          <div className="agx-r"><div data-at={3}><code>1•••••903</code><small>Medical oncology</small></div><span className="tier p" data-at={4}>Possible</span><p><span className="when sw" data-at={4}>Switch</span><b data-at={5}>Approved brief</b></p></div>
        </div>
        <p className="agx-foot" data-at={5}>Sample figures. A backtest measures the real lead time before any outreach begins.</p>
      </>
    ),
  },
  gate: { ...FIELD, sees: "A physician, an open window, a tier and an approved brief. No patient, and no count.", done: "Approved by a person. In the product, this is where the list goes to the field." },
}

const worklist: Run = {
  id: "run-pf-worklist",
  where: "Weekly worklist",
  title: "How one row becomes a brief",
  lede: "Each week the five agents run again. This is one physician's row, from a change of tier to a brief that waits for a person.",
  starts: "This week's refresh of tokenized claims and lab records",
  mark: "Preview",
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
        </Rows>
      ),
      passes: "A draft brief for one physician, with the same fields as every other brief",
    },
  ],
  outcome: {
    title: "This week's brief",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Physician" at={3}><code>1•••••519</code> Neurology</Line>
          <Line k="Tier" at={4}><span className="tier s">Strong</span></Line>
          <Line k="Why now" at={5}>Strong tier this week. Their own signal: asked the MSL about gene panels.</Line>
          <Line k="What they hear" at={5}>What to look for and when to test.</Line>
          <Line k="Content" at={5}>Testing guide, approved version</Line>
          <Line k="Channel" at={5}>Email from the field team</Line>
        </dl>
        <p className="agx-foot" data-at={5}>Never included: a patient, a count, or anything from a patient's record.</p>
      </>
    ),
  },
  gate: { ...FIELD, done: "Approved by a person. In the product, this is where the brief is sent." },
}

const lift: Run = {
  id: "run-pf-lift",
  where: "Lift against a control group",
  title: "How the lift is measured",
  lede: "The control group is set before the first worklist goes out. The readout then compares two groups of physicians, in aggregate.",
  starts: "The first tiered list, before any outreach",
  mark: "Preview",
  turns: [
    {
      agent: 3,
      reads: ["The tiered list", "The control-group rule"],
      finds: (
        <Rows>
          <Row k="1 in 10" tag="Control">160 physicians are held back, and stay in this layer</Row>
          <Row k="The rest" tag="Reached">1,440 physicians can be reached</Row>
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
      wall: "Only the dates cross back",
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
      passes: "Two rates, one for each group",
    },
  ],
  outcome: {
    title: "Lift readout",
    body: (
      <>
        <dl className="agx-lines">
          <Line k="Reached" at={1}>1,440 physicians</Line>
          <Line k="Control" at={1}>160 physicians, 1 in 10</Line>
          <Line k="Measure" at={4}>Confirming tests ordered, in aggregate</Line>
        </dl>
        <div className="agx-bars">
          <Bar k="Reached" w={78} at={5} />
          <Bar k="Control" w={54} at={5} low />
        </div>
        <p className="agx-foot" data-at={5}><b>The lift is the difference between the two.</b> Sample bars, not a result.</p>
      </>
    ),
  },
  gate: { ...REVIEW, sees: "Two groups of physicians and one measure, in aggregate. No patient, and no count for a physician." },
}

export const PF_RUNS = { rare, oncology, worklist, lift }
