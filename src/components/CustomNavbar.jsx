import { Navbar, Nav, Container, Form } from 'react-bootstrap';

function CustomNavbar({ searchQuery, onSearchChange, onSearchSubmit }) {
    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (onSearchSubmit) {
            onSearchSubmit(searchQuery);
        }
    };

    return (
        <Navbar expand="lg" variant="dark" bg="dark" className="px-3 py-2 border-bottom border-secondary">
            <Container fluid="lg">
                <Navbar.Brand
                    href="#home"
                    onClick={(e) => {
                        e.preventDefault();
                        onSearchChange('');
                        onSearchSubmit('');
                    }}
                    className="fw-bold fs-4 text-danger me-4"
                >
                    NETFLIX
                </Navbar.Brand>

                <Navbar.Toggle aria-controls="main-navbar-nav" />

                <Navbar.Collapse id="main-navbar-nav">
                    <Nav className="me-auto align-items-lg-center gap-lg-2">
                        <Nav.Link href="#home" onClick={(e) => e.preventDefault()} className="text-white fw-semibold">
                            Home
                        </Nav.Link>
                        <Nav.Link href="#tv-shows" onClick={(e) => e.preventDefault()} className="text-white-50">
                            TV Shows
                        </Nav.Link>
                        <Nav.Link href="#movies" onClick={(e) => e.preventDefault()} className="text-white-50">
                            Movies
                        </Nav.Link>
                        <Nav.Link href="#recently-added" onClick={(e) => e.preventDefault()} className="text-white-50">
                            Recently Added
                        </Nav.Link>
                        <Nav.Link href="#my-list" onClick={(e) => e.preventDefault()} className="text-white-50">
                            My List
                        </Nav.Link>
                        <Nav.Link href="#kids" onClick={(e) => e.preventDefault()} className="text-white-50">
                            KIDS
                        </Nav.Link>
                    </Nav>

                    <Form onSubmit={handleFormSubmit} className="d-flex mt-3 mt-lg-0">
                        <Form.Control
                            type="search"
                            placeholder="Search and press enter..."
                            aria-label="Search movies"
                            value={searchQuery}
                            onChange={(e) => onSearchChange(e.target.value)}
                            className="bg-black text-white border-secondary"
                        />
                    </Form>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export default CustomNavbar;