import { useApp } from './context/AppContext';
import { requests } from './api/tmdb';
import ProfileGate from './components/ProfileGate/ProfileGate';
import Navbar from './components/Navbar/Navbar';
import HeroBanner from './components/HeroBanner/HeroBanner';
import MovieRow from './components/MovieRow/MovieRow';
import SearchGrid from './components/SearchGrid/SearchGrid';
import VideoPlayerModal from './components/VideoPlayerModal/VideoPlayerModal';

export default function App() {
  const { activeProfile, myList, searchQuery } = useApp();

  if (!activeProfile) {
    return <ProfileGate />;
  }

  return (
    <div>
      <Navbar />

      {searchQuery.trim() ? (
        <SearchGrid />
      ) : (
        <main style={{ paddingBottom: '48px' }}>
          <HeroBanner />

          <div style={{ marginTop: '-65px', position: 'relative', zIndex: 10 }}>
            {myList.length > 0 && (
              <MovieRow title="My List" customMovies={myList} />
            )}

            {activeProfile.isKids ? (
              <>
                <MovieRow
                  title="Popular Anime & Animation"
                  fetchUrl={requests.fetchAnime}
                  isLarge
                />
                <MovieRow
                  title="Family Comedies"
                  fetchUrl={requests.fetchComedyMovies}
                />
              </>
            ) : (
              <>
                <MovieRow
                  title="STREAMFLIX ORIGINALS"
                  fetchUrl={requests.fetchNetflixOriginals}
                  isLarge
                />
                <MovieRow
                  title="Trending Now"
                  fetchUrl={requests.fetchTrending}
                />
                <MovieRow
                  title="Top Rated"
                  fetchUrl={requests.fetchTopRated}
                />
                <MovieRow
                  title="Action Thrillers"
                  fetchUrl={requests.fetchActionMovies}
                />
                <MovieRow
                  title="Sci-Fi & Fantasy"
                  fetchUrl={requests.fetchSciFiMovies}
                />
                <MovieRow
                  title="Anime Series"
                  fetchUrl={requests.fetchAnime}
                />
                <MovieRow
                  title="Horror Movies"
                  fetchUrl={requests.fetchHorrorMovies}
                />
              </>
            )}
          </div>
        </main>
      )}

      <VideoPlayerModal />
    </div>
  );
}
