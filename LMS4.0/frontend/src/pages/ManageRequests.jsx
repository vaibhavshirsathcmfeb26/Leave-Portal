// ManageRequests.jsx
// Admin reviews employee leave requests here.
// Admin can approve/reject pending requests and add remarks.

import React, { useState, useEffect } from 'react';
import { Table, Badge, Button, Modal, Form } from 'react-bootstrap';
import api, { getAuthHeaders } from '../services/apiService';

function ManageRequests() {
  const [requests, setRequests] = useState([]);
  const [show, setShow] = useState(false);
  const [selectedReq, setSelectedReq] = useState(null);
  const [status, setStatus] = useState('approved');
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const res = await api.get('/leaves/all', getAuthHeaders());
      setRequests(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleShow = (req) => {
    setSelectedReq(req);
    setStatus('approved');
    setRemarks('');
    setShow(true);
  };

  const handleClose = () => setShow(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/leaves/${selectedReq.id}/status`, { status, admin_remarks: remarks }, getAuthHeaders());
      handleClose();
      fetchRequests();
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update request');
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
      <h2 className="mb-4">Manage Leave Requests</h2>
      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>Employee</th>
            <th>Leave Type</th>
            <th>Date Range</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {requests.map(req => (
            <tr key={req.id}>
              <td>
                {req.user_name}<br/>
                <small className="text-muted">{req.user_email}</small>
              </td>
              <td>{req.leave_type_name}</td>
              <td>
                {new Date(req.start_date).toLocaleDateString()} to {new Date(req.end_date).toLocaleDateString()}
              </td>
              <td>{req.reason}</td>
              <td>{getStatusBadge(req.status)}</td>
              <td>
                {req.status === 'pending' ? (
                  <Button variant="primary" size="sm" onClick={() => handleShow(req)}>Review</Button>
                ) : (
                  req.admin_remarks && <small className="text-muted d-block mt-1">Remarks: {req.admin_remarks}</small>
                )}
              </td>
            </tr>
          ))}
          {requests.length === 0 && <tr><td colSpan="6" className="text-center">No leave requests found.</td></tr>}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose}>
        <Form onSubmit={handleSubmit}>
          <Modal.Header closeButton>
            <Modal.Title>Review Leave Request</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <p><strong>Employee:</strong> {selectedReq?.user_name}</p>
            <p><strong>Reason:</strong> {selectedReq?.reason}</p>
            <Form.Group className="mb-3">
              <Form.Label>Action</Form.Label>
              <Form.Select value={status} onChange={e => setStatus(e.target.value)}>
                <option value="approved">Approve</option>
                <option value="rejected">Reject</option>
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Remarks</Form.Label>
              <Form.Control as="textarea" rows={3} value={remarks} onChange={e => setRemarks(e.target.value)} />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>Close</Button>
            <Button variant="primary" type="submit">Submit Decision</Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </div>
  );
}

export default ManageRequests;
