import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "A Personalised Voice Message from Santa",
  description: "A £5 personalised Santa voice message, delivered on WhatsApp. Orders close at midnight on Christmas Eve.",
  alternates: { canonical: "/santamessage" },
  robots: { index: false, follow: false },
  openGraph: {
    title: "A Personalised Voice Message from Santa",
    description: "£5 · Delivered on WhatsApp within an hour · Tonight and Christmas Eve",
    url: "/santamessage",
    siteName: "Santa Messages",
    type: "website",
  },
  twitter: { card: "summary", title: "A Personalised Voice Message from Santa" },
};

const styles = `
.sm{background:#fff7eb;color:#252d26;min-height:100vh;padding:22px 16px 38px;font:400 16px/1.56 Inter,system-ui,sans-serif}
.sm-wrap{max-width:1000px;margin:auto;display:grid;gap:16px}
.sm-hero,.sm-card{border:1px solid #e9d9c1;border-radius:24px;background:#fffdfa}
.sm-hero{overflow:hidden;display:grid}
.sm-intro{padding:24px 19px 25px}
.sm-mark,.sm-tag{font-weight:800;letter-spacing:.115em;text-transform:uppercase;font-size:.69rem}
.sm-mark{color:#97383b;margin-bottom:12px;display:flex;gap:7px;align-items:center}
.sm-tag{color:#7f383d}
.sm h1,.sm h2{font-family:Georgia,serif;line-height:1.06;color:#183f37;letter-spacing:-.035em;font-weight:700;margin:0}
.sm h1{font-size:clamp(2.25rem,7.5vw,4.1rem);max-width:13ch}
.sm h2{font-size:clamp(1.55rem,4vw,1.95rem);margin:6px 0 10px}
.sm p{margin:0}.sm .sm-lede{margin:13px 0 14px;max-width:40ch}
.sm .sm-note{font-size:.83rem;color:#535e54;margin-top:8px}
.sm-offer{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:0 0 14px}
.sm-price{padding:3px 11px;border-radius:100px;background:#b23240;color:white;font-weight:800}
.sm-orders{font-size:.83rem;font-weight:650;color:#46554b}
.sm-cta{display:inline-flex;justify-content:center;align-items:center;min-height:48px;padding:11px 13px;border-radius:12px;background:#166342;color:white;text-decoration:none;font-weight:750;gap:8px;width:100%;text-align:center}
.sm-cta:hover{background:#104e34}.sm-cta:focus-visible{outline:3px solid #94313d;outline-offset:4px}
.sm-art{background:#102b37;min-width:0}.sm-art svg{display:block;width:100%;height:auto}
.sm-details{display:grid;gap:12px}.sm-card{padding:19px 20px}
.sm-card ol{padding-left:19px;margin:0}.sm-card li+li{margin-top:6px}
.sm-demo{text-align:center}.sm-demo video{display:block;width:100%;max-width:360px;aspect-ratio:9/16;margin:14px auto 0;border-radius:16px;background:#102b37}.sm-demo .sm-note{margin-top:9px}
.sm-payment{text-align:center}.sm-payment .sm-cta{background:#a2323e}.sm-payment .sm-cta:hover{background:#84232e}
.sm-footer{text-align:center;color:#625e53;letter-spacing:.08em;text-transform:uppercase;font-size:.67rem;padding-top:5px;font-weight:700}
@media(min-width:720px){.sm{padding:45px 22px}.sm-hero{grid-template-columns:1.03fr 1fr}.sm-intro{padding:38px 35px}.sm-art svg{height:100%;object-fit:cover}.sm-details{grid-template-columns:1fr 1fr}.sm-card{padding:23px 26px}.sm-cta{width:auto;padding-inline:20px}}
`;

