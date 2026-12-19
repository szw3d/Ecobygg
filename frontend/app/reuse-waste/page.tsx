'use client';

import { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Package, Recycle, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { PageHeader, PrimaryAction, StatCard } from '@/components/PageParts';
import { api, formatDate, formatNumber, quantitySummary, type Entry, type Project } from '@/lib/api';
import styles from './page.module.css';

export default function ReuseWastePage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const availableProjects = await api.projects();
        const byProject = await Promise.all(availableProjects.map((project) => api.entries(project.id)));
        if (active) { setProjects(availableProjects); setEntries(byProject.flat()); }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : 'Projektdata kunde inte hämtas.');
      } finally { if (active) setLoading(false); }
    }
    void load();
    return () => { active = false; };
  }, []);

  const reused = useMemo(() => entries.filter((entry) => entry.entryType === 'Reuse').sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [entries]);
  const waste = useMemo(() => entries.filter((entry) => entry.entryType === 'Waste').sort((a, b) => b.createdAt.localeCompare(a.createdAt)), [entries]);
  const missingWasteDestination = waste.filter((entry) => !entry.wasteDestination || entry.wasteDestination === 'Ej angivet').length;
  const projectName = (id: number) => projects.find((project) => project.id === id)?.name ?? 'Projekt';
  const addMaterial = () => projects[0] ? router.push(`/materials/new?projectId=${projects[0].id}`) : router.push('/projects');

  function renderTable(list: Entry[], isReuse: boolean) {
    if (!list.length) return <div className="empty"><h3>Inga {isReuse ? 'återbruks' : 'avfalls'}poster ännu</h3><p>Börja med att registrera material i ett projekt.</p><button className="btn btn-secondary" onClick={addMaterial}>Lägg till material</button></div>;
    return <div className="table-wrap"><table><thead><tr><th>Material</th><th>Mängd</th><th>{isReuse ? 'Skick' : 'Destination'}</th><th>Projekt</th><th>Datum</th><th>Status</th></tr></thead><tbody>
      {list.map((entry) => {
        const destinationMissing = !entry.wasteDestination || entry.wasteDestination === 'Ej angivet';
        const status = isReuse ? 'Dokumenterat' : destinationMissing ? 'Komplettera' : 'Dokumenterat';
        return <tr key={entry.id}>
          <td>{entry.materialName}</td>
          <td>{formatNumber(entry.quantity, 2)} {entry.unit}</td>
          <td>{isReuse ? ({ Good: 'Gott skick', NeedsRepair: 'Behöver repareras', Unusable: 'Ej användbart' }[entry.condition ?? 'Good']) : entry.wasteDestination || 'Ej angivet'}</td>
          <td><Link href={`/projects/${entry.projectId}`}>{projectName(entry.projectId)}</Link></td>
          <td>{formatDate(entry.createdAt)}</td>
          <td><span className={`${styles.status} ${status === 'Komplettera' ? styles.needsCompletion : ''}`}>{status}</span></td>
        </tr>;
      })}
    </tbody></table></div>;
  }

  return (
    <AppShell>
      <main className={`page-content ${styles.page}`}>
        <PageHeader title="Återbruk & avfall" description="Följ dokumenterat återbruk och avfall i dina projekt." action={<PrimaryAction onClick={addMaterial}>Lägg till material</PrimaryAction>} />
        {error && <div className="form-message" role="alert">{error}<button className="btn btn-secondary" onClick={() => window.location.reload()}>Försök igen</button></div>}

        <section className={styles.metrics} aria-label="Återbruk och avfall i projekten">
          <StatCard label="Registrerat återbruk" value={loading ? '—' : quantitySummary(reused)} note="Dokumenterat · ej automatiskt verifierat" icon={<Recycle size={17} />} />
          <StatCard label="Registrerat avfall" value={loading ? '—' : quantitySummary(waste)} note="Registrerat i projekten" icon={<Trash2 size={17} />} />
          <StatCard label="Återbruksposter" value={loading ? '—' : formatNumber(reused.length)} note="Antal dokumenterade poster" icon={<Package size={17} />} />
          <StatCard label="Avfallsposter" value={loading ? '—' : formatNumber(waste.length)} note={`${formatNumber(missingWasteDestination)} saknar destination`} icon={<Trash2 size={17} />} />
        </section>

        {loading ? <div className={`panel loading ${styles.loading}`}>Hämtar projektdata...</div> : <>
          <section className={`table-card ${styles.tableCard}`}>
            <div className="table-top"><h2>Återbruk</h2></div>
            {renderTable(reused, true)}
          </section>
          <section className={`table-card ${styles.tableCard}`}>
            <div className="table-top"><h2>Avfall</h2></div>
            {renderTable(waste, false)}
          </section>
          <p className={styles.note}>Dokumenterat återbruk har inte automatiskt verifierats.</p>
        </>}
      </main>
    </AppShell>
  );
}
