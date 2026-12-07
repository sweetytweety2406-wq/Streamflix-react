import { useApp } from '../../context/AppContext';
import styles from './ProfileGate.module.css';

export default function ProfileGate() {
  const { profiles, setActiveProfile } = useApp();

  return (
    <div className={styles.gateContainer}>
      <h1 className={styles.logo}>STREAMFLIX</h1>
      <div className={styles.content}>
        <h2 className={styles.heading}>Who&apos;s watching?</h2>
        <div className={styles.profileGrid}>
          {profiles.map((profile) => (
            <button
              key={profile.id}
              className={styles.profileCard}
              onClick={() => setActiveProfile(profile)}
            >
              <div
                className={styles.avatar}
                style={{ backgroundColor: profile.avatarColor }}
              >
                <span className={styles.avatarInitial}>
                  {profile.name.charAt(0).toUpperCase()}
                </span>
                {profile.isKids && <span className={styles.kidsBadge}>KIDS</span>}
              </div>
              <span className={styles.profileName}>{profile.name}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
