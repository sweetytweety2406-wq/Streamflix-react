import { useState, useEffect } from 'react';
import { Play, Plus, Check } from 'lucide-react';
import { fetchMovies, fetchTrailerKey, requests, IMAGE_BASE_URL } from '../../api/tmdb';
import { useApp } from '../../context/AppContext';
import { truncateText, formatMatchScore, getReleaseYear } from '../../utils/helpers';
import styles from './HeroBanner.module.css';

export default function HeroBanner() {
  const { activeProfile, toggleMyList, isInMyList, setActiveVideo } = useApp();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    async function loadFeatured() {
      try {
        const endpoint = activeProfile?.isKids
          ? requests.fetchAnime
          : requests.fetchNetflixOriginals;
        const results = await fetchMovies(endpoint);
        const valid = results.filter((m) => m.backdrop_path);
        const randomPick = valid[Math.floor(Math.random() * valid.length)];
        setMovie(randomPick);
      } catch (err) {
        console.error('Failed to load hero banner:', err);
      }
    }
    loadFeatured();
  }, [activeProfile]);

  const handlePlay = async () => {
    if (!movie) return;
    const mediaType = movie.first_air_date ? 'tv' : 'movie';
    const key = await fetchTrailerKey(movie.id, mediaType);
    setActiveVideo({ movie, trailerKey: key });
  };

  if (!movie) {
    return <div className={styles.heroSkeleton} />;
  }

  const title = movie.title || movie.name || movie.original_name;
  const added = isInMyList(movie.id);

  return (
    <section
      className={styles.hero}
      style={{
        backgroundImage: `url("${IMAGE_BASE_URL}${movie.backdrop_path}")`,
      }}
    >
      <div className={styles.overlayLeft} />
      <div className={styles.overlayBottom} />

      <div className={styles.content}>
        <h1 className={styles.title}>{title}</h1>

        <div className={styles.meta}>
          <span className={styles.match}>{formatMatchScore(movie.vote_average)}</span>
          <span>{getReleaseYear(movie)}</span>
          <span className={styles.badge}>HD</span>
        </div>

        <p className={styles.overview}>{truncateText(movie.overview, 165)}</p>

        <div className={styles.actions}>
          <button className={styles.playBtn} onClick={handlePlay}>
            <Play size={20} fill="#000" />
            <span>Play</span>
          </button>

          <button className={styles.listBtn} onClick={() => toggleMyList(movie)}>
            {added ? <Check size={20} /> : <Plus size={20} />}
            <span>{added ? 'In My List' : 'My List'}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
