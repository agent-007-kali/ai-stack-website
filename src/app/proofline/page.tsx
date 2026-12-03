import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Proofline | Proof a delivered file is right | AI Solutions',
  description:
    'Give Proofline a file and a list of checks. In a fraction of a second it shows what passed, what failed and where, and issues a receipt with the file fingerprint.',
};

const steps = [
  'Write down what "finished" means for a job: the columns, the row count, which values must be unique, which can never be empty, what a valid date or price looks like.',
  'Someone, or an AI agent, delivers the file.',
  'Drop the file into Proofline. It runs every check in a fraction of a second.',
  'You get a receipt: each check marked pass or fail, with the exact rows that failed.',
  'Only the failures go to a person. Everything else is already settled.',
];

const results = [
  { n: 1, name: 'Duplicate order number', detail: 'ORD-0121 appears twice (rows 121 and 122).', caught: true },
  { n: 2, name: 'Empty email', detail: 'Row 57 has no email, so it also fails the email format check.', caught: true },
  { n: 3, name: 'Impossible date', detail: 'Row 88 says 31/11/2026: wrong format and not a real date.', caught: true },
  { n: 4, name: 'Absurd quantity', detail: 'Row 150 orders 999 units; the rule is 1 to 20.', caught: true },
  { n: 5, name: 'Wrong total', detail: 'Row 200 total is off by £10 but still inside the allowed range.', caught: false },
];

const checks: [string, string, boolean][] = [
  ['CSV has the columns: order_id, customer, email, order_date, qty, unit_price_gbp, total_gbp', 'All 7 columns are present.', true],
  ['CSV has exactly 250 data rows (header not counted)', 'Found 250 data rows.', true],
  ['Every value in "order_id" is unique', '1 duplicate value: "ORD-0121" x2.', false],
  ['No empty cells in "email"', '1 empty cell, first in data row 57.', false],
  ['Every value in "email" matches an email pattern', '1 value does not match: "".', false],
  ['Every value in "order_date" matches YYYY-MM-DD', '1 value does not match: "31/11/2026" (row 88).', false],
  ['"qty" is a number between 1 and 20', '1 value out of range: 999 (row 150).', false],
  ['"unit_price_gbp" is a number between 0.5 and 500', 'All 250 values are in range.', true],
  ['"total_gbp" is a number between 0.5 and 10000', 'All 250 values are in range.', true],
];

const C = {
  bg: '#07121b',
  card: '#0c1722',
  line: '#1d3a4d',
  ink: '#e8f1f5',
  mute: '#9bb',
  cyan: '#38d6e6',
  red: '#ff8a8a',
  green: '#6ee7a8',
  amber: '#f5c451',
};

const card = { border: `1px solid ${C.line}`, borderRadius: 12, padding: '22px 22px 26px', background: C.card, marginTop: 20 } as const;
const h2 = { fontSize: 22, lineHeight: 1.2, margin: '0 0 12px' } as const;
const p = { margin: '0 0 12px', lineHeight: 1.6 } as const;

