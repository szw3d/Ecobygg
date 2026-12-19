'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowRight, FolderKanban, Leaf, Package, Recycle } from 'lucide-react';
import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { ProjectCreateDialog } from '@/components/ProjectCreateDialog';
import { ProjectTable } from '@/components/ProjectTable';
import { api, formatNumber, quantitySummary, type Entry, type Project } from '@/lib/api';
import styles from './page.module.css';

const typeNames = { Material: 'Material', Reuse: 'Återbruk', Waste: 'Avfall' } as const;
const typeColors = { Material: '#347a59', Reuse: '#71a982', Waste: '#d7b579' } as const;
const formatToday = () => new Intl.DateTimeFormat('sv-SE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());

export default function DashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [allEntries, setAllEntries] = useState<Entry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [creating, setCreating] = useState(false);
  const [dateLabel, setDateLabel] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const items = await api.projects();
      const entriesByProject = await Promise.all(items.map((project) => api.entries(project.id)));
      setProjects(items);
      setAllEntries(entriesByProject.flat());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Det gick inte att hämta informationen.');
    } finally {
      setDateLabel(formatToday());
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    async function initialLoad() {
      try {
        const items = await api.projects();
        const entriesByProject = await Promise.all(items.map((project) => api.entries(project.id)));
        if (active) {
          setProjects(items);
          setAllEntries(entriesByProject.flat());
        }
      } catch (reason) {
        if (active) setError(reason instanceof Error ? reason.message : 'Det gick inte att hämta informationen.');
      } finally {
        if (active) {
          setDateLabel(formatToday());
          setLoading(false);
        }
      }
    }
    void initialLoad();
    return () => { active = false; };
  }, []);

  const categoryCounts = useMemo(() => {
    const counts = allEntries.reduce<Record<string, number>>((result, entry) => {
      result[entry.category] = (result[entry.category] ?? 0) + 1;
      return result;
    }, {});
    return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 6);
  }, [allEntries]);

  const entryCounts = useMemo(() => ({
    Material: allEntries.filter((entry) => entry.entryType === 'Material').length,
    Reuse: allEntries.filter((entry) => entry.entryType === 'Reuse').length,
    Waste: allEntries.filter((entry) => entry.entryType === 'Waste').length,
  }), [allEntries]);
  const totalEntries = allEntries.length;
  const distribution = totalEntries
    ? `conic-gradient(${typeColors.Material} 0 ${entryCounts.Material / totalEntries * 100}%, ${typeColors.Reuse} ${entryCounts.Material / totalEntries * 100}% ${(entryCounts.Material + entryCounts.Reuse) / totalEntries * 100}%, ${typeColors.Waste} ${(entryCounts.Material + entryCounts.Reuse) / totalEntries * 100}% 100%)`
    : 'conic-gradient(#e6e9e3 0 100%)';
  const totalEmissions = projects.reduce((sum, project) => sum + (project.estimatedCO2e ?? 0), 0);
  const emissionProjects = projects.filter((project) => project.estimatedCO2e !== null).length;
  const reuseEntries = allEntries.filter((entry) => entry.entryType === 'Reuse');
  const projectsWithoutEntries = projects.filter((project) => project.entryCount === 0);
  const wasteWithoutDestination = allEntries.filter((entry) => entry.entryType === 'Waste' && (!entry.wasteDestination || entry.wasteDestination === 'Ej angivet'));
  const entriesWithoutCalculation = allEntries.filter((entry) => entry.estimatedCO2e === null);
  const maxCategoryCount = Math.max(1, ...categoryCounts.map(([, count]) => count));

  return (
    <AppShell>
      <main className={`page-content ${styles.dashboard}`}>
        <div className={styles.heading}>
          <div>
            <h1>God morgon, Anders</h1>
            <p>Här är en översikt över dina byggprojekt.</p>
          </div>
          <div className={styles.headingActions}>
            <button type="button" className="btn btn-primary" onClick={() => setCreating(true)}>＋ Skapa projekt</button>
            <time>{dateLabel || ' '}</time>
          </div>
        </div>

        {error && <div className="form-message" role="alert">{error} <button className="btn btn-secondary" onClick={() => void loadDashboard()}>Försök igen</button></div>}

        <section className={styles.metrics} aria-label="Projektöversikt">
          <article className={styles.metric}><span>Aktiva projekt</span><strong>{loading ? '—' : formatNumber(projects.filter((project) => project.status === 'InProgress').length)}</strong><small>{loading ? 'Hämtar projekt...' : 'Pågående projekt i arbetsytan'}</small><FolderKanban aria-hidden="true" /></article>
          <article className={styles.metric}><span>Materialposter</span><strong>{loading ? '—' : formatNumber(totalEntries)}</strong><small>Registrerade i arbetsytan</small><Package aria-hidden="true" /></article>
          <article className={styles.metric}><span>Registrerat återbruk</span><strong>{loading ? '—' : quantitySummary(reuseEntries)}</strong><small>Dokumenterade poster, ej verifierade</small><Recycle aria-hidden="true" /></article>
          <article className={styles.metric}><span>Uppskattade utsläpp</span><strong>{loading ? '—' : emissionProjects ? `${formatNumber(totalEmissions, 1)} kg` : '—'}</strong><small>{emissionProjects ? 'kg CO₂e · beräknat med valda faktorer' : 'Saknar användbara utsläppsfaktorer'}</small><Leaf aria-hidden="true" /></article>
        </section>

        <div className={styles.charts}>
          <section className={`panel ${styles.chartPanel}`}>
            <h2 className="panel-title">Materialöversikt</h2>
            <p className="panel-subtitle">Antal registrerade poster per materialkategori</p>
            {loading ? <div className="loading">Hämtar projektdata...</div> : !categoryCounts.length ? <div className="empty"><p>Diagrammet visas när ni har registrerat material.</p></div> : (
              <div className={styles.categoryChart} role="img" aria-label={`Antal materialposter per kategori: ${categoryCounts.map(([category, count]) => `${category}: ${count}`).join(', ')}`}>
                {categoryCounts.map(([category, count], index) => <div className={styles.categoryRow} key={category}><span>{category}</span><div className={styles.track}><i style={{ width: `${Math.max(3, count / maxCategoryCount * 100)}%`, background: ['#347a59', '#71a982', '#a8c8af', '#b9d1be', '#c9dccd', '#d7e4d8'][index] }} /></div><b>{formatNumber(count)}</b></div>)}
              </div>
            )}
          </section>

          <section className={`panel ${styles.chartPanel}`}>
            <h2 className="panel-title">Materialfördelning</h2>
            <p className="panel-subtitle">Andel registrerade materialposter</p>
            {loading ? <div className="loading">Hämtar projektdata...</div> : !totalEntries ? <div className="empty"><p>Fördelningen visas när poster har registrerats.</p></div> : (
              <div className={styles.donutLayout}>
                <div className={styles.donut} role="img" aria-label={`${totalEntries} materialposter`} style={{ background: distribution }}><span>{formatNumber(totalEntries)}<small>poster</small></span></div>
                <ul className={styles.legend}>{(Object.keys(typeNames) as Array<keyof typeof typeNames>).map((type) => <li key={type}><i style={{ background: typeColors[type] }} />{typeNames[type]}<span>{Math.round(entryCounts[type] / totalEntries * 100)} %</span></li>)}</ul>
              </div>
            )}
          </section>
        </div>

        <section className={`table-card ${styles.recent}`}>
          <div className="table-top"><h2>Senaste projekt</h2><Link href="/projects" className={styles.viewAll}>Visa alla <ArrowRight size={14} /></Link></div>
          {loading ? <div className="loading">Hämtar projekt...</div> : error ? null : <ProjectTable projects={[...projects].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)).slice(0, 3)} dashboard />}
        </section>

        <details className={`panel ${styles.checklist}`}>
          <summary><span>Att komplettera</span><small>Påminnelser baserade på sparade uppgifter</small></summary>
          {loading ? <div className="loading">Kontrollerar projektdata...</div> : projectsWithoutEntries.length + wasteWithoutDestination.length + entriesWithoutCalculation.length === 0 ? <p className={styles.clear}>Alla kontrollerade uppgifter är ifyllda.</p> : <ul>
            {projectsWithoutEntries.length > 0 && <li><span>{formatNumber(projectsWithoutEntries.length)} projekt utan materialposter</span><Link href="/projects">Visa projekt <ArrowRight size={13} /></Link></li>}
            {wasteWithoutDestination.length > 0 && <li><span>{formatNumber(wasteWithoutDestination.length)} avfallsposter utan angiven destination</span><Link href="/reuse-waste">Granska avfall <ArrowRight size={13} /></Link></li>}
            {entriesWithoutCalculation.length > 0 && <li><span>{formatNumber(entriesWithoutCalculation.length)} poster utan beräknad CO₂e</span><Link href="/climate-impact">Granska underlag <ArrowRight size={13} /></Link></li>}
          </ul>}
        </details>
      </main>
      {creating && <ProjectCreateDialog onClose={() => setCreating(false)} onCreated={(project) => { setProjects((current) => [project, ...current]); setCreating(false); }} />}
    </AppShell>
  );
}
