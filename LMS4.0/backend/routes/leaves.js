// routes/leaves.js
// Leave request APIs for employees and admins.

import express from 'express';
import { verifyToken, verifyAdmin } from '../middleware/authMiddleware.js';
import { applyLeave, getMyLeaves, cancelLeave, getAllLeaves, updateLeaveStatus } from '../controllers/leaveController.js';

const router = express.Router();

// POST /api/leaves
// Employee applies for leave.
router.post('/', verifyToken, applyLeave);

// GET /api/leaves/my
// Employee sees their own leave history.
router.get('/my', verifyToken, getMyLeaves);

// PUT /api/leaves/:id/cancel
// Employee can cancel only their own pending leave.
router.put('/:id/cancel', verifyToken, cancelLeave);

// GET /api/leaves/all
// Admin sees every employee leave request.
router.get('/all', verifyAdmin, getAllLeaves);

// PUT /api/leaves/:id/status
// Admin approves or rejects pending leave.
router.put('/:id/status', verifyAdmin, updateLeaveStatus);

export default router;
