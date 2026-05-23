import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const s = {
  card: { background:'#201A16', border:'1px solid rgba(201,168,76,0.1)',
    transition:'all 0.4s', cursor:'pointer', overflow:'hidden' },
  img: { width:'100%', aspectRatio:'4/3', background:'linear-gradient(145deg,#2A1A0E,#1A0E08)',
    display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' },
  badges: { position:'absolute', top:'0.8rem', left:'0.8rem',
    display:'flex', flexDirection:'column', gap:'4px' },
  badge: { fontFamily:'Cinzel, serif', fontSize:'0.5rem', letterSpacing:'0.15em',
    textTransform:'uppercase', padding:'3px 8px', background:'#C9A84C', color:'#0D0A08' },
  saleBadge: { background:'#5C1A1A', color:'#F7F2E8' },
  info: { padding:'1.2rem' },
  name: { fontFamily:'Cormorant Garamond, serif', fontSize:'1.1rem', color:'#F7F2E8', marginBottom:'0.3rem' },
  origin: { fontSize:'0.62rem', letterSpacing:'0.2em', textTransform:'uppercase',
    color:'#9A8A78', marginBottom:'0.8rem' },
  price: { display:'flex', alignItems:'center', gap:'0.8rem' },
  salePrice: { fontFamily:'Cormorant Garamond, serif', fontSize:'1.3rem', color:'#C9A84C' },
  origPrice: { fontSize:'0.85rem', color:'#9A8A78', textDecoration:'line-through' },
  action: { display:'flex', alignItems:'center', justifyContent:'space-between',
    padding:'0.8rem 1.2rem', borderTop:'1px solid rgba(201,168,76,0.08)' },
  addBtn: { fontFamily:'Cinzel, serif', fontSize:'0.58rem', letterSpacing:'0.15em',
    textTransform:'uppercase', color:'#C9A84C', background:'none', border:'none',
    cursor:'pointer', transition:'letter-spacing 0.3s' },
  size: { fontSize:'0.6rem', letterSpacing:'0.15em', color:'#9A8A78', textTransform:'uppercase' }
};

export default function RugCard({ rug }) {
  const navigate = useNavigate();
  const { dispatch } = useCart();

  const discount = rug.salePrice
    ? Math.round((1 - rug.salePrice / rug.price) * 100) : 0;

  return (
    <div style={s.card}
      onMouseEnter={e => { e.currentTarget.style.borderColor='rgba(201,168,76,0.5)'; e.currentTarget.style.transform='translateY(-4px)'; }}
      onMouseLeave={e => { e.currentTarget.style.borderColor='rgba(201,168,76,0.1)'; e.currentTarget.style.transform='translateY(0)'; }}>

      <div style={s.img} onClick={() => navigate(`/rug/${rug._id}`)}>
        {rug.images?.[0]
          ? <img src={rug.images[0]} alt={rug.name} style={{ width:'100%', height:'100%', objectFit:'cover' }}/>
          : <svg viewBox="0 0 200 150" width="80%" opacity="0.3" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="5" width="190" height="140" fill="none" stroke="#C9A84C" strokeWidth="1"/>
              <ellipse cx="100" cy="75" rx="50" ry="40" fill="none" stroke="#C9A84C" strokeWidth="1"/>
              <ellipse cx="100" cy="75" rx="25" ry="20" fill="#C9A84C" opacity="0.15"/>
            </svg>}
        <div style={s.badges}>
          {rug.badges?.map(b => <span key={b} style={s.badge}>{b}</span>)}
          {discount > 0 && <span style={{...s.badge, ...s.saleBadge}}>{discount}% Off</span>}
        </div>
      </div>

      <div style={s.info} onClick={() => navigate(`/rug/${rug._id}`)}>
        <div style={s.name}>{rug.name}</div>
        <div style={s.origin}>{rug.origin} — {rug.collection?.name || 'Uncategorized'}</div>
        <div style={s.price}>
          <span style={s.salePrice}>${(rug.salePrice || rug.price).toLocaleString()}</span>
          {rug.salePrice && <span style={s.origPrice}>${rug.price.toLocaleString()}</span>}
        </div>
      </div>

      <div style={s.action}>
        <button style={s.addBtn}
          onClick={(e) => { e.stopPropagation(); dispatch({ type:'ADD_ITEM', payload:rug }); }}>
          Add to Cart →
        </button>
        <span style={s.size}>
          {rug.size ? `${rug.size.width}' × ${rug.size.length}'` : ''}
        </span>
      </div>
    </div>
  );
}
