import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function RugDetail() {
  const { id } = useParams();
  const [rug, setRug]       = useState(null);
  const [loading, setLoading] = useState(true);
  const { dispatch, items }   = useCart();
  const navigate = useNavigate();
  const inCart = items.some(i => i._id === id);

  useEffect(() => {
    axios.get(`${API}/rugs/${id}`)
      .then(r => setRug(r.data.rug))
      .catch(()=> navigate('/shop'))
      .finally(()=> setLoading(false));
  }, [id]);

  if (loading) return <div style={{paddingTop:'120px', textAlign:'center', color:'#9A8A78', fontFamily:'Cormorant Garamond,serif', fontSize:'1.2rem', minHeight:'60vh', display:'flex', alignItems:'center', justifyContent:'center'}}>Loading...</div>;
  if (!rug) return null;

  const discount = rug.salePrice ? Math.round((1 - rug.salePrice / rug.price) * 100) : 0;

  return (
    <div style={{paddingTop:'80px', minHeight:'100vh', background:'#0D0A08'}}>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'0', minHeight:'80vh'}}>
        <div style={{background:'linear-gradient(145deg,#2A1A0E,#1A0E08)', display:'flex', alignItems:'center', justifyContent:'center', minHeight:'500px', position:'relative'}}>
          {rug.images?.[0]
            ? <img src={rug.images[0]} alt={rug.name} style={{width:'80%', maxHeight:'600px', objectFit:'contain'}}/>
            : <svg viewBox="0 0 300 360" width="65%" xmlns="http://www.w3.org/2000/svg" opacity="0.5">
                <rect x="10" y="10" width="280" height="340" fill="none" stroke="#C9A84C" strokeWidth="1.5"/>
                <ellipse cx="150" cy="180" rx="90" ry="108" fill="none" stroke="#C9A84C" strokeWidth="1.2"/>
                <ellipse cx="150" cy="180" rx="45" ry="54" fill="#C9A84C" opacity="0.12"/>
                <ellipse cx="150" cy="180" rx="18" ry="22" fill="#C9A84C" opacity="0.25"/>
              </svg>}
          {discount > 0 && (
            <div style={{position:'absolute', top:'2rem', left:'2rem',
              background:'#5C1A1A', color:'#F7F2E8', padding:'0.5rem 1rem',
              fontFamily:'Cinzel,serif', fontSize:'0.6rem', letterSpacing:'0.15em'}}>
              {discount}% OFF
            </div>
          )}
        </div>

        <div style={{padding:'4rem', background:'#171210'}}>
          <div style={{fontSize:'0.6rem', letterSpacing:'0.3em', textTransform:'uppercase', color:'#9A8A78', marginBottom:'0.5rem'}}>
            {rug.collection?.name} · {rug.origin}
          </div>
          <h1 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2.5rem', fontWeight:300, color:'#F7F2E8', marginBottom:'1rem'}}>{rug.name}</h1>
          <div style={{display:'flex', alignItems:'center', gap:'1rem', marginBottom:'2rem'}}>
            <span style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2rem', color:'#C9A84C'}}>
              ${(rug.salePrice || rug.price).toLocaleString()}
            </span>
            {rug.salePrice && <span style={{fontSize:'1rem', color:'#9A8A78', textDecoration:'line-through'}}>${rug.price.toLocaleString()}</span>}
          </div>

          <div style={{display:'flex', gap:'8px', flexWrap:'wrap', marginBottom:'2rem'}}>
            {rug.badges?.map(b => (
              <span key={b} style={{fontFamily:'Cinzel,serif', fontSize:'0.5rem', letterSpacing:'0.15em',
                textTransform:'uppercase', padding:'4px 10px', background:'#C9A84C', color:'#0D0A08'}}>{b}</span>
            ))}
          </div>

          <div style={{borderTop:'0.5px solid rgba(201,168,76,0.15)', borderBottom:'0.5px solid rgba(201,168,76,0.15)', padding:'1.5rem 0', marginBottom:'2rem'}}>
            {[['Size', rug.size ? `${rug.size.width}' × ${rug.size.length}'` : 'N/A'],
              ['Material', rug.material?.join(', ') || 'N/A'],
              ['Origin', rug.origin || 'N/A'],
              ['Knots / Inch', rug.knotsPerInch || 'N/A'],
              ['SKU', rug.sku]
            ].map(([label, val]) => (
              <div key={label} style={{display:'flex', justifyContent:'space-between', padding:'0.5rem 0',
                borderBottom:'0.5px solid rgba(201,168,76,0.08)'}}>
                <span style={{fontSize:'0.72rem', letterSpacing:'0.15em', textTransform:'uppercase', color:'#9A8A78'}}>{label}</span>
                <span style={{fontSize:'0.82rem', color:'#D4C4A8'}}>{val}</span>
              </div>
            ))}
          </div>

          {rug.description && <p style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1rem', color:'#9A8A78', lineHeight:1.8, marginBottom:'2rem'}}>{rug.description}</p>}

          <div style={{display:'flex', gap:'1rem'}}>
            <button className="btn-gold"
              onClick={() => { dispatch({ type:'ADD_ITEM', payload:rug }); }}
              disabled={inCart}
              style={{opacity: inCart ? 0.7 : 1, cursor: inCart ? 'default' : 'pointer'}}>
              {inCart ? 'In Cart ✓' : 'Add to Cart'}
            </button>
            <button className="btn-outline" onClick={() => navigate('/cart')}>View Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
