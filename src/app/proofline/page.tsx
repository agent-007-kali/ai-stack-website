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
    >
      {ok ? 'Pass' : 'Fail'}
    </span>
  );
}

export default function ProoflinePage() {
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '48px 20px 64px', color: C.ink, overflowWrap: 'anywhere' }}>
      <p style={{ color: C.cyan, fontWeight: 700, letterSpacing: 1, textTransform: 'uppercase', fontSize: 13, margin: 0 }}>
        <a href="/" style={{ color: C.cyan, textDecoration: 'none' }}>AI Solutions</a> / Proofline
      </p>
      <h1 style={{ fontSize: 'clamp(30px, 7vw, 44px)', lineHeight: 1.1, margin: '12px 0 0' }}>
        Proofline.
        <br />
        <span style={{ color: C.cyan }}>Proof a delivered file is right.</span>
      </h1>
      <p style={{ color: C.mute, marginTop: 16, lineHeight: 1.6, fontSize: 17 }}>
        You give Proofline a file and a list of checks. In a fraction of a second it tells you what passed, what failed and
        exactly where, and hands you a receipt you can keep.
      </p>
      <p style={{ color: C.mute, fontSize: 14, margin: '4px 0 0' }}>Early version. Tested 3 Dec 2026 on sample data.</p>

      <section style={card}>
        <h2 style={h2}>What it does</h2>
        <p style={p}>
          Upload a CSV, JSON or text file. Choose the checks it must meet. Proofline runs them all and produces a receipt: every
          check marked pass or fail, the evidence for each failure, the time, and the file&apos;s SHA-256 fingerprint.
        </p>
        <p style={{ ...p, color: C.cyan, fontWeight: 600 }}>
          The fingerprint ties the receipt to that exact file. Change one character afterwards and it no longer matches.
        </p>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
          <li>You give it: a file and a list of checks</li>
          <li>It gives back: a pass or fail receipt with evidence</li>
          <li>Takes: milliseconds per file</li>
          <li>Files: CSV, JSON, plain text</li>
        </ul>
      </section>

      <section style={card}>
        <h2 style={h2}>Who it is for</h2>
        <p style={{ ...p, marginBottom: 0 }}>
          Small businesses that pay people or AI agents to produce files: order lists, invoices, reports, cleaned spreadsheets.
          Today most of them either recheck every file by hand or simply trust it.
        </p>
      </section>

      <section style={card}>
        <h2 style={h2}>How a business uses it</h2>
        <ol style={{ margin: '0 0 12px', paddingLeft: 20, lineHeight: 1.6 }}>
          {steps.map((s) => (
            <li key={s} style={{ marginBottom: 6 }}>{s}</li>
          ))}
        </ol>
        <p style={{ ...p, marginBottom: 0, color: C.mute }}>The checks are written once per kind of job and reused for every delivery.</p>
      </section>

      <section style={card}>
        <h2 style={h2}>Why it helps</h2>
        <p style={{ margin: '0 0 4px', fontWeight: 700 }}>Catch errors without redoing the work</p>
        <p style={{ ...p, color: C.mute }}>You do not repeat the job to find out whether it was done right. The checks look for the mistakes that matter.</p>
        <p style={{ margin: '0 0 4px', fontWeight: 700 }}>Settle disputes</p>
        <p style={{ ...p, color: C.mute }}>The receipt says what was checked, what failed and which file it was. &quot;Was it done right?&quot; stops being an argument.</p>
        <p style={{ margin: '0 0 4px', fontWeight: 700 }}>Spend attention only where it is needed</p>
        <p style={{ ...p, color: C.mute, marginBottom: 0 }}>Clean files pass straight through. People look at failures only.</p>
      </section>

      <section style={card}>
        <h2 style={h2}>The proof</h2>
        <p style={p}>
          We tested it on an invented job: 250 cleaned orders in one CSV for a made-up wholesaler. Five mistakes were planted on
          purpose. All data is fictional.
        </p>
        {results.map((r) => (
          <div key={r.n} style={{ display: 'flex', gap: 12, justifyContent: 'space-between', alignItems: 'flex-start', padding: '10px 0', borderTop: `1px solid ${C.line}` }}>
            <div>
              <div style={{ fontWeight: 700 }}>{r.n}. {r.name}</div>
              <div style={{ color: C.mute, fontSize: 15 }}>{r.detail}</div>
            </div>
            <span style={{ flex: 'none', fontWeight: 700, color: r.caught ? C.green : C.amber }}>{r.caught ? 'Caught' : 'Missed'}</span>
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

        <h3 style={{ fontSize: 18, margin: '24px 0 8px' }}>The receipt for the faulty file</h3>
        <div style={{ border: `1px solid ${C.line}`, borderRadius: 10, padding: 16, background: '#091019' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
            <b style={{ color: C.red }}>5 of 9 checks failed</b>
            <span style={{ border: `1px solid ${C.red}`, color: C.red, borderRadius: 999, padding: '2px 12px', fontSize: 13, fontWeight: 700 }}>Failed</span>
          </div>
          <p style={{ color: C.mute, fontSize: 14, margin: '8px 0 2px' }}>250 cleaned orders into one CSV (sample, invented data) &middot; checked 3 Dec 2026</p>
          <p style={{ color: C.mute, fontSize: 13, margin: '0 0 8px', fontFamily: 'ui-monospace, monospace', wordBreak: 'break-all' }}>
            SHA-256 d36f7a3ebe905cb137f0904c14f26f817aebfe93d3f9214485cee77bf31f92dc
          </p>
          {checks.map(([name, detail, ok], i) => (
            <div key={name} style={{ display: 'flex', gap: 12, justifyContent: 'space-between', alignItems: 'flex-start', padding: '9px 0', borderTop: `1px solid ${C.line}` }}>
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
        <h2 style={h2}>What it cannot do yet</h2>
        <div style={{ border: `1px solid ${C.amber}`, borderRadius: 10, padding: '12px 14px', marginBottom: 14 }}>
          <b style={{ color: C.amber }}>A wrong answer can still pass.</b>{' '}
          Proofline checks each column on its own today. The planted wrong total was inside the allowed range, so it passed; only
          a separate cross-check caught it. A cross-field rule such as total equals quantity times price cannot be written yet.
        </div>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.6 }}>
          <li>Checks that need outside data, such as prices matching a catalogue, cannot be run from the file alone. Receipts will gain a &quot;not checked&quot; state so these are listed rather than silently left out.</li>
          <li>Pattern checks test format, not meaning. A date like 2026-99-99 would pass a date pattern.</li>
          <li>The receipt records what one run found. The fingerprint pins the file, not the person who ran the check.</li>
          <li>Writing format patterns for emails and dates currently needs some technical comfort.</li>
        </ul>
      </section>

      <section style={card}>
        <h2 style={h2}>Where it stands</h2>
        <p style={{ ...p, marginBottom: 0 }}>
          This is an early working version, tested on sample data only. There are no customers yet and no price set.
        </p>
      </section>

      <p style={{ color: C.mute, fontSize: 13, marginTop: 28 }}>Test run 3 Dec 2026 on invented data.</p>
    </main>
  );
}
