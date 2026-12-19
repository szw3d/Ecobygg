'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FormEvent, useState } from 'react';
import styles from './page.module.css';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className={styles.page}>
      <header className="reference-header">
        <Link className="reference-brand" href="/" aria-label="EcoBygg startsida">
          <span className="reference-logo" />EcoBygg
        </Link>
        <nav aria-label="Huvudnavigation">
          <Link href="/features">Funktioner</Link>
          <Link href="/priser">Priser</Link>
          <Link href="/kontakt" aria-current="page">Kontakt</Link>
        </nav>
        <div className="reference-header-actions">
          <Link href="/login">Logga in</Link>
          <Link href="/kontakt" className="reference-button">Kontakta oss</Link>
        </div>
      </header>

      <section className={styles.content}>
        <div className={styles.leftColumn}>
          <div className={styles.intro}>
            <h1>Bättre byggande<br />börjar med ett samtal.</h1>
            <p>Berätta om ditt team och era projekt.<br />Vi visar hur EcoBygg kan passa ert arbetssätt.</p>
          </div>
          <div className={styles.imageWrap}>
            <Image
              src="/images/nordic-architecture.png"
              alt="Modernt svenskt trähus i grönskande omgivning"
              fill
              priority
              sizes="(max-width: 700px) 100vw, 45vw"
            />
          </div>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <h2>Kontakta EcoBygg</h2>
          <label>Namn *<input name="name" autoComplete="name" placeholder="Ditt namn" required /></label>
          <label>E-post på jobbet *<input name="email" type="email" autoComplete="email" placeholder="namn@foretag.se" required /></label>
          <label>Företag *<input name="company" autoComplete="organization" placeholder="Företagsnamn" required /></label>
          <label>Telefon<input name="phone" type="tel" autoComplete="tel" placeholder="+46" /></label>
          <label className={styles.messageLabel}>Vad vill ni få bättre koll på?<textarea name="message" placeholder="Berätta kort om era projekt och behov..." rows={4} /></label>
          <p className={styles.privacy}>Vi använder uppgifterna för att kunna besvara din förfrågan.</p>
          <button className="reference-button" type="submit">Skicka förfrågan</button>
          {submitted && <p className={styles.status} role="status">Förfrågan har validerats men skickas inte eftersom e-postfunktionen ännu inte är ansluten.</p>}
        </form>
      </section>

      <footer className={styles.footer}>EcoBygg · Svensk produktdesign för ett mer resurseffektivt byggande.</footer>
    </main>
  );
}
