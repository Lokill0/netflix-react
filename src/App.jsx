import { useState } from 'react';
import CustomNavbar from './components/CustomNavbar';
import SubHeader from './components/SubHeader';
import MovieRow from './components/MovieRow';
import CommentsModal from './components/CommentsModal';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  return (
    <div className="min-vh-100 bg-dark text-white d-flex flex-column">
      <CustomNavbar onSearch={(query) => setSearchQuery(query)} />

      <main className="flex-grow-1">
        <SubHeader viewMode={viewMode} onChangeViewMode={setViewMode} />

        {searchQuery && (
          <MovieRow
            title={`Search results: "${searchQuery}"`}
            searchQuery={searchQuery}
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