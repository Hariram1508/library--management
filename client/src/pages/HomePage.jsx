import { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, Sparkles, BookOpen, ArrowRight, X } from 'lucide-react';
import api from '../api';
import { useAuth } from '../context/AuthContext';
import BookCard from '../components/BookCard';

export default function HomePage() {
  const [books,setBooks]=useState([]); const [search,setSearch]=useState(''); const [category,setCategory]=useState('All');
  const [error,setError]=useState(''); const [notice,setNotice]=useState(''); const [loading,setLoading]=useState(true);
  const {user}=useAuth();
  const load=async()=>{try{setLoading(true);const {data}=await api.get('/books');setBooks(data.books);setError('');}catch(e){setError(e.response?.data?.message||'Cannot connect to server. Start the backend first.');}finally{setLoading(false);}};
  useEffect(()=>{load();},[]);
  const categories=useMemo(()=>['All',...new Set(books.map(b=>b.category).filter(Boolean))],[books]);
  const visible=books.filter(b=>(category==='All'||b.category===category)&&`${b.title} ${b.author} ${b.isbn||''}`.toLowerCase().includes(search.toLowerCase()));
  const availableCopies=books.reduce((total,book)=>total+(book.availableCopies||0),0);
  const borrow=async book=>{setNotice('');try{await api.post(`/loans/${book._id}/borrow`);setNotice(`“${book.title}” added to your borrowed books. Due in 14 days.`);load();}catch(e){setNotice(e.response?.data?.message||'Could not borrow this book.');}};
  return <div>
    <section className="relative isolate overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#173b32] via-[#1d493d] to-[#285c4b] px-7 py-11 text-white shadow-[0_22px_55px_rgba(23,59,50,.17)] sm:px-12 sm:py-16">
      <div className="absolute -right-10 -top-28 -z-10 h-80 w-80 rounded-full border border-white/10"/>
      <div className="absolute -bottom-44 right-40 -z-10 h-96 w-96 rounded-full border border-white/10"/>
      <div className="relative max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.2em] text-emerald-100"><Sparkles size={13}/> Your reading space</span>
        <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight sm:text-6xl">A good book is<br/><span className="text-emerald-200">a new beginning.</span></h1>
        <p className="mt-5 max-w-lg text-sm leading-7 text-emerald-100/75 sm:text-base">Explore the shelves, discover fresh perspectives, and borrow your next great read in just a few clicks.</p>
        <a href="#catalog" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-forest shadow-sm transition hover:-translate-y-0.5 hover:bg-emerald-100 hover:shadow-md">Explore collection <ArrowRight size={16}/></a>
        <div className="mt-9 flex gap-8 border-t border-white/15 pt-5">
          <div><p className="font-display text-2xl font-bold">{books.length}</p><p className="mt-1 text-xs text-emerald-100/65">Titles to explore</p></div>
          <div><p className="font-display text-2xl font-bold">{availableCopies}</p><p className="mt-1 text-xs text-emerald-100/65">Copies available</p></div>
        </div>
      </div>
      <div className="absolute bottom-8 right-12 hidden rotate-6 rounded-2xl border border-white/20 bg-white/10 p-5 shadow-xl backdrop-blur sm:block"><BookOpen size={48} className="text-emerald-100"/><p className="mt-3 font-display text-xl">Read more.</p><p className="text-xs text-emerald-100/60">Worry less.</p></div>
    </section>
    <section id="catalog" className="scroll-mt-28 pt-12">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-leaf">The collection</p><h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-forest">Find your next read</h2><p className="mt-2 text-sm text-muted">Browse our curated library collection.</p></div>
        <div className="rounded-full border border-emerald-950/[.07] bg-white/80 px-3.5 py-2 text-xs font-semibold text-muted shadow-sm">{loading?'Updating collection…':`${visible.length} of ${books.length} books`}</div>
      </div>
      <div className="mt-7 flex flex-col gap-3 rounded-2xl border border-emerald-950/[.06] bg-white/70 p-3 shadow-sm sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-emerald-950/[.08] bg-white px-4 transition focus-within:border-leaf/50 focus-within:ring-4 focus-within:ring-emerald-900/[.06]">
          <Search size={18} className="shrink-0 text-muted"/>
          <input aria-label="Search books" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by title, author or ISBN…" className="w-full bg-transparent py-3 text-sm outline-none"/>
          {search&&<button type="button" aria-label="Clear search" onClick={()=>setSearch('')} className="rounded-full p-1 text-muted transition hover:bg-emerald-50 hover:text-forest"><X size={15}/></button>}
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-emerald-950/[.08] bg-white px-3 transition focus-within:border-leaf/50 focus-within:ring-4 focus-within:ring-emerald-900/[.06]"><SlidersHorizontal size={16} className="text-muted"/><select aria-label="Filter by category" value={category} onChange={e=>setCategory(e.target.value)} className="min-w-32 bg-transparent py-3 text-sm font-semibold text-forest outline-none">{categories.map(c=><option key={c}>{c}</option>)}</select></div>
      </div>
      {notice&&<p role="status" className="mt-4 rounded-xl border border-emerald-900/10 bg-emerald-50 p-3 text-sm font-medium text-forest">{notice}</p>}
      {error&&<div role="alert" className="mt-5 flex flex-col justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700 sm:flex-row sm:items-center"><span>{error}</span><button onClick={load} className="shrink-0 rounded-lg bg-white px-3 py-2 text-xs font-bold text-rose-700 shadow-sm transition hover:bg-rose-100">Try again</button></div>}
      {loading?<div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading books">{[1,2,3,4].map(item=><div key={item} className="overflow-hidden rounded-2xl border border-emerald-950/[.06] bg-white"><div className="h-52 animate-pulse bg-emerald-50"/><div className="space-y-3 p-5"><div className="h-4 w-3/4 animate-pulse rounded bg-emerald-50"/><div className="h-3 w-1/2 animate-pulse rounded bg-emerald-50"/><div className="mt-5 h-8 animate-pulse rounded bg-emerald-50"/></div></div>)}</div>:visible.length?<div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{visible.map(book=><BookCard key={book._id} book={book} onBorrow={borrow} isLoggedIn={!!user} isAdmin={user?.role==='admin'}/>)}</div>:!error&&<div className="mt-7 rounded-3xl border border-dashed border-emerald-900/15 bg-white/60 py-16 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-emerald-50 text-leaf"><BookOpen size={27}/></span><p className="mt-4 font-display text-lg font-bold text-forest">No books found</p><p className="mt-1 text-sm text-muted">Try a different search or category.</p>{(search||category!=='All')&&<button onClick={()=>{setSearch('');setCategory('All');}} className="mt-4 rounded-lg px-3 py-2 text-sm font-bold text-leaf transition hover:bg-emerald-50">Clear filters</button>}</div>}
    </section>
  </div>;
}
