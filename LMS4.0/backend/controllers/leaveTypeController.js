import connectDB from '../db.js';

export const getLeaveTypes = async (req, res) => {
  try {
    const db = await connectDB();
    const [rows] = await db.query('SELECT * FROM leave_types');
    res.json(rows);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
