import Link from 'next/link';
import styles from './page.module.css';

const features = [
  {
    number: '01',
    category: 'Projekt',
    title: 'Samla projekten. Behåll överblicken.',
    description: 'Projektstatus, aktiviteter och materialuppgifter i en gemensam arbetsyta.',
  },
  {
    number: '02',
    category: 'Material',
    title: 'Rätt material. Rätt sammanhang.',
    description: 'Dokumentera kategori, mängd och enhet. Sök, filtrera och följ upp varje registrering.',
  },
  {
    number: '03',
    category: 'Återbruk',
    title: 'Synliggör resurser som kan leva vidare.',
    description: 'Följ skick, destination och dokumentationsstatus. Skilj på registrerat och verifierat återbruk.',
    highlighted: true,
  },
  {
    number: '04',
    category: 'Klimat & rapporter',
    title: 'Tydliga siffror. Tydliga begränsningar.',
    description: 'Följ uppskattad CO₂e med valda faktorer. Samla projektets dokumentation i rapporter.',
  },
];

export default function FeaturesPage() {
  return (
    <main className={styles.page}>
      <header className="reference-header">
        <Link className="reference-brand" href="/" aria-label="EcoBygg startsida">
          <span className="reference-logo" />EcoBygg
        </Link>
        <nav aria-label="Huvudnavigation">
          <Link href="/features" aria-current="page">Funktioner</Link>
          <Link href="/priser">Priser</Link>
          <Link href="/kontakt">Kontakt</Link>
        </nav>
        <div className="reference-header-actions">
          <Link href="/login">Logga in</Link>
          <Link href="/kontakt" className="reference-button">Kontakta oss</Link>
        </div>
      </header>

      <section className={styles.content}>
        <div className={styles.intro}>
          <h1>Ett verktyg för hela<br className={styles.desktopBreak} /> materialets livscykel.</h1>
          <p>Från registrering till beslutsunderlag. Samma information,<br className={styles.desktopBreak} /> samma struktur, för hela projektteamet.</p>
        </div>

        <div className={styles.grid}>
          {features.map((feature) => (
            <article className={`${styles.card} ${feature.highlighted ? styles.highlighted : ''}`} key={feature.number}>
              <span className={styles.category}>{feature.number} / {feature.category}</span>
              <h2>{feature.title}</h2>
              <p>{feature.description}</p>
          <Link className="reference-button" href="/kontakt">Kontakta oss</Link>
            </article>
          ))}
        </div>

        <aside className={styles.cta}>
          <h2>Se hur det fungerar i ditt nästa projekt.</h2>
          <Link className="reference-button" href="/kontakt">Prata med oss</Link>
        </aside>
      </section>
    </main>
  );
}
