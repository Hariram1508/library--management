import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BookOpen, LayoutDashboard, Library, LogOut, UserRound, ClipboardList } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const nav = [
    { to: '/', label: 'Discover books', icon: Library },
    ...(user ? [{ to: '/my-books', label: 'My borrowed books', icon: ClipboardList }] : []),
    ...(user?.role === 'admin' ? [{ to: '/admin', label: 'Admin dashboard', icon: LayoutDashboard }] : [])
  ];
  return <div className="min-h-screen bg-cream">
    <header className="sticky top-0 z-30 border-b border-emerald-950/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <Link to="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-forest text-white"><BookOpen size={21}/></span><span><span className="block font-display text-xl font-bold text-forest">Leaf Library</span><span className="block text-[10px] font-bold uppercase tracking-[.22em] text-muted">Read · Return · Repeat</span></span></Link>
        <nav className="hidden items-center gap-1 md:flex">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({isActive}) => `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-white text-forest shadow-sm' : 'text-muted hover:bg-white/70 hover:text-forest'}`}><n.icon size={16}/>{n.label}</NavLink>)}</nav>
        <div className="flex items-center gap-3">
          {user ? <><span className="hidden text-sm font-semibold text-forest sm:block">Hi, {user.name.split(' ')[0]}</span><button onClick={() => {logout(); navigate('/');}} className="flex items-center gap-2 rounded-xl border border-emerald-950/10 px-3 py-2 text-sm font-semibold text-forest hover:bg-white"><LogOut size={16}/> <span className="hidden sm:inline">Sign out</span></button></> : <Link to="/login" className="rounded-xl bg-forest px-4 py-2.5 text-sm font-bold text-white hover:bg-leaf">Sign in</Link>}
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto px-5 pb-3 md:hidden">{nav.map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'} className={({isActive})=>`whitespace-nowrap rounded-lg px-3 py-2 text-xs font-bold ${isActive?'bg-forest text-white':'bg-white text-muted'}`}>{n.label}</NavLink>)}</div>
    </header>
    <main className="mx-auto max-w-7xl px-5 py-8 md:py-10">{children}</main>
    <footer className="mt-16 border-t border-emerald-950/10 px-5 py-8 text-center text-xs text-muted">A little more reading makes a brighter day. <span className="font-semibold text-forest">© Leaf Library</span></footer>
  </div>;
}
