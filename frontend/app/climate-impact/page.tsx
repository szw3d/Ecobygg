'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageParts';
import { api, formatNumber, type Entry, type Project } from '@/lib/api';
import styles from './page.module.css';

const tablePageSize = 7;

export default function ClimateImpactPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const allProjects = await api.projects();
        const byProject = await Promise.all(allProjects.map((project) => api.entries(project.id)));
        if (active) { setProjects(allProjects); setEntries(byProject.flat()); }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : 'Klimatdata kunde inte hämtas.');
      } finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
  }, []);

  const calculated = entries.filter((entry) => entry.estimatedCO2e !== null);
  const totalKg = calculated.reduce((sum, entry) => sum + (entry.estimatedCO2e ?? 0), 0);
  const coverage = entries.length ? Math.round(calculated.length / entries.length * 100) : 0;
  const byProject = useMemo(() => projects.map((project) => ({
    project,
    kg: entries.filter((entry) => entry.projectId === project.id).reduce((sum, entry) => sum + (entry.estimatedCO2e ?? 0), 0),
  })).filter((item) => item.kg > 0).sort((a, b) => b.kg - a.kg).slice(0, 6), [entries, projects]);
  const maxProject = Math.max(1, ...byProject.map((item) => item.kg));
  const orderedEntries = useMemo(() => [...entries].sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [entries]);
  const pageCount = Math.max(1, Math.ceil(orderedEntries.length / tablePageSize));
  const currentEntries = orderedEntries.slice((page - 1) * tablePageSize, page * tablePageSize);

  return (
    <AppShell>
      <main className={`page-content ${styles.page}`}>
        <PageHeader title="Klimatpåverkan" description="Förstå den uppskattade klimatpåverkan från dina projekt." action={<Link className="btn btn-primary" href="/reports">Exportera rapport</Link>} />
        {error && <div className="form-message" role="alert">{error}<button className="btn btn-secondary" onClick={() => window.location.reload()}>Försök igen</button></div>}

        <section className={styles.summary} aria-label="Klimatsammanfattning">
          <article className={styles.emissionsCard}>
            <span>Uppskattade utsläpp</span>
            <div className={styles.emissionsValue}>{loading ? '—' : calculated.length ? formatNumber(totalKg / 1000, 1) : '—'} <small>ton CO₂e</small></div>
            <p>Baseras på registrerade material med vald kompatibel faktor.</p>
          </article>
          <article className={styles.coverageCard}>
            <h2>Datatäckning</h2>
            <div className={styles.coverageLine}><strong>{loading || !entries.length ? '—' : `${coverage} %`}</strong><span>{loading ? 'Hämtar klimatdata...' : `${formatNumber(calculated.length)} av ${formatNumber(entries.length)} poster har en kompatibel emissionsfaktor.`}</span></div>
            <p>Andel poster – inte mängd. Blandade enheter summeras inte.</p>
          </article>
        </section>

        <section className={`panel ${styles.chartPanel}`}>
          <h2>Uppskattade utsläpp per projekt</h2>
          <p>ton CO₂e · baserat på registrerade beräkningar</p>
          {loading ? <div className="loading">Hämtar klimatdata...</div> : !byProject.length ? <div className={styles.chartEmpty}>Projektjämförelsen visas när minst en post har ett giltigt CO₂e-resultat.</div> : <div className={styles.barChart} role="img" aria-label={`Uppskattade utsläpp per projekt i ton CO2e: ${byProject.map(({ project, kg }) => `${project.name}: ${formatNumber(kg / 1000, 1)}`).join(', ')}`}>
            {byProject.map(({ project, kg }, index) => <div className={styles.barItem} key={project.id}>
              <span>{formatNumber(kg / 1000, 1)}</span>
              <div className={styles.barSpace}><i style={{ height: `${Math.max(7, kg / maxProject * 100)}%`, background: index === 1 ? '#347a59' : '#a9c8b0' }} /></div>
              <small title={project.name}>{project.name}</small>
            </div>)}
          </div>}
        </section>

        <section className={`table-card ${styles.comparison}`}>
          <div className="table-top"><h2>Materialjämförelse</h2></div>
          {loading ? <div className="loading">Hämtar materialposter...</div> : !entries.length ? <div className="empty"><h3>Inga materialposter ännu</h3><p>Registrera material i ett projekt för att se klimatunderlaget.</p><Link className="btn btn-primary" href="/projects">Öppna projekt</Link></div> : <>
            <div className="table-wrap"><table><thead><tr><th>Material / mängd</th><th>Emissionsfaktor</th><th>Uppskattad CO₂e</th><th>Källa</th><th>Datastatus</th></tr></thead><tbody>
              {currentEntries.map((entry) => <tr key={entry.id}>
                <td><Link href={`/projects/${entry.projectId}?tab=materials`}>{entry.materialName}</Link><small>{formatNumber(entry.quantity, 2)} {entry.unit}</small></td>
                <td>{entry.emissionFactorName ?? 'Saknas'}</td>
                <td>{entry.estimatedCO2e === null ? 'Ej tillgängligt' : `${formatNumber(entry.estimatedCO2e, 2)} kg CO₂e`}</td>
                <td>{entry.emissionFactorSource ?? 'Ej angiven'}</td>
                <td><span className={`${styles.dataStatus} ${entry.estimatedCO2e === null ? styles.incomplete : ''}`}>{entry.estimatedCO2e === null ? 'Komplettera' : 'Beräknad'}</span></td>
              </tr>)}
            </tbody></table></div>
            <div className={styles.tableFooter}><span>Visar {(page - 1) * tablePageSize + 1}–{Math.min(page * tablePageSize, orderedEntries.length)} av {formatNumber(orderedEntries.length)} materialposter</span><div><button className="btn btn-secondary" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}><ArrowLeft size={14} />Föregående</button><button className="btn btn-secondary" disabled={page >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Nästa<ArrowRight size={14} /></button></div></div>
          </>}
        </section>

        <aside className={styles.disclaimer}><strong>Om klimatberäkningen</strong><p>CO₂e-värden är uppskattningar utifrån valda faktorer och registrerade material. De är inte certifierade klimatdeklarationer eller en fullständig LCA. Poster utan kompatibel faktor ingår inte i summan.</p></aside>
      </main>
    </AppShell>
  );
}
