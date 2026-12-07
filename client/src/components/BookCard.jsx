import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <article className="book-card">
      <div className="book-cover" aria-hidden="true"><span>{book.title?.charAt(0)?.toUpperCase() || 'B'}</span></div>
      <div className="book-card-content">
        {book.genre?.name && <p className="book-genre">{book.genre.name}</p>}
        <h2><Link to={`/books/${book.id}`}>{book.title}</Link></h2>
        <p className="book-author">by {book.author}</p>
        <p className={`availability ${book.availableCopies > 0 ? 'available' : 'unavailable'}`}>
          {book.availableCopies > 0 ? `${book.availableCopies} available` : 'Currently unavailable'}
        </p>
        <Link className="text-link" to={`/books/${book.id}`}>View details <span aria-hidden="true">→</span></Link>
      </div>
    </article>
  );
}
