import { Link } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../hooks';
import { logout } from '../store/authSlice';
import { Navbar, Nav, Button } from 'react-bootstrap';

export default function NavBar() {
  const isAuth = useAppSelector(state => state.auth.isAuthenticated);
  const dispatch = useAppDispatch();
  return (
    <Navbar bg="light" expand="lg">
      <Navbar.Brand as={Link} to="/">MyApp</Navbar.Brand>
      <Nav className="me-auto">
        <Nav.Link as={Link} to="/">Home</Nav.Link>
        {!isAuth && <Nav.Link as={Link} to="/login">Login</Nav.Link>}
        {!isAuth && <Nav.Link as={Link} to="/register">Register</Nav.Link>}
        {isAuth && <Button variant="outline-danger" onClick={() => dispatch(logout())}>Logout</Button>}
      </Nav>
    </Navbar>
  );
}