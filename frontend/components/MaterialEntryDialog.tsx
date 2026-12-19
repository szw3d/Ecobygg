'use client';

import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { api, type EmissionFactor, type Entry, type EntryType, type MaterialCondition } from '@/lib/api';
import { useDialogAccessibility } from '@/lib/useDialogAccessibility';

type EntryInput = Omit<Entry, 'id' | 'projectId' | 'emissionFactorName' | 'emissionFactorSource' | 'estimatedCO2e' | 'createdAt' | 'updatedAt'>;
export function MaterialEntryDialog({ projectId, entry, onClose, onSaved }: { projectId: number; entry?: Entry; onClose: () => void; onSaved: (entry: Entry) => void }) {
  const [factors, setFactors] = useState<EmissionFactor[]>([]); const [saving, setSaving] = useState(false); const [error, setError] = useState(''); const [type, setType] = useState<EntryType>(entry?.entryType ?? 'Material');
  const dialogRef = useRef<HTMLElement>(null);
  useDialogAccessibility(dialogRef, onClose);
  useEffect(() => { api.factors().then(setFactors).catch(() => setFactors([])); }, []);
  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setSaving(true); setError(''); const form = new FormData(event.currentTarget);
    const rawFactor = String(form.get('factor') || '');
    const data: EntryInput = { materialName: String(form.get('materialName')), category: String(form.get('category')), entryType: type, quantity: Number(form.get('quantity')), unit: String(form.get('unit')), condition: type === 'Reuse' ? String(form.get('condition')) as MaterialCondition : null, wasteDestination: type === 'Waste' ? String(form.get('destination') || 'Ej angivet') : null, emissionFactorId: rawFactor ? Number(rawFactor) : null };
    try { const saved = entry ? await api.updateEntry(entry.id, data) : await api.createEntry(projectId, data); onSaved(saved); }
    catch (e) { setError(e instanceof Error ? e.message : 'Materialet kunde inte sparas.'); }
    finally { setSaving(false); }
  }
  return <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}><section ref={dialogRef} tabIndex={-1} className="modal" role="dialog" aria-modal="true" aria-labelledby="entry-title"><div style={{ display: 'flex', justifyContent: 'space-between' }}><div><h2 id="entry-title">{entry ? 'Redigera material' : 'Lägg till material'}</h2><p>Registrera material, återbruk eller byggavfall i projektet.</p></div><button className="icon-btn" onClick={onClose} aria-label="Stäng"><X size={18}/></button></div><form onSubmit={submit}><div className="form-grid">
    <div className="form-field full"><label htmlFor="entry-material">Materialnamn *</label><input id="entry-material" className="form-control" name="materialName" required minLength={2} defaultValue={entry?.materialName}/></div>
    <div className="form-field"><label htmlFor="entry-category">Kategori *</label><select id="entry-category" className="form-control" name="category" required defaultValue={entry?.category ?? 'Betong'}>{['Betong','Trä','Stål','Isolering','Glas','Plast','Övrigt'].map((x) => <option key={x}>{x}</option>)}</select></div>
    <div className="form-field"><label htmlFor="entry-type">Typ av registrering *</label><select id="entry-type" className="form-control" value={type} onChange={(e) => setType(e.target.value as EntryType)}><option value="Material">Material</option><option value="Reuse">Återbruk</option><option value="Waste">Avfall</option></select></div>
    <div className="form-field"><label htmlFor="entry-quantity">Mängd *</label><input id="entry-quantity" className="form-control" name="quantity" type="number" min="0.001" step="0.001" required defaultValue={entry?.quantity}/></div>
    <div className="form-field"><label htmlFor="entry-unit">Enhet *</label><select id="entry-unit" className="form-control" name="unit" defaultValue={entry?.unit ?? 'kg'}>{['kg','ton','m³','m²','st'].map((x) => <option key={x}>{x}</option>)}</select></div>
    {type === 'Reuse' && <div className="form-field"><label htmlFor="entry-condition">Skick *</label><select id="entry-condition" className="form-control" name="condition" required defaultValue={entry?.condition ?? ''}><option value="" disabled>Välj skick</option><option value="Good">Bra skick</option><option value="NeedsRepair">Behöver repareras</option><option value="Unusable">Ej användbart</option></select></div>}
    {type === 'Waste' && <div className="form-field"><label htmlFor="entry-destination">Avfallsdestination</label><select id="entry-destination" className="form-control" name="destination" defaultValue={entry?.wasteDestination ?? 'Ej angivet'}><option>Ej angivet</option><option>Återvinning</option><option>Energiåtervinning</option><option>Deponi</option><option>Annat</option></select></div>}
    <div className="form-field full"><label htmlFor="entry-factor">Utsläppsfaktor (valfritt)</label><select id="entry-factor" className="form-control" name="factor" defaultValue={entry?.emissionFactorId ?? ''}><option value="">Ingen utsläppsfaktor vald</option>{factors.map((f) => <option key={f.id} value={f.id}>{f.materialName} · {f.kgCO2ePerUnit} kg CO₂e/{f.unit} · {f.source}{f.isVerified ? ' (verifierad)' : ' (ej verifierad)'}</option>)}</select><small style={{ color: '#737D75' }}>Beräkning görs endast när enhet och utsläppsfaktor matchar. Kontrollera källans omfattning och årtal.</small></div>
    </div>{error && <div className="form-message" role="alert">{error}</div>}<div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={onClose}>Avbryt</button><button type="submit" className="btn btn-primary" disabled={saving}>{saving ? 'Sparar...' : 'Spara material'}</button></div></form></section></div>;
}
