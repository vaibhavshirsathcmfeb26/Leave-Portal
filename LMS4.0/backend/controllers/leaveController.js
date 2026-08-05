import connectDB from '../db.js';

export const applyLeave = async (req, res) => {
  try {
    const { leave_type_id, start_date, end_date, reason } = req.body;
    const user_id = req.userId;

    if (!leave_type_id || !start_date || !end_date) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    // Calculate leave days. +1 makes date range inclusive.
    const start = new Date(start_date);
    const end = new Date(end_date);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;

    const db = await connectDB();

    // Check if employee has enough leave balance.
    const [balances] = await db.query('SELECT balance FROM leave_balances WHERE user_id = ? AND leave_type_id = ?', [user_id, leave_type_id]);
    const balance = balances.length > 0 ? balances[0].balance : 0;

    if (balance < diffDays) {
      return res.status(400).json({ message: `Insufficient leave balance. You have ${balance} days left.` });
    }

    // Save request as pending. Admin will approve/reject later.
    await db.query(
      'INSERT INTO leave_requests (user_id, leave_type_id, start_date, end_date, reason, status) VALUES (?, ?, ?, ?, ?, ?)',
      [user_id, leave_type_id, start_date, end_date, reason, 'pending']
    );

    res.status(201).json({ message: 'Leave request submitted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMyLeaves = async (req, res) => {
  try {
    const db = await connectDB();

    const [requests] = await db.query(`
      SELECT lr.*, lt.name as leave_type_name
      FROM leave_requests lr
      JOIN leave_types lt ON lr.leave_type_id = lt.id
      WHERE lr.user_id = ?
      ORDER BY lr.created_at DESC
    `, [req.userId]);

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const cancelLeave = async (req, res) => {
  try {
    const db = await connectDB();
    const [requests] = await db.query('SELECT status, user_id FROM leave_requests WHERE id = ?', [req.params.id]);

    if (requests.length === 0) return res.status(404).json({ message: 'Request not found' });
    if (requests[0].user_id !== req.userId) return res.status(403).json({ message: 'Unauthorized' });
    if (requests[0].status !== 'pending') return res.status(400).json({ message: 'Can only cancel pending requests' });

    await db.query("UPDATE leave_requests SET status = 'cancelled' WHERE id = ?", [req.params.id]);
    res.json({ message: 'Leave request cancelled' });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getAllLeaves = async (req, res) => {
  try {
    const db = await connectDB();

    const [requests] = await db.query(`
      SELECT lr.*, lt.name as leave_type_name, u.name as user_name, u.email as user_email
      FROM leave_requests lr
      JOIN leave_types lt ON lr.leave_type_id = lt.id
      JOIN users u ON lr.user_id = u.id
      ORDER BY lr.created_at DESC
    `);

    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateLeaveStatus = async (req, res) => {
  try {
    const { status, admin_remarks } = req.body;

    if (!['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const db = await connectDB();

    // Get leave request before changing it.
    const [requests] = await db.query('SELECT * FROM leave_requests WHERE id = ?', [req.params.id]);
    if (requests.length === 0) return res.status(404).json({ message: 'Request not found' });

    const request = requests[0];
    if (request.status !== 'pending') return res.status(400).json({ message: 'Can only update pending requests' });

    // Save admin decision and remarks.
    await db.query('UPDATE leave_requests SET status = ?, admin_remarks = ? WHERE id = ?', [status, admin_remarks, req.params.id]);

    // If approved, reduce employee leave balance.
    if (status === 'approved') {
      const start = new Date(request.start_date);
      const end = new Date(request.end_date);
      const diffDays = Math.ceil(Math.abs(end - start) / (1000 * 60 * 60 * 24)) + 1;

      await db.query(
        'UPDATE leave_balances SET balance = balance - ? WHERE user_id = ? AND leave_type_id = ?',
        [diffDays, request.user_id, request.leave_type_id]
      );
    }

    res.json({ message: `Leave request ${status}` });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};
