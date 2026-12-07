import { useEffect, useState } from 'react';

export default function SearchBar({ value, onSearchChange, delay = 350 }) {
  const [input, setInput] = useState(value);

  useEffect(() => setInput(value), [value]);

  useEffect(() => {
    const timeout = setTimeout(() => onSearchChange(input), delay);
    return () => clearTimeout(timeout);
  }, [input, delay, onSearchChange]);

  return (
    <label className="search-control">
      <span>Search the catalog</span>
      <span className="search-input-wrap">
        <span aria-hidden="true">⌕</span>
        <input type="search" value={input} onChange={(event) => setInput(event.target.value)} placeholder="Title or author…" />
      </span>
    </label>
  );
}
