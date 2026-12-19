'use client';

import { FormEvent, useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageParts';
import { EmissionFactorManager } from '@/components/EmissionFactorManager';
import styles from './page.module.css';

type SettingsTab = 'company' | 'team' | 'data' | 'subscription';
const tabs: Array<{ id: SettingsTab; label: string }> = [
  { id: 'company', label: 'Företagsprofil' },
  { id: 'team', label: 'Teammedlemmar' },
  { id: 'data', label: 'Datapreferenser' },
  { id: 'subscription', label: 'Prenumeration' },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('company');
  const [company, setCompany] = useState('Nordisk Bygg AB');
  const [organizationNumber, setOrganizationNumber] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedCompany = localStorage.getItem('ecobygg.company');
    const stored = {
      company: !storedCompany || storedCompany === 'Nordbygg Demo AB' ? 'Nordisk Bygg AB' : storedCompany,
      organizationNumber: localStorage.getItem('ecobygg.organizationNumber') ?? '',
      email: localStorage.getItem('ecobygg.companyEmail') ?? '',
      phone: localStorage.getItem('ecobygg.companyPhone') ?? '',
      address: localStorage.getItem('ecobygg.companyAddress') ?? '',
      city: localStorage.getItem('ecobygg.companyCity') ?? '',
    };
    void Promise.resolve().then(() => {
      setCompany(stored.company);
      setOrganizationNumber(stored.organizationNumber);
      setEmail(stored.email);
      setPhone(stored.phone);
      setAddress(stored.address);
      setCity(stored.city);
    });
  }, []);

  function saveCompany(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    localStorage.setItem('ecobygg.company', company);
    localStorage.setItem('ecobygg.organizationNumber', organizationNumber);
    localStorage.setItem('ecobygg.companyEmail', email);
    localStorage.setItem('ecobygg.companyPhone', phone);
    localStorage.setItem('ecobygg.companyAddress', address);
    localStorage.setItem('ecobygg.companyCity', city);
    setSaved(true);
  }

  return (
    <AppShell>
      <main className={`page-content ${styles.page}`}>
        <PageHeader title="Inställningar" description="Hantera företagets profil, team och datapreferenser." />
        <div className={styles.layout}>
          <nav className={styles.settingsNav} aria-label="Inställningssektioner" role="tablist" aria-orientation="vertical">
            {tabs.map((tab) => <button key={tab.id} id={`settings-tab-${tab.id}`} type="button" role="tab" aria-selected={activeTab === tab.id} aria-controls="settings-panel" className={activeTab === tab.id ? styles.activeTab : ''} onClick={() => { setActiveTab(tab.id); setSaved(false); }}>{tab.label}</button>)}
          </nav>

          <section className={styles.panel} id="settings-panel" role="tabpanel" aria-labelledby={`settings-tab-${activeTab}`}>
            {activeTab === 'company' && <>
              <h2>Företagsprofil</h2>
              <form className={styles.form} onSubmit={saveCompany}>
                <label>Företagsnamn<input value={company} onChange={(event) => { setCompany(event.target.value); setSaved(false); }} required maxLength={160} /></label>
                <label>Organisationsnummer<input value={organizationNumber} onChange={(event) => { setOrganizationNumber(event.target.value); setSaved(false); }} placeholder="559000-0000" maxLength={30} /></label>
                <label>E-post<input value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false); }} type="email" placeholder="kontakt@foretag.se" maxLength={254} /></label>
                <label>Telefon<input value={phone} onChange={(event) => { setPhone(event.target.value); setSaved(false); }} type="tel" placeholder="+46" maxLength={40} /></label>
                <label>Adress<input value={address} onChange={(event) => { setAddress(event.target.value); setSaved(false); }} placeholder="Gatuadress" maxLength={180} /></label>
                <label>Ort<input value={city} onChange={(event) => { setCity(event.target.value); setSaved(false); }} placeholder="Ort" maxLength={100} /></label>
                <p className={styles.info}>Prenumeration och fakturering tillkommer i en senare version. Företagsuppgifterna sparas lokalt i den här webbläsaren.</p>
                <div className={styles.actions}>{saved && <span role="status">Ändringarna har sparats lokalt.</span>}<button className="btn btn-primary" type="submit">Spara ändringar</button></div>
              </form>
            </>}

            {activeTab === 'team' && <div className={styles.placeholder}><h2>Teammedlemmar</h2><p>Teamhantering är inte tillgänglig ännu. Kontakta oss om du vill veta mer.</p></div>}
            {activeTab === 'data' && <div className={styles.dataPanel}><div><h2>Datapreferenser</h2><p>Hantera utsläppsfaktorer och granska beräkningsunderlaget. Faktorer behöver en kompatibel enhet; poster utan matchning visas utan CO₂e-resultat.</p><p className={styles.info}>Faktorer som läggs till här är inte automatiskt verifierade. EcoBygg ersätter inte en certifierad klimatdeklaration eller en fullständig LCA.</p></div><EmissionFactorManager /></div>}
            {activeTab === 'subscription' && <div className={styles.placeholder}><h2>Prenumeration</h2><p>Abonnemang och fakturering är inte tillgängliga ännu. Inga betalningar eller avtal skapas här.</p></div>}
          </section>
        </div>
      </main>
    </AppShell>
  );
}
