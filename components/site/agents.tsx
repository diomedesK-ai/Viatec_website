import { Fragment } from "react"
import type { ReactNode } from "react"

// Our agents in action. A drawer opens inside a scenario and holds one simulated browser window for each run:
// a line of agents, what each one reads, finds and hands on, and the outcome they build, which always stops at a person.
// Everything in it is synthetic, and every window says so.
// Markup only, like the pages: the styles are in app/(site)/site.css and the behaviour is in lib/care-init.js.

export type Agent = {
  name: string // "Cohort signal": the word "agent" is added where a sentence needs it
  role: string // what it does, in one line
  zone?: string // Patient Find only: the layer it works in
}

export type Turn = {
  agent: number // which of the product's agents takes this turn
  reads: string[] // the sources it opens
  finds: ReactNode // what it finds there
  passes: string // what it hands to the next in line
  wall?: string // a line drawn after this agent, naming the one thing that may cross it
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

export type Run = {
  id: string
  where: string // shown in the address field, after the product's name
  title: string
  lede: string
  starts: string // what sets the run off
  turns: Turn[]
  outcome: { title: string; body: ReactNode }
  gate?: Partial<Gate>
  mark?: "Preview" | "In development"
}

// Nothing leaves a run on its own: the last one in every line is a person. Most outcomes wait for an approval.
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
  done: "Reviewed by a person. In the product, this is where it can be saved for the team.",
  act: "Mark as reviewed",
  ok: "Reviewed",
}

const LOCK = <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>
const PERSON = <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>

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

/* ---------- what the outcome is made of. Each piece carries the number of the turn that produces it (at), and is
   shown once that agent has done its part ---------- */

// A labelled line. The label is there from the start, so the outcome reads as a form that fills in.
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

