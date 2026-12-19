import type { ReactNode } from 'react';
import { Plus } from 'lucide-react';

export function PageHeader({ eyebrow, title, description, action }: { eyebrow?: string; title: string; description: string; action?: ReactNode }) {
  return <div className="page-head"><div>{eyebrow && <div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1><p>{description}</p></div>{action}</div>;
}
export function PrimaryAction({ children = 'Skapa projekt', onClick }: { children?: ReactNode; onClick?: () => void }) {
  return <button className="btn btn-primary" onClick={onClick}><Plus size={16}/>{children}</button>;
}
export function StatCard({ label, value, note, icon }: { label: string; value: string; note: string; icon: ReactNode }) {
  return <section className="stat-card"><div className="stat-head"><span>{label}</span><div className="stat-icon">{icon}</div></div><div className="stat-value">{value}</div><div className="stat-foot">{note}</div></section>;
}
