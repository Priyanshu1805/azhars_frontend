import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, total, dispatch } = useCart();

  if (items.length === 0) return (
    <div style={{paddingTop:'120px', minHeight:'60vh', display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center', background:'#0D0A08'}}>
      <div style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2rem', color:'#9A8A78', marginBottom:'2rem'}}>Your cart is empty</div>
      <Link to="/shop" className="btn-gold">Continue Shopping</Link>
    </div>
  );

  return (
    <div style={{paddingTop:'80px', minHeight:'100vh', background:'#0D0A08'}}>
      <div style={{padding:'4rem', maxWidth:'1000px', margin:'0 auto'}}>
        <h1 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'3rem', fontWeight:300, color:'#F7F2E8', marginBottom:'3rem'}}>
          Your Cart
        </h1>
        {items.map(item => (
          <div key={item._id} style={{display:'flex', gap:'2rem', alignItems:'center',
            padding:'1.5rem 0', borderBottom:'0.5px solid rgba(201,168,76,0.15)'}}>
            <div style={{width:'100px', height:'80px', background:'linear-gradient(145deg,#2A1A0E,#1A0E08)',
              border:'1px solid rgba(201,168,76,0.2)', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center'}}>
              {item.images?.[0]
                ? <img src={item.images[0]} alt={item.name} style={{width:'100%', height:'100%', objectFit:'cover'}}/>
                : <div style={{fontSize:'0.6rem', color:'rgba(201,168,76,0.3)', textAlign:'center'}}>RUG</div>}
            </div>
            <div style={{flex:1}}>
              <div style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1.2rem', color:'#F7F2E8'}}>{item.name}</div>
              <div style={{fontSize:'0.65rem', letterSpacing:'0.2em', color:'#9A8A78', textTransform:'uppercase', marginTop:'4px'}}>{item.origin}</div>
            </div>
            <div style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1.3rem', color:'#C9A84C'}}>
              ${(item.salePrice || item.price).toLocaleString()}
            </div>
            <button onClick={() => dispatch({ type:'REMOVE_ITEM', payload:item._id })}
              style={{background:'none', border:'0.5px solid rgba(201,168,76,0.2)', color:'#9A8A78',
                padding:'0.4rem 0.8rem', cursor:'pointer', fontSize:'0.7rem', transition:'all 0.2s'}}
              onMouseEnter={e=>{e.target.style.borderColor='#C9A84C'; e.target.style.color='#C9A84C';}}
              onMouseLeave={e=>{e.target.style.borderColor='rgba(201,168,76,0.2)'; e.target.style.color='#9A8A78';}}>
              Remove
            </button>
          </div>
        ))}

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:'3rem',
          padding:'2rem', background:'#171210', border:'1px solid rgba(201,168,76,0.15)'}}>
          <div>
            <div style={{fontSize:'0.65rem', letterSpacing:'0.25em', textTransform:'uppercase', color:'#9A8A78'}}>Total</div>
            <div style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2rem', color:'#C9A84C'}}>${total.toLocaleString()}</div>
          </div>
          <div style={{display:'flex', gap:'1rem'}}>
            <Link to="/shop" className="btn-outline">Continue Shopping</Link>
            <button className="btn-gold">Request Consultation</button>
          </div>
        </div>
      </div>
    </div>
  );
}