function Pill({ ok }: { ok: boolean }) {
  return (
    <span
      style={{
        flex: 'none',
        border: `1px solid ${ok ? C.green : C.red}`,
        color: ok ? C.green : C.red,
        borderRadius: 999,
        padding: '2px 12px',
        fontSize: 13,
        fontWeight: 700,
      }}

export const metadata: Metadata = {
  title: 'Proofline | Proof a delivered file is right | AI Solutions',
  description:
    'Give Proofline a file and a list of checks. In a fraction of a second it shows what passed, what failed and where, and issues a receipt with the file fingerprint.',
};

const steps = [
  'Write down what "finished" means for a job: the columns, the row count, which values must be unique, which can never be empty, what a valid date or price looks like.',
  'Someone, or an AI agent, delivers the file.',
  'Drop the file into Proofline. It runs every check in a fraction of a second.',
  'You get a receipt: each check marked pass or fail, with the exact rows that failed.',
  'Only the failures go to a person. Everything else is already settled.',
];

const results = [
  { n: 1, name: 'Duplicate order number', detail: 'ORD-0121 appears twice (rows 121 and 122).', caught: true },
  { n: 2, name: 'Empty email', detail: 'Row 57 has no email, so it also fails the email format check.', caught: true },
  { n: 3, name: 'Impossible date', detail: 'Row 88 says 31/11/2026: wrong format and not a real date.', caught: true },
  { n: 4, name: 'Absurd quantity', detail: 'Row 150 orders 999 units; the rule is 1 to 20.', caught: true },
  { n: 5, name: 'Wrong total', detail: 'Row 200 total is off by £10 but still inside the allowed range.', caught: false },
];

const checks: [string, string, boolean][] = [
  ['CSV has the columns: order_id, customer, email, order_date, qty, unit_price_gbp, total_gbp', 'All 7 columns are present.', true],
  ['CSV has exactly 250 data rows (header not counted)', 'Found 250 data rows.', true],
  ['Every value in "order_id" is unique', '1 duplicate value: "ORD-0121" x2.', false],
  ['No empty cells in "email"', '1 empty cell, first in data row 57.', false],
  ['Every value in "email" matches an email pattern', '1 value does not match: "".', false],
  ['Every value in "order_date" matches YYYY-MM-DD', '1 value does not match: "31/11/2026" (row 88).', false],
  ['"qty" is a number between 1 and 20', '1 value out of range: 999 (row 150).', false],
  ['"unit_price_gbp" is a number between 0.5 and 500', 'All 250 values are in range.', true],
  ['"total_gbp" is a number between 0.5 and 10000', 'All 250 values are in range.', true],
];

const stats: [string, string][] = [
  ['4 of 5', 'planted mistakes caught'],
  ['9 of 9', 'checks passed on the clean file'],
  ['5 to 11 ms', 'per file'],
];

const C = {
  bg: '#07121b',
  card: '#0b1620',
  raise: '#0f1d29',
  line: '#1b3344',
  ink: '#e8f1f5',
  mute: '#93a9b4',
  cyan: '#38d6e6',
  red: '#ff8a8a',
  green: '#6ee7a8',
  amber: '#f5c451',
};

const mono = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const card = { border: `1px solid ${C.line}`, borderRadius: 14, padding: '28px 28px 30px', background: C.card, marginTop: 24 } as const;
const label = { color: C.cyan, fontWeight: 700, letterSpacing: 1.4, textTransform: 'uppercase', fontSize: 12, margin: '0 0 10px' } as const;
const h2 = { fontSize: 24, lineHeight: 1.2, margin: '0 0 14px', fontWeight: 700, letterSpacing: -0.3 } as const;
const p = { margin: '0 0 12px', lineHeight: 1.65 } as const;

function Pill({ ok }: { ok: boolean }) {
  return (
    <span
      style={{
        flex: 'none',
        border: `1px solid ${ok ? C.green : C.red}`,
        color: ok ? C.green : C.red,
        background: ok ? 'rgba(110,231,168,0.08)' : 'rgba(255,138,138,0.08)',
        borderRadius: 6,
        padding: '2px 10px',
        fontSize: 12,
        fontWeight: 700,
        letterSpacing: 0.6,
        textTransform: 'uppercase',
      }}
    >
      {ok ? 'Pass' : 'Fail'}
    </span>
  );
}

export default function ProoflinePage() {
  return (
    <div style={{ background: C.bg, minHeight: '100vh', color: C.ink }}>
      <main style={{ maxWidth: 880, margin: '0 auto', padding: '56px 20px 72px', overflowWrap: 'anywhere' }}>
        <p style={{ color: C.mute, fontSize: 14, margin: 0 }}>
          <a href="/" style={{ color: C.cyan, textDecoration: 'none', fontWeight: 600 }}>AI Solutions</a> / Proofline
        </p>

        <header style={{ padding: '44px 0 36px', borderBottom: `1px solid ${C.line}` }}>
          <p style={label}>Proofline</p>
          <h1 style={{ fontSize: 'clamp(32px, 6vw, 52px)', lineHeight: 1.08, margin: 0, letterSpacing: -1, fontWeight: 800 }}>
            Proof a delivered file is right.
          </h1>
          <p style={{ color: C.mute, marginTop: 20, lineHeight: 1.65, fontSize: 18, maxWidth: 640 }}>
            You give Proofline a file and a list of checks. In a fraction of a second it tells you what passed, what failed and
            exactly where, and hands you a receipt you can keep.
          </p>
          <p style={{ display: 'inline-block', color: C.amber, border: `1px solid ${C.amber}`, borderRadius: 6, fontSize: 12, fontWeight: 700, letterSpacing: 0.8, textTransform: 'uppercase', padding: '3px 10px', margin: '8px 0 0' }}>
            Early version, tested on sample data
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 32 }}>
            {stats.map(([big, small]) => (
              <div key={big} style={{ flex: '1 1 200px', border: `1px solid ${C.line}`, borderRadius: 12, background: C.raise, padding: '16px 18px' }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: C.cyan, letterSpacing: -0.5 }}>{big}</div>
                <div style={{ color: C.mute, fontSize: 14, marginTop: 2 }}>{small}</div>
              </div>
            ))}
          </div>
          <p style={{ color: C.mute, fontSize: 13, margin: '10px 0 0' }}>From a test on an invented job. Details under &quot;The proof&quot;.</p>
        </header>

        <section style={card}>
          <p style={label}>Overview</p>
          <h2 style={h2}>What it does</h2>
          <p style={p}>
            Upload a CSV, JSON or text file. Choose the checks it must meet. Proofline runs them all and produces a receipt: every
            check marked pass or fail, the evidence for each failure, the time, and the file&apos;s SHA-256 fingerprint.
          </p>
          <p style={{ ...p, color: C.cyan, fontWeight: 600 }}>
            The fingerprint ties the receipt to that exact file. Change one character afterwards and it no longer matches.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
            {[
              ['You give it', 'A file and a list of checks'],
              ['It gives back', 'A pass or fail receipt with evidence'],
              ['Takes', 'Milliseconds per file'],
              ['Files', 'CSV, JSON, plain text'],
            ].map(([k, v]) => (
              <div key={k} style={{ flex: '1 1 180px', borderTop: `2px solid ${C.cyan}`, paddingTop: 10 }}>
                <div style={{ color: C.mute, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1 }}>{k}</div>
                <div style={{ marginTop: 4, fontWeight: 600 }}>{v}</div>
              </div>
            ))}
          </div>
        </section>

        <section style={card}>
          <p style={label}>Audience</p>
          <h2 style={h2}>Who it is for</h2>
          <p style={{ ...p, marginBottom: 0 }}>
            Small businesses that pay people or AI agents to produce files: order lists, invoices, reports, cleaned spreadsheets.
            Today most of them either recheck every file by hand or simply trust it.
          </p>
        </section>

        <section style={card}>
          <p style={label}>Process</p>
          <h2 style={h2}>How a business uses it</h2>
          <ol style={{ margin: '0 0 14px', padding: 0, listStyle: 'none' }}>
            {steps.map((s, i) => (
              <li key={s} style={{ display: 'flex', gap: 14, padding: '12px 0', borderTop: i ? `1px solid ${C.line}` : 'none', lineHeight: 1.6 }}>
                <span style={{ flex: 'none', width: 28, height: 28, borderRadius: 999, border: `1px solid ${C.cyan}`, color: C.cyan, fontWeight: 700, fontSize: 13, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{i + 1}</span>
                <span>{s}</span>
              </li>
            ))}
          </ol>
          <p style={{ ...p, marginBottom: 0, color: C.mute }}>The checks are written once per kind of job and reused for every delivery.</p>
        </section>

        <section style={card}>
          <p style={label}>Benefits</p>
          <h2 style={h2}>Why it helps</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
            {[
              ['Catch errors without redoing the work', 'You do not repeat the job to find out whether it was done right. The checks look for the mistakes that matter.'],
              ['Settle disputes', 'The receipt says what was checked, what failed and which file it was. "Was it done right?" stops being an argument.'],
              ['Spend attention only where it is needed', 'Clean files pass straight through. People look at failures only.'],
            ].map(([t, d]) => (
              <div key={t} style={{ flex: '1 1 220px' }}>
                <p style={{ margin: '0 0 6px', fontWeight: 700 }}>{t}</p>
                <p style={{ margin: 0, color: C.mute, lineHeight: 1.6, fontSize: 15 }}>{d}</p>
              </div>
            ))}
          </div>
        </section>

        <section style={card}>
          <p style={label}>Evidence</p>
          <h2 style={h2}>The proof</h2>
          <p style={p}>
            We tested it on an invented job: 250 cleaned orders in one CSV for a made-up wholesaler. Five mistakes were planted on
            purpose. All data is fictional.
          </p>
          {results.map((r) => (
            <div key={r.n} style={{ display: 'flex', gap: 12, justifyContent: 'space-between', alignItems: 'flex-start', padding: '12px 0', borderTop: `1px solid ${C.line}` }}>
              <div>
                <div style={{ fontWeight: 700 }}>{r.n}. {r.name}</div>
                <div style={{ color: C.mute, fontSize: 15 }}>{r.detail}</div>
              </div>
              <span style={{ flex: 'none', fontWeight: 700, fontSize: 13, color: r.caught ? C.green : C.amber }}>{r.caught ? 'Caught' : 'Missed'}</span>
            </div>
          ))}
          <ul style={{ margin: '16px 0 0', paddingLeft: 20, lineHeight: 1.7 }}>
            <li><b>Planted mistakes caught:</b> 4 of 5</li>
            <li><b>Clean control file:</b> all 9 checks passed, no false alarms</li>
            <li><b>Repeatability:</b> three independent runs agreed exactly</li>
            <li><b>Proofline time:</b> about 5 to 11 ms per file</li>
            <li><b>By hand (estimate):</b> 20 to 35 minutes, not clocked</li>
          </ul>
          <p style={{ color: C.mute, fontSize: 14, marginTop: 10 }}>
            The manual time is our estimate for checking 250 rows by hand with spreadsheet filters. We did not time a person.
          </p>

          <h3 style={{ fontSize: 18, margin: '28px 0 10px' }}>The receipt for the faulty file</h3>
          <div style={{ border: `1px solid ${C.line}`, borderRadius: 10, padding: 18, background: '#060e15' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <b style={{ color: C.red, fontSize: 17 }}>5 of 9 checks failed</b>
              <Pill ok={false} />
            </div>
            <p style={{ color: C.mute, fontSize: 14, margin: '8px 0 2px' }}>250 cleaned orders into one CSV (sample, invented data)</p>
            <p style={{ color: C.mute, fontSize: 12.5, margin: '0 0 10px', fontFamily: mono, wordBreak: 'break-all' }}>
              SHA-256 d36f7a3ebe905cb137f0904c14f26f817aebfe93d3f9214485cee77bf31f92dc
            </p>
            {checks.map(([name, detail, ok], i) => (
              <div key={name} style={{ display: 'flex', gap: 12, justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderTop: `1px solid ${C.line}` }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: 15 }}>{i + 1}. {name}</div>
                  <div style={{ color: C.mute, fontSize: 14 }}>{detail}</div>
                </div>
                <Pill ok={ok} />
              </div>
            ))}
          </div>
        </section>

        <section style={card}>
          <p style={label}>Limits</p>
          <h2 style={h2}>What it cannot do yet</h2>
          <div style={{ border: `1px solid ${C.amber}`, borderRadius: 10, padding: '14px 16px', marginBottom: 16, background: 'rgba(245,196,81,0.06)', lineHeight: 1.6 }}>
            <b style={{ color: C.amber }}>A wrong answer can still pass.</b>{' '}
            Proofline checks each column on its own today. The planted wrong total was inside the allowed range, so it passed; only
            a separate cross-check caught it. A cross-field rule such as total equals quantity times price cannot be written yet.
          </div>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.65 }}>
            <li>Checks that need outside data, such as prices matching a catalogue, cannot be run from the file alone. Receipts will gain a &quot;not checked&quot; state so these are listed rather than silently left out.</li>
            <li>Pattern checks test format, not meaning. A date like 2026-99-99 would pass a date pattern.</li>
            <li>The receipt records what one run found. The fingerprint pins the file, not the person who ran the check.</li>
            <li>Writing format patterns for emails and dates currently needs some technical comfort.</li>
          </ul>
        </section>

        <section style={card}>
          <p style={label}>Status</p>
          <h2 style={h2}>Where it stands</h2>
          <p style={{ ...p, marginBottom: 0 }}>
            This is an early working version, tested on sample data only. There are no customers yet and no price set.
          </p>
        </section>
      </main>
    </div>
  );
}
