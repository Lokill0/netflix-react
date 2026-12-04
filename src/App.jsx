import { useState } from 'react';
import CustomNavbar from './components/CustomNavbar';
import SubHeader from './components/SubHeader';
import MovieRow from './components/MovieRow';
import CommentsModal from './components/CommentsModal';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  const handleSearchSubmit = (query) => {
    setSubmittedQuery(query.trim());
  };

  return (
    <div className="min-vh-100 bg-dark text-white d-flex flex-column">
      <CustomNavbar
        searchQuery={searchQuery}
        onSearchChange={(value) => {
          setSearchQuery(value);
          if (!value.trim()) {
            setSubmittedQuery('');
          }
        }}
        onSearchSubmit={handleSearchSubmit}
      />

      <main className="flex-grow-1">
        <SubHeader viewMode={viewMode} onChangeViewMode={setViewMode} />

        {submittedQuery && (
          <MovieRow
            title={`Search results: "${submittedQuery}"`}
            searchQuery={submittedQuery}
            onSelectMovie={(movie) => setSelectedMovie(movie)}
            maxItems={12}
          />
        )}

        <MovieRow
          title="Harry Potter"
          searchQuery="Harry Potter"
          onSelectMovie={(movie) => setSelectedMovie(movie)}
          maxItems={6}
        />

        <MovieRow
          title="Avengers"
          searchQuery="Avengers"
          onSelectMovie={(movie) => setSelectedMovie(movie)}
          maxItems={6}
        />

        <MovieRow
          title="Star Wars"
          searchQuery="Star Wars"
          onSelectMovie={(movie) => setSelectedMovie(movie)}
          maxItems={6}
        />
      </main>

      <Footer />

      <CommentsModal
        movie={selectedMovie}
        onClose={() => setSelectedMovie(null)}
      />
    </div>
  );
}

export default App;