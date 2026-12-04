import { useState } from 'react';
import { Navbar, Nav, Container, Form } from 'react-bootstrap';

function CustomNavbar({ onSearch }) {
    const [searchTerm, setSearchTerm] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (onSearch) {
            onSearch(searchTerm.trim());
        }
    };

    const handleDummyClick = (e) => {
        e.preventDefault();
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="px-3 px-md-4 py-2">
            <Container fluid>
                <Navbar.Brand
                    href="#home"
                    onClick={handleDummyClick}
                    className="fw-bold text-danger fs-4 me-4"
                >
                    NETFLIX
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="netflix-navbar" />
                <Navbar.Collapse id="netflix-navbar">
                    <Nav className="me-auto gap-2 align-items-center">
                        <Nav.Link href="#home" onClick={handleDummyClick} active className="fw-semibold">
                            Home
                        </Nav.Link>
                        <Nav.Link href="#tv-shows" onClick={handleDummyClick}>
                            TV Shows
                        </Nav.Link>
                        <Nav.Link href="#movies" onClick={handleDummyClick}>
                            Movies
                        </Nav.Link>
                        <Nav.Link href="#recently-added" onClick={handleDummyClick}>
                            Recently Added
                        </Nav.Link>
                        <Nav.Link href="#my-list" onClick={handleDummyClick}>
                            My List
                        </Nav.Link>
                    </Nav>
                    <Nav className="align-items-center gap-3 mt-3 mt-lg-0">
                        <Form onSubmit={handleSubmit} className="d-flex align-items-center me-2">
                            <Form.Control
                                type="search"
                                placeholder="Search and press enter"
                                className="bg-dark text-white border-secondary"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                style={{ fontSize: '0.85rem', width: '200px' }}
                            />
                        </Form>
                        <span className="text-white-50 small fw-bold">KIDS</span>
                        <i className="bi bi-bell text-white fs-5"></i>
                        <i className="bi bi-person-fill text-white fs-4"></i>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default CustomNavbar;