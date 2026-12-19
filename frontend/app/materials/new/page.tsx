'use client';

import { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AppShell } from '@/components/AppShell';
import { PageHeader } from '@/components/PageParts';
import { api, type EmissionFactor, type EntryType, type Project, type MaterialCondition, formatNumber } from '@/lib/api';
import styles from './page.module.css';

export default function NewMaterialPage() {
  return <Suspense fallback={<div className="loading">Hämtar projekt...</div>}><NewMaterialContent /></Suspense>;
}

function NewMaterialContent() {
  const search = useSearchParams();
  const router = useRouter();
  const initialProjectId = Number(search.get('projectId')) || 0;
  const [projects, setProjects] = useState<Project[]>([]);
  const [factors, setFactors] = useState<EmissionFactor[]>([]);
  const [projectId, setProjectId] = useState(initialProjectId);
  const [type, setType] = useState<EntryType>('Material');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [materialName, setMaterialName] = useState('');
  const [category, setCategory] = useState('Betong');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('kg');
  const [condition, setCondition] = useState<MaterialCondition | ''>('');
  const [destination, setDestination] = useState('Ej angivet');
  const [factorId, setFactorId] = useState('');

  useEffect(() => {
    Promise.all([api.projects(), api.factors()]).then(([availableProjects, availableFactors]) => {
      setProjects(availableProjects);
      setFactors(availableFactors);
      if ((!initialProjectId || !availableProjects.some((project) => project.id === initialProjectId)) && availableProjects[0]) setProjectId(availableProjects[0].id);
    }).catch((cause) => setError(cause instanceof Error ? cause.message : 'Projekt eller utsläppsfaktorer kunde inte hämtas.'));
  }, [initialProjectId]);

  const selectedProject = projects.find((project) => project.id === projectId);
  const factor = factors.find((item) => item.id === Number(factorId));
  const quantityValue = Number(quantity);
  const compatible = factor !== undefined && factor.unit.toLowerCase() === unit.toLowerCase();
  const estimate = useMemo(() => compatible && quantityValue > 0 ? quantityValue * factor!.kgCO2ePerUnit : null, [compatible, quantityValue, factor]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!projectId) { setError('Välj ett projekt innan du sparar materialet.'); return; }
    setSaving(true); setError('');
    const data = new FormData(event.currentTarget);
    try {
      await api.createEntry(projectId, {
        materialName: String(data.get('materialName')),
        category,
        entryType: type,
        quantity: quantityValue,
        unit,
        condition: type === 'Reuse' ? condition || null : null,
        wasteDestination: type === 'Waste' ? destination : null,
        emissionFactorId: factorId ? Number(factorId) : null,
      });
      router.push(`/projects/${projectId}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Materialet kunde inte sparas.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <AppShell>
      <main className={`page-content ${styles.entryPage}`}>
        <PageHeader title="Lägg till material" description="Registrera material eller dokumentera återbruk och avfall." />
        <div className={styles.entryLayout}>
          <form className={`panel ${styles.formPanel}`} onSubmit={submit}>
            <header className={styles.formHeader}>
              <h2>Materialuppgifter</h2>
              {selectedProject ? <p>Projekt: {selectedProject.name} · {selectedProject.location}</p> : <label className={styles.projectSelect}>Projekt *<select value={projectId || ''} onChange={(event) => setProjectId(Number(event.target.value))} required><option value="" disabled>Välj projekt</option>{projects.map((project) => <option value={project.id} key={project.id}>{project.name} · {project.location}</option>)}</select></label>}
            </header>

            <div className={styles.formGrid}>
              <label className={styles.field}>Materialnamn *<input name="materialName" value={materialName} onChange={(event) => setMaterialName(event.target.value)} required minLength={2} maxLength={160} placeholder="Exempel: Betong C30/37" /></label>
              <label className={styles.field}>Kategori *<select value={category} onChange={(event) => setCategory(event.target.value)}>{['Betong', 'Trä', 'Stål', 'Isolering', 'Glas', 'Plast', 'Övrigt'].map((item) => <option key={item}>{item}</option>)}</select></label>

              <fieldset className={`${styles.field} ${styles.typeField}`}>
                <legend>Typ av registrering *</legend>
                <div role="radiogroup" aria-label="Typ av registrering" className={styles.segmented}>
                  {([['Material', 'Material'], ['Reuse', 'Återbruk'], ['Waste', 'Avfall']] as const).map(([value, label]) => <button type="button" role="radio" aria-checked={type === value} className={type === value ? styles.selected : ''} key={value} onClick={() => { setType(value); setCondition(''); }}>{label}</button>)}
                </div>
              </fieldset>

              <label className={styles.field}>Mängd *<input type="number" min="0.001" step="0.001" required value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder="0" /></label>
              <label className={styles.field}>Enhet *<select value={unit} onChange={(event) => setUnit(event.target.value)}>{[['kg', 'Kilogram (kg)'], ['ton', 'Ton (ton)'], ['m³', 'Kubikmeter (m³)'], ['m²', 'Kvadratmeter (m²)'], ['st', 'Stycken (st)']].map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>

              {type === 'Reuse' && <label className={styles.field}>Materialets skick *<select required value={condition} onChange={(event) => setCondition(event.target.value as MaterialCondition)}><option value="">Välj skick</option><option value="Good">Gott skick</option><option value="NeedsRepair">Behöver repareras</option><option value="Unusable">Ej användbart</option></select></label>}
              {type === 'Waste' && <label className={styles.field}>Avfallsdestination<select value={destination} onChange={(event) => setDestination(event.target.value)}><option>Ej angivet</option><option>Återvinning</option><option>Energiåtervinning</option><option>Deponi</option><option>Annat</option></select></label>}

              <label className={`${styles.field} ${type === 'Material' ? styles.factorField : ''}`}>Utsläppsfaktor<select value={factorId} onChange={(event) => setFactorId(event.target.value)}><option value="">Ingen matchande faktor</option>{factors.map((item) => <option key={item.id} value={item.id}>{item.materialName} · {formatNumber(item.kgCO2ePerUnit, 4)} kg CO₂e/{item.unit} · {item.source}{item.isVerified ? ' · verifierad' : ' · ej verifierad'}</option>)}</select><small>Valfritt. Beräkning sker bara när faktorns enhet stämmer med den valda enheten.</small></label>
            </div>

            {!factor && <p className={styles.factorNote}>Ingen utsläppsfaktor vald.<small>Materialet kan sparas och kompletteras senare.</small></p>}
            {factor && !compatible && <p className={styles.factorNote}>Enheten matchar inte utsläppsfaktorns enhet.<small>Välj en kompatibel enhet för att kunna visa en uppskattning.</small></p>}
            {error && <div className="form-message" role="alert">{error}</div>}
            <footer className={styles.formActions}><button type="button" className="btn btn-secondary" onClick={() => router.push(selectedProject ? `/projects/${projectId}` : '/projects')}>Avbryt</button><button type="submit" className="btn btn-primary" disabled={saving || !projects.length}>{saving ? 'Sparar...' : 'Spara material'}</button></footer>
          </form>

          <aside className={`panel ${styles.environmentPanel}`}>
            <h2>Miljöinformation</h2>
            <dl>
              <div><dt>Valt material</dt><dd>{materialName || '—'}</dd></div>
              <div><dt>Mängd</dt><dd>{quantity ? `${formatNumber(quantityValue, 2)} ${unit}` : '—'}</dd></div>
              <div><dt>Typ</dt><dd>{type === 'Reuse' ? 'Återbruk' : type === 'Waste' ? 'Avfall' : 'Material'}</dd></div>
              <div><dt>Emissionsfaktor</dt><dd>{factor ? `${factor.materialName} · ${factor.unit}` : 'Saknas'}</dd></div>
            </dl>
            <section className={styles.result}>
              <h3>{estimate === null ? 'Beräkning ej tillgänglig' : 'Uppskattad klimatpåverkan'}</h3>
              <p>{estimate === null ? factor ? 'Enheten matchar inte utsläppsfaktorns enhet.' : 'Emissionsfaktor saknas. Materialet kan ändå sparas och kompletteras senare.' : `${formatNumber(estimate, 3)} kg CO₂e`}</p>
              {factor && <small>Källa: {factor.source}{factor.sourceVersion ? ` · ${factor.sourceVersion}` : ''}{factor.isVerified ? ' · verifierad' : ' · ej verifierad'}</small>}
            </section>
          </aside>
        </div>
        <p className={styles.footnote}>* Obligatoriska fält. Återbruk dokumenteras som registrerat, inte automatiskt verifierat.</p>
      </main>
    </AppShell>
  );
}
