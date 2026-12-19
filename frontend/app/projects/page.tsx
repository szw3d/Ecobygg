'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { LayoutGrid, List as ListIcon, MapPin, Search } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { PageHeader, PrimaryAction } from '@/components/PageParts';
import { ProjectCreateDialog } from '@/components/ProjectCreateDialog';
import { ProjectTable } from '@/components/ProjectTable';
import { api, formatNumber, formatDate, type Project, type ProjectStatus } from '@/lib/api';
import styles from './page.module.css';

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<ProjectStatus | 'All'>('All');
  const [dateYear, setDateYear] = useState('All');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [page, setPage] = useState(1);

  function loadProjects() {
    setLoading(true);
    setError('');
    api.projects().then(setProjects)
      .catch((cause) => setError(cause instanceof Error ? cause.message : 'Projekten kunde inte hämtas.'))
      .finally(() => setLoading(false));
  }

  useEffect(() => {
    let active = true;
    api.projects().then((items) => { if (active) setProjects(items); })
      .catch((cause) => { if (active) setError(cause instanceof Error ? cause.message : 'Projekten kunde inte hämtas.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  const visible = useMemo(() => projects.filter((project) =>
    (status === 'All' || project.status === status)
    && (dateYear === 'All' || project.startDate.slice(0, 4) === dateYear)
    && `${project.name} ${project.location}`.toLocaleLowerCase('sv-SE').includes(search.toLocaleLowerCase('sv-SE')),
  ).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)), [dateYear, projects, search, status]);
  const filtered = Boolean(search || status !== 'All' || dateYear !== 'All');
  const pageSize = 6;
  const pageCount = Math.max(1, Math.ceil(visible.length / pageSize));
  const pagedProjects = visible.slice((page - 1) * pageSize, page * pageSize);
  const years = [...new Set(projects.map((project) => project.startDate.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
  function clearFilters() { setSearch(''); setStatus('All'); setDateYear('All'); setPage(1); }

  return (
    <AppShell>
      <main className={`page-content ${styles.projectsPage}`}>
        <PageHeader title="Projekt" description="Hantera och följ upp alla dina byggprojekt." action={<PrimaryAction onClick={() => setCreating(true)}>Skapa projekt</PrimaryAction>} />
        <div className={`${styles.toolbar} toolbar`}>
          <label className={styles.search}><Search size={16} /><input aria-label="Sök projekt" placeholder="Sök projekt..." value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} /></label>
          <select className="field-control" aria-label="Filtrera efter status" value={status} onChange={(event) => { setStatus(event.target.value as ProjectStatus | 'All'); setPage(1); }}>
            <option value="All">Alla statusar</option><option value="Planned">Planerat</option><option value="InProgress">Pågående</option><option value="Completed">Avslutat</option>
          </select>
          <select className="field-control" aria-label="Filtrera efter startår" value={dateYear} onChange={(event) => { setDateYear(event.target.value); setPage(1); }}>
            <option value="All">Alla datum</option>{years.map((year) => <option value={year} key={year}>{year}</option>)}
          </select>
          <div className={styles.viewSwitch} aria-label="Välj visning">
            <button className={view === 'grid' ? styles.viewActive : ''} onClick={() => setView('grid')} aria-label="Rutnätsvy" aria-pressed={view === 'grid'}><LayoutGrid size={15} /><span>Rutnät</span></button>
            <span aria-hidden="true">/</span>
            <button className={view === 'list' ? styles.viewActive : ''} onClick={() => setView('list')} aria-label="Listvy" aria-pressed={view === 'list'}><ListIcon size={15} /><span>Lista</span></button>
          </div>
        </div>
        {filtered && <button className="btn btn-ghost" onClick={clearFilters}>Rensa filter</button>}
        {error && <div className="form-message" role="alert">{error}<button className="btn btn-secondary" onClick={loadProjects}>Försök igen</button></div>}

        <div className="section-label"><div><h2>Alla projekt</h2><span>{formatNumber(visible.length)} projekt · Senast uppdaterade först</span></div></div>

        {loading ? <section className="panel loading">Hämtar projekt...</section> : view === 'list' ? <section className={`table-card ${styles.listCard}`}><div className="table-top"><h2>Senaste projekt</h2><Link href="/projects" className={styles.viewAll}>Visa alla <span aria-hidden="true">→</span></Link></div><ProjectTable projects={pagedProjects} dashboard /></section> : visible.length === 0 ? (
          <section className="table-card"><div className="empty"><h3>{projects.length ? 'Inga träffar' : 'Inga projekt ännu'}</h3><p>{projects.length ? 'Ändra filter eller sökord.' : 'Skapa ert första projekt för att börja samla material- och miljöinformation.'}</p>{projects.length ? <button className="btn btn-secondary" onClick={clearFilters}>Rensa filter</button> : <button className="btn btn-primary" onClick={() => setCreating(true)}>Skapa projekt</button>}</div></section>
        ) : (
          <div className={styles.projectGrid}>
            {pagedProjects.map((project) => <Link href={`/projects/${project.id}`} className={`project-card ${styles.projectCard}`} key={project.id}>
              <h3>{project.name}</h3>
              <div className={styles.location}><MapPin size={14} />{project.location}, Sverige</div>
              <span className={`${styles.status} ${project.status === 'InProgress' ? styles.inProgress : project.status === 'Completed' ? styles.completed : styles.planned}`}>{({ Planned: 'Planerat', InProgress: 'Pågående', Completed: 'Avslutat' })[project.status]}</span>
              <p className={styles.summary}>{formatNumber(project.entryCount)} materialposter · {project.reusedQuantityKg > 0 ? `${formatNumber(project.reusedQuantityKg / 1000, 1)} t återbruk` : project.status === 'Planned' ? 'Under planering' : 'Inget återbruk registrerat'}</p>
              <small>Start {formatDate(project.startDate)} · Uppdaterad {formatDate(project.updatedAt)}</small>
            </Link>)}
          </div>
        )}

        {!loading && visible.length > 0 && <div className={styles.pagination}>
          <span>Visar {(page - 1) * pageSize + 1}–{Math.min(page * pageSize, visible.length)} av {formatNumber(visible.length)} projekt</span>
          <div><button className="btn btn-secondary" disabled={page <= 1} onClick={() => setPage((current) => Math.max(1, current - 1))}>Föregående</button><button className="btn btn-secondary" disabled={page >= pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))}>Nästa</button></div>
        </div>}
      </main>
      {creating && <ProjectCreateDialog onClose={() => setCreating(false)} onCreated={(project) => { setProjects((current) => [project, ...current]); setPage(1); setCreating(false); }} />}
    </AppShell>
  );
}
