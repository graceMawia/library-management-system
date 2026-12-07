import { useEffect, useState } from 'react';
import SearchBar from '../components/SearchBar.jsx';
import BookGrid from '../components/BookGrid.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function HomePage() {
  const [genreId, setGenreId] = useState('');
  const [search, setSearch] = useState('');
  const [genres, setGenres] = useState([]);
  const [genreError, setGenreError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${API_URL}/genres`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('Genres could not be loaded.');
        return response.json();
      })
      .then(setGenres)
      .catch((error) => {
        if (error.name !== 'AbortError') setGenreError(error.message);
      });
    return () => controller.abort();
  }, []);

  return (
    <section className="catalog-page">
      <div className="hero">
        <p className="eyebrow">THE LIBRARY COLLECTION</p>
        <h1>Stories and ideas, <em>waiting for you.</em></h1>
        <p>Explore the collection and find a book to take home.</p>
      </div>

      <div className="catalog-toolbar">
        <SearchBar value={search} onSearchChange={setSearch} />
        <label className="genre-filter">
          <span>Genre</span>
          <select value={genreId} onChange={(event) => setGenreId(event.target.value)} aria-label="Filter by genre">
            <option value="">All genres</option>
            {genres.map((genre) => <option key={genre.id} value={genre.id}>{genre.name}</option>)}
          </select>
        </label>
      </div>
      {genreError && <p className="inline-error" role="status">{genreError} Genre filtering may be unavailable.</p>}
      <BookGrid genreId={genreId} search={search} />
    </section>
  );
}
