'use client';

import { Suspense, useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Leaf, MoreHorizontal, Package, Plus, Recycle, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { MaterialEntryDialog } from '@/components/MaterialEntryDialog';
import { ProjectCreateDialog } from '@/components/ProjectCreateDialog';
import { StatCard } from '@/components/PageParts';
import { api, entryLabel, formatDate, formatNumber, statusLabel, type Entry, type Project } from '@/lib/api';
import styles from './page.module.css';

const categoryColors = ['#347a59', '#71a982', '#a8c8af', '#d2e0d2'];

export default function ProjectDetailsPage() {
  return <Suspense fallback={<div className="loading">Hämtar projekt...</div>}><ProjectDetailsContent /></Suspense>;
}

function ProjectDetailsContent() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get('tab') ?? 'overview';
  const tab = ['overview', 'materials', 'reuse', 'climate', 'reports'].includes(requestedTab) ? requestedTab : 'overview';
  const [project, setProject] = useState<Project | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dialog, setDialog] = useState(false);
  const [editing, setEditing] = useState<Entry | undefined>();
  const [editProject, setEditProject] = useState(false);
  const [actionsOpen, setActionsOpen] = useState(false);

  const load = useCallback(async () => {
    try {
      const [nextProject, nextEntries] = await Promise.all([api.project(id), api.entries(id)]);
      setProject(nextProject);
      setEntries(nextEntries);
      setError('');
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Projektet kunde inte hämtas.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  // The selected project comes from the current URL.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (Number.isFinite(id)) void load(); }, [id, load]);

  async function removeEntry(entry: Entry) {
    if (!window.confirm(`Ta bort materialposten ”${entry.materialName}”?`)) return;
    try { await api.deleteEntry(entry.id); setEntries((current) => current.filter((item) => item.id !== entry.id)); await load(); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Materialposten kunde inte tas bort.'); }
  }

  async function removeProject() {
    if (!window.confirm('Ta bort projektet och dess materialposter?')) return;
    try { await api.deleteProject(id); router.push('/projects'); }
    catch (reason) { setError(reason instanceof Error ? reason.message : 'Projektet kunde inte tas bort.'); }
  }

  const reusable = entries.filter((entry) => entry.entryType === 'Reuse');
  const waste = entries.filter((entry) => entry.entryType === 'Waste');
  const calculatedEntries = entries.filter((entry) => entry.estimatedCO2e !== null).length;
  const totalCo2Kg = entries.reduce((sum, entry) => sum + (entry.estimatedCO2e ?? 0), 0);
  const coverage = entries.length ? Math.round(calculatedEntries / entries.length * 100) : 0;
  const categoryCounts = useMemo(() => {
    const counts = entries.reduce<Record<string, number>>((result, entry) => {
      result[entry.category] = (result[entry.category] ?? 0) + 1;
      return result;
    }, {});
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (sorted.length <= 4) return sorted;
    const rest = sorted.slice(3).reduce((sum, [, count]) => sum + count, 0);
    return [...sorted.slice(0, 3), ['Övrigt', rest] as [string, number]];
  }, [entries]);
  const donutStyle = useMemo(() => {
    if (!entries.length) return { background: 'conic-gradient(#e6e9e3 0 100%)' };
    let position = 0;
    const sections = categoryCounts.map(([, count], index) => {
      const start = position;
      position += count / entries.length * 100;
      return `${categoryColors[index % categoryColors.length]} ${start}% ${position}%`;
    });
    return { background: `conic-gradient(${sections.join(', ')})` };
  }, [categoryCounts, entries.length]);
  const latestEntries = [...entries].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 2);

  return (
    <AppShell>
      <main className={`page-content ${styles.projectPage}`}>
        {loading ? <div className="loading">Hämtar projekt...</div> : !project ? (
          <div className="empty"><h3>Projektet kunde inte hittas</h3><p>{error}</p><Link className="btn btn-secondary" href="/projects">Till projekt</Link></div>
        ) : <>
          <section className={styles.projectHeader}>
            <div>
              <h1>{project.name}</h1>
              <p>{project.location}, Sverige <span>·</span> Start {formatDate(project.startDate)}</p>
              <span className={`${styles.projectStatus} ${project.status === 'InProgress' ? styles.statusActive : project.status === 'Completed' ? styles.statusComplete : styles.statusPlanned}`}>{statusLabel(project.status)}</span>
            </div>
            <div className={styles.headerActions}>
              <button className="btn btn-primary" onClick={() => setEditProject(true)}>Redigera projekt</button>
              <div className={styles.moreWrap}>
                <button className="icon-btn" aria-label="Fler projektåtgärder" aria-expanded={actionsOpen} onClick={() => setActionsOpen((open) => !open)}><MoreHorizontal size={19} /></button>
                {actionsOpen && <div className={styles.moreMenu}><button onClick={() => { setActionsOpen(false); void removeProject(); }}><Trash2 size={14} />Ta bort projekt</button></div>}
              </div>
            </div>
          </section>

          <nav className={`${styles.tabs} tabs`} aria-label="Projektsektioner">
            <Link aria-current={tab === 'overview' ? 'page' : undefined} className={tab === 'overview' ? 'active' : ''} href={`/projects/${id}?tab=overview`}>Översikt</Link>
            <Link aria-current={tab === 'materials' ? 'page' : undefined} className={tab === 'materials' ? 'active' : ''} href={`/projects/${id}?tab=materials`}>Material</Link>
            <Link aria-current={tab === 'reuse' ? 'page' : undefined} className={tab === 'reuse' ? 'active' : ''} href={`/projects/${id}?tab=reuse`}>Återbruk &amp; avfall</Link>
            <Link aria-current={tab === 'climate' ? 'page' : undefined} className={tab === 'climate' ? 'active' : ''} href={`/projects/${id}?tab=climate`}>Klimatpåverkan</Link>
            <Link aria-current={tab === 'reports' ? 'page' : undefined} className={tab === 'reports' ? 'active' : ''} href={`/projects/${id}?tab=reports`}>Rapporter</Link>
          </nav>

          {error && <div className="form-message" role="alert">{error}</div>}

          {tab === 'overview' && <>
            <section className={styles.metrics} aria-label="Projektmått">
              <StatCard label="Materialposter" value={formatNumber(entries.length)} note="Registrerade i projektet" icon={<Package size={17} />} />
              <StatCard label="Registrerat återbruk" value={`${formatNumber(project.reusedQuantityKg / 1000, 1)} t`} note={`${formatNumber(reusable.length)} materialposter`} icon={<Recycle size={17} />} />
              <StatCard label="Registrerat avfall" value={`${formatNumber(project.wasteQuantityKg / 1000, 1)} t`} note={`${formatNumber(waste.length)} dokumenterade poster`} icon={<Package size={17} />} />
              <StatCard label="Uppskattade utsläpp" value={calculatedEntries ? `${formatNumber(totalCo2Kg / 1000, 1)} t` : '—'} note={calculatedEntries ? 't CO₂e · beräknat med valda faktorer' : 'Ingen giltig beräkning ännu'} icon={<Leaf size={17} />} />
            </section>

            <div className={styles.overviewGrid}>
              <section className={`panel ${styles.distributionPanel}`}>
                <h2 className="panel-title">Materialfördelning</h2>
                <p className="panel-subtitle">Andel registrerade materialposter</p>
                {!entries.length ? <div className="empty"><p>Fördelningen visas när poster har registrerats.</p><button className="btn btn-primary" onClick={() => router.push(`/materials/new?projectId=${id}`)}>Lägg till material</button></div> : <div className={styles.distribution}>
                  <div className={styles.donut} role="img" aria-label={`Materialposter per kategori: ${categoryCounts.map(([name, count]) => `${name} ${Math.round(count / entries.length * 100)} procent`).join(', ')}`} style={donutStyle}><span>{formatNumber(entries.length)}<small>poster</small></span></div>
                  <ul>{categoryCounts.map(([name, count], index) => <li key={name}><i style={{ background: categoryColors[index % categoryColors.length] }} />{name}<span>{Math.round(count / entries.length * 100)} %</span></li>)}</ul>
                </div>}
              </section>

              <section className={`panel ${styles.environmentPanel}`}>
                <h2 className="panel-title">Miljösammanfattning</h2>
                <h3>{coverage > 0 ? 'Dokumentationen går framåt' : 'Komplettera klimatunderlaget'}</h3>
                <p>{calculatedEntries} av {entries.length} materialposter har en vald emissionsfaktor.<br />Alla klimatvärden är uppskattningar i denna arbetsyta.</p>
                <div className={styles.progress} role="progressbar" aria-label="Andel materialposter med uppskattad CO₂e" aria-valuemin={0} aria-valuemax={100} aria-valuenow={coverage}><span style={{ width: `${coverage}%` }} /></div>
                <small>{coverage} % av posterna · inte av materialmängden</small>
              </section>
            </div>

            <section className={`panel ${styles.activity}`}>
              <h2 className="panel-title">Senaste aktivitet</h2>
              {!latestEntries.length ? <p className={styles.emptyActivity}>Aktivitet visas när materialposter har registrerats i projektet.</p> : <div className={styles.activityList}>{latestEntries.map((entry) => <article key={entry.id}>
                <strong>{entryLabel(entry.entryType)} tillagt: {entry.materialName}</strong>
                <small>Registrerat {formatDate(entry.createdAt)}</small>
              </article>)}</div>}
              <p className={styles.disclaimer}>CO₂e-värden är uppskattningar från kompatibla faktorer, inte en certifierad klimatdeklaration.</p>
            </section>
          </>}

          {tab === 'reports' && <section className="detail-grid">{['materials', 'reuse', 'climate'].map((type) => <Link className="panel" key={type} href={`/reports/${id}?type=${type}`}><h2 className="panel-title">{type === 'materials' ? 'Materialöversikt' : type === 'reuse' ? 'Återbruks- och avfallsrapport' : 'Klimatsammanställning'}</h2><p className="panel-subtitle">Skapa utskriftsvänlig rapport från sparade projektdata.</p><span className="btn btn-secondary" style={{ marginTop: 16 }}>Visa rapport</span></Link>)}</section>}

          {(tab === 'materials' || tab === 'reuse' || tab === 'climate') && <section className="table-card" id="materials">
            <div className="table-top"><div><h2>{tab === 'reuse' ? 'Återbruk och avfall' : tab === 'climate' ? 'Klimatunderlag' : 'Materialposter'}</h2><span>{tab === 'climate' ? 'Faktor och resultat visas även där beräkning saknas' : 'Endast poster som sparats i databasen'}</span></div>{tab !== 'climate' && <button className="btn btn-primary" onClick={() => router.push(`/materials/new?projectId=${id}`)}><Plus size={14} />Lägg till material</button>}</div>
            {!entries.length ? <div className="empty"><h3>Inga materialposter ännu</h3><p>Registrera det första materialet i projektet.</p><button className="btn btn-primary" onClick={() => router.push(`/materials/new?projectId=${id}`)}>Lägg till material</button></div> : <div className="table-wrap"><table><thead><tr><th>Material</th><th>Kategori</th><th>Typ</th><th>Mängd</th><th>{tab === 'reuse' ? 'Skick / destination' : 'Uppskattad CO₂e'}</th><th>Datum</th>{tab !== 'climate' && <th>Åtgärder</th>}</tr></thead><tbody>
              {entries.filter((entry) => tab !== 'reuse' || entry.entryType !== 'Material').map((entry) => <tr key={entry.id}><td>{entry.materialName}</td><td>{entry.category}</td><td>{entryLabel(entry.entryType)}</td><td>{formatNumber(entry.quantity, 2)} {entry.unit}</td><td>{tab === 'reuse' ? entry.entryType === 'Reuse' ? ({ Good: 'Bra skick', NeedsRepair: 'Behöver repareras', Unusable: 'Ej användbart' }[entry.condition ?? 'Good']) : entry.wasteDestination ?? 'Ej angivet' : entry.estimatedCO2e === null ? 'Beräkning saknas' : `${formatNumber(entry.estimatedCO2e, 2)} kg CO₂e`}</td><td>{formatDate(entry.createdAt)}</td>{tab !== 'climate' && <td><button className="btn btn-secondary" style={{ height: 30, padding: '0 9px' }} onClick={() => { setEditing(entry); setDialog(true); }}>Redigera</button><button className="icon-btn" onClick={() => void removeEntry(entry)} aria-label={`Ta bort ${entry.materialName}`}><Trash2 size={14} /></button></td>}</tr>)}
            </tbody></table></div>}
            {tab === 'climate' && <p className="report-note" style={{ margin: 16 }}>CO₂e-värden är uppskattningar baserade på kompatibla utsläppsfaktorer. De är inte en certifierad klimatdeklaration.</p>}
          </section>}
        </>}
        {dialog && <MaterialEntryDialog projectId={id} entry={editing} onClose={() => setDialog(false)} onSaved={(saved) => { setEntries((current) => editing ? current.map((entry) => entry.id === saved.id ? saved : entry) : [saved, ...current]); setDialog(false); void load(); }} />}
        {editProject && project && <ProjectCreateDialog project={project} onClose={() => setEditProject(false)} onCreated={(updated) => { setProject(updated); setEditProject(false); }} />}
      </main>
    </AppShell>
  );
}
