import Book from '../models/Book.js';
import Loan from '../models/Loan.js';

export async function borrowBook(req, res) {
  const book = await Book.findById(req.params.bookId);
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  if (book.availableCopies < 1) return res.status(400).json({ message: 'No copies are available right now.' });
  const existing = await Loan.findOne({ user: req.user._id, book: book._id, status: 'borrowed' });
  if (existing) return res.status(400).json({ message: 'You have already borrowed this book.' });
  book.availableCopies -= 1;
  await book.save();
  const dueAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000);
  const loan = await Loan.create({ user: req.user._id, book: book._id, dueAt });
  res.status(201).json({ loan, message: 'Book borrowed successfully. Return it within 14 days.' });
}
export async function myLoans(req, res) {
  const loans = await Loan.find({ user: req.user._id }).populate('book', 'title author coverUrl category').sort({ createdAt: -1 });
  res.json({ loans });
}
export async function allLoans(_req, res) {
  const loans = await Loan.find().populate('user', 'name email').populate('book', 'title author').sort({ createdAt: -1 });
  res.json({ loans });
}
export async function returnBook(req, res) {
  const loan = await Loan.findById(req.params.loanId);
  if (!loan) return res.status(404).json({ message: 'Loan not found.' });
  if (req.user.role !== 'admin' && String(loan.user) !== String(req.user._id)) return res.status(403).json({ message: 'You cannot return another member’s book.' });
  if (loan.status === 'returned') return res.status(400).json({ message: 'This book has already been returned.' });
  loan.status = 'returned';
  loan.returnedAt = new Date();
  await loan.save();
  await Book.findByIdAndUpdate(loan.book, { $inc: { availableCopies: 1 } });
  res.json({ message: 'Book returned successfully.' });
}
