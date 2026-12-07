import { useEffect, useState } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams();
    if (genreId) params.set('genreId', genreId);
    if (search.trim()) params.set('search', search.trim());
    const query = params.toString();

    setLoading(true);
    setError('');
    fetch(`${API_URL}/books${query ? `?${query}` : ''}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(`Catalog request failed (${response.status}).`);
        return response.json();
      })
      .then((data) => {
        if (!Array.isArray(data)) throw new Error('The catalog response was not in the expected format.');
        setBooks(data);
      })
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message || 'Unable to load books.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [genreId, search]);

  if (loading) return <p className="message-panel" role="status">Loading books…</p>;
  if (error) return <div className="message-panel error-panel" role="alert"><h2>We couldn’t load the catalog</h2><p>{error}</p><button className="button" onClick={() => window.location.reload()}>Try again</button></div>;
  if (books.length === 0) return <div className="message-panel"><h2>No books found</h2><p>Try a different search or choose another genre.</p></div>;

  return <div className="book-grid" aria-live="polite">{books.map((book) => <BookCard key={book.id} book={book} />)}</div>;
}
