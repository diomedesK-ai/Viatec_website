import { Fragment } from "react"
import type { ReactNode } from "react"

// Our agents in action. A drawer opens inside a scenario and shows four things, in this order:
//   1. the outcome: the finished result first, why one of its findings is what it is, and one item the agents
//      were not sure about, which a person settles;
//   2. the agents: what each one does, what it reads, the tools it uses and its KPIs;
//   3. in action: a simulated run. What each agent receives, reads, finds and hands on, and the outcome they build;
//   4. privacy and validation: what the agents can reach and what leaves, how that is tested, and what is measured
//      on real data, kept apart from anything simulated.
// A simulated browser window is used only for synthetic data, and every window says so. The agents, the checks and
// the measures are described on plain cards. KPIs are named as measures, and no result is invented.
// Markup only, like the pages: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.

type Mark = "Preview" | "In development"

export type Tool = {
  name: string // short enough for a chip
  what: string // what it is for, in one line
  mark?: Mark // a tool that is not shipped yet says so wherever it is named
}

export type Agent = {
  name: string // "Cohort signal": the word "agent" is added where a sentence needs it
  role: string // what it does, in one line
  zone?: string // Patient Find only: the layer it works in
  does: string[] // what it does, step by step
  reads: string[] // the kinds of data it opens
  tools: Tool[]
  kpis: string[] // how it is measured: the name of each measure, never a result
  limit: string // what it never does
  hands: string // what it hands on
}

// The person at the end of every line, described the way an agent is.
export type Person = {
  role: string
  does: string[]
  sees: string[]
  can: Tool[] // what a person can do with a draft
  kpis: string[]
  limit: string
}

// A labelled statement, on a plain card.
export type Fact = { k: string; v: ReactNode; mark?: Mark }

export type Proof = {
  lede: string
  // Patient Find: its two layers, and exactly what passes between them
  wall?: { from: string; stays: string[]; crosses: string[]; to: string; holds: string[]; back: string }
  // the other products: what the agents can reach, and what leaves
  reach?: Fact[]
  testsTitle: string
  testsMark?: Mark // where the product is not shipped yet, its checks say so too
  tests: Fact[]
  testsNote?: string
  real: Fact[] // what is measured on real data, and when
  realNote: string
  sim: string // what in the preview is simulated
}

export type Team = {
  title: string
  lede: string
  mark?: Mark // Patient Find is a preview, and says so on every drawer
  wall?: number // Patient Find: the line between its two layers comes after this agent
  person: Person
  proof: Proof
}

// A line an agent hands work across: what it lets through, what stays behind, and how that is tested.
// In a run the line is a stop of its own, between the agent that hands over and the one that receives.
export type Wall = { says: string; crosses: string; stays: string; tested: string }

export type Turn = {
  agent: number // which of the product's agents takes this turn
  reads: string[] // the sources it opens
  finds: ReactNode // what it finds there
  passes: string // what it hands to the next in line
  wall?: Wall // a line drawn after this agent
}

export type Gate = {
  role: string // what the person at the end of the line does
  sees: string
  decides: string
  say: string // under the draft, before the person has decided
  done: string // and after
  act: string
  ok: string
}

// Why one finding in the outcome is what it is: each point with where its evidence comes from.
export type Why = {
  title: ReactNode
  points: { k: string; v: ReactNode; ev?: string }[]
  not?: string // what is left out on purpose
}

// One item the agents were not sure about. They take the cautious reading, and a person settles it.
export type Choice = { act: string; said: string }
export type Check = {
  item: ReactNode
  level?: string
  why: string // why the agents are not sure
  did: string // what they did meanwhile
  can: [Choice, Choice] // what a person can do: the first keeps the agents' reading, the second changes it
  rule: string // the limit on a change made by hand
}

export type Run = {
  id: string
  where: string // shown in the address field, after the product's name
  title: string
  lede: string
  starts: string // what sets the run off
  turns: Turn[]
  outcome: { title: string; lede: string; body: ReactNode }
  why: Why
  check: Check
  gate?: Partial<Gate>
  mark?: Mark
}

