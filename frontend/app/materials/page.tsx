'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Download, MoreHorizontal, Pencil, Search, Trash2 } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { MaterialEntryDialog } from '@/components/MaterialEntryDialog';
import { PageHeader, PrimaryAction } from '@/components/PageParts';
import { api, entryLabel, formatDate, formatNumber, type Entry, type Project } from '@/lib/api';
import styles from './page.module.css';

type SortMode = 'newest' | 'oldest' | 'quantity' | 'emissions';
const pageSize = 7;

export default function MaterialsPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [type, setType] = useState('All');
  const [category, setCategory] = useState('All');
  const [projectId, setProjectId] = useState('All');
  const [factorState, setFactorState] = useState('All');
  const [sort, setSort] = useState<SortMode>('newest');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState<Entry | undefined>();
  const [actionEntryId, setActionEntryId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const allProjects = await api.projects();
      const allEntries = (await Promise.all(allProjects.map((project) => api.entries(project.id)))).flat();
      setProjects(allProjects);
      setEntries(allEntries);
      setError('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Materialposterna kunde inte hämtas.');
    } finally { setLoading(false); }
  }, []);

  useEffect(() => {
    let active = true;
    async function initialLoad() {
      try {
        const allProjects = await api.projects();
        const allEntries = (await Promise.all(allProjects.map((project) => api.entries(project.id)))).flat();
        if (active) { setProjects(allProjects); setEntries(allEntries); setError(''); }
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : 'Materialposterna kunde inte hämtas.');
      } finally { if (active) setLoading(false); }
    }
    void initialLoad();
    const query = new URLSearchParams(window.location.search).get('q');
    // The query comes from the current URL and initializes the local search field once.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (query) setSearch(query);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    function dismiss(event: MouseEvent) {
      if (!(event.target instanceof Element) || !event.target.closest('[data-entry-actions]')) setActionEntryId(null);
    }
    function closeOnEscape(event: KeyboardEvent) { if (event.key === 'Escape') setActionEntryId(null); }
    document.addEventListener('mousedown', dismiss);
    document.addEventListener('keydown', closeOnEscape);
    return () => { document.removeEventListener('mousedown', dismiss); document.removeEventListener('keydown', closeOnEscape); };
  }, []);

  const projectName = (id: number) => projects.find((project) => project.id === id)?.name ?? 'Projekt';
  const categories = [...new Set(entries.map((entry) => entry.category))].sort((a, b) => a.localeCompare(b, 'sv'));
  const visible = useMemo(() => entries.filter((entry) =>
    (type === 'All' || entry.entryType === type)
    && (category === 'All' || entry.category === category)
    && (projectId === 'All' || entry.projectId === Number(projectId))
    && (factorState === 'All' || (factorState === 'available' ? entry.estimatedCO2e !== null : entry.estimatedCO2e === null))
    && `${entry.materialName} ${entry.category} ${projects.find((project) => project.id === entry.projectId)?.name ?? ''}`.toLocaleLowerCase('sv-SE').includes(search.toLocaleLowerCase('sv-SE'))
  ).sort((a, b) => {
    if (sort === 'oldest') return Date.parse(a.createdAt) - Date.parse(b.createdAt);
    if (sort === 'quantity') return b.quantity - a.quantity;
    if (sort === 'emissions') return (b.estimatedCO2e ?? -1) - (a.estimatedCO2e ?? -1);
    return Date.parse(b.createdAt) - Date.parse(a.createdAt);
  }), [category, entries, factorState, projectId, projects, search, sort, type]);
  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const pagedEntries = visible.slice((page - 1) * pageSize, page * pageSize);
  const activeFilters = search || type !== 'All' || category !== 'All' || projectId !== 'All' || factorState !== 'All';

  function clearFilters() {
    setSearch(''); setType('All'); setCategory('All'); setProjectId('All'); setFactorState('All'); setPage(1);
  }

  function exportCsv() {
    const header = ['Material', 'Kategori', 'Typ', 'Projekt', 'Mängd', 'Enhet', 'Uppskattad kg CO2e', 'Datum'];
    const rows = visible.map((entry) => [entry.materialName, entry.category, entryLabel(entry.entryType), projectName(entry.projectId), entry.quantity, entry.unit, entry.estimatedCO2e ?? '', entry.createdAt]);
    const csv = [header, ...rows].map((row) => row.map((value) => { const text = typeof value === 'number' ? new Intl.NumberFormat('sv-SE', { useGrouping: false, maximumFractionDigits: 6 }).format(value) : String(value ?? ''); return `"${text.replaceAll('"', '""')}"`; }).join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = 'ecobygg-material.csv'; anchor.click(); URL.revokeObjectURL(url);
  }

  async function remove(entry: Entry) {
    if (!window.confirm(`Ta bort materialposten ”${entry.materialName}”?`)) return;
    try {
      await api.deleteEntry(entry.id);
      setEntries((current) => current.filter((item) => item.id !== entry.id));
      if ((page - 1) * pageSize >= visible.length - 1) setPage((current) => Math.max(1, current - 1));
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Materialposten kunde inte tas bort.'); }
  }

  return (
    <AppShell>
      <main className={`page-content ${styles.materialsPage}`}>
        <PageHeader title="Material" description="Följ material som registrerats i dina byggprojekt." action={<PrimaryAction onClick={() => projects[0] ? router.push(`/materials/new?projectId=${projects[0].id}`) : router.push('/projects')}>Lägg till material</PrimaryAction>} />

        <div className={styles.filters}>
          <label className={styles.search}><Search size={16} /><input placeholder="Sök material, kategori eller projekt..." aria-label="Sök material" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} /></label>
          <select className="field-control" aria-label="Filtrera materialtyp" value={type} onChange={(event) => { setType(event.target.value); setPage(1); }}><option value="All">Alla typer</option><option value="Material">Material</option><option value="Reuse">Återbruk</option><option value="Waste">Avfall</option></select>
          <select className="field-control" aria-label="Filtrera kategori" value={category} onChange={(event) => { setCategory(event.target.value); setPage(1); }}><option value="All">Alla kategorier</option>{categories.map((item) => <option key={item}>{item}</option>)}</select>
          <details className={styles.advanced}><summary>Fler filter</summary><div>
            <label>Projekt<select className="field-control" value={projectId} onChange={(event) => { setProjectId(event.target.value); setPage(1); }}><option value="All">Alla projekt</option>{projects.map((project) => <option value={project.id} key={project.id}>{project.name}</option>)}</select></label>
            <label>Utsläppsfaktor<select className="field-control" value={factorState} onChange={(event) => { setFactorState(event.target.value); setPage(1); }}><option value="All">Alla beräkningsstatusar</option><option value="available">Beräkning tillgänglig</option><option value="missing">Beräkning saknas</option></select></label>
          </div></details>
        </div>

        <div className={styles.tableMeta}>
          <span><Link href="/projects">Alla projekt</Link><b>/</b>{loading ? 'Hämtar materialposter...' : `${formatNumber(visible.length)} materialposter`}</span>
          <label>Sortera:<select aria-label="Sortera materialposter" value={sort} onChange={(event) => { setSort(event.target.value as SortMode); setPage(1); }}><option value="newest">Senast tillagda</option><option value="oldest">Äldsta först</option><option value="quantity">Största mängd</option><option value="emissions">Högst uppskattade utsläpp</option></select><span aria-hidden="true">↓</span></label>
        </div>

        {activeFilters && <button className="btn btn-ghost" onClick={clearFilters}>Rensa filter</button>}
        {error && <div className="form-message" role="alert">{error}<button className="btn btn-secondary" onClick={() => void load()}>Försök igen</button></div>}

        <section className={`table-card ${styles.tableCard}`}>
          <div className="table-top"><h2>Registrerade material</h2><button className={styles.export} onClick={exportCsv} disabled={!visible.length}><Download size={15} />Exportera CSV</button></div>
          {loading ? <div className="loading">Hämtar materialposter...</div> : visible.length === 0 ? <div className="empty"><h3>{entries.length ? 'Inga träffar' : 'Inga materialposter ännu'}</h3><p>{entries.length ? 'Ändra sökning eller filter och försök igen.' : 'Börja med att registrera material i ett projekt.'}</p>{entries.length ? <button className="btn btn-secondary" onClick={clearFilters}>Rensa filter</button> : <Link className="btn btn-primary" href="/projects">Visa projekt</Link>}</div> : <div className="table-wrap"><table><thead><tr><th>Material</th><th>Kategori</th><th>Typ</th><th>Mängd</th><th>Uppskattad CO₂e</th><th>Tillagt</th><th>Åtgärder</th></tr></thead><tbody>
            {pagedEntries.map((entry) => <tr key={entry.id}><td><Link className={styles.materialName} href={`/projects/${entry.projectId}?tab=materials`}>{entry.materialName}</Link></td><td>{entry.category}</td><td><span className={`${styles.entryType} ${entry.entryType === 'Reuse' ? styles.reuse : entry.entryType === 'Waste' ? styles.waste : ''}`}>{entryLabel(entry.entryType)}</span></td><td>{formatNumber(entry.quantity, 2)} {entry.unit}</td><td>{entry.estimatedCO2e === null ? <span className={styles.missing}>Saknas</span> : `${formatNumber(entry.estimatedCO2e, 2)} kg CO₂e`}</td><td>{formatDate(entry.createdAt)}</td><td><div className={styles.rowActions} data-entry-actions><button className="icon-btn" title="Fler åtgärder" aria-label={`Fler åtgärder för ${entry.materialName}`} aria-expanded={actionEntryId === entry.id} onClick={() => setActionEntryId((current) => current === entry.id ? null : entry.id)}><MoreHorizontal size={16} /></button>{actionEntryId === entry.id && <div className={styles.rowMenu}><Link href={`/projects/${entry.projectId}?tab=materials`} onClick={() => setActionEntryId(null)}>Visa projekt</Link><button onClick={() => { setEditing(entry); setActionEntryId(null); }}><Pencil size={14} />Redigera</button><button onClick={() => { setActionEntryId(null); void remove(entry); }}><Trash2 size={14} />Ta bort</button></div>}</div></td></tr>)}
          </tbody></table></div>}
          {!loading && visible.length > 0 && <div className={styles.tableFooter}><span>Visar {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, visible.length)} av {formatNumber(visible.length)} materialposter</span><div><button className="btn btn-secondary" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Föregående</button><button className="btn btn-secondary" disabled={page >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Nästa</button></div></div>}
        </section>
        <p className={styles.note}>Värden utan matchande utsläppsfaktor ingår inte i klimatberäkningen.</p>
      </main>
      {editing && <MaterialEntryDialog projectId={editing.projectId} entry={editing} onClose={() => setEditing(undefined)} onSaved={(saved) => { setEntries((current) => current.map((item) => item.id === saved.id ? saved : item)); setEditing(undefined); }} />}
    </AppShell>
  );
}
