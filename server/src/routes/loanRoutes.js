import { Router } from 'express';
import { borrowBook, myLoans, allLoans, returnBook } from '../controllers/loanController.js';
import { protect, adminOnly } from '../middleware/auth.js';
const router = Router();
router.get('/my', protect, myLoans);
router.get('/', protect, adminOnly, allLoans);
router.post('/:bookId/borrow', protect, borrowBook);
router.patch('/:loanId/return', protect, returnBook);
export default router;
