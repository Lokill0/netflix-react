import { useState, useEffect, useCallback } from 'react';
import { Modal, Button, Form, ListGroup, Badge, Nav, Spinner, Alert } from 'react-bootstrap';

const EPICODE_API_URL = 'https://striveschool-api.herokuapp.com/api/comments/';
const TOKEN = import.meta.env.VITE_EPICODE_TOKEN || '';
const OMDB_KEY = import.meta.env.VITE_OMDB_KEY || '';

const TRAILER_VARIANTS = {
    harryPotter: [
        'VyHV0BRtdxo', 'PbdM1db3GbY', '1bq0qff4iF8', 'mNgwNXKBELA', 'z9a6f3Y5-wE',
    ],
    avengers: [
        'TcMBFSGVi1c', '6ZfuNTqbHE8', 'tmeOjFno6Do', 'eOrNdBpGMg8',
    ],
    starWars: [
        'sGbxmsDFVnE', '1g3_CFMNU7k', '8Qn_mMitrPb', 'vZ734NWnAHA',
    ],
};

function getTrailerId(title = '', imdbID = '') {
    const normalized = title.toLowerCase();
    const hash = imdbID.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);

    let pool = TRAILER_VARIANTS.harryPotter;
    if (normalized.includes('avengers')) pool = TRAILER_VARIANTS.avengers;
    else if (normalized.includes('star wars')) pool = TRAILER_VARIANTS.starWars;

    return pool[hash % pool.length];
}

