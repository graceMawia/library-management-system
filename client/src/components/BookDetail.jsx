import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const API_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000').replace(/\/$/, '');

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    setBook(null);
    fetch(`${API_URL}/books/${encodeURIComponent(id)}`, { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error(response.status === 404 ? 'This book could not be found.' : `Book request failed (${response.status}).`);
        return response.json();
      })
      .then(setBook)
      .catch((fetchError) => {
        if (fetchError.name !== 'AbortError') setError(fetchError.message || 'Unable to load this book.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [id]);

  if (loading) return <section className="message-panel" role="status">Loading book details…</section>;
  if (error) return <section className="message-panel error-panel" role="alert"><h1>Book unavailable</h1><p>{error}</p><Link className="text-link" to="/">Back to catalog</Link></section>;

  return (
    <section className="detail-page">
      <Link className="back-link" to="/">← Back to catalog</Link>
      <article className="detail-card">
        <div className="detail-cover" aria-hidden="true"><span>{book.title?.charAt(0)?.toUpperCase() || 'B'}</span></div>
        <div className="detail-content">
          <p className="eyebrow">{book.genre?.name || 'LIBRARY COLLECTION'}</p>
          <h1>{book.title}</h1>
          <p className="detail-author">by {book.author}</p>
          <dl className="book-facts">
            <div><dt>ISBN</dt><dd>{book.isbn}</dd></div>
            <div><dt>Total copies</dt><dd>{book.totalCopies}</dd></div>
            <div><dt>Availability</dt><dd>{book.availableCopies > 0 ? `${book.availableCopies} of ${book.totalCopies} available` : 'Currently unavailable'}</dd></div>
          </dl>
        </div>
      </article>
    </section>
  );
}
