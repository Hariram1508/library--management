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
    <header className="sticky top-0 z-30 border-b border-emerald-950/[.07] bg-cream/85 shadow-[0_4px_24px_rgba(23,59,50,.035)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5">
        <Link to="/" className="flex items-center gap-3 rounded-xl focus-visible:outline-offset-4"><span className="grid h-11 w-11 place-items-center rounded-2xl bg-forest text-white shadow-[0_6px_16px_rgba(23,59,50,.18)] transition-transform hover:-rotate-3"><BookOpen size={21}/></span><span><span className="block font-display text-xl font-bold tracking-tight text-forest">Leaf Library</span><span className="block text-[10px] font-bold uppercase tracking-[.22em] text-muted">Read · Return · Repeat</span></span></Link>
        <nav className="hidden items-center gap-1 rounded-2xl border border-emerald-950/[.06] bg-white/55 p-1 md:flex">{nav.map(n => <NavLink key={n.to} to={n.to} end={n.to === '/'} className={({isActive}) => `flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition ${isActive ? 'bg-white text-forest shadow-sm' : 'text-muted hover:bg-white/75 hover:text-forest'}`}><n.icon size={16}/>{n.label}</NavLink>)}</nav>
        <div className="flex items-center gap-3">
          {user ? <><span className="hidden items-center gap-2 text-sm font-semibold text-forest sm:flex"><span className="grid h-8 w-8 place-items-center rounded-full bg-emerald-100 text-leaf"><UserRound size={15}/></span>Hi, {user.name.split(' ')[0]}</span><button onClick={() => {logout(); navigate('/');}} className="flex items-center gap-2 rounded-xl border border-emerald-950/10 bg-white/60 px-3 py-2 text-sm font-semibold text-forest transition hover:border-emerald-900/20 hover:bg-white"><LogOut size={16}/> <span className="hidden sm:inline">Sign out</span></button></> : <Link to="/login" className="rounded-xl bg-forest px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-leaf hover:shadow-md">Sign in</Link>}
        </div>
      </div>
      <div className="flex gap-2 overflow-x-auto px-5 pb-3 md:hidden">{nav.map(n=><NavLink key={n.to} to={n.to} end={n.to==='/'} className={({isActive})=>`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition ${isActive?'bg-forest text-white shadow-sm':'border border-emerald-950/[.06] bg-white/75 text-muted'}`}><n.icon size={14}/>{n.label}</NavLink>)}</div>
    </header>
    <main className="mx-auto min-h-[calc(100vh-190px)] max-w-7xl px-5 py-8 md:py-10">{children}</main>
    <footer className="mt-16 border-t border-emerald-950/10 px-5 py-8 text-center text-xs text-muted">A little more reading makes a brighter day. <span className="font-semibold text-forest">© Leaf Library</span></footer>
  </div>;
}
