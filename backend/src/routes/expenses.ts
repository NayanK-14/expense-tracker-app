import express, { Response } from 'express';
import { body, validationResult } from 'express-validator';
import { authenticateToken, AuthRequest } from '../middleware/auth';
import { dbGet, dbAll, dbRun } from '../database';

const router = express.Router();

// All routes require authentication
router.use(authenticateToken);

// Get all expenses for the authenticated user
router.get('/', async (req: AuthRequest, res: Response) => {
  try {
    const expenses = await dbAll(
      'SELECT * FROM expenses WHERE user_id = ? ORDER BY created_at DESC',
      [req.userId]
    );
    res.json(expenses);
  } catch (error) {
    console.error('Get expenses error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get expense by ID
router.get('/:id', async (req: AuthRequest, res: Response) => {
  try {
    const expense = await dbGet(
      'SELECT * FROM expenses WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    res.json(expense);
  } catch (error) {
    console.error('Get expense error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new expense
router.post(
  '/',
  [
    body('category').notEmpty().withMessage('Category is required'),
    body('amount').isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
    body('comments').optional().isString(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { category, amount, comments } = req.body;

      const result = await dbRun(
        'INSERT INTO expenses (user_id, category, amount, comments) VALUES (?, ?, ?, ?)',
        [req.userId, category, amount, comments || null]
      );

      const expenseId = (result as any).lastID;
      const newExpense = await dbGet('SELECT * FROM expenses WHERE id = ?', [expenseId]);

      res.status(201).json({
        message: 'Expense created successfully',
        expense: newExpense,
      });
    } catch (error) {
      console.error('Create expense error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Update expense
router.put(
  '/:id',
  [
    body('category').optional().notEmpty().withMessage('Category cannot be empty'),
    body('amount').optional().isFloat({ min: 0 }).withMessage('Amount must be a positive number'),
    body('comments').optional().isString(),
  ],
  async (req: AuthRequest, res: Response) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      // Check if expense exists and belongs to user
      const existingExpense = await dbGet(
        'SELECT * FROM expenses WHERE id = ? AND user_id = ?',
        [req.params.id, req.userId]
      );

      if (!existingExpense) {
        return res.status(404).json({ error: 'Expense not found' });
      }

      const { category, amount, comments } = req.body;
      const updates: string[] = [];
      const values: any[] = [];

      if (category !== undefined) {
        updates.push('category = ?');
        values.push(category);
      }
      if (amount !== undefined) {
        updates.push('amount = ?');
        values.push(amount);
      }
      if (comments !== undefined) {
        updates.push('comments = ?');
        values.push(comments || null);
      }

      updates.push('updated_at = CURRENT_TIMESTAMP');
      values.push(req.params.id, req.userId);

      await dbRun(
        `UPDATE expenses SET ${updates.join(', ')} WHERE id = ? AND user_id = ?`,
        values
      );

      const updatedExpense = await dbGet(
        'SELECT * FROM expenses WHERE id = ? AND user_id = ?',
        [req.params.id, req.userId]
      );

      res.json({
        message: 'Expense updated successfully',
        expense: updatedExpense,
      });
    } catch (error) {
      console.error('Update expense error:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Delete expense
router.delete('/:id', async (req: AuthRequest, res: Response) => {
  try {
    // Check if expense exists and belongs to user
    const existingExpense = await dbGet(
      'SELECT * FROM expenses WHERE id = ? AND user_id = ?',
      [req.params.id, req.userId]
    );

    if (!existingExpense) {
      return res.status(404).json({ error: 'Expense not found' });
    }

    await dbRun('DELETE FROM expenses WHERE id = ? AND user_id = ?', [
      req.params.id,
      req.userId,
    ]);

    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    console.error('Delete expense error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get expenses by category for visualization
router.get('/stats/categories', async (req: AuthRequest, res: Response) => {
  try {
    const stats = await dbAll(
      `SELECT category, SUM(amount) as total 
       FROM expenses 
       WHERE user_id = ? 
       GROUP BY category`,
      [req.userId]
    );
    res.json(stats);
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;


