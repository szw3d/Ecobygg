'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageParts';
import { api, formatDate, type Project } from '@/lib/api';
import styles from './page.module.css';

const reportTypes = [
  { type: 'materials', number: '01', title: 'Materialöversikt', description: 'Samla projektets material, mängder och registreringsuppgifter.' },
  { type: 'reuse', number: '02', title: 'Återbruk & avfall', description: 'Dokumentera materialflöden, skick och avfallsdestination.' },
  { type: 'climate', number: '03', title: 'Klimatsammanfattning', description: 'Visa uppskattningar, datakällor och beräkningarnas begränsningar.' },
];

export default function ReportsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [projectId, setProjectId] = useState('');

  useEffect(() => {
    let active = true;
    api.projects().then((items) => {
      if (active) {
        setProjects(items);
        const latest = [...items].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))[0];
        if (latest) setProjectId(String(latest.id));
      }
    }).catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Projekt kunde inte hämtas.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const latestProjects = [...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 3);

  return (
    <AppShell>
      <main className={`page-content ${styles.page}`}>
        <PageHeader title="Rapporter" description="Skapa och hantera dokumentation för dina byggprojekt." />
        {error && <div className="form-message" role="alert">{error}<button className="btn btn-secondary" onClick={() => window.location.reload()}>Försök igen</button></div>}

        <div className={styles.projectPicker}>
          <label htmlFor="report-project">Projekt för rapportförhandsvisning</label>
          <select id="report-project" className="field-control" value={projectId} onChange={(event) => setProjectId(event.target.value)} disabled={loading || !projects.length}>
            {projects.length === 0 && <option value="">Inga projekt ännu</option>}
            {projects.map((project) => <option key={project.id} value={project.id}>{project.name}</option>)}
          </select>
        </div>

        <section className={styles.reportCards} aria-label="Rapporttyper">
          {reportTypes.map((report) => <article className={styles.reportCard} key={report.type}>
            <span className={styles.number}>{report.number}</span>
            <h2>{report.title}</h2>
            <p>{report.description}</p>
            <small>{projects.find((project) => String(project.id) === projectId)?.name ?? (loading ? 'Hämtar projekt...' : 'Välj ett projekt')}</small>
            {projectId ? <Link className="btn btn-primary" href={`/reports/${projectId}?type=${report.type}`}>Skapa rapport</Link> : <button className="btn btn-primary" disabled>Skapa rapport</button>}
          </article>)}
        </section>

        <section className={`table-card ${styles.latest}`}>
          <div className={styles.latestHeading}><div><h2>Senaste rapporter</h2><p>Förhandsvisningar byggs från aktuella projektdata och sparas inte som historik.</p></div></div>
          {loading ? <div className="loading">Hämtar projekt...</div> : latestProjects.length === 0 ? <div className="empty"><p>Skapa ett projekt innan du sammanställer en rapport.</p><Link className="btn btn-secondary" href="/projects">Visa projekt</Link></div> : <div className={styles.latestList}>
            {latestProjects.map((project) => <article key={project.id}>
              <div><strong>Projektunderlag</strong><small>{project.name}</small></div>
              <time>Uppdaterat {formatDate(project.updatedAt)}</time>
              <span className={styles.previewLabel}>Projektunderlag</span>
              <Link href={`/reports/${project.id}?type=materials`}>Visa rapport <ArrowRight size={14} /></Link>
            </article>)}
          </div>}
        </section>

        <p className={styles.note}>Rapporterna innehåller källor, metod och begränsningar. CO₂e-värden är uppskattningar, inte certifierade klimatdeklarationer.</p>
      </main>
    </AppShell>
  );
}
