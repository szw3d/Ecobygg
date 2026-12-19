import Link from 'next/link';
import { ArrowRight, Check, ChevronRight, CircleHelp } from 'lucide-react';

const benefits = [
  { number: '01', title: 'Material med sammanhang', text: 'Registrera material och mängder, kopplade till rätt projekt.' },
  { number: '02', title: 'Ge resurser ett nytt liv', text: 'Dokumentera återbruk, skick och avfallets destination.' },
  { number: '03', title: 'Se vad siffrorna bygger på', text: 'Följ uppskattad klimatpåverkan, datakällor och saknade uppgifter.' },
];

const plans = [
  { title: 'Start', audience: 'För mindre projektteam', detail: 'Materialregister och projektyta' },
  { title: 'Team', audience: 'För fler projekt, tillsammans', detail: 'Återbruk, rapporter och teamarbete', featured: true },
  { title: 'Företag', audience: 'För hela organisationen', detail: 'Anpassat upplägg och introduktion' },
];

function DashboardPreview() {
  return <div className="landing-dashboard" aria-label="EcoByggs projektöversikt">
    <aside className="preview-sidebar"><div className="preview-brand"><span className="preview-logo-mark"/>EcoBygg</div><small>NORDBYGG AB<br/>Arbetsyta / Företag</small><span className="preview-nav active">▦ &nbsp; Översikt</span><span className="preview-nav">▤ &nbsp; Projekt</span><span className="preview-nav">◇ &nbsp; Material</span><span className="preview-nav">♻ &nbsp; Återbruk & avfall</span><span className="preview-nav">♧ &nbsp; Klimatpåverkan</span><span className="preview-nav">▧ &nbsp; Rapporter</span><div className="preview-user"><i>AL</i> Anders Lindberg</div></aside>
    <div className="preview-content"><div className="preview-topbar"><span>Arbetsyta&nbsp; / &nbsp;Översikt</span><span>⌕ &nbsp; Sök projekt, material... &nbsp;&nbsp; ♧ &nbsp; ◉</span></div><div className="preview-heading"><div><b>God morgon, Anders</b><small>Här är en översikt över dina byggprojekt.</small></div><button>＋ Skapa projekt</button></div><div className="preview-stats"><div><small>Aktiva projekt</small><b>12</b><em>Projekt i arbetsytan</em></div><div><small>Materialposter</small><b>246</b><em>Registrerade poster</em></div><div><small>Registrerat återbruk</small><b>8,4 t</b><em>Dokumenterat återbruk</em></div><div><small>Uppskattade utsläpp</small><b>24,8 t</b><em>Beräknade värden</em></div></div><div className="preview-charts"><section><b>Materialöversikt</b><small>Registrerade mängder per kategori</small>{[['Betong','82%'],['Trä','55%'],['Stål','39%'],['Isolering','22%'],['Övrigt','14%']].map(([label, width]) => <div className="preview-bar-row" key={label}><span>{label}</span><i><em style={{ width }}/></i></div>)}</section><section><b>Materialfördelning</b><small>Andel registrerade poster</small><div className="preview-donut"><span>246<small>poster</small></span></div></section></div><div className="preview-projects"><b>Senaste projekt</b><div><span>Kontorsrenovering</span><span>Stockholm</span><span>Pågående</span><span>45 poster</span></div><div><span>Kvarteret Björken</span><span>Uppsala</span><span>Pågående</span><span>68 poster</span></div><div><span>Förskolan Eken</span><span>Västerås</span><span>Planerat</span><span>12 poster</span></div></div></div>
  </div>;
}

