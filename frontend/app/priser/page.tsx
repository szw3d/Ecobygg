import Link from 'next/link';
import { Check } from 'lucide-react';
import styles from './page.module.css';

const plans = [
  {
    name: 'Start',
    audience: 'För mindre projektteam',
    items: ['Projektöversikt', 'Materialregister', 'Grundläggande rapporter'],
  },
  {
    name: 'Team',
    audience: 'För team med flera projekt',
    items: ['Allt i Start', 'Återbruk och avfall', 'Klimatsammanfattning', 'Samarbete i teamet'],
    featured: true,
  },
  {
    name: 'Företag',
    audience: 'För hela organisationen',
    items: ['Allt i Team', 'Anpassad introduktion', 'Gemensamma datarutiner', 'Dedikerad kontakt'],
  },
];

export default function PricingPage() {
  return (
    <main className={styles.page}>
      <header className="reference-header">
        <Link className="reference-brand" href="/" aria-label="EcoBygg startsida">
          <span className="reference-logo" />EcoBygg
        </Link>
        <nav aria-label="Huvudnavigation">
          <Link href="/features">Funktioner</Link>
          <Link href="/priser" aria-current="page">Priser</Link>
          <Link href="/kontakt">Kontakt</Link>
        </nav>
        <div className="reference-header-actions">
          <Link href="/login">Logga in</Link>
          <Link href="/kontakt" className="reference-button">Kontakta oss</Link>
        </div>
      </header>

      <div className={styles.content}>
        <section className={styles.intro}>
          <h1>Rätt upplägg för<br />ditt byggteam.</h1>
          <p>Kontakta oss för ett upplägg anpassat efter ert teams behov.</p>
        </section>

        <section className={styles.plans} aria-label="Paket">
          {plans.map((plan) => (
            <article className={`${styles.plan} ${plan.featured ? styles.featured : ''}`} key={plan.name}>
              <h2>{plan.name}</h2>
              <p className={styles.audience}>{plan.audience}</p>
              <p className={styles.contact}>Kontakta oss</p>
              <ul>
                {plan.items.map((item) => <li key={item}><Check size={15} aria-hidden="true" />{item}</li>)}
              </ul>
              <Link className="reference-button" href="/kontakt">Diskutera upplägg</Link>
            </article>
          ))}
        </section>

        <section className={styles.faq} aria-labelledby="faq-title">
          <h2 id="faq-title">Vanliga frågor</h2>
          <div className={styles.questions}>
            <article>
              <h3>Kan vi få en genomgång först?</h3>
              <p>Ja. Kontakta oss så går vi igenom era projekt och dokumentationsbehov.</p>
            </article>
            <article>
              <h3>Är detta ett bindande priserbjudande?</h3>
              <p>Nej. Vi bekräftar omfattning och pris innan något avtal ingås.</p>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
}
