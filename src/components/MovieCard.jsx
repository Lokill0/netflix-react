import { Col } from 'react-bootstrap';

function MovieCard({ movie, onSelectMovie }) {
    const hasPoster = movie.Poster && movie.Poster !== 'N/A';

    return (
        <Col xs={6} sm={4} md={3} lg={2} className="mb-4">
            <div
                role="button"
                tabIndex={0}
                onClick={() => onSelectMovie && onSelectMovie(movie)}
                onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectMovie && onSelectMovie(movie);
                    }
                }}
                className="h-100 rounded-1 overflow-hidden bg-secondary bg-opacity-25 border border-dark"
                style={{
                    cursor: 'pointer',
                    transition: 'transform 0.25s ease',
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.05)';
                    e.currentTarget.style.zIndex = '2';
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                    e.currentTarget.style.zIndex = '1';
                }}
            >
                {hasPoster ? (
                    <img
                        src={movie.Poster}
                        alt={movie.Title}
                        className="w-100 h-100 object-fit-cover"
                        style={{ aspectRatio: '2 / 3', display: 'block' }}
                    />
                ) : (
                    <div
                        className="w-100 d-flex flex-column justify-content-center align-items-center p-2 text-center text-white-50"
                        style={{ aspectRatio: '2 / 3' }}
                    >
                        <span className="small fw-semibold text-white">{movie.Title}</span>
                        <span className="small">{movie.Year}</span>
                    </div>
                )}
            </div>
        </Col>
    );
}

export default MovieCard;