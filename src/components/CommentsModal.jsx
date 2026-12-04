import { useState, useEffect } from 'react';
import { Modal, Button, Form, ListGroup, Badge } from 'react-bootstrap';

const STORAGE_KEY = 'netflix_react_comments_v1';

const TRAILER_VARIANTS = {
    harryPotter: [
        'VyHV0BRtdxo', // Harry Potter and the Deathly Hallows Trailer
        'PbdM1db3GbY', // Harry Potter and the Half-Blood Prince Trailer
        '1bq0qff4iF8', // Harry Potter and the Prisoner of Azkaban Trailer
        'mNgwNXKBELA', // Harry Potter and the Goblet of Fire Trailer
        'z9a6f3Y5-wE', // Harry Potter and the Chamber of Secrets Trailer
    ],
    avengers: [
        'TcMBFSGVi1c', // Avengers: Endgame Official Trailer
        '6ZfuNTqbHE8', // Avengers: Infinity War Official Trailer
        'tmeOjFno6Do', // Avengers: Age of Ultron Official Trailer
        'eOrNdBpGMg8', // The Avengers Official Trailer
    ],
    starWars: [
        'sGbxmsDFVnE', // Star Wars: The Force Awakens Trailer
        '1g3_CFMNU7k', // Star Wars: The Last Jedi Trailer
        '8Qn_mMitrPb', // Star Wars: The Rise of Skywalker Trailer
        'vZ734NWnAHA', // Star Wars Official Trailer
    ],
};

function getTrailerId(title = '', imdbID = '') {
    const normalized = title.toLowerCase();
    const hash = imdbID
        .split('')
        .reduce((acc, char) => acc + char.charCodeAt(0), 0);

    let pool = TRAILER_VARIANTS.harryPotter;
    if (normalized.includes('avengers')) {
        pool = TRAILER_VARIANTS.avengers;
    } else if (normalized.includes('star wars')) {
        pool = TRAILER_VARIANTS.starWars;
    } else if (normalized.includes('harry potter')) {
        if (normalized.includes('chamber')) return TRAILER_VARIANTS.harryPotter[4];
        if (normalized.includes('prisoner') || normalized.includes('azkaban'))
            return TRAILER_VARIANTS.harryPotter[2];
        if (normalized.includes('goblet') || normalized.includes('fire'))
            return TRAILER_VARIANTS.harryPotter[3];
        if (normalized.includes('half-blood') || normalized.includes('prince'))
            return TRAILER_VARIANTS.harryPotter[1];
        return TRAILER_VARIANTS.harryPotter[0];
    }

    return pool[hash % pool.length];
}

function loadSavedComments() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : {};
    } catch {
        return {};
    }
}

function CommentsModal({ movie, onClose }) {
    const [commentsByMovie, setCommentsByMovie] = useState(loadSavedComments);
    const [commentText, setCommentText] = useState('');
    const [rating, setRating] = useState('5');

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(commentsByMovie));
        } catch {
            // Ignora eventuali errori di quota o storage non disponibile
        }
    }, [commentsByMovie]);

    if (!movie) return null;

    const movieComments = commentsByMovie[movie.imdbID] || [];
    const trailerId = getTrailerId(movie.Title, movie.imdbID);

    const handleAddComment = (e) => {
        e.preventDefault();
        const trimmed = commentText.trim();
        if (!trimmed) return;

        const newComment = {
            id: Date.now(),
            text: trimmed,
            rating,
        };

        setCommentsByMovie((prev) => ({
            ...prev,
            [movie.imdbID]: [newComment, ...(prev[movie.imdbID] || [])],
        }));

        setCommentText('');
        setRating('5');
    };

    const handleDeleteComment = (commentId) => {
        setCommentsByMovie((prev) => {
            const updated = (prev[movie.imdbID] || []).filter(
                (item) => item.id !== commentId
            );
            return {
                ...prev,
                [movie.imdbID]: updated,
            };
        });
    };

    return (
        <Modal
            show={Boolean(movie)}
            onHide={onClose}
            size="lg"
            centered
            contentClassName="bg-dark text-white border-secondary"
        >
            <Modal.Header closeButton closeVariant="white" className="border-secondary">
                <Modal.Title className="fs-5">
                    {movie.Title} <span className="text-white-50 fs-6">({movie.Year})</span>
                </Modal.Title>
            </Modal.Header>

            <Modal.Body>
                {/* Riquadro Trailer YouTube */}
                <div className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                        <span className="small text-uppercase fw-semibold text-danger">
                            Trailer Preview
                        </span>
                        <a
                            href={`https://www.youtube.com/results?search_query=${encodeURIComponent(
                                `${movie.Title} ${movie.Year || ''} official trailer`
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            className="small text-white-50 text-decoration-none"
                        >
                            Apri su YouTube <i className="bi bi-box-arrow-up-right"></i>
                        </a>
                    </div>
                    <div className="ratio ratio-16x9 rounded overflow-hidden border border-secondary bg-black">
                        <iframe
                            key={trailerId}
                            src={`https://www.youtube.com/embed/${trailerId}`}
                            title={`${movie.Title} trailer`}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>

                {/* Form recensione e voto */}
                <Form onSubmit={handleAddComment} className="mb-4">
                    <h6 className="fw-semibold text-white mb-3">Movie comments &amp; review</h6>

                    <Form.Group className="mb-3" controlId="commentRating">
                        <Form.Label className="small text-white-50">Rating</Form.Label>
                        <Form.Select
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                            className="bg-black text-white border-secondary"
                        >
                            <option value="1">1 ★</option>
                            <option value="2">2 ★★</option>
                            <option value="3">3 ★★★</option>
                            <option value="4">4 ★★★★</option>
                            <option value="5">5 ★★★★★</option>
                        </Form.Select>
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="commentInput">
                        <Form.Label className="small text-white-50">Add a review</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Write your review or comment..."
                            value={commentText}
                            onChange={(e) => setCommentText(e.target.value)}
                            className="bg-black text-white border-secondary"
                        />
                    </Form.Group>

                    <Button type="submit" variant="danger" size="sm">
                        Submit
                    </Button>
                </Form>

                {/* Lista recensioni */}
                <h6 className="text-white-50 small mb-2">
                    Reviews ({movieComments.length})
                </h6>

                {movieComments.length === 0 ? (
                    <p className="text-white-50 small mb-0">No reviews yet for this title.</p>
                ) : (
                    <ListGroup variant="flush">
                        {movieComments.map((item) => (
                            <ListGroup.Item
                                key={item.id}
                                className="bg-dark text-white border-secondary px-0 d-flex justify-content-between align-items-center gap-2"
                            >
                                <span className="small flex-grow-1">{item.text}</span>
                                <div className="d-flex align-items-center gap-2">
                                    <Badge bg="danger" className="text-nowrap">
                                        {item.rating} ★
                                    </Badge>
                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        aria-label="Elimina recensione"
                                        onClick={() => handleDeleteComment(item.id)}
                                        className="py-0 px-2"
                                    >
                                        <i className="bi bi-trash"></i>
                                    </Button>
                                </div>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                )}
            </Modal.Body>

            <Modal.Footer className="border-secondary">
                <Button variant="outline-secondary" size="sm" onClick={onClose}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
}

export default CommentsModal;