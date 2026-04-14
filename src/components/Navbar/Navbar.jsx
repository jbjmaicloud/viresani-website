import { Navbar, Nav, Container } from "react-bootstrap";
import "./Navbar.css";

export default function AppNavbar() {
  return (
    <>
      {/* MAIN NAV */}
      <Navbar expand="lg" className="main-nav" sticky="top">
        <Container>

          {/* LOGO */}
          <Navbar.Brand className="nav-logo">
            <img src="/Images/logo.png" alt="logo" />
          </Navbar.Brand>

          <Navbar.Toggle />

          <Navbar.Collapse>

            {/* CENTER MENU */}
            <Nav className="mx-auto nav-center">
              <Nav.Link href="#">HOME</Nav.Link>
              <Nav.Link href="#">ABOUT</Nav.Link>
              <Nav.Link href="#">SERVICES</Nav.Link>
              <Nav.Link href="#">GALLERY</Nav.Link>
              <Nav.Link href="#">CONTACT</Nav.Link>
            </Nav>

            {/* RIGHT INFO */}
            <div className="nav-info">

              <div className="info-item">
                <i className="bi bi-geo-alt"></i>
                <span>Pune, Maharashtra</span>
              </div>

              <div className="info-item">
                <i className="bi bi-telephone"></i>
                <span>+91 9876543210</span>
              </div>

            </div>

          </Navbar.Collapse>
        </Container>
      </Navbar>
    </>
  );
}
