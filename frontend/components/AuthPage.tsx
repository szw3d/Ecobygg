'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import styles from './AuthPage.module.css';

type AuthKind = 'login' | 'signup' | 'reset';

export function AuthPage({ kind }: { kind: AuthKind }) {
  if (kind === 'login') return <LoginPage />;
  if (kind === 'signup') return <SignupPage />;
  return <ResetPasswordPage />;
}

function LoginPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className={styles.loginPage}>
      <aside className={styles.visual}>
        <Link className={styles.brand} href="/" aria-label="EcoBygg startsida">
          <span className={styles.logoMark} aria-hidden="true" />
          <span>EcoBygg</span>
        </Link>
        <div className={styles.visualCopy}>
          <h1>Build smarter.<br />Waste less.</h1>
          <p>Allt du behöver för material, återbruk och miljödokumentation.</p>
        </div>
        <small className={styles.visualFooter}>NORDISK DESIGN. HÅLLBAR FRAMTID.</small>
      </aside>

      <section className={styles.formPanel} aria-labelledby="login-heading">
        <form className={styles.form} onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <h2 id="login-heading">Välkommen tillbaka</h2>
          <p className={styles.description}>Logga in på din arbetsyta i EcoBygg.</p>

          <label className={styles.field} htmlFor="login-email">
            E-post
            <input id="login-email" name="email" type="email" autoComplete="email" placeholder="namn@foretag.se" required />
          </label>
          <label className={styles.field} htmlFor="login-password">
            Lösenord
            <input id="login-password" name="password" type="password" autoComplete="current-password" placeholder="Ange ditt lösenord" required />
          </label>

          <div className={styles.formOptions}>
            <label className={styles.remember}><input type="checkbox" name="remember" /> <span>Kom ihåg mig</span></label>
            <Link href="/reset-password">Glömt lösenordet?</Link>
          </div>

          <button className={`btn btn-primary ${styles.submit}`} type="submit">Logga in</button>

          {submitted && (
            <div className={styles.formNotice} role="status">
              Inloggning är inte tillgänglig ännu. Kontakta administratören för att få åtkomst.
            </div>
          )}

          <p className={styles.signup}>Ny hos EcoBygg? <Link href="/signup">Skapa konto</Link></p>
        </form>
        <p className={styles.legal}>Genom att fortsätta godkänner du villkor och integritetspolicy.</p>
      </section>
    </main>
  );
}

function SignupPage() {
  const [submitted, setSubmitted] = useState(false);
  const [passwordError, setPasswordError] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get('password') ?? '');
    const confirmation = String(formData.get('confirmPassword') ?? '');

    if (password.length < 12) {
      setPasswordError('Lösenordet måste innehålla minst 12 tecken.');
      setSubmitted(false);
      return;
    }
    if (password !== confirmation) {
      setPasswordError('Lösenorden matchar inte. Kontrollera båda fälten.');
      setSubmitted(false);
      return;
    }

    setPasswordError('');
    setSubmitted(true);
  }

  return (
    <main className={styles.loginPage}>
      <BrandVisual />
      <section className={`${styles.formPanel} ${styles.signupPanel}`} aria-labelledby="signup-heading">
        <form className={`${styles.form} ${styles.signupForm}`} onSubmit={handleSubmit}>
          <h2 id="signup-heading">Skapa ditt konto</h2>
          <p className={styles.signupDescription}>Börja samla ditt byggprojekts material på ett ställe.</p>

          <label className={styles.signupField} htmlFor="signup-name">
            Fullständigt namn
            <input id="signup-name" name="name" type="text" autoComplete="name" placeholder="Ditt namn" required />
          </label>
          <label className={styles.signupField} htmlFor="signup-email">
            E-post på jobbet
            <input id="signup-email" name="email" type="email" autoComplete="email" placeholder="namn@foretag.se" required />
          </label>
          <label className={styles.signupField} htmlFor="signup-company">
            Företagsnamn
            <input id="signup-company" name="company" type="text" autoComplete="organization" placeholder="Företagets namn" required />
          </label>
          <label className={styles.signupField} htmlFor="signup-password">
            Lösenord
            <input id="signup-password" name="password" type="password" autoComplete="new-password" minLength={12} placeholder="Minst 12 tecken" required aria-describedby={passwordError ? 'signup-password-error' : undefined} />
          </label>
          <label className={styles.signupField} htmlFor="signup-confirm-password">
            Bekräfta lösenord
            <input id="signup-confirm-password" name="confirmPassword" type="password" autoComplete="new-password" minLength={12} placeholder="Upprepa lösenordet" required aria-describedby={passwordError ? 'signup-password-error' : undefined} />
          </label>

          {passwordError && <p className={styles.passwordError} id="signup-password-error" role="alert">{passwordError}</p>}
          <button className={`btn btn-primary ${styles.signupSubmit}`} type="submit">Skapa konto</button>
          {submitted && <div className={styles.formNotice} role="status">Uppgifterna har validerats. Kontot sparas inte eftersom registreringen ännu inte är ansluten.</div>}
          <p className={styles.signupBack}><Link href="/login">Tillbaka till inloggning</Link></p>
        </form>
        <p className={styles.legal}>Genom att fortsätta godkänner du villkor och integritetspolicy.</p>
      </section>
    </main>
  );
}

function ResetPasswordPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <main className={styles.loginPage}>
      <BrandVisual />
      <section className={`${styles.formPanel} ${styles.signupPanel} ${styles.resetPanel}`} aria-labelledby="reset-heading">
        <form className={`${styles.form} ${styles.resetForm}`} onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
          <h2 id="reset-heading">Glömt lösenordet?</h2>
          <p className={styles.resetDescription}>Ange din e-post så skickar vi en återställningslänk.</p>
          <label className={styles.field} htmlFor="reset-email">
            E-post
            <input id="reset-email" name="email" type="email" autoComplete="email" placeholder="namn@foretag.se" required />
          </label>
          <button className={`btn btn-primary ${styles.resetSubmit}`} type="submit">Skicka återställningslänk</button>
          {submitted && <div className={styles.formNotice} role="status">Återställningslänken har inte skickats eftersom e-posttjänsten ännu inte är ansluten.</div>}
          <p className={styles.resetBack}><Link href="/login">Tillbaka till inloggning</Link></p>
        </form>
        <p className={styles.legal}>Genom att fortsätta godkänner du villkor och integritetspolicy.</p>
      </section>
    </main>
  );
}

function BrandVisual() {
  return (
    <aside className={styles.visual}>
      <Link className={styles.brand} href="/" aria-label="EcoBygg startsida">
        <span className={styles.logoMark} aria-hidden="true" />
        <span>EcoBygg</span>
      </Link>
      <div className={styles.visualCopy}>
        <h1>Build smarter.<br />Waste less.</h1>
        <p>Allt du behöver för material, återbruk och miljödokumentation.</p>
      </div>
      <small className={styles.visualFooter}>NORDISK DESIGN. HÅLLBAR FRAMTID.</small>
    </aside>
  );
}

