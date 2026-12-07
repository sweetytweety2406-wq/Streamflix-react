import { useState, useEffect } from 'react';
import { searchMovies } from '../../api/tmdb';
import { useApp } from '../../context/AppContext';
import { useDebounce } from '../../hooks/useDebounce';
import MovieCard from '../MovieCard/MovieCard';
import styles from './SearchGrid.module.css';

export default function SearchGrid() {
  const { searchQuery, activeProfile } = useApp();
  const debouncedQuery = useDebounce(searchQuery, 400);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function runSearch() {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }
      setLoading(true);
      try {
        const data = await searchMovies(debouncedQuery);
        const filtered = activeProfile?.isKids
          ? data.filter((item) => !item.adult)
          : data;
        if (isMounted) setResults(filtered);
      } catch (err) {
        console.error('Search failed:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    runSearch();
    return () => {
      isMounted = false;
    };
  }, [debouncedQuery, activeProfile]);

  return (
    <div className={styles.searchContainer}>
      <h2 className={styles.heading}>
        {loading
          ? `Searching for "${debouncedQuery}"...`
          : `Search results for "${debouncedQuery}"`}
      </h2>

      {!loading && results.length === 0 ? (
        <p className={styles.empty}>
          No titles matched your search. Try another movie or TV show!
        </p>
      ) : (
        <div className={styles.grid}>
          {results.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      )}
    </div>
  );
}
