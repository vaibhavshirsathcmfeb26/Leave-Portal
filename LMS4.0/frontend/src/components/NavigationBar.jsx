// NavigationBar.jsx
// This menu appears after login.
// It shows employee links for employees and admin links for admins.

import React, { useContext } from 'react';
import { Navbar, Nav, Container, Button } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { AuthContext } from '../context/AuthContext';

function NavigationBar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        <LinkContainer to={user?.role === 'admin' ? "/admin" : "/employee"}>
          <Navbar.Brand>Leave Portal </Navbar.Brand>
        </LinkContainer>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {user?.role === 'employee' && (
              <>
                <LinkContainer to="/employee"><Nav.Link>Dashboard</Nav.Link></LinkContainer>
                <LinkContainer to="/employee/apply"><Nav.Link>Apply Leave</Nav.Link></LinkContainer>
                <LinkContainer to="/employee/history"><Nav.Link>My Leaves</Nav.Link></LinkContainer>
              </>
            )}
            {user?.role === 'admin' && (
              <>
                <LinkContainer to="/admin"><Nav.Link>Dashboard</Nav.Link></LinkContainer>
                <LinkContainer to="/admin/requests"><Nav.Link>Leave Requests</Nav.Link></LinkContainer>
              </>
            )}
          </Nav>
          <Nav>
            <Navbar.Text className="me-3" style={{ color: "white"}}>Signed in as: {user?.name}</Navbar.Text>
            <Button variant="outline-light" size="sm" onClick={logout}>Logout</Button>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavigationBar;
