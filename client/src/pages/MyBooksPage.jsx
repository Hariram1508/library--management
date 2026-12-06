import { useEffect, useState } from 'react';
import { BookOpen, RotateCcw } from 'lucide-react';
import api from '../api';
export default function MyBooksPage(){
 const [loans,setLoans]=useState([]);const [error,setError]=useState('');const [notice,setNotice]=useState('');
 const load=()=>api.get('/loans/my').then(r=>setLoans(r.data.loans)).catch(e=>setError(e.response?.data?.message||'Could not load loans.'));
 useEffect(()=>{load();},[]);
 const returnBook=async id=>{try{await api.patch(`/loans/${id}/return`);setNotice('Book returned successfully.');load();}catch(e){setError(e.response?.data?.message||'Return failed.');}};
 const date=d=>new Date(d).toLocaleDateString('en-IN',{day:'numeric',month:'short',year:'numeric'});
 return <div><p className="text-xs font-bold uppercase tracking-[.2em] text-leaf">Your account</p><h1 className="mt-2 font-display text-3xl font-bold text-forest">My borrowed books</h1><p className="mt-2 text-sm text-muted">Keep track of what you are reading and when to return it.</p>
 {notice&&<p className="mt-5 rounded-xl bg-emerald-50 p-3 text-sm text-forest">{notice}</p>}{error&&<p className="mt-5 rounded-xl bg-rose-50 p-3 text-sm text-rose-600">{error}</p>}
 <div className="mt-7 space-y-3">{loans.map(l=><div key={l._id} className="flex flex-col gap-4 rounded-2xl border border-emerald-950/5 bg-white p-5 shadow-soft sm:flex-row sm:items-center"><div className="grid h-14 w-12 shrink-0 place-items-center rounded-lg bg-emerald-50 text-forest"><BookOpen/></div><div className="flex-1"><h3 className="font-display text-lg font-bold text-forest">{l.book?.title||'Book removed'}</h3><p className="text-sm text-muted">{l.book?.author||''}</p><p className="mt-2 text-xs text-muted">Borrowed {date(l.borrowedAt)} · Due {date(l.dueAt)}</p></div><div className="flex items-center gap-3"><span className={`rounded-full px-3 py-1 text-xs font-bold ${l.status==='returned'?'bg-gray-100 text-gray-500':new Date(l.dueAt)<new Date()?'bg-rose-50 text-rose-600':'bg-emerald-50 text-leaf'}`}>{l.status==='returned'?'Returned':new Date(l.dueAt)<new Date()?'Overdue':'Borrowed'}</span>{l.status==='borrowed'&&<button onClick={()=>returnBook(l._id)} className="flex items-center gap-2 rounded-lg bg-forest px-3 py-2 text-xs font-bold text-white hover:bg-leaf"><RotateCcw size={14}/> Return</button>}</div></div>)}
 {!loans.length&&!error&&<div className="rounded-2xl bg-white py-16 text-center"><BookOpen className="mx-auto text-leaf" size={34}/><p className="mt-3 font-semibold text-forest">Your reading list is empty</p><p className="mt-1 text-sm text-muted">Visit Discover books to borrow your first book.</p></div>}</div></div>;
}
