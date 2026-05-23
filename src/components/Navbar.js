import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const styles = {
  nav: { position:'fixed', top:0, width:'100%', zIndex:100, padding:'1.2rem 4rem',
    display:'flex', alignItems:'center', justifyContent:'space-between',
    background:'rgba(13,10,8,0.95)', backdropFilter:'blur(4px)',
    borderBottom:'0.5px solid rgba(201,168,76,0.15)', transition:'all 0.3s' },
  logo: { fontFamily:'Cinzel, serif', fontSize:'1.1rem', letterSpacing:'0.15em',
    color:'#C9A84C', textTransform:'uppercase' },
  logoSub: { display:'block', fontSize:'0.55rem', letterSpacing:'0.4em',
    color:'#9A8A78', marginTop:'2px' },
  links: { display:'flex', gap:'2.5rem', listStyle:'none' },
  link: { color:'#D4C4A8', fontSize:'0.72rem', letterSpacing:'0.2em',
    textTransform:'uppercase', cursor:'pointer' },
  cartBtn: { fontFamily:'Cinzel, serif', fontSize:'0.65rem', letterSpacing:'0.15em',
    color:'#C9A84C', border:'0.5px solid #C9A84C', padding:'0.5rem 1.2rem',
    background:'transparent', cursor:'pointer', position:'relative' },
  badge: { position:'absolute', top:'-6px', right:'-6px', background:'#C9A84C',
    color:'#0D0A08', borderRadius:'50%', width:'16px', height:'16px',
    fontSize:'0.55rem', display:'flex', alignItems:'center', justifyContent:'center',
    fontWeight:'600' }
};

export default function Navbar() {
  const { items } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.logo}>
        Azhar's Oriental Rugs
        <span style={styles.logoSub}>Est. Miami, Florida</span>
      </Link>

      <ul style={styles.links}>
        <li><Link to="/collections" style={styles.link}>Collections</Link></li>
        <li><Link to="/shop" style={styles.link}>Shop</Link></li>
        <li><Link to="/shop?featured=true" style={styles.link}>Featured</Link></li>
        <li><Link to="/services" style={styles.link}>Services</Link></li>
        <li><Link to="/about" style={styles.link}>About</Link></li>
        {user ? (
          <>
            <li style={styles.link} onClick={logout}>Logout ({user.name})</li>
          </>
        ) : (
          <li><Link to="/login" style={styles.link}>Login</Link></li>
        )}
      </ul>

      <button style={styles.cartBtn} onClick={() => navigate('/cart')}>
        Cart
        {items.length > 0 && <span style={styles.badge}>{items.length}</span>}
      </button>
    </nav>
  );
}
