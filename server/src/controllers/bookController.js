import Book from '../models/Book.js';
import Loan from '../models/Loan.js';

export async function getBooks(req, res) {
  const { search = '', category = '' } = req.query;
  const filter = {};
  if (search) filter.$or = ['title', 'author', 'isbn'].map(k => ({ [k]: { $regex: search, $options: 'i' } }));
  if (category) filter.category = category;
  const books = await Book.find(filter).sort({ createdAt: -1 });
  res.json({ books });
}
export async function getBook(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  res.json({ book });
}
export async function createBook(req, res) {
  const data = { ...req.body };
  data.availableCopies = data.totalCopies;
  const book = await Book.create(data);
  res.status(201).json({ book });
}
export async function updateBook(req, res) {
  const book = await Book.findById(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  const activeLoans = await Loan.countDocuments({ book: book._id, status: 'borrowed' });
  const total = Number(req.body.totalCopies ?? book.totalCopies);
  if (total < activeLoans) return res.status(400).json({ message: `At least ${activeLoans} copies are currently borrowed.` });
  const borrowed = book.totalCopies - book.availableCopies;
  Object.assign(book, req.body);
  book.totalCopies = total;
  book.availableCopies = total - borrowed;
  await book.save();
  res.json({ book });
}
export async function deleteBook(req, res) {
  const active = await Loan.exists({ book: req.params.id, status: 'borrowed' });
  if (active) return res.status(400).json({ message: 'Cannot delete a book while copies are borrowed.' });
  const book = await Book.findByIdAndDelete(req.params.id);
  if (!book) return res.status(404).json({ message: 'Book not found.' });
  res.json({ message: 'Book deleted.' });
}