function CommentsModal({ movie, onClose }) {
    const [activeTab, setActiveTab] = useState('trailer'); // 'trailer' | 'details'
    const [comments, setComments] = useState([]);
    const [isLoadingComments, setIsLoadingComments] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [deletingId, setDeletingId] = useState(null);
    const [actionError, setActionError] = useState('');
    const [commentText, setCommentText] = useState('');
    const [rating, setRating] = useState('5');

    // Extended movie details from OMDb (plot, cast, rating)
    const [movieDetails, setMovieDetails] = useState(null);
    const [isLoadingDetails, setIsLoadingDetails] = useState(false);

    // 1. Fetch reviews from Epicode API
    const fetchComments = useCallback(async (elementId) => {
        if (!elementId) return;
        if (!TOKEN) {
            setActionError('Missing VITE_EPICODE_TOKEN in .env file.');
            return;
        }
        setIsLoadingComments(true);
        setActionError('');
        try {
            const response = await fetch(`${EPICODE_API_URL}${elementId}`, {
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            setComments(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error('Error fetching comments:', err);
            setActionError('Unable to load community reviews right now.');
        } finally {
            setIsLoadingComments(false);
        }
    }, []);

    // 2. Fetch extended movie details from OMDb
    const fetchMovieDetails = useCallback(async (imdbID) => {
        if (!imdbID) return;
        if (!OMDB_KEY) {
            setMovieDetails(null);
            return;
        }
        setIsLoadingDetails(true);
        setMovieDetails(null);
        try {
            const response = await fetch(
                `https://www.omdbapi.com/?apikey=${OMDB_KEY}&i=${imdbID}&plot=full`
            );
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            const data = await response.json();
            setMovieDetails(data?.Response === 'True' ? data : null);
        } catch (err) {
            console.error('Error fetching movie details:', err);
            setMovieDetails(null);
        } finally {
            setIsLoadingDetails(false);
        }
    }, []);

    useEffect(() => {
        if (movie?.imdbID) {
            setActiveTab('trailer');
            setActionError('');
            fetchComments(movie.imdbID);
            fetchMovieDetails(movie.imdbID);
        }
    }, [movie?.imdbID, fetchComments, fetchMovieDetails]);

    if (!movie) return null;

    const trailerId = getTrailerId(movie.Title, movie.imdbID);

    // Submit a new review to Epicode API
    const handleAddComment = async (e) => {
        e.preventDefault();
        const trimmed = commentText.trim();
        if (!trimmed || isSubmitting) return;
        if (!TOKEN) {
            setActionError('Missing VITE_EPICODE_TOKEN in .env file.');
            return;
        }

        setIsSubmitting(true);
        setActionError('');

        const payload = {
            comment: trimmed,
            rate: rating,
            elementId: movie.imdbID,
        };

        try {
            const response = await fetch(EPICODE_API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${TOKEN}`,
                },
                body: JSON.stringify(payload),
            });

            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }

            setCommentText('');
            setRating('5');
            await fetchComments(movie.imdbID);
        } catch (err) {
            console.error('Error submitting comment:', err);
            setActionError('Failed to submit review. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    // Delete a review from Epicode API
    const handleDeleteComment = async (commentId) => {
        if (!commentId || deletingId) return;
        if (!TOKEN) {
            setActionError('Missing VITE_EPICODE_TOKEN in .env file.');
            return;
        }

        setDeletingId(commentId);
        setActionError('');

        try {
            const response = await fetch(`${EPICODE_API_URL}${commentId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${TOKEN}`,
                },
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}`);
            }
            await fetchComments(movie.imdbID);
        } catch (err) {
            console.error('Error deleting comment:', err);
            setActionError('Failed to delete review. Please try again.');
        } finally {
            setDeletingId(null);
        }
    };

    return (
        <Modal
            show={Boolean(movie)}
            onHide={onClose}
            size="lg"
            centered
            contentClassName="bg-dark text-white border-secondary"
        >
            <Modal.Header
                closeButton
                closeVariant="white"
                className="border-secondary align-items-start pb-0"
            >
                <div className="w-100 pe-3">
                    <Modal.Title className="fs-5 mb-2">
                        {movie.Title} <span className="text-white-50 fs-6">({movie.Year})</span>
                    </Modal.Title>

                    <Nav
                        variant="tabs"
                        activeKey={activeTab}
                        onSelect={(k) => k && setActiveTab(k)}
                        className="border-bottom-0"
                    >
                        <Nav.Item>
                            <Nav.Link
                                eventKey="trailer"
                                className={
                                    activeTab === 'trailer'
                                        ? 'bg-secondary text-white border-0 fw-semibold'
                                        : 'text-white-50 border-0'
                                }
                            >
                                Trailer &amp; Reviews
                            </Nav.Link>
                        </Nav.Item>
                        <Nav.Item>
                            <Nav.Link
                                eventKey="details"
                                className={
                                    activeTab === 'details'
                                        ? 'bg-secondary text-white border-0 fw-semibold'
                                        : 'text-white-50 border-0'
                                }
                            >
                                Details &amp; Plot
                            </Nav.Link>
                        </Nav.Item>
                    </Nav>
                </div>
            </Modal.Header>

            <Modal.Body>
                {actionError && (
                    <Alert
                        variant="danger"
                        dismissible
                        onClose={() => setActionError('')}
                        className="py-2 small"
                    >
                        {actionError}
                    </Alert>
                )}

                {/* TAB 1: TRAILER & REVIEWS */}
                {activeTab === 'trailer' && (
                    <>
                        <div className="mb-4">
                            <div className="d-flex justify-content-between align-items-center mb-2">
                                <span className="small text-uppercase fw-semibold text-danger">Trailer Preview</span>
                                <a
                                    href={`https://www.youtube.com/results?search_query=${encodeURIComponent(`${movie.Title} official trailer`)}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="small text-white-50 text-decoration-none"
                                >
                                    Open on YouTube <i className="bi bi-box-arrow-up-right"></i>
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

                        <Form onSubmit={handleAddComment} className="mb-4">
                            <h6 className="fw-semibold text-white mb-3">Add a Review (Shared API)</h6>
                            <Form.Group className="mb-3" controlId="commentRating">
                                <Form.Label className="small text-white-50">Rating</Form.Label>
                                <Form.Select
                                    value={rating}
                                    onChange={(e) => setRating(e.target.value)}
                                    className="bg-black text-white border-secondary"
                                    disabled={isSubmitting}
                                >
                                    <option value="1">1 ★</option>
                                    <option value="2">2 ★★</option>
                                    <option value="3">3 ★★★</option>
                                    <option value="4">4 ★★★★</option>
                                    <option value="5">5 ★★★★★</option>
                                </Form.Select>
                            </Form.Group>

                            <Form.Group className="mb-3" controlId="commentInput">
                                <Form.Label className="small text-white-50">Your Comment</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Write your review..."
                                    value={commentText}
                                    onChange={(e) => setCommentText(e.target.value)}
                                    className="bg-black text-white border-secondary"
                                    disabled={isSubmitting}
                                />
                            </Form.Group>

                            <Button
                                type="submit"
                                variant="danger"
                                size="sm"
                                disabled={isSubmitting || !commentText.trim()}
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Review'}
                            </Button>
                        </Form>

                        <h6 className="text-white-50 small mb-2">
                            Community Reviews ({comments.length})
                        </h6>

                        {isLoadingComments ? (
                            <div className="text-center py-3">
                                <Spinner animation="border" variant="danger" size="sm" />
                            </div>
                        ) : comments.length === 0 ? (
                            <p className="text-white-50 small mb-0">No reviews yet for this title on Epicode API.</p>
                        ) : (
                            <ListGroup variant="flush">
                                {comments.map((item) => (
                                    <ListGroup.Item
                                        key={item._id}
                                        className="bg-dark text-white border-secondary px-0 d-flex justify-content-between align-items-center gap-2"
                                    >
                                        <div className="small flex-grow-1">
                                            <div>{item.comment}</div>
                                            {item.author && (
                                                <div className="text-white-50" style={{ fontSize: '0.75rem' }}>
                                                    by {item.author}
                                                </div>
                                            )}
                                        </div>
                                        <div className="d-flex align-items-center gap-2">
                                            <Badge bg="danger">{item.rate} ★</Badge>
                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                aria-label="Delete review"
                                                disabled={deletingId === item._id}
                                                onClick={() => handleDeleteComment(item._id)}
                                                className="py-0 px-2"
                                            >
                                                {deletingId === item._id ? (
                                                    <Spinner animation="border" size="sm" />
                                                ) : (
                                                    <i className="bi bi-trash"></i>
                                                )}
                                            </Button>
                                        </div>
                                    </ListGroup.Item>
                                ))}
                            </ListGroup>
                        )}
                    </>
                )}

                {/* TAB 2: DETAILS & PLOT */}
                {activeTab === 'details' && (
                    <div>
                        {isLoadingDetails ? (
                            <div className="text-center py-4">
                                <Spinner animation="border" variant="danger" />
                            </div>
                        ) : movieDetails ? (
                            <div className="d-flex flex-column gap-3">
                                <div className="d-flex flex-column flex-sm-row gap-3 align-items-start">
                                    {movieDetails.Poster && movieDetails.Poster !== 'N/A' && (
                                        <img
                                            src={movieDetails.Poster}
                                            alt={movieDetails.Title}
                                            style={{ width: '120px', borderRadius: '4px', objectFit: 'cover' }}
                                        />
                                    )}
                                    <div>
                                        <h5 className="mb-1">{movieDetails.Title}</h5>
                                        <p className="small text-white-50 mb-2">
                                            {[movieDetails.Year, movieDetails.Runtime, movieDetails.Genre]
                                                .filter((v) => v && v !== 'N/A')
                                                .join(' • ')}
                                        </p>
                                        <div className="d-flex flex-wrap gap-2 mb-2">
                                            {movieDetails.imdbRating && movieDetails.imdbRating !== 'N/A' && (
                                                <Badge bg="warning" text="dark">
                                                    IMDb: {movieDetails.imdbRating} / 10
                                                </Badge>
                                            )}
                                            {movieDetails.Rated && movieDetails.Rated !== 'N/A' && (
                                                <Badge bg="secondary">{movieDetails.Rated}</Badge>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div>
                                    <h6 className="text-danger small text-uppercase fw-semibold mb-1">Plot</h6>
                                    <p className="small text-white-50 mb-0">
                                        {movieDetails.Plot && movieDetails.Plot !== 'N/A'
                                            ? movieDetails.Plot
                                            : 'No plot available.'}
                                    </p>
                                </div>

                                <div className="small">
                                    {movieDetails.Director && movieDetails.Director !== 'N/A' && (
                                        <p className="mb-1">
                                            <strong className="text-white">Director:</strong>{' '}
                                            <span className="text-white-50">{movieDetails.Director}</span>
                                        </p>
                                    )}
                                    {movieDetails.Actors && movieDetails.Actors !== 'N/A' && (
                                        <p className="mb-1">
                                            <strong className="text-white">Cast:</strong>{' '}
                                            <span className="text-white-50">{movieDetails.Actors}</span>
                                        </p>
                                    )}
                                    {movieDetails.Awards && movieDetails.Awards !== 'N/A' && (
                                        <p className="mb-0">
                                            <strong className="text-white">Awards:</strong>{' '}
                                            <span className="text-white-50">{movieDetails.Awards}</span>
                                        </p>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <p className="text-white-50 mb-0">Details unavailable.</p>
                        )}
                    </div>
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