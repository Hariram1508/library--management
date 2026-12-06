import Book from '../models/Book.js';
import User from '../models/User.js';
import Loan from '../models/Loan.js';

export async function stats(_req, res) {
  const [books, members, activeLoans, overdueLoans, recentLoans] = await Promise.all([
    Book.countDocuments(), User.countDocuments({ role: 'member' }),
    Loan.countDocuments({ status: 'borrowed' }),
    Loan.countDocuments({ status: 'borrowed', dueAt: { $lt: new Date() } }),
    Loan.find().populate('user', 'name').populate('book', 'title').sort({ createdAt: -1 }).limit(6)
  ]);
  res.json({ stats: { books, members, activeLoans, overdueLoans }, recentLoans });
}
