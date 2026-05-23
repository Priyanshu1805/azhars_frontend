import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getCollections } from '../api';

export default function Collections() {
  const [collections, setCollections] = useState([]);
  useEffect(() => { getCollections().then((d) => setCollections(d.collections || [])); }, []);

  return (
    <div style={{paddingTop:'80px',background:'var(--dark)',minHeight:'100vh'}}>
      <div className="container" style={{paddingTop:'4rem',paddingBottom:'6rem'}}>
        <p className="section-eyebrow">Curated Excellence</p>
        <h1 className="section-title">All <em>Collections</em></h1>
        <p className="section-subtitle">Each collection represents centuries of weaving tradition from the world's finest rug-making regions.</p>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'1px',background:'rgba(201,168,76,0.12)',border:'1px solid rgba(201,168,76,0.12)'}}>
          {collections.map((c, i) => (
            <Link key={c._id} to={`/shop?collection=${c._id}`} style={{background:'var(--dark-3)',padding:'2.5rem 2rem',display:'flex',flexDirection:'column',justifyContent:'flex-end',minHeight:'180px',textDecoration:'none',transition:'background 0.3s',position:'relative'}}>
              <span style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'3rem',fontWeight:300,color:'rgba(201,168,76,0.08)',position:'absolute',top:'1rem',right:'1.2rem'}}>{String(i+1).padStart(2,'0')}</span>
              <span style={{fontFamily:"'Cinzel',serif",fontSize:'0.7rem',letterSpacing:'0.15em',textTransform:'uppercase',color:'var(--gold-light)',marginBottom:'0.5rem'}}>{c.name}</span>
              <span style={{fontSize:'0.6rem',letterSpacing:'0.18em',color:'var(--gold)',opacity:0.7}}>Explore →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
