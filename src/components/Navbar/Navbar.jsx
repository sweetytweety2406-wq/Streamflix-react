import { useState, useEffect, useRef } from 'react';
import { Search, X, LogOut } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const { activeProfile, setActiveProfile, searchQuery, setSearchQuery } = useApp();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleOpenSearch = () => {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchOpen(false);
  };

  return (
    <header className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
      <div className={styles.left}>
        <span
          className={styles.brand}
          onClick={() => {
            setSearchQuery('');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          STREAMFLIX
        </span>
        {activeProfile?.isKids && <span className={styles.kidsPill}>Kids Mode</span>}
      </div>

      <div className={styles.right}>
        <div className={`${styles.searchBox} ${searchOpen ? styles.searchActive : ''}`}>
          <button
            className={styles.iconBtn}
            onClick={handleOpenSearch}
            aria-label="Search movies"
          >
            <Search size={20} />
          </button>
          <input
            ref={inputRef}
            type="text"
            placeholder="Titles, genres, shows..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          {searchQuery && (
            <button
              className={styles.iconBtn}
              onClick={handleClearSearch}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <button
          className={styles.profileSwitch}
          onClick={() => setActiveProfile(null)}
          title="Switch Profile"
        >
          <span
            className={styles.miniAvatar}
            style={{ backgroundColor: activeProfile?.avatarColor || '#e50914' }}
          >
            {activeProfile?.name?.charAt(0)}
          </span>
          <span className={styles.profileLabel}>{activeProfile?.name}</span>
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
