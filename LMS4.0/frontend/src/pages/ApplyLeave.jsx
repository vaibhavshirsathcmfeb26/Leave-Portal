// ApplyLeave.jsx
// Employee uses this page to submit a leave request.
// It first loads leave types, then sends selected dates and reason to backend.

import React, { useState, useEffect } from 'react';
import { Form, Button, Card, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import api, { getAuthHeaders } from '../services/apiService';

function ApplyLeave() {
  const [leaveTypes, setLeaveTypes] = useState([]);
  const [formData, setFormData] = useState({
    leave_type_id: '',
    start_date: '',
    end_date: '',
    reason: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchLeaveTypes = async () => {
      try {
        const res = await api.get('/leave-types', getAuthHeaders());
        setLeaveTypes(res.data);
        if(res.data.length > 0) {
          setFormData(prev => ({ ...prev, leave_type_id: res.data[0].id }));
        }
      } catch (err) {
        console.error('Error fetching leave types', err);
      }
    };
    fetchLeaveTypes();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/leaves', formData, getAuthHeaders());
      navigate('/employee/history');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to apply for leave');
    }
  };

  return (
    <Card className="mx-auto" style={{ maxWidth: '600px' }}>
      <Card.Body>
        <h2 className="mb-4">Apply for Leave</h2>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Leave Type</Form.Label>
            <Form.Select 
              value={formData.leave_type_id} 
              onChange={e => setFormData({...formData, leave_type_id: e.target.value})}
              required
            >
              {leaveTypes.map(type => (
                <option key={type.id} value={type.id}>{type.name}</option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Start Date</Form.Label>
            <Form.Control type="date" value={formData.start_date} onChange={e => setFormData({...formData, start_date: e.target.value})} required />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>End Date</Form.Label>
            <Form.Control type="date" value={formData.end_date} onChange={e => setFormData({...formData, end_date: e.target.value})} required />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label>Reason</Form.Label>
            <Form.Control as="textarea" rows={3} value={formData.reason} onChange={e => setFormData({...formData, reason: e.target.value})} required />
          </Form.Group>
          <Button variant="primary" type="submit">Submit Application</Button>
        </Form>
      </Card.Body>
    </Card>
  );
}

export default ApplyLeave;