// Nothing leaves a run on its own: the last one in every line is a person. Most outcomes wait for an approval.
// What follows an approval is said as what would happen: the page itself sends nothing.
const GATE: Gate = {
  role: "Approves before anything is sent or done.",
  sees: "Each finding, with the words and the records it rests on.",
  decides: "Approve it, or hold it. Nothing is sent or done until a person approves.",
  say: "A person approves before anything is sent or done.",
  done: "Approved by a person. Nothing is sent from this page.",
  act: "Approve",
  ok: "Approved",
}

// An outcome that is read and not sent, such as a comparison, waits for a review instead.
export const REVIEW: Partial<Gate> = {
  role: "Reviews it before it is shared.",
  decides: "Accept it, question it or send it back. Nothing is shared until a person has reviewed it.",
  say: "A person reviews it before it is shared.",
  done: "Reviewed by a person. This is where it would be shared with the team.",
  act: "Mark as reviewed",
  ok: "Reviewed",
}

const STAGES = ["The outcome", "The agents", "In action", "Privacy and validation"]

const LOCK = <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
const PERSON = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>
const BACK = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>
const NEXT = <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>

/* ---------- what an agent finds: a few rows of synthetic data ---------- */

export function Rows({ children }: { children: ReactNode }) {
  return <ul className="agx-rows">{children}</ul>
}

// One row: a masked identifier (id) or a plain label (k), what was found, and a short verdict. A row that is set
// aside is shown struck through.
export function Row({ id, k, tag, off, children }: { id?: string; k?: string; tag?: string; off?: boolean; children: ReactNode }) {
  return (
    <li className={off ? "off" : undefined}>
      {id ? <code>{id}</code> : <b>{k}</b>}
      <span>{children}</span>
      {tag ? <em>{tag}</em> : null}
    </li>
  )
}

// The words of a note or a letter, with the ones that carry the finding marked.
export function Quote({ by, children }: { by?: string; children: ReactNode }) {
  return <p className="agx-q">{by ? <small>{by}</small> : null}{children}</p>
}

export function Say({ children }: { children: ReactNode }) {
  return <p className="agx-say">{children}</p>
}

/* ---------- what the outcome is made of. Each piece carries the number of the turn that produces it (at). In a
   run it is faint until that agent has done its part, and lit while that agent is at work ---------- */

// A labelled line.
export function Line({ k, at, ev, evAt, children }: { k: string; at: number; ev?: ReactNode; evAt?: number; children: ReactNode }) {
  return (
    <div className="agx-line">
      <dt>{k}</dt>
      <dd>
        <span data-at={at}>{children}</span>
        {ev ? <small className="agx-ev" data-at={evAt ?? at}>{ev}</small> : null}
      </dd>
    </div>
  )
}

// A bar with its label and its figure. An open bar holds no figure: it says where the real one will come from.
export function Bar({ k, note, n, w, at, low, open }: { k: string; note?: string; n?: string; w?: number; at: number; low?: boolean; open?: string }) {
  if (open) {
    return (
      <div className="agx-b open" data-at={at}>
        <span>{k}{note ? <small>{note}</small> : null}</span>
        <em>{open}</em>
      </div>
    )
  }
  return (
    <div className={low ? "agx-b low" : "agx-b"} data-at={at}>
      <span>{k}{note ? <small>{note}</small> : null}</span>
      <i style={{ width: w + "%" }}></i>
      <b>{n}</b>
    </div>
  )
}

// The mark on the one item that waits for a person. Once the person has settled it, it says what they chose.
export function Rev() {
  return <em className="agx-rev" data-agx-rev="">For review</em>
}

// A line of its own for that item, where the outcome has no row to put the mark on.
export function Held({ at, children }: { at: number; children: ReactNode }) {
  return <p className="agx-rv" data-at={at}><span>{children}</span><Rev /></p>
}

/* ---------- what opens a drawer ---------- */

// The badge in a page's opening: it opens the agents in every scenario of the page, and goes to the first.
export function AgentsBadge({ to }: { to: string }) {
  return <a className="mark agx-go" href={"#" + to} data-agents-all="">Our agents in action<i className="arrows dk"></i></a>
}

// The button in a scenario: it opens that scenario's agents, and closes them again. In a tile it is a line of text.
export function AgentsButton({ drawer, run, tile }: { drawer: string; run?: string; tile?: boolean }) {
  if (tile) {
    return <p className="agx-m"><button type="button" className="agx-tile" data-agents={drawer} data-run={run} aria-expanded="false" aria-controls={drawer}><span>Agents in action</span></button></p>
  }
  return (
    <button type="button" className="step-btn agx-btn" data-agents={drawer} data-run={run} aria-expanded="false" aria-controls={drawer}>
      Our agents in action<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
    </button>
  )
}

