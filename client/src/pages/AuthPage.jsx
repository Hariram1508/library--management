import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { BookOpen, Mail, Lock, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage({ mode }) {
  const isRegister = mode === 'register';
  const [form,setForm] = useState({name:'',email:'',password:''});
  const [error,setError] = useState('');
  const [busy,setBusy] = useState(false);
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try { isRegister ? await register(form) : await login({email:form.email,password:form.password}); navigate(location.state?.from || '/', {replace:true}); }
    catch(err) { setError(err.response?.data?.message || 'Something went wrong. Please try again.'); }
    finally { setBusy(false); }
  };
  return <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-emerald-950/[.06] bg-white shadow-[0_24px_70px_rgba(23,59,50,.12)] md:grid-cols-2">
    <div className="relative hidden min-h-[540px] flex-col justify-between overflow-hidden bg-forest p-10 text-white md:flex"><div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border border-white/10"/><div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full border border-white/10"/><BookOpen size={34}/><div className="relative"><p className="mb-4 text-xs font-bold uppercase tracking-[.25em] text-emerald-200">A world between covers</p><h2 className="font-display text-4xl leading-tight">Find your next<br/>favourite story.</h2><p className="mt-5 max-w-xs text-sm leading-6 text-emerald-100/70">Discover books, borrow with ease, and keep your reading journey moving.</p></div><span className="text-xs text-emerald-100/50">Leaf Library · Your reading home</span></div>
    <div className="p-7 sm:p-10"><div className="mb-8 md:hidden"><BookOpen className="text-forest" size={30}/></div><p className="text-xs font-bold uppercase tracking-[.2em] text-leaf">{isRegister?'Join the community':'Welcome back'}</p><h1 className="mt-2 font-display text-3xl font-bold text-forest">{isRegister?'Create account':'Sign in'}</h1><p className="mt-2 text-sm text-muted">{isRegister?'Create your member account to start borrowing.':'Enter your details to continue reading.'}</p>
      <form onSubmit={submit} className="mt-8 space-y-4">
        {isRegister && <label className="block text-sm font-semibold text-ink">Full name<div className="mt-2 flex items-center gap-2 rounded-xl border border-gray-200 px-3 transition focus-within:border-leaf/60 focus-within:ring-4 focus-within:ring-emerald-900/[.06]"><UserRound size={17} className="text-muted"/><input required minLength="2" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} className="w-full py-3 text-sm outline-none" placeholder="Your name"/></div></label>}
        <label className="block text-sm font-semibold text-ink">Email address<div className="mt-2 flex items-center gap-2 rounded-xl border border-gray-200 px-3 transition focus-within:border-leaf/60 focus-within:ring-4 focus-within:ring-emerald-900/[.06]"><Mail size={17} className="text-muted"/><input required type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} className="w-full py-3 text-sm outline-none" placeholder="you@example.com"/></div></label>
        <label className="block text-sm font-semibold text-ink">Password<div className="mt-2 flex items-center gap-2 rounded-xl border border-gray-200 px-3 transition focus-within:border-leaf/60 focus-within:ring-4 focus-within:ring-emerald-900/[.06]"><Lock size={17} className="text-muted"/><input required minLength="8" type="password" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} className="w-full py-3 text-sm outline-none" placeholder="At least 8 characters"/></div></label>
        {error && <p className="rounded-lg bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
        <button disabled={busy} className="w-full rounded-xl bg-forest py-3.5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-leaf hover:shadow-md disabled:cursor-wait disabled:opacity-60">{busy?'Please wait…':isRegister?'Create account':'Sign in'}</button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">{isRegister?'Already a member?':'New to Leaf Library?'} <Link className="font-bold text-leaf hover:underline" to={isRegister?'/login':'/register'}>{isRegister?'Sign in':'Create account'}</Link></p>
    </div>
  </div>;
}
