// routes/dashboard.js
// Dashboard APIs for employee balance and admin stats.

import express from 'express';
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js';
import { getMyBalances, getAdminStats } from '../controllers/dashboardController.js';

const router = express.Router();

// GET /api/dashboard/my-balances
// Employee can see their own leave balances.
router.get('/my-balances', verifyToken, getMyBalances);

// GET /api/dashboard/admin-stats
// Admin can see system-level dashboard numbers.
router.get('/admin-stats', verifyAdmin, getAdminStats);

export default router;