// A bar with its label and its figure.
export function Bar({ k, note, n, w, at, low }: { k: string; note?: string; n?: string; w: number; at: number; low?: boolean }) {
  return (
    <div className={low ? "agx-b low" : "agx-b"} data-at={at}>
      <span>{k}{note ? <small>{note}</small> : null}</span>
      <i style={{ width: w + "%" }}></i>
      <b>{n}</b>
    </div>
  )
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

/* ---------- the drawer, and the window inside it ---------- */

// lone: the drawer is a card of its own, under a row of tiles or under a row of tabs, and not the lower part of a card.
// follow: the drawer shows the run that goes with the selected tab of that row.
export function AgentsDrawer({ id, product, agents, runs, lone, follow }: { id: string; product: string; agents: Agent[]; runs: Run[]; lone?: boolean; follow?: string }) {
  return (
    <div className={lone ? "agx lone" : "agx"} id={id} data-agbox="" data-follow={follow} tabIndex={-1}>
      <div className="agx-in">
        <div className="agx-pad">
          <button type="button" className="brief-x agx-x" data-agx="close" aria-label="Close the agents"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
          {runs.map((run, i) => <AgentRun key={run.id} product={product} agents={agents} run={run} on={i === 0} />)}
        </div>
      </div>
    </div>
  )
}

function AgentRun({ product, agents, run, on }: { product: string; agents: Agent[]; run: Run; on: boolean }) {
  const n = run.turns.length
  const gate: Gate = { ...GATE, ...run.gate }
  const name = (k: number) => agents[run.turns[k].agent].name

  return (
    <div className={on ? "agx-run on" : "agx-run"} id={run.id} data-agrun="">
      <div className="agx-top">
        <p className="agx-k">Our agents in action{run.mark ? <span className="mark">{run.mark}</span> : null}</p>
        <h3>{run.title}</h3>
        <p>{run.lede}</p>
      </div>

      <div className="agx-win" role="group" aria-label={"Simulated preview on synthetic data. " + run.title + ": " + n + " agents work in turn, and a person decides at the end."}>
        <div className="agx-bar">
          <span className="agx-lights" aria-hidden="true"><i></i><i></i><i></i><svg viewBox="0 0 38 16"><path d="M9 3L4 8l5 5M25 3l5 5-5 5"/></svg></span>
          <p className="agx-url">{LOCK}<b>{product}</b><span>{run.where}</span></p>
          <span className="synth">Simulated preview, synthetic data</span>
        </div>

        <div className="agx-body">
          <div className="agx-side">
            <p className="agx-cap">Agents</p>
            <div className="agx-rail" role="tablist" aria-orientation="vertical" aria-label="The agents, in the order they work, and the person at the end">
              {run.turns.map((t, k) => (
                <Fragment key={k}>
                  <button type="button" role="tab" id={run.id + "-t" + k} aria-controls={run.id + "-p" + k} aria-selected={k === 0 ? "true" : "false"}><i>{k + 1}</i><span>{name(k)}</span></button>
                  {t.wall ? <span className="agx-wall">{LOCK}{t.wall}</span> : null}
                </Fragment>
              ))}
              <button type="button" role="tab" className="who" id={run.id + "-t" + n} aria-controls={run.id + "-p" + n} aria-selected="false"><i>{PERSON}</i><span>A person</span></button>
            </div>
          </div>

          <div className="agx-turns">
            {run.turns.map((t, k) => {
              const a = agents[t.agent]
              return (
                <div className={k === 0 ? "agx-turn on" : "agx-turn"} key={k} id={run.id + "-p" + k} role="tabpanel" aria-labelledby={run.id + "-t" + k}>
                  <div className="agx-who">
                    <i>{k + 1}</i>
                    <p><b>{a.name} agent</b><span>{a.role}</span></p>
                    {a.zone ? <em className="agx-zone">{a.zone}</em> : null}
                  </div>
                  <dl className="agx-steps">
                    <div>
                      <dt>{k === 0 ? "Starts from" : "Receives"}</dt>
                      <dd>{k === 0 ? run.starts : <><small>From {name(k - 1)}</small>{run.turns[k - 1].passes}</>}</dd>
                    </div>
                    <div>
                      <dt>Reads</dt>
                      <dd><ul className="agx-src">{t.reads.map((s) => <li key={s}>{s}</li>)}</ul></dd>
                    </div>
                    <div>
                      <dt>Finds</dt>
                      <dd><div className="agx-find">{t.finds}</div></dd>
                    </div>
                    <div className="agx-tx">
                      <dt>Hands on</dt>
                      <dd><small>To {k === n - 1 ? "a person" : name(k + 1)}<i className="arrows"></i></small>{t.passes}</dd>
                    </div>
                  </dl>
                </div>
              )
            })}
            <div className="agx-turn" id={run.id + "-p" + n} role="tabpanel" aria-labelledby={run.id + "-t" + n}>
              <div className="agx-who who">
                <i>{PERSON}</i>
                <p><b>A person</b><span>{gate.role}</span></p>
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
                <div className="agx-tx">
                  <dt>Decides</dt>
                  <dd>{gate.decides}</dd>
                </div>
              </dl>
            </div>
          </div>

          <div className="agx-out">
            <p className="agx-cap">Outcome</p>
            <div className="agx-card">
              <div className="agx-card-h"><b>{run.outcome.title}</b><span className="mark">Draft</span></div>
              {run.outcome.body}
              <div className="agx-gate" data-at={n + 1} data-say={gate.say} data-done={gate.done} data-ok={gate.ok}>
                <p aria-live="polite">{gate.say}</p>
                <button type="button" className="step-btn go" data-agx="ok">{gate.act}</button>
              </div>
            </div>
          </div>
        </div>

        <div className="agx-ctl">
          <div className="agx-prog" aria-hidden="true">{run.turns.map((_, k) => <i key={k}></i>)}<i></i></div>
          <div className="agx-btns">
            <button type="button" data-agx="play" data-state="off"><svg className="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10-6.5z"/></svg><svg className="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg><span>Play</span></button>
            <button type="button" data-agx="back" aria-label="Previous agent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
            <button type="button" data-agx="next" aria-label="Next agent"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>
          </div>
          <p className="agx-now" data-agx-now="">Agent 1 of {n}: {name(0)}</p>
          <p className="agx-note">Simulated. Nothing is sent from this page.</p>
        </div>
      </div>

      <p className="fine agx-fine">A simulated preview on synthetic data. It shows how the agents hand work to each other, and is not a recording of a live system.</p>
    </div>
  )
}
