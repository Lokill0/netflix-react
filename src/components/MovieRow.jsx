import { useState, useEffect } from 'react';
import { Container, Row, Spinner } from 'react-bootstrap';
import { omdbUrl, checkOmdb } from '../utils/omdb';
import MovieCard from './MovieCard';

function MovieRow({ title, searchQuery, onSelectMovie, maxItems = 6 }) {
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!searchQuery) {
            setMovies([]);
            setLoading(false);
            return;
        }

        const controller = new AbortController();

        async function fetchMovies() {
            setLoading(true);
            setError('');

            try {
                const url = omdbUrl({ s: searchQuery, type: 'movie' });
                const response = await fetch(url, { signal: controller.signal });
                if (!response.ok) {
                    throw new Error('Network error while loading titles');
                }
                const data = await response.json();
                const validData = checkOmdb(data);
                setMovies((validData.Search || []).slice(0, maxItems));
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setError(err.message || 'Unable to load titles');
                    setMovies([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchMovies();

        return () => controller.abort();
    }, [searchQuery, maxItems]);

    return (
        <Container fluid className="px-3 px-md-4 mb-4">
            <h4 className="text-white fw-semibold mb-3">{title}</h4>

            {loading && (
                <div className="py-4">
                    <Spinner animation="border" variant="danger" size="sm" role="status" />
                </div>
            )}

            {!loading && (error || movies.length === 0) && (
                <div className="rounded-3 border border-secondary bg-black bg-opacity-50 py-4 px-3 text-center">
                    <div className="text-danger fs-4 mb-2">
                        <i className={`bi ${error ? 'bi-exclamation-circle' : 'bi-film'}`}></i>
                    </div>
                    <p className="fw-semibold text-white mb-1">
                        {error ? 'No matching titles found' : 'No titles available'}
                    </p>
                    <p className="text-white-50 small mb-0">
                        {error
                            ? `We couldn't find results for "${searchQuery}" (${error}). Try another keyword or check the spelling.`
                            : `Nothing turned up for "${searchQuery}".`}
                    </p>
                </div>
            )}

            {!loading && !error && movies.length > 0 && (
                <Row>
                    {movies.map((movie) => (
                        <MovieCard
                            key={movie.imdbID}
                            movie={movie}
                            onSelectMovie={onSelectMovie}
                        />
                    ))}
                </Row>
            )}
        </Container>
    );
}

export default MovieRow;