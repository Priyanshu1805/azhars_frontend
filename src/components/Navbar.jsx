import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logoutUser } = useAuth();
  const { count } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => { logoutUser(); navigate('/'); };

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <Link to="/" className={styles.logo}>
        Azhar's Oriental Rugs
        <span>Est. Miami, Florida</span>
      </Link>

      <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
        <li><Link to="/shop">Shop Rugs</Link></li>
        <li><Link to="/collections">Collections</Link></li>
        <li><Link to="/shop?newArrival=true">New Arrivals</Link></li>
        <li><Link to="/shop?featured=true">Featured</Link></li>
        <li><Link to="/about">About</Link></li>
      </ul>

      <div className={styles.actions}>
        <Link to="/cart" className={styles.cartBtn} aria-label="Cart">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
            <line x1="3" y1="6" x2="21" y2="6"/>
            <path d="M16 10a4 4 0 01-8 0"/>
          </svg>
          {count > 0 && <span className={styles.badge}>{count}</span>}
        </Link>
        {user ? (
          <button onClick={handleLogout} className={styles.authBtn}>Sign Out</button>
        ) : (
          <Link to="/login" className={styles.authBtn}>Sign In</Link>
        )}
      </div>

      <button
        className={styles.menuToggle}
        onClick={() => setMenuOpen((p) => !p)}
        aria-label="Toggle menu"
      >
        <span /><span /><span />
      </button>
    </nav>
  );
}
