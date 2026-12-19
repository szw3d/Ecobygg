'use client';

import { useEffect, useState } from 'react';
import { api, formatNumber, type EmissionFactor } from '@/lib/api';

export function EmissionFactorManager() {
  const [factors, setFactors] = useState<EmissionFactor[]>([]);
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  async function refresh() {
    setLoading(true);
    try { setFactors(await api.factors()); setError(''); }
    catch (cause) { setError(cause instanceof Error ? cause.message : 'Utsläppsfaktorerna kunde inte hämtas.'); }
    finally { setLoading(false); }
  }

  useEffect(() => {
    let active = true;
    api.factors().then((items) => { if (active) setFactors(items); })
      .catch((cause: unknown) => { if (active) setError(cause instanceof Error ? cause.message : 'Utsläppsfaktorerna kunde inte hämtas.'); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, []);

  async function synchronize() {
    setSyncing(true); setError(''); setMessage('');
    try {
      const result = await api.syncFactors();
      setMessage(`Klimatdatabasen ${result.version} är uppdaterad. ${result.added} nya och ${result.updated} uppdaterade faktorer.`);
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Boverkets klimatdatabas kunde inte hämtas just nu.');
    } finally { setSyncing(false); }
  }

  return <section className="panel" style={{ maxWidth: 1040, marginTop: 16 }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
      <div>
        <h2 className="panel-title">Utsläppsfaktorer från Boverket</h2>
        <p className="panel-subtitle" style={{ lineHeight: 1.65, maxWidth: 680, marginBottom: 8 }}>
          EcoBygg hämtar automatiskt generiska klimatdata från Boverkets svenska klimatdatabas. Katalogen synkroniseras när API:t startar och därefter en gång per dygn.
        </p>
      </div>
      <button type="button" className="btn btn-secondary" onClick={() => void synchronize()} disabled={syncing}>
        {syncing ? 'Synkroniserar…' : 'Uppdatera från Boverket'}
      </button>
    </div>
    <div className="info" style={{ margin: '12px 0 18px', lineHeight: 1.6 }}>
      Faktorerna gäller modul A1–A3 och använder Boverkets konservativa generiska värde. De är inte produktspecifika EPD-värden. Enheten måste stämma exakt med materialposten för att CO₂e ska beräknas.
      {' '}Källa: <a href="https://www.boverket.se/sv/om-boverket/oppna-data/boverkets-klimatdatabas/" target="_blank" rel="noreferrer">Boverkets klimatdatabas</a>.
    </div>
    {error && <div className="form-message" role="alert">{error}</div>}
    {message && <div className="success-message" role="status">{message}</div>}
    <div className="table-wrap" style={{ marginTop: 18 }}>
      {loading ? <div className="loading">Hämtar faktorer…</div> : factors.length ? <table>
        <thead><tr><th>Material</th><th>Utsläppsfaktor</th><th>Källa</th><th>Version</th><th>Typ av data</th></tr></thead>
        <tbody>{factors.map((factor) => <tr key={factor.id}>
          <td>{factor.materialName}</td>
          <td>{formatNumber(factor.kgCO2ePerUnit, 6)} kg CO₂e/{factor.unit}</td>
          <td>{factor.source}{factor.sourceReference && <div><a href={factor.sourceReference} target="_blank" rel="noreferrer">Visa API-post</a></div>}</td>
          <td>{factor.sourceVersion ?? '—'}</td>
          <td>Generiskt A1–A3</td>
        </tr>)}</tbody>
      </table> : <div className="empty">
        <p>Faktorerna laddas automatiskt när API:t är tillgängligt.</p>
        <button type="button" className="btn btn-primary" onClick={() => void synchronize()} disabled={syncing}>{syncing ? 'Synkroniserar…' : 'Hämta från Boverket'}</button>
      </div>}
    </div>
    {!loading && factors.length > 0 && <p className="panel-subtitle" style={{ marginTop: 14 }}>{formatNumber(factors.length)} automatiskt importerade faktorer</p>}
  </section>;
}
