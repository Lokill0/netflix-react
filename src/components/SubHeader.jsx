import { Container, Dropdown, ButtonGroup, Button } from 'react-bootstrap';

function SubHeader({ viewMode, onChangeViewMode }) {
    const genres = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Thriller'];

    return (
        <Container fluid className="px-3 px-md-4 py-3 d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center gap-3">
                <h2 className="h3 mb-0 fw-bold text-white">TV Shows</h2>
                <Dropdown>
                    <Dropdown.Toggle
                        variant="dark"
                        size="sm"
                        className="border-light rounded-0 px-3"
                    >
                        Genres
                    </Dropdown.Toggle>
                    <Dropdown.Menu variant="dark">
                        {genres.map((genre) => (
                            <Dropdown.Item
                                key={genre}
                                href={`#${genre.toLowerCase()}`}
                                onClick={(e) => e.preventDefault()}
                            >
                                {genre}
                            </Dropdown.Item>
                        ))}
                    </Dropdown.Menu>
                </Dropdown>
            </div>

            <ButtonGroup size="sm">
                <Button
                    variant={viewMode === 'grid' ? 'secondary' : 'outline-secondary'}
                    className="rounded-0 border-secondary text-white"
                    aria-label="Vista a griglia"
                    onClick={() => onChangeViewMode && onChangeViewMode('grid')}
                >
                    <i className="bi bi-grid-3x3-gap-fill"></i>
                </Button>
                <Button
                    variant={viewMode === 'row' ? 'secondary' : 'outline-secondary'}
                    className="rounded-0 border-secondary text-white"
                    aria-label="Vista compatta"
                    onClick={() => onChangeViewMode && onChangeViewMode('row')}
                >
                    <i className="bi bi-grid-fill"></i>
                </Button>
            </ButtonGroup>
        </Container>
    );
}

export default SubHeader;