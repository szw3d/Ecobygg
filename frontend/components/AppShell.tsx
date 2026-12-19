'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { FileText, FolderKanban, LayoutDashboard, Leaf, Menu, Package, Recycle, Search, Settings, X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

const links = [
  { label: 'Översikt', href: '/dashboard', Icon: LayoutDashboard },
  { label: 'Projekt', href: '/projects', Icon: FolderKanban },
  { label: 'Material', href: '/materials', Icon: Package },
  { label: 'Återbruk och avfall', href: '/reuse-waste', Icon: Recycle },
  { label: 'Klimatpåverkan', href: '/climate-impact', Icon: Leaf },
  { label: 'Rapporter', href: '/reports', Icon: FileText },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [menu, setMenu] = useState<'account' | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  function submitSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) return;
    router.push(`/materials?q=${encodeURIComponent(query.trim())}`);
    setSearchOpen(false);
  }

  useEffect(() => {
    function dismiss(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) setMenu(null);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenu(null);
        setSidebarOpen(false);
      }
    }
    document.addEventListener('mousedown', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('mousedown', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  const current = links.find((item) => pathname === item.href
    || (item.href === '/projects' && pathname.startsWith('/projects/'))
    || (item.href === '/materials' && pathname.startsWith('/materials/'))
    || (item.href === '/reports' && pathname.startsWith('/reports/')));
  const title = pathname.startsWith('/projects/') ? 'Projektdetaljer' : current?.label ?? (pathname === '/settings' ? 'Inställningar' : 'EcoBygg');

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="sidebar-scrim" aria-label="Stäng navigering" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`} aria-label="Sidomeny">
        <Link href="/dashboard" className="brand" onClick={() => setSidebarOpen(false)}><div className="brand-mark" aria-hidden="true" /><div className="brand-name">EcoBygg</div></Link>
        <div className="workspace-label">NORDISK BYGG AB</div>
        <div className="nav-label">Arbetsyta</div>
        <nav className="nav-list" aria-label="Huvudnavigation">
          {links.map(({ label, href, Icon }) => <Link key={href} href={href} aria-label={label} title={label} className={`nav-link ${current?.href === href ? 'active' : ''}`} aria-current={current?.href === href ? 'page' : undefined} onClick={() => setSidebarOpen(false)}><Icon size={18} /><span>{label}</span></Link>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="nav-label">Övrigt</div>
          <Link href="/settings" aria-label="Inställningar" title="Inställningar" className={`nav-link ${pathname === '/settings' ? 'active' : ''}`} onClick={() => setSidebarOpen(false)}><Settings size={18} /><span>Inställningar</span></Link>
          <div className="user-card"><div className="avatar photo-avatar" aria-hidden="true" /><div><div className="user-name">Anders Lindberg</div><div className="user-role">Projektledare</div></div></div>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button className="mobile-menu-button" aria-label={sidebarOpen ? 'Stäng meny' : 'Öppna meny'} aria-expanded={sidebarOpen} onClick={() => setSidebarOpen((open) => !open)}>{sidebarOpen ? <X size={21} /> : <Menu size={21} />}</button>
          <div className="crumb">{pathname === '/dashboard' ? 'Arbetsyta' : 'EcoBygg'} <span style={{ margin: '0 8px', color: '#b3bbb4' }}>/</span><strong>{title}</strong></div>
          <div className="top-actions">
            <form className={`search-top ${searchOpen ? 'search-open' : ''}`} onSubmit={submitSearch}>
              <button type="button" className="search-trigger" aria-label={searchOpen ? 'Stäng sökning' : 'Öppna sökning'} onClick={() => setSearchOpen((open) => !open)}><Search size={15} /></button>
              <input aria-label="Sök projekt eller material" placeholder="Sök projekt, material..." value={query} onChange={(event) => setQuery(event.target.value)} />
            </form>
            <div className="menu-anchor" ref={menuRef}>
              <button className="avatar avatar-button photo-avatar" aria-label="Kontomeny för Anders Lindberg" aria-expanded={menu === 'account'} onClick={() => setMenu(menu === 'account' ? null : 'account')}><span className="sr-only">AL</span></button>
              {menu === 'account' && <div className="dropdown-panel account-menu"><strong>Anders Lindberg</strong><small>Projektledare</small><Link href="/settings" onClick={() => setMenu(null)}>Min profil och företag</Link></div>}
            </div>
          </div>
        </header>
        {children}
      </div>
    </div>
  );
}
