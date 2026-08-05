// routes/auth.js
// contains register and login APIs.

import express from 'express';
import { register, login } from '../controllers/authController.js';

const router = express.Router();

// POST /api/auth/register
// Employee registration API.
// admin is created automatically in initDb.js.
router.post('/register', register);

// POST /api/auth/login
// Same login API is used by employee login and admin login.
// expectedRole tells backend which login page is being used.
router.post('/login', login);

export default router;
