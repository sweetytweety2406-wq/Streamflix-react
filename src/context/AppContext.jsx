import { createContext, useContext, useState } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AppContext = createContext();

export const PROFILES = [
  { id: 'main', name: 'Machi', avatarColor: '#e50914', isKids: false },
  { id: 'dev', name: 'Dev Mode', avatarColor: '#0071eb', isKids: false },
  { id: 'kids', name: 'Kids', avatarColor: '#46d369', isKids: true },
];

export function AppProvider({ children }) {
  const [activeProfile, setActiveProfile] = useLocalStorage('streamflix_profile', null);
  const [myList, setMyList] = useLocalStorage('streamflix_mylist', []);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState(null); // { movie, trailerKey }

  const toggleMyList = (movie) => {
    setMyList((prev) => {
      const exists = prev.some((item) => item.id === movie.id);
      if (exists) {
        return prev.filter((item) => item.id !== movie.id);
      }
      return [movie, ...prev];
    });
  };

  const isInMyList = (movieId) => myList.some((item) => item.id === movieId);

  return (
    <AppContext.Provider
      value={{
        profiles: PROFILES,
        activeProfile,
        setActiveProfile,
        myList,
        toggleMyList,
        isInMyList,
        searchQuery,
        setSearchQuery,
        activeVideo,
        setActiveVideo,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
