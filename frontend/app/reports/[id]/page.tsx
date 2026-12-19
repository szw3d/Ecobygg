'use client';

import Link from 'next/link';
import { useParams, useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { api, formatDate, formatNumber, type Entry, type Project } from '@/lib/api';

const titles: Record<string, string> = {
  materials: 'Materialöversikt',
  reuse: 'Återbruks- och avfallsrapport',
  climate: 'Klimatsammanställning',
};

export default function ReportDetailPage() {
  return <Suspense fallback={<div className="loading">Hämtar rapport...</div>}><ReportDetailContent/></Suspense>;
}

function ReportDetailContent() {
  const params = useParams<{ id: string }>();
  const search = useSearchParams();
  const type = search.get('type') ?? 'materials';
  const id = Number(params.id);
  const [project, setProject] = useState<Project | null>(null);
  const [entries, setEntries] = useState<Entry[]>([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.project(id), api.entries(id)])
      .then(([nextProject, nextEntries]) => { setProject(nextProject); setEntries(nextEntries); })
      .catch((cause) => setError(cause instanceof Error ? cause.message : 'Rapporten kunde inte hämtas.'))
      .finally(() => setLoading(false));
  }, [id]);

  const visible = useMemo(
    () => type === 'reuse' ? entries.filter((entry) => entry.entryType !== 'Material') : entries,
    [entries, type],
  );
  const total = visible.reduce((sum, entry) => sum + (entry.estimatedCO2e ?? 0), 0);
  const generatedAt = new Intl.DateTimeFormat('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date());

  function exportCsv() {
    const header = ['Projekt', 'Plats', 'Material', 'Kategori', 'Typ', 'Mängd', 'Enhet', 'Skick', 'Avfallsdestination', 'Utsläppsfaktor', 'Källa', 'Uppskattad kg CO2e', 'Datum'];
    const rows = visible.map((entry) => [project?.name, project?.location, entry.materialName, entry.category, entry.entryType, entry.quantity, entry.unit, entry.condition ?? '', entry.wasteDestination ?? '', entry.emissionFactorName ?? '', entry.emissionFactorSource ?? '', entry.estimatedCO2e ?? '', entry.createdAt]);
    const csv = [header, ...rows].map((row) => row.map((value) => { const text = typeof value === 'number' ? new Intl.NumberFormat('sv-SE', { useGrouping: false, maximumFractionDigits: 6 }).format(value) : String(value ?? ''); return `"${text.replaceAll('"', '""')}"`; }).join(';')).join('\r\n');
    const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `ecobygg-${id}-${type}.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return <AppShell><main className="page-content">
    <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', gap: 8, marginBottom: 15 }}>
      <Link href="/reports" className="btn btn-secondary">← Rapporter</Link>
      {project && <div style={{ display: 'flex', gap: 8 }}><button className="btn btn-secondary" onClick={exportCsv}>Exportera CSV</button><button className="btn btn-primary" onClick={() => window.print()}>Skriv ut / Spara som PDF</button></div>}
    </div>
    {loading ? <section className="panel loading">Hämtar rapport...</section> : error ? <div className="form-message" role="alert">{error}</div> : project && <article className="report-page">
      <header className="report-head"><div><div className="eyebrow">EcoBygg · Projektdokumentation</div><h1>{titles[type] ?? titles.materials}</h1><p>{project.name} · {project.location}</p></div><div style={{ textAlign: 'right', fontSize: 11, color: '#737D75' }}>Genererad<br/>{generatedAt}</div></header>
      <section style={{ padding: '22px 0' }}><h2 style={{ fontSize: 16 }}>Projektuppgifter</h2><p style={{ fontSize: 12, lineHeight: 1.8 }}>Plats: {project.location}<br/>Startdatum: {formatDate(project.startDate)}<br/>Status: {({ Planned: 'Planerat', InProgress: 'Pågående', Completed: 'Avslutat' })[project.status]}</p><h2 style={{ fontSize: 16, marginTop: 24 }}>Sammanfattning</h2><p style={{ fontSize: 12 }}>Antal poster: {formatNumber(visible.length)} · Uppskattade utsläpp från poster med faktor: {formatNumber(total, 2)} kg CO₂e</p></section>
      <section><h2 style={{ fontSize: 16 }}>Registrerade uppgifter</h2>{visible.length ? <div className="table-wrap"><table className="report-table"><thead><tr><th>Material</th><th>Kategori / typ</th><th>Mängd</th><th>Utsläppsfaktor / källa</th><th>Uppskattad CO₂e</th><th>Datum</th></tr></thead><tbody>{visible.map((entry) => <tr key={entry.id}><td>{entry.materialName}</td><td>{entry.category} · {({ Material: 'Material', Reuse: 'Återbruk', Waste: 'Avfall' })[entry.entryType]}</td><td>{formatNumber(entry.quantity, 2)} {entry.unit}</td><td>{entry.emissionFactorName ? `${entry.emissionFactorName} · ${entry.emissionFactorSource ?? 'Källa saknas'}` : 'Ingen faktor vald'}</td><td>{entry.estimatedCO2e === null ? 'Saknas' : `${formatNumber(entry.estimatedCO2e, 2)} kg CO₂e`}</td><td>{formatDate(entry.createdAt)}</td></tr>)}</tbody></table></div> : <p style={{ color: '#737D75', fontSize: 12 }}>Inga poster av den här typen finns i projektet.</p>}</section>
      <section style={{ marginTop: 24 }}><h2 style={{ fontSize: 16 }}>Metod och begränsningar</h2><p className="report-note">CO₂e-värden är uppskattningar baserade på registrerade materialuppgifter och valda utsläppsfaktorer. Beräkning visas endast när faktor och enhet är kompatibla. Saknade faktorer anges som saknade data. Detta underlag är inte en certifierad klimatdeklaration eller en fullständig LCA.</p></section>
      <footer style={{ borderTop: '1px solid #E6E9E3', marginTop: 28, paddingTop: 14, fontSize: 10, color: '#737D75' }}>EcoBygg · Dokumentation baserad på projektets sparade data · {generatedAt}</footer>
    </article>}
  </main></AppShell>;
}
