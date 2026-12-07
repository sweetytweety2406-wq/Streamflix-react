import { Play, Plus, Check } from 'lucide-react';
import { POSTER_BASE_URL, fetchTrailerKey } from '../../api/tmdb';
import { useApp } from '../../context/AppContext';
import { formatMatchScore, getReleaseYear } from '../../utils/helpers';
import styles from './MovieCard.module.css';

export default function MovieCard({ movie, isLarge = false }) {
  const { toggleMyList, isInMyList, setActiveVideo } = useApp();

  const imagePath = isLarge ? movie.poster_path : movie.backdrop_path || movie.poster_path;
  if (!imagePath) return null;

  const title = movie.title || movie.name || movie.original_name;
  const added = isInMyList(movie.id);

  const handlePlay = async (e) => {
    e.stopPropagation();
    const mediaType = movie.first_air_date ? 'tv' : 'movie';
    const key = await fetchTrailerKey(movie.id, mediaType);
    setActiveVideo({ movie, trailerKey: key });
  };

  const handleListToggle = (e) => {
    e.stopPropagation();
    toggleMyList(movie);
  };

  return (
    <div
      className={`${styles.card} ${isLarge ? styles.cardLarge : ''}`}
      onClick={handlePlay}
    >
      <img
        src={`${POSTER_BASE_URL}${imagePath}`}
        alt={title}
        loading="lazy"
        className={styles.image}
      />

      <div className={styles.hoverOverlay}>
        <h4 className={styles.title}>{title}</h4>
        <div className={styles.meta}>
          <span className={styles.match}>{formatMatchScore(movie.vote_average)}</span>
          <span>{getReleaseYear(movie)}</span>
        </div>
        <div className={styles.controls}>
          <button
            className={styles.playCircle}
            onClick={handlePlay}
            aria-label={`Play ${title}`}
          >
            <Play size={14} fill="#000" />
          </button>
          <button
            className={styles.listCircle}
            onClick={handleListToggle}
            aria-label="Toggle My List"
          >
            {added ? <Check size={14} /> : <Plus size={14} />}
          </button>
        </div>
      </div>
    </div>
  );
}
