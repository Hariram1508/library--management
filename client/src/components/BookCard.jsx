import { BookOpen, UserRound, ArrowUpRight } from 'lucide-react';
export default function BookCard({ book, onBorrow, isLoggedIn, isAdmin }) {
  return <article className="group overflow-hidden rounded-2xl border border-emerald-950/5 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-lg">
    <div className="relative flex h-52 items-center justify-center overflow-hidden bg-gradient-to-br from-[#e7eee5] to-[#d4e2d7]">
      {book.coverUrl ? <img src={book.coverUrl} alt={book.title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/> : <div className="flex h-36 w-28 flex-col items-center justify-center rounded-r-lg bg-forest px-3 text-center text-white shadow-xl"><BookOpen size={25} className="mb-3 opacity-70"/><span className="line-clamp-3 font-display text-sm font-bold">{book.title}</span><span className="mt-2 text-[9px] uppercase tracking-widest opacity-60">{book.author}</span></div>}
      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-forest">{book.category}</span>
    </div>
    <div className="p-5"><h3 className="line-clamp-1 font-display text-lg font-bold text-ink">{book.title}</h3><p className="mt-1 flex items-center gap-1.5 text-sm text-muted"><UserRound size={14}/>{book.author}</p>
      <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-4"><span className={`text-xs font-bold ${book.availableCopies > 0 ? 'text-leaf' : 'text-rose-500'}`}>{book.availableCopies > 0 ? `${book.availableCopies} available` : 'Currently unavailable'}</span>
      {!isAdmin && <button disabled={!isLoggedIn || book.availableCopies < 1} onClick={()=>onBorrow(book)} className="flex items-center gap-1 rounded-lg bg-forest px-3 py-2 text-xs font-bold text-white transition hover:bg-leaf disabled:cursor-not-allowed disabled:bg-gray-300">{isLoggedIn?'Borrow book': 'Sign in'}<ArrowUpRight size={13}/></button>}
      </div>
    </div>
  </article>;
}
