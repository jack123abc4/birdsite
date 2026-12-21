import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';

function NavCopy() {
  return (
    <Navbar className="navbar navbar-expand-lg bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">BURNSITE</Navbar.Brand>
        
        
        
        <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <NavDropdown title="Offerings" id="basic-nav-dropdown">
                <NavDropdown.Item href="#hosts">For Events</NavDropdown.Item>
                <NavDropdown.Item href="#artists">For Artists</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action/3.4">
                    Separated link
                </NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#gallery">Gallery</Nav.Link>
            <Nav.Link href="#contactus">Contact Us</Nav.Link>
            
        </Nav>
            
        
      </Container>
    </Navbar>
  );
}

export default NavCopy;