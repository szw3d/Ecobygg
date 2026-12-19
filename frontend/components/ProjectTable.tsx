import Link from 'next/link';
import { ArrowUpRight, MoreHorizontal } from 'lucide-react';
import { formatDate, formatNumber, statusLabel, type Project } from '@/lib/api';

export function ProjectTable({ projects, compact = false, dashboard = false }: { projects: Project[]; compact?: boolean; dashboard?: boolean }) {
  if (!projects.length) return <div className="empty"><h3>Inga projekt ännu</h3><p>Skapa ert första projekt för att börja samla material- och miljöinformation.</p></div>;
  return <div className="table-wrap"><table><thead><tr><th>Projekt</th><th>Plats</th><th>Status</th><th>{dashboard ? 'Material' : 'Materialposter'}</th>{dashboard ? <th>Uppdaterat</th> : <th>Startdatum</th>}{!compact && !dashboard && <th>Senast uppdaterad</th>}<th></th></tr></thead><tbody>{projects.map((p) => <tr key={p.id}><td><Link href={`/projects/${p.id}`} className="project-name">{p.name}</Link></td><td>{p.location}</td><td><span className={`badge ${p.status === 'InProgress' ? 'badge-live' : p.status === 'Completed' ? 'badge-done' : 'badge-plan'}`}>{statusLabel(p.status)}</span></td><td>{formatNumber(p.entryCount)} {dashboard ? 'poster' : ''}</td><td>{formatDate(dashboard ? p.updatedAt : p.startDate)}</td>{!compact && !dashboard && <td>{formatDate(p.updatedAt)}</td>}<td><Link className="icon-btn" href={`/projects/${p.id}`} aria-label={`Öppna ${p.name}`}>{dashboard ? <MoreHorizontal size={16}/> : <ArrowUpRight size={16}/>}</Link></td></tr>)}</tbody></table></div>;
}
