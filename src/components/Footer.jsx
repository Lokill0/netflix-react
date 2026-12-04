import { Container, Row, Col, Button } from 'react-bootstrap';

function Footer() {
    const dummyClick = (e) => e.preventDefault();

    return (
        <footer className="text-white-50 mt-5 pt-4 pb-4">
            <Container className="px-4">
                {/* Icone Social */}
                <div className="d-flex gap-3 fs-5 mb-3 text-white-50">
                    <i className="bi bi-facebook cursor-pointer"></i>
                    <i className="bi bi-instagram cursor-pointer"></i>
                    <i className="bi bi-twitter-x cursor-pointer"></i>
                    <i className="bi bi-youtube cursor-pointer"></i>
                </div>

                {/* Link del Footer divisi in 4 colonne */}
                <Row className="row-cols-2 row-cols-sm-4 g-2 small mb-3">
                    <Col>
                        <div className="d-flex flex-column gap-2">
                            <a href="#audio" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Audio and Subtitles
                            </a>
                            <a href="#media" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Media Center
                            </a>
                            <a href="#privacy" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Privacy
                            </a>
                            <a href="#contact" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Contact Us
                            </a>
                        </div>
                    </Col>
                    <Col>
                        <div className="d-flex flex-column gap-2">
                            <a href="#description" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Audio Description
                            </a>
                            <a href="#investor" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Investor Relations
                            </a>
                            <a href="#legal" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Legal Notices
                            </a>
                        </div>
                    </Col>
                    <Col>
                        <div className="d-flex flex-column gap-2">
                            <a href="#help" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Help Center
                            </a>
                            <a href="#jobs" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Jobs
                            </a>
                            <a href="#cookie" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Cookie Preferences
                            </a>
                        </div>
                    </Col>
                    <Col>
                        <div className="d-flex flex-column gap-2">
                            <a href="#cards" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Gift Cards
                            </a>
                            <a href="#terms" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Terms of Use
                            </a>
                            <a href="#corporate" onClick={dummyClick} className="text-white-50 text-decoration-none">
                                Corporate Information
                            </a>
                        </div>
                    </Col>
                </Row>

                {/* Pulsante Service Code inerte */}
                <div className="mb-3">
                    <Button
                        variant="outline-secondary"
                        size="sm"
                        onClick={dummyClick}
                        className="rounded-0 text-white-50 border-secondary px-2 py-1 small"
                    >
                        Service Code
                    </Button>
                </div>

                {/* Copyright */}
                <div className="small text-white-50 style-copyright">
                    © 1997-2026 Netflix, Inc.
                </div>
            </Container>
        </footer>
    );
}

export default Footer;