export default function Home() {
  return <main className="reference-landing">
    <header className="reference-header"><Link className="reference-brand" href="/" aria-label="EcoBygg startsida"><span className="reference-logo"/>EcoBygg</Link><nav aria-label="Huvudnavigation"><Link href="/features">Funktioner</Link><Link href="/priser">Priser</Link><Link href="/kontakt">Kontakt</Link></nav><div className="reference-header-actions"><Link href="/login">Logga in</Link><Link href="/kontakt" className="reference-button">Kontakta oss</Link></div></header>

    <section className="reference-hero"><div className="reference-hero-copy"><div className="reference-hero-content"><span className="reference-eyebrow">Bygg för nästa generation</span><h1>Bygg smartare.<br/>Ta vara på mer.</h1><p>Få överblick över material, återbruk och miljödokumentation. Från första leverans till färdigt byggprojekt.</p><div className="reference-hero-actions"><Link href="/kontakt" className="reference-button">Kontakta oss <ArrowRight size={16}/></Link><a className="reference-secondary-button" href="#funktioner">Upptäck EcoBygg</a></div><small>Utvecklat för svenska byggprojekt.</small></div><div className="reference-hero-image" role="img" aria-label="Modernt svenskt trähus i grönskande omgivning"><div className="reference-image-note"><b>Mindre spill. Mer möjligheter.</b><span>Bygg med kunskap om det du använder.</span></div></div></div></section>

    <section className="reference-features" id="funktioner"><div className="reference-section-heading"><div><span className="reference-eyebrow">En sammanhållen arbetsyta</span><h2>Hela materialresan.<br/>Inte fler kalkylblad.</h2></div><p>Samla teamets arbete, följ materialflöden och gör dokumentationen till en naturlig del av projektet.</p></div><div className="reference-benefit-grid">{benefits.map((benefit) => <article className="reference-benefit" key={benefit.number}><span>{benefit.number}</span><h3>{benefit.title}</h3><p>{benefit.text}</p></article>)}</div></section>

    <section className="reference-preview-section"><div className="reference-preview-heading"><span className="reference-eyebrow">Projektöverblick</span><h2>Lugn överblick. Bättre beslut.</h2><p>Det viktigaste i projektet, samlat i en tydlig vy.</p></div><DashboardPreview/></section>

    <section className="reference-transparency"><div className="reference-section-heading"><div><span className="reference-eyebrow">Ärliga data, bättre underlag</span><h2>Transparens är<br/>en del av grunden.</h2></div><div className="reference-transparency-copy"><p>Varje klimatvärde behöver ett sammanhang. EcoBygg visar vilka faktorer som används och vilka uppgifter som saknas.</p><ul><li><Check size={16}/>Tydliga datakällor och kompatibla enheter</li><li><Check size={16}/>Saknade faktorer syns — inga påhittade värden</li><li><Check size={16}/>Uppskattningar, inte certifierade deklarationer</li></ul></div></div></section>

    <section className="reference-pricing" id="priser"><div className="reference-pricing-heading"><span className="reference-eyebrow">Flexibla upplägg</span><h2>En plan för ditt sätt att bygga.</h2><p>Kontakta oss för ett upplägg anpassat efter ert teams behov.</p></div><div className="reference-plan-grid">{plans.map((plan) => <article className={`reference-plan ${plan.featured ? 'featured' : ''}`} key={plan.title}><h3>{plan.title}</h3><p>{plan.audience}</p><span>{plan.detail}</span><a href="#kontakt" className="reference-button">Kontakta oss</a></article>)}</div></section>

    <section className="reference-faq"><div className="reference-faq-heading"><span className="reference-eyebrow">Bra att veta</span><h2>Vanliga frågor.</h2><Link href="/climate-impact">Läs om klimatunderlaget <ChevronRight size={15}/></Link></div><div className="reference-faq-list"><details><summary>Är klimatvärdena certifierade?<CircleHelp size={15}/></summary><p>Nej. Beräkningar är uppskattningar baserade på registrerade mängder och valda utsläppsfaktorer. EcoBygg ersätter inte en certifierad klimatdeklaration eller en fullständig LCA.</p></details><details><summary>Kan jag registrera material utan utsläppsfaktor?<CircleHelp size={15}/></summary><p>Ja. Materialet sparas och den saknade uppgiften visas tydligt. CO₂e beräknas bara när en faktor med kompatibel enhet har valts.</p></details><details><summary>Fungerar EcoBygg på byggarbetsplatsen?<CircleHelp size={15}/></summary><p>Gränssnittet anpassar sig till mobil, surfplatta och dator så att projektdata går att registrera där teamet arbetar.</p></details></div></section>

    <section className="reference-cta" id="kontakt"><div><h2>Nästa projekt börjar med bättre överblick.</h2><p>Berätta om ert team och era projekt.</p></div><Link href="/kontakt" className="reference-button">Kontakta oss <ArrowRight size={16}/></Link></section>
    <footer className="reference-footer"><div><Link className="reference-footer-brand" href="/">EcoBygg</Link><p>Build smarter. Waste less.</p></div><nav aria-label="Sidfot"><Link href="/features">Funktioner</Link><Link href="/priser">Priser</Link><Link href="/kontakt">Kontakt</Link><Link href="/login">Logga in</Link></nav><small>© 2026 EcoBygg</small></footer>
  </main>;
}
