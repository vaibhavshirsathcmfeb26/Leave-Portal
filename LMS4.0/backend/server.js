// server.js
// Backend starting point.
// This file creates Express app, connects middleware, initializes DB, and connects routes.

import express from 'express';
import cors from 'cors';
import initDb from './initDb.js';

import authRoutes from './routes/auth.js';
import leaveTypeRoutes from './routes/leaveTypes.js';
import leaveRoutes from './routes/leaves.js';
import dashboardRoutes from './routes/dashboard.js';

const app = express();
const port = 5000;

// cors allows React frontend running on another port to call this backend.
app.use(cors());

// express.json() allows backend to read JSON body from frontend requests.
app.use(express.json());

// Initialize database and tables when server starts.
initDb().catch(err => {
  console.error('Failed to initialize database', err);
});

// API routes.
app.use('/api/auth', authRoutes);
app.use('/api/leave-types', leaveTypeRoutes);
app.use('/api/leaves', leaveRoutes);
app.use('/api/dashboard', dashboardRoutes);

app.listen(port, () => {
  console.log(`Backend server running on http://localhost:${port}`);
});


app.get('/', (req, res) => {
  res.send('LMS Backend Running Successfully');
});