function NorthPole() {
  return (
    <svg viewBox="0 0 460 290" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Illustration of a smiling Santa at the North Pole, with snow, fir trees and a glowing cabin">
      <defs>
        <linearGradient id="sm-sky" x2="0" y2="1"><stop stopColor="#102938"/><stop offset="1" stopColor="#28615e"/></linearGradient>
        <radialGradient id="sm-moon"><stop stopColor="#ffe9b7"/><stop offset=".55" stopColor="#fff0c9" stopOpacity=".32"/><stop offset="1" stopColor="#fff0c9" stopOpacity="0"/></radialGradient>
        <pattern id="sm-snow" width="95" height="82" patternUnits="userSpaceOnUse"><circle cx="14" cy="15" r="1.5" fill="#fff0db"/><circle cx="62" cy="57" r="2" fill="#fff0db" opacity=".65"/><circle cx="87" cy="32" r="1" fill="white"/></pattern>
        <g id="sm-tree"><path fill="#1b4746" d="M0 0l29 45H16l20 29H21l23 30h-88l23-30h-15l20-29h-13z"/><path fill="#e3ede0" d="M0 0l18 28L3 22l-16 4zm-16 51l14-5 21 14-10-13h7l12 17z"/></g>
      </defs>
      <path fill="url(#sm-sky)" d="M0 0h460v290H0z"/>
      <path d="M0 97c104-53 153 11 245-11 82-20 132-72 215-37v38c-88-44-140 15-225 26C134 126 70 66 0 119z" fill="#69c0a8" opacity=".18"/>
      <circle cx="350" cy="68" r="65" fill="url(#sm-moon)"/><circle cx="350" cy="68" r="27" fill="#fff0c9"/>
      <path d="M83 47v16m-8-8h16m176-21v12m-6-6h12m147 34v14m-7-7h14" stroke="#fce4ae" strokeWidth="2" strokeLinecap="round"/>
      <path fill="url(#sm-snow)" d="M0 0h460v216H0z"/>
      <path fill="#abc7c6" d="M0 209l58-61 41 20 45-43 72 70 64-45 35 32 60-52 85 74v86H0z"/>
      <path fill="#e1ebdf" d="M0 210c65-34 134-38 210-13 93 31 170-16 250-8v101H0z"/>
      <use href="#sm-tree" transform="translate(11 128) scale(.89)"/><use href="#sm-tree" transform="translate(72 113) scale(1.14)"/><use href="#sm-tree" transform="translate(424 111) scale(1.08)"/><use href="#sm-tree" transform="translate(450 143) scale(.77)"/>
      <path fill="#fff7e9" d="M0 252c97-33 190-31 259-15 67 16 140-9 201-16v69H0z"/>
      <g transform="translate(332 178)"><path fill="#804a3e" d="M0 18h65v44H0z"/><path fill="#ab5148" d="M48-8h10v28H48z"/><path fill="#f9e9cd" d="M-8 21L32-12l45 33-9 6-36-26L0 27z"/><path fill="#ffc777" d="M11 30h19v17H11zm28 0h15v32H39z"/><path stroke="#804a3e" strokeWidth="2" d="M20 30v17m-9-8h19"/></g>
      <g transform="translate(41 184) rotate(-5)"><path d="M50 8v87" stroke="#fdf0da" strokeWidth="7"/><path d="M50 36v9m0 12v9m0 12v9" stroke="#ad3745" strokeWidth="7"/><rect width="100" height="25" rx="4" fill="#a63240" stroke="#ffe3b5" strokeWidth="2"/><text x="50" y="16" textAnchor="middle" fill="#fff5df" fontFamily="system-ui,sans-serif" fontSize="11" fontWeight="800" letterSpacing="1.2">NORTH POLE</text></g>
      <g transform="translate(155 76)">
        <ellipse cx="78" cy="201" rx="96" ry="11" fill="#b7cbc4" opacity=".5"/>
        <path d="M0 194c3-47 34-71 79-71s76 27 81 71c-40 14-122 16-160 0z" fill="#a82538"/>
        <path d="M67 149h24v55H67z" fill="#fff1d8"/><path d="M4 177c46 12 106 12 152 0l4 15c-48 12-112 12-160 0z" fill="#2d3330"/><rect x="67" y="177" width="25" height="19" rx="4" fill="none" stroke="#ffc572" strokeWidth="4"/>
        <circle cx="27" cy="107" r="12" fill="#db9673"/><circle cx="133" cy="107" r="12" fill="#db9673"/>
        <path d="M24 90c0-30 20-50 56-50s56 22 56 50v23c0 30-27 49-56 49s-56-19-56-49z" fill="#ebb694"/>
        <path d="M26 108c13 20 28 12 44 9 8-3 16-3 22 0 17 5 31 8 44-9-1 39-25 63-56 67-32-4-55-28-54-67z" fill="#fff2d9"/>
        <path d="M66 129q14 17 28 0" fill="#7c3740"/><path d="M55 121q16-17 25-7 10-10 26 7-16 7-26 1-10 6-25-1z" fill="#fff8e9"/>
        <ellipse cx="80" cy="111" rx="11" ry="7" fill="#d98974"/><circle cx="53" cy="104" r="7" fill="#d98577" opacity=".58"/><circle cx="107" cy="104" r="7" fill="#d98577" opacity=".58"/>
        <path d="M52 96q6-8 13 0m30 0q7-8 13 0" fill="none" stroke="#49312d" strokeWidth="3" strokeLinecap="round"/>
        <path d="M24 70c0-30 25-51 57-52 24-1 60-14 73 15 7 14 0 28-9 34-1-17-13-16-18-9l-5 15z" fill="#bd3545"/>
        <path d="M28 74q52-15 104 0" fill="none" stroke="#fff4df" strokeWidth="20" strokeLinecap="round"/><circle cx="146" cy="65" r="12" fill="#fff4df"/>
      </g>
    </svg>
  );
}

