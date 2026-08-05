// LeaveHistory.jsx
// Employee sees all their leave requests here.
// Pending requests can be cancelled from this page.

import React, { useState, useEffect } from 'react';
import { Table, Badge, Button } from 'react-bootstrap';
import api, { getAuthHeaders } from '../services/apiService';

function LeaveHistory() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await api.get('/leaves/my', getAuthHeaders());
      setRequests(res.data);
    } catch (error) {
      console.error('Failed to fetch leave history', error);
    }
  };

  const handleCancel = async (id) => {
    if (window.confirm('Are you sure you want to cancel this leave request?')) {
      try {
        await api.put(`/leaves/${id}/cancel`, {}, getAuthHeaders());
        fetchHistory();
      } catch (error) {
        alert(error.response?.data?.message || 'Failed to cancel');
      }
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'approved': return <Badge bg="success">Approved</Badge>;
      case 'rejected': return <Badge bg="danger">Rejected</Badge>;
      case 'cancelled': return <Badge bg="secondary">Cancelled</Badge>;
      default: return <Badge bg="warning" text="dark">Pending</Badge>;
    }
  };

  return (
    <div>
      <h2 className="mb-4">My Leave History</h2>
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>Leave Type</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Admin Remarks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(req => (
            <tr key={req.id}>
              <td>{req.leave_type_name}</td>
              <td>{new Date(req.start_date).toLocaleDateString()}</td>
              <td>{new Date(req.end_date).toLocaleDateString()}</td>
              <td>{req.reason}</td>
              <td>{getStatusBadge(req.status)}</td>
              <td>{req.admin_remarks || '-'}</td>
              <td>
                {req.status === 'pending' && (
                  <Button variant="danger" size="sm" onClick={() => handleCancel(req.id)}>Cancel</Button>
                )}
              </td>
            </tr>
          ))}
          {requests.length === 0 && <tr><td colSpan="7" className="text-center">No leave requests found.</td></tr>}
        </tbody>
      </Table>
    </div>
  );
}

export default LeaveHistory;
