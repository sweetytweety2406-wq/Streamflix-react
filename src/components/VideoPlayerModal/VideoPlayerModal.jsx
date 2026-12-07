import { useEffect } from 'react';
import { X, Plus, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { formatMatchScore, getReleaseYear } from '../../utils/helpers';
import styles from './VideoPlayerModal.module.css';

export default function VideoPlayerModal() {
  const { activeVideo, setActiveVideo, toggleMyList, isInMyList } = useApp();

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [setActiveVideo]);

  if (!activeVideo) return null;

  const { movie, trailerKey } = activeVideo;
  const title = movie.title || movie.name || movie.original_name;
  const added = isInMyList(movie.id);

  return (
    <div className={styles.backdrop} onClick={() => setActiveVideo(null)}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          className={styles.closeBtn}
          onClick={() => setActiveVideo(null)}
          aria-label="Close player"
        >
          <X size={22} />
        </button>

        <div className={styles.playerWrapper}>
          {trailerKey ? (
            <iframe
              className={styles.iframe}
              src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; fullscreen"
              allowFullScreen
            />
          ) : (
            <div className={styles.noTrailer}>
              <p>Trailer preview unavailable for this title.</p>
            </div>
          )}
        </div>

        <div className={styles.details}>
          <div className={styles.headerRow}>
            <div>
              <h2 className={styles.title}>{title}</h2>
              <div className={styles.meta}>
                <span className={styles.match}>{formatMatchScore(movie.vote_average)}</span>
                <span>{getReleaseYear(movie)}</span>
                <span className={styles.badge}>HD</span>
              </div>
            </div>

            <button className={styles.listBtn} onClick={() => toggleMyList(movie)}>
              {added ? <Check size={18} /> : <Plus size={18} />}
              <span>{added ? 'In My List' : 'Add to My List'}</span>
            </button>
          </div>

          <p className={styles.overview}>{movie.overview}</p>
        </div>
      </div>
    </div>
  );
}