/* ---------- the drawer ---------- */

// lone: the drawer is a card of its own, under a row of tiles or under a row of tabs, and not the lower part of a card.
// follow: the drawer shows the run that goes with the selected tab of that row.
export function AgentsDrawer({ id, product, team, agents, runs, lone, follow }: { id: string; product: string; team: Team; agents: Agent[]; runs: Run[]; lone?: boolean; follow?: string }) {
  return (
    <div className={lone ? "agx lone" : "agx"} id={id} data-agbox="" data-follow={follow} tabIndex={-1}>
      <div className="agx-in">
        <div className="agx-pad">
          <button type="button" className="brief-x agx-x" data-agx="close" aria-label="Close the agents"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          <div className="agx-head">
            <p className="agx-k">Our agents in action{team.mark ? <span className="mark">{team.mark}</span> : null}</p>
            <div className="seg agx-stages" role="tablist" aria-label="The outcome, the agents, a run, and privacy and validation">
              {STAGES.map((s, k) => (
                <button type="button" role="tab" key={s} id={id + "-s" + k} aria-controls={id + "-v" + k} aria-selected={k === 0 ? "true" : "false"}><i>{k + 1}</i>{s}</button>
              ))}
            </div>
          </div>
          <div className="agx-stage on" id={id + "-v0"} role="tabpanel" aria-labelledby={id + "-s0"}>
            {runs.map((run, i) => <AgentResult key={run.id} product={product} run={run} on={i === 0} />)}
          </div>
          <div className="agx-stage" id={id + "-v1"} role="tabpanel" aria-labelledby={id + "-s1"}>
            <AgentTeam id={id} product={product} team={team} agents={agents} />
          </div>
          <div className="agx-stage" id={id + "-v2"} role="tabpanel" aria-labelledby={id + "-s2"}>
            {runs.map((run, i) => <AgentRun key={run.id} product={product} agents={agents} run={run} on={i === 0} />)}
          </div>
          <div className="agx-stage" id={id + "-v3"} role="tabpanel" aria-labelledby={id + "-s3"}>
            <AgentProof team={team} />
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- pieces that more than one view uses ---------- */

// The bar of the simulated browser window. Anything under it is synthetic, and the bar says so.
function WinBar({ product, where }: { product: string; where: string }) {
  return (
    <div className="agx-bar">
      <span className="agx-lights" aria-hidden="true"><i></i><i></i><i></i><svg viewBox="0 0 38 16"><path d="M9 3L4 8l5 5M25 3l5 5-5 5"/></svg></span>
      <p className="agx-url">{LOCK}<b>{product}</b><span>{where}</span></p>
      <span className="synth">Simulated preview, synthetic data</span>
    </div>
  )
}

// The outcome, as a draft that waits for a person. In a run its last piece, the person's, carries a turn number.
function Outcome({ run, gate, at }: { run: Run; gate: Gate; at?: number }) {
  return (
    <div className="agx-card">
      <div className="agx-card-h"><b>{run.outcome.title}</b><span className="mark" data-agx-draft="">Draft</span></div>
      {run.outcome.body}
      <div className="agx-gate" data-at={at} data-say={gate.say} data-done={gate.done} data-ok={gate.ok}>
        <p aria-live="polite">{gate.say}</p>
        <button type="button" className="step-btn go" data-agx="ok">{gate.act}</button>
      </div>
    </div>
  )
}

// The item that waits for a person: why the agents were not sure, what they did meanwhile, and the two things a
// person can do. The first keeps the agents' reading, and the second changes it.
function Review({ check }: { check: Check }) {
  return (
    <div className="agx-chk">
      <p className="agx-chk-i"><span>{check.item}</span>{check.level ? <b>{check.level}</b> : null}<Rev /></p>
      <dl>
        <div><dt>Why</dt><dd>{check.why}</dd></div>
        <div><dt>The agents</dt><dd>{check.did}</dd></div>
      </dl>
      <div className="agx-picks" role="group" aria-label="What a person decides">
        {check.can.map((c, k) => (
          <button type="button" key={c.act} data-agx="pick" data-pick={k} data-said={c.said} aria-pressed="false">{c.act}</button>
        ))}
      </div>
      <p className="agx-not">{check.rule}</p>
    </div>
  )
}

function Tools({ list }: { list: Tool[] }) {
  return (
    <dl className="agx-tools">
      {list.map((t) => (
        <div key={t.name}>
          <dt>{t.name}{t.mark ? <span className="mark">{t.mark}</span> : null}</dt>
          <dd>{t.what}</dd>
        </div>
      ))}
    </dl>
  )
}

function Facts({ list }: { list: Fact[] }) {
  return (
    <dl className="agx-defs">
      {list.map((f) => (
        <div key={f.k}>
          <dt>{f.k}{f.mark ? <span className="mark">{f.mark}</span> : null}</dt>
          <dd>{f.v}</dd>
        </div>
      ))}
    </dl>
  )
}

/* ---------- 1. the outcome: the finished result first, with the reason behind one finding and the one item a
   person has to settle ---------- */

function AgentResult({ product, run, on }: { product: string; run: Run; on: boolean }) {
  const gate: Gate = { ...GATE, ...run.gate }

  return (
    <div className={on ? "agx-res on" : "agx-res"} data-agres={run.id}>
      <div className="agx-top">
        <h3>{run.outcome.title}{run.mark ? <span className="mark">{run.mark}</span> : null}</h3>
        <p>{run.outcome.lede}</p>
      </div>

      <div className="agx-win" role="group" aria-label={"Simulated preview on synthetic data. " + run.outcome.title + ", with the reason behind one finding and one item for a person to review."}>
        <WinBar product={product} where={run.where} />
        <div className="agx-rbody">
          <div className="agx-out">
            <Outcome run={run} gate={gate} />
          </div>
          <div className="agx-insp">
            <div className="agx-why">
              <h4>{run.why.title}</h4>
              <dl>
                {run.why.points.map((p) => (
                  <div key={p.k}>
                    <dt>{p.k}</dt>
                    <dd>{p.v}{p.ev ? <small>{p.ev}</small> : null}</dd>
                  </div>
                ))}
              </dl>
              {run.why.not ? <p className="agx-not">{LOCK}{run.why.not}</p> : null}
            </div>
            <div className="agx-sure">
              <h4>One item for a person to review</h4>
              <Review check={run.check} />
            </div>
          </div>
        </div>
      </div>

      <div className="agx-next">
        <p className="fine">Simulated, on synthetic data. Nothing is sent from this page.</p>
        <button type="button" className="step-btn go" data-agx="to" data-stage="1">Next: the agents<i className="arrows dk"></i></button>
      </div>
    </div>
  )
}

/* ---------- 2. the agents: a line of cards to choose from, and under it what the chosen one does, reads, uses
   and is measured by ---------- */

function AgentTeam({ id, product, team, agents }: { id: string; product: string; team: Team; agents: Agent[] }) {
  const n = agents.length

  return (
    <>
      <div className="agx-top">
        <h3>{team.title}</h3>
        <p>{team.lede}</p>
      </div>

      <div className="agx-reg">
        <div className="agx-cast" role="tablist" aria-orientation="vertical" aria-label={"The agents of " + product + ", and the person at the end"}>
          {agents.map((a, k) => (
            <Fragment key={a.name}>
              {a.zone && (k === 0 || agents[k - 1].zone !== a.zone) ? <span className="agx-cast-z" aria-hidden="true">{a.zone}</span> : null}
              <button type="button" role="tab" id={id + "-c" + k} aria-controls={id + "-f" + k} aria-selected={k === 0 ? "true" : "false"}>
                <i>{k + 1}</i>
                <span><b>{a.name}</b><small>{a.role}</small></span>
              </button>
              {team.wall === k ? <span className="agx-wall" aria-hidden="true">{LOCK}Only a tier crosses</span> : null}
            </Fragment>
          ))}
          <button type="button" role="tab" className="who" id={id + "-c" + n} aria-controls={id + "-f" + n} aria-selected="false">
            <i>{PERSON}</i>
            <span><b>A person</b><small>{team.person.role}</small></span>
          </button>
        </div>

        <div className="agx-profs">
          {agents.map((a, k) => (
            <div className={k === 0 ? "agx-prof on" : "agx-prof"} key={a.name} id={id + "-f" + k} role="tabpanel" aria-labelledby={id + "-c" + k}>
              <div className="agx-who">
                <i>{k + 1}</i>
                <p><b>{a.name} agent</b><span>{a.role}</span></p>
                {a.zone ? <span className="agx-who-r"><em className="agx-zone">{a.zone}</em></span> : null}
              </div>
              <div className="agx-facts">
                <div><h4>What it does</h4><ul className="agx-pts">{a.does.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><h4>Tools</h4><Tools list={a.tools} /></div>
                <div><h4>Reads</h4><ul className="agx-src">{a.reads.map((x) => <li key={x}>{x}</li>)}</ul></div>
                <div><h4>KPIs</h4><ul className="agx-pts kpi">{a.kpis.map((x) => <li key={x}>{x}</li>)}</ul></div>
              </div>
              <dl className="agx-ends">
                <div><dt>Limit</dt><dd>{a.limit}</dd></div>
                <div><dt>Hands on</dt><dd>{a.hands}{team.wall === k ? <small>{LOCK}Across the line between the two layers. Only a tier crosses.</small> : null}</dd></div>
              </dl>
            </div>
          ))}
          <div className="agx-prof" id={id + "-f" + n} role="tabpanel" aria-labelledby={id + "-c" + n}>
            <div className="agx-who who">
              <i>{PERSON}</i>
              <p><b>A person</b><span>{team.person.role}</span></p>
            </div>
            <div className="agx-facts">
              <div><h4>What they do</h4><ul className="agx-pts">{team.person.does.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h4>Can</h4><Tools list={team.person.can} /></div>
              <div><h4>Sees</h4><ul className="agx-src">{team.person.sees.map((x) => <li key={x}>{x}</li>)}</ul></div>
              <div><h4>KPIs</h4><ul className="agx-pts kpi">{team.person.kpis.map((x) => <li key={x}>{x}</li>)}</ul></div>
            </div>
            <dl className="agx-ends">
              <div><dt>Limit</dt><dd>{team.person.limit}</dd></div>
            </dl>
          </div>
        </div>

        <div className="agx-reg-f">
          <div className="agx-btns">
            <button type="button" data-agx="who-back">{BACK}<span>Back</span></button>
            <button type="button" data-agx="who-next"><span>Next</span>{NEXT}</button>
          </div>
          <p className="agx-now" data-agx-who="">Agent 1 of {n}: {agents[0].name}</p>
        </div>
      </div>

      <div className="agx-next">
        <p className="fine">The KPIs are measured on your own data in a pilot. No result is quoted here.</p>
        <button type="button" className="step-btn go" data-agx="to" data-stage="2">Next: see them in action<i className="arrows dk"></i></button>
      </div>
    </>
  )
}

/* ---------- 3. in action: one simulated browser window for a run ---------- */

function AgentRun({ product, agents, run, on }: { product: string; agents: Agent[]; run: Run; on: boolean }) {
  const n = run.turns.length
  const gate: Gate = { ...GATE, ...run.gate }
  const name = (k: number) => agents[run.turns[k].agent].name
  // the stops of the run, in order: each agent's turn, a line wherever work is handed across one, and the person.
  // done is how many agents have finished once the run stands at that stop: it decides how much of the outcome shows
  const stops: { kind: "agent" | "wall" | "person"; k: number; done: number; say: string }[] = []
  run.turns.forEach((t, k) => {
    stops.push({ kind: "agent", k, done: k + 1, say: "Agent " + (k + 1) + " of " + n + ": " + name(k) })
    if (t.wall) stops.push({ kind: "wall", k, done: k + 1, say: "At the line: " + t.wall.says.charAt(0).toLowerCase() + t.wall.says.slice(1) })
  })
  stops.push({ kind: "person", k: n, done: n + 1, say: "Waiting for a person" })
  const tab = (i: number) => run.id + "-t" + i
  const panel = (i: number) => run.id + "-p" + i

  return (
    <div className={on ? "agx-run on" : "agx-run"} id={run.id} data-agrun="">
      <div className="agx-top">
        <h3>{run.title}{run.mark ? <span className="mark">{run.mark}</span> : null}</h3>
        <p>{run.lede}</p>
      </div>

      <div className="agx-win" role="group" aria-label={"Simulated preview on synthetic data. " + run.title + ": " + n + " agents work in turn, and a person decides at the end."}>
        <WinBar product={product} where={run.where} />

        <div className="agx-rail" role="tablist" aria-label="The agents, in the order they work, and the person at the end">
          {stops.map((st, i) => (
            <button type="button" role="tab" key={i} className={st.kind === "agent" ? undefined : st.kind === "wall" ? "lock" : "who"} id={tab(i)} aria-controls={panel(i)} aria-selected={i === 0 ? "true" : "false"} data-done={st.done} data-kind={st.kind} data-say={st.say}>
              <i>{st.kind === "agent" ? st.k + 1 : st.kind === "wall" ? LOCK : PERSON}</i>
              <span>{st.kind === "agent" ? name(st.k) : st.kind === "wall" ? run.turns[st.k].wall?.says : "A person"}</span>
            </button>
          ))}
        </div>

        <div className="agx-body">
          <div className="agx-turns">
            {stops.map((st, i) => {
              if (st.kind === "person") {
                return (
                  <div className="agx-turn" key={i} id={panel(i)} role="tabpanel" aria-labelledby={tab(i)}>
                    <div className="agx-who who">
                      <i>{PERSON}</i>
                      <p><b>A person</b><span>{gate.role}</span></p>
                      <span className="agx-who-r"><button type="button" className="agx-about" data-agx="about" data-agent={agents.length}>About this step</button></span>
                    </div>
                    <dl className="agx-steps">
                      <div>
                        <dt>Receives</dt>
                        <dd><small>From {name(n - 1)}</small>{run.turns[n - 1].passes}</dd>
                      </div>
                      <div>
                        <dt>Sees</dt>
                        <dd>{gate.sees}</dd>
                      </div>
                      <div>
                        <dt>Reviews</dt>
                        <dd><Review check={run.check} /></dd>
                      </div>
                      <div className="agx-tx">
                        <dt>Decides</dt>
                        <dd>{gate.decides}</dd>
                      </div>
                    </dl>
                  </div>
                )
              }
              const t = run.turns[st.k]
              const to = st.k === n - 1 ? "a person" : name(st.k + 1)
              if (st.kind === "wall" && t.wall) {
                return (
                  <div className="agx-turn" key={i} id={panel(i)} role="tabpanel" aria-labelledby={tab(i)}>
                    <div className="agx-who lock">
                      <i>{LOCK}</i>
                      <p><b>{t.wall.says}</b><span>A line that work is handed across. This is exactly what passes it.</span></p>
                    </div>
                    <dl className="agx-steps">
                      <div>
                        <dt>Arrives</dt>
                        <dd><small>From {name(st.k)}</small>{t.passes}</dd>
                      </div>
                      <div className="agx-tx">
                        <dt>Crosses</dt>
                        <dd><small>To {to}<i className="arrows"></i></small>{t.wall.crosses}</dd>
                      </div>
                      <div>
                        <dt>Stays behind</dt>
                        <dd>{t.wall.stays}</dd>
                      </div>
                      <div>
                        <dt>Tested</dt>
                        <dd>{t.wall.tested}</dd>
                      </div>
                    </dl>
                  </div>
                )
              }
              const a = agents[t.agent]
              return (
                <div className={i === 0 ? "agx-turn on" : "agx-turn"} key={i} id={panel(i)} role="tabpanel" aria-labelledby={tab(i)}>
                  <div className="agx-who">
                    <i>{st.k + 1}</i>
                    <p><b>{a.name} agent</b><span>{a.role}</span></p>
                    <span className="agx-who-r">
                      {a.zone ? <em className="agx-zone">{a.zone}</em> : null}
                      <button type="button" className="agx-about" data-agx="about" data-agent={t.agent}>About this agent</button>
                    </span>
                  </div>
                  <dl className="agx-steps">
                    <div>
                      <dt>{st.k === 0 ? "Starts from" : "Receives"}</dt>
                      <dd>{st.k === 0 ? run.starts : <><small>From {name(st.k - 1)}</small>{run.turns[st.k - 1].passes}</>}</dd>
                    </div>
                    <div>
                      <dt>Reads</dt>
                      <dd><ul className="agx-src">{t.reads.map((x) => <li key={x}>{x}</li>)}</ul></dd>
                    </div>
                    <div>
                      <dt>Uses</dt>
                      <dd><ul className="agx-src use">{a.tools.map((x) => <li key={x.name} className={x.mark ? "dev" : undefined}>{x.name}{x.mark ? <small>{x.mark}</small> : null}</li>)}</ul></dd>
                    </div>
                    <div>
                      <dt>Finds</dt>
                      <dd><div className="agx-find">{t.finds}</div></dd>
                    </div>
                    <div className="agx-tx">
                      <dt>Hands on</dt>
                      <dd><small>To {to}{t.wall ? ", across the line" : ""}<i className="arrows"></i></small>{t.passes}</dd>
                    </div>
                  </dl>
                </div>
              )
            })}
          </div>

          <div className="agx-out">
            <p className="agx-cap">Outcome</p>
            <Outcome run={run} gate={gate} at={n + 1} />
          </div>
        </div>

        <div className="agx-ctl">
          <div className="agx-prog" aria-hidden="true">{stops.map((_, i) => <i key={i}></i>)}</div>
          <div className="agx-btns">
            <button type="button" data-agx="play" data-state="off"><svg className="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg><svg className="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg><span>Play</span></button>
            <button type="button" data-agx="back">{BACK}<span>Back</span></button>
            <button type="button" data-agx="next"><span>Next</span>{NEXT}</button>
          </div>
          <p className="agx-now" data-agx-now="">{stops[0].say}</p>
          <p className="agx-note">Simulated. Nothing is sent from this page.</p>
        </div>
      </div>

      <div className="agx-next">
        <p className="fine">A simulated preview on synthetic data. It shows how the agents hand work to each other, and is not a recording of a live system.</p>
        <button type="button" className="step-btn" data-agx="to" data-stage="3">Next: privacy and validation<i className="arrows"></i></button>
      </div>
    </div>
  )
}

/* ---------- 4. privacy and validation: what the agents can reach and what leaves, how that is tested, and what
   is measured on real data. Nothing on this card is simulated, and the card says which is which ---------- */

function AgentProof({ team }: { team: Team }) {
  const p = team.proof

  return (
    <>
      <div className="agx-top">
        <h3>Privacy and validation</h3>
        <p>{p.lede}</p>
      </div>

      <div className="agx-proof">
        <div className="agx-priv">
          {p.wall ? (
            <>
              <h4>What crosses, exactly</h4>
              <div className="agx-lanes">
                <div className="agx-lane">
                  <b>{LOCK}{p.wall.from}</b>
                  <span>Stays here</span>
                  <ul className="agx-pts">{p.wall.stays.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div className="agx-lane mid">
                  <b><i className="arrows"></i>Crosses</b>
                  <ul className="agx-pts">{p.wall.crosses.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
                <div className="agx-lane">
                  <b>{PERSON}{p.wall.to}</b>
                  <span>Already here</span>
                  <ul className="agx-pts">{p.wall.holds.map((x) => <li key={x}>{x}</li>)}</ul>
                </div>
              </div>
              <p className="agx-not">{LOCK}{p.wall.back}</p>
            </>
          ) : (
            <>
              <h4>What the agents can reach</h4>
              <Facts list={p.reach ?? []} />
            </>
          )}
          <h4>{p.testsTitle}{p.testsMark ? <span className="mark">{p.testsMark}</span> : null}</h4>
          <Facts list={p.tests} />
          {p.testsNote ? <p className="agx-not">{p.testsNote}</p> : null}
        </div>

        <div className="agx-val">
          <div className="agx-real">
            <h4>Measured on real data<span className="mark ok">Not simulated</span></h4>
            <Facts list={p.real} />
            <p className="agx-not">{p.realNote}</p>
          </div>
          <div className="agx-sim">
            <h4>Simulated in this preview<span className="synth">Synthetic data</span></h4>
            <p>{p.sim}</p>
          </div>
        </div>
      </div>

      <div className="agx-next">
        <p className="fine">Real measures and simulated screens are kept apart on every view.</p>
        <button type="button" className="step-btn" data-agx="to" data-stage="0">Back to the outcome</button>
      </div>
    </>
  )
}
