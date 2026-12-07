import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { fetchMovies } from '../../api/tmdb';
import MovieCard from '../MovieCard/MovieCard';
import SkeletonRow from '../SkeletonRow/SkeletonRow';
import styles from './MovieRow.module.css';

export default function MovieRow({ title, fetchUrl, customMovies = null, isLarge = false }) {
  const [movies, setMovies] = useState(customMovies || []);
  const [loading, setLoading] = useState(!customMovies);
  const rowRef = useRef(null);

  useEffect(() => {
    if (customMovies) {
      setMovies(customMovies);
      setLoading(false);
      return;
    }

    let isMounted = true;
    async function loadRow() {
      setLoading(true);
      try {
        const results = await fetchMovies(fetchUrl);
        if (isMounted) setMovies(results || []);
      } catch (err) {
        console.error(`Error loading row "${title}":`, err);
      } finally {
        if (isMounted) setLoading(false);
      }
    }
    loadRow();
    return () => {
      isMounted = false;
    };
  }, [fetchUrl, customMovies, title]);

  const handleScroll = (direction) => {
    if (!rowRef.current) return;
    const { clientWidth } = rowRef.current;
    const offset = direction === 'left' ? -clientWidth * 0.8 : clientWidth * 0.8;
    rowRef.current.scrollBy({ left: offset, behavior: 'smooth' });
  };

  if (loading) return <SkeletonRow isLarge={isLarge} />;
  if (!movies.length) return null;

  return (
    <section className={styles.rowSection}>
      <h2 className={styles.rowTitle}>{title}</h2>

      <div className={styles.carouselWrapper}>
        <button
          className={`${styles.arrowBtn} ${styles.leftArrow}`}
          onClick={() => handleScroll('left')}
          aria-label="Scroll left"
        >
          <ChevronLeft size={28} />
        </button>

        <div ref={rowRef} className={styles.rowScroller}>
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} isLarge={isLarge} />
          ))}
        </div>

        <button
          className={`${styles.arrowBtn} ${styles.rightArrow}`}
          onClick={() => handleScroll('right')}
          aria-label="Scroll right"
        >
          <ChevronRight size={28} />
        </button>
      </div>
    </section>
  );
}