export default function SantaPage() {
  const inSeason = Date.now() < Date.parse("2026-12-25T00:00:00Z");
  const channel = process.env.SANTA_WHATSAPP_LINK;
  const match = channel?.match(/^https:\/\/wa\.me\/(44)(\d{4})(\d{6})\?text=Santa\+message\+order$/);
  const orderable = inSeason && match;
  return (
    <main className="sm">
      <style>{styles}</style>
      <div className="sm-wrap">
        <section className="sm-hero" aria-labelledby="santa-heading">
          <div className="sm-intro">
            <div className="sm-mark"><span aria-hidden="true">✦</span> Santa Messages</div>
            <h1 id="santa-heading">A personalised voice message from Santa</h1>
            <p className="sm-lede">A little North Pole magic, made just for your child.</p>
            {orderable ? <>
              <div className="sm-offer"><span className="sm-price">£5</span><span className="sm-orders">Ends Christmas Eve at midnight · Within the hour</span></div>
              <a className="sm-cta" href={channel} target="_blank" rel="noopener noreferrer"><span aria-hidden="true">✉</span> Order on WhatsApp</a>
              <p className="sm-note">+{match[1]} {match[2]} {match[3]}</p>
            </> : <p className="sm-orders">{inSeason ? "Orders are currently unavailable." : "Christmas Eve orders are now closed."}</p>}
          </div>
          <div className="sm-art"><NorthPole /></div>
        </section>
        <div className="sm-details">
          <section className="sm-card"><div className="sm-tag">From the North Pole</div><h2>What Santa says</h2><p>Santa says your child’s name, mentions what they love or something they’ve been brilliant at this year, and gives them a gentle reminder to get to bed early.</p></section>
          {orderable && <section className="sm-card"><div className="sm-tag">£5 per message</div><h2>How to order</h2><ol><li>Send your child’s first name and one or two details on WhatsApp.</li><li>After ordering, pay £5 by bank transfer or online below.</li><li>Get your voice message on WhatsApp within the hour.</li></ol></section>}
        </div>
        {inSeason && <section className="sm-card sm-demo" aria-labelledby="santa-demo-heading">
          <div className="sm-tag">From the North Pole</div>
          <h2 id="santa-demo-heading">Hear a sample from Santa</h2>
          <video controls playsInline preload="none" width="360" height="640" poster="/santamessage/media/poster.jpg" aria-label="Illustrated Santa voice message demo">
            <source src="/santamessage/media/demo.mp4" type="video/mp4" />
          </video>
          <p className="sm-note">AI-generated Santa voice sample.</p>
        </section>}
        {orderable && <div className="sm-payment">
          <a className="sm-cta" href="https://buy.stripe.com/cNibJ1ekI1Qn6YV1cl4Rq01">Pay £5 online</a>
        </div>}
        <div className="sm-footer">Santa Messages · 23–24 December 2026</div>
      </div>
    </main>
  );
}
