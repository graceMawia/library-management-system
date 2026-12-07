import { Link, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import BookDetail from './components/BookDetail.jsx';

export default function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link className="brand" to="/" aria-label="Library Catalog home">
          <span className="brand-mark" aria-hidden="true">L</span>
          <span>Library Catalog</span>
        </Link>
        <span className="header-note">Find your next good read</span>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/books/:id" element={<BookDetail />} />
          <Route path="*" element={<section className="message-panel"><h1>Page not found</h1><Link to="/">Return to the catalog</Link></section>} />
        </Routes>
      </main>
      <footer className="site-footer">A welcoming place to discover your next read.</footer>
    </div>
  );
}
