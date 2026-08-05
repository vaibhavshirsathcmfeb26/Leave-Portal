// routes/leaveTypes.js
// Leave types are read-only for the app. Admin add/edit/delete functionality has been removed.

import express from 'express';
import { verifyToken } from '../middleware/authMiddleware.js';
import { getLeaveTypes } from '../controllers/leaveTypeController.js';

const router = express.Router();

// GET /api/leave-types
// Employees use this list while applying for leave.
router.get('/', verifyToken, getLeaveTypes);

export default router;
