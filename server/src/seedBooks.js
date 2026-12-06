import 'dotenv/config';
import mongoose from 'mongoose';
import Book from './models/Book.js';

const books = [
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    category: 'Classics',
    description: 'A witty classic about family, first impressions, and finding love.',
    totalCopies: 4
  },
  {
    title: 'The Adventures of Sherlock Holmes',
    author: 'Arthur Conan Doyle',
    category: 'Mystery',
    description: 'A collection of memorable investigations featuring Sherlock Holmes and Dr. Watson.',
    totalCopies: 3
  },
  {
    title: 'Frankenstein',
    author: 'Mary Shelley',
    category: 'Classics',
    description: 'A gothic novel exploring ambition, responsibility, and what it means to be human.',
    totalCopies: 3
  },
  {
    title: "Alice's Adventures in Wonderland",
    author: 'Lewis Carroll',
    category: 'Fantasy',
    description: 'A curious journey through a world of playful characters and unexpected logic.',
    totalCopies: 2
  },
  {
    title: 'The Time Machine',
    author: 'H. G. Wells',
    category: 'Science Fiction',
    description: 'A time traveller journeys far into the future and encounters a changed world.',
    totalCopies: 2
  },
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Classics',
    description: 'A portrait of ambition, wealth, and longing in the Jazz Age.',
    totalCopies: 3
  },
  {
    title: 'The Hobbit',
    author: 'J. R. R. Tolkien',
    category: 'Fantasy',
    description: 'Bilbo Baggins leaves home on an adventure with a company of dwarves.',
    totalCopies: 3
  },
  {
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    description: 'A young shepherd sets out on a journey in search of a long-held dream.',
    totalCopies: 2
  },
  {
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Personal Development',
    description: 'A practical guide to building helpful routines through small, consistent changes.',
    totalCopies: 2
  },
  {
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    description: 'Short stories and lessons about how people think about money and financial decisions.',
    totalCopies: 2
  },
  {
    title: 'Ponniyin Selvan: Book One',
    author: 'Kalki Krishnamurthy',
    category: 'Tamil Literature',
    description: 'The opening volume of a celebrated Tamil historical adventure set in the Chola era.',
    totalCopies: 2
  },
  {
    title: 'Thirukkural',
    author: 'Thiruvalluvar',
    category: 'Tamil Literature',
    description: 'A classic collection of concise Tamil couplets on virtue, society, and love.',
    totalCopies: 4
  }
];

async function seedBooks() {
  if (!process.env.MONGO_URI) {
    throw new Error('MONGO_URI is required. Add it to server/.env before seeding.');
  }

  await mongoose.connect(process.env.MONGO_URI);
  const result = await Book.bulkWrite(
    books.map(book => ({
      updateOne: {
        filter: { title: book.title, author: book.author },
        update: { $setOnInsert: { ...book, availableCopies: book.totalCopies } },
        upsert: true
      }
    }))
  );
  console.log(`Starter catalogue ready: ${result.upsertedCount} books added; existing books left unchanged.`);
}

try {
  await seedBooks();
} catch (error) {
  console.error('Book seeding failed:', error.message);
  process.exitCode = 1;
} finally {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
}
