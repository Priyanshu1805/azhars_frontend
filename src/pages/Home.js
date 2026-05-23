import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import RugCard from '../components/RugCard';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Home() {
  const [featured, setFeatured]         = useState([]);
  const [collections, setCollections]   = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  useEffect(() => {
    axios.get(`${API}/rugs?featured=true&limit=6`).then(r => setFeatured(r.data.rugs)).catch(()=>{});
    axios.get(`${API}/collections`).then(r => setCollections(r.data.collections)).catch(()=>{});
    axios.get(`${API}/testimonials`).then(r => setTestimonials(r.data.testimonials)).catch(()=>{});
  }, []);

  const colors = [
    { name:'Black', bg:'linear-gradient(145deg,#0D0D0D,#2A2A2A)', count:'48' },
    { name:'Blue',  bg:'linear-gradient(145deg,#0A1628,#2A5AAB)', count:'120' },
    { name:'Beige', bg:'linear-gradient(145deg,#E8D5A8,#A88540)', count:'95' },
    { name:'Green', bg:'linear-gradient(145deg,#0A2A1A,#2A9B5A)', count:'63' },
    { name:'Grey',  bg:'linear-gradient(145deg,#3A3A3A,#9A9A9A)', count:'78' },
    { name:'Red',   bg:'linear-gradient(145deg,#5C1A1A,#B03A3A)', count:'142' },
    { name:'Orange',bg:'linear-gradient(145deg,#3D2200,#B86800)', count:'41' },
    { name:'Brown', bg:'linear-gradient(145deg,#1A1000,#7A5020)', count:'57' },
    { name:'Yellow',bg:'linear-gradient(145deg,#2A2A00,#AAAA20)', count:'33' },
    { name:'Multi', bg:'linear-gradient(145deg,#1A0A2A,#5A3A8A)', count:'200+' },
  ];

  return (
    <div>
      {/* ── HERO ── */}
      <section style={{
        height:'100vh', position:'relative', display:'flex', alignItems:'center',
        background:'radial-gradient(ellipse at 30% 50%, rgba(92,26,26,0.35) 0%, transparent 60%), linear-gradient(135deg,#0D0A08 0%,#1A1008 40%,#0D0A08 100%)',
        overflow:'hidden'
      }}>
        <div style={{position:'absolute', inset:0, opacity:0.04,
          backgroundImage:'repeating-linear-gradient(45deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 50%),repeating-linear-gradient(-45deg,#C9A84C 0,#C9A84C 1px,transparent 0,transparent 50%)',
          backgroundSize:'40px 40px'}} />

        <div style={{position:'absolute', right:'2%', top:'50%', transform:'translateY(-50%)',
          width:'48%', height:'82%', background:'linear-gradient(145deg,#2A1A0E,#1A0E08,#3D2210)',
          border:'1px solid rgba(201,168,76,0.2)', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <svg viewBox="0 0 400 500" width="85%" xmlns="http://www.w3.org/2000/svg" opacity="0.55">
            <defs>
              <pattern id="rp" width="80" height="80" patternUnits="userSpaceOnUse">
                <rect width="80" height="80" fill="#1A0E08"/>
                <circle cx="40" cy="40" r="12" fill="none" stroke="#C9A84C" strokeWidth="0.6" opacity="0.35"/>
                <polygon points="40,10 70,40 40,70 10,40" fill="none" stroke="#C9A84C" strokeWidth="0.7" opacity="0.25"/>
              </pattern>
            </defs>
            <rect width="400" height="500" fill="url(#rp)"/>
            <rect x="15" y="15" width="370" height="470" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
            <ellipse cx="200" cy="250" rx="90" ry="110" fill="none" stroke="#C9A84C" strokeWidth="1.2" opacity="0.45"/>
            <ellipse cx="200" cy="250" rx="45" ry="56" fill="#C9A84C" opacity="0.1"/>
            <ellipse cx="200" cy="250" rx="18" ry="22" fill="#C9A84C" opacity="0.2"/>
          </svg>
        </div>

        <div style={{position:'relative', zIndex:2, padding:'0 4rem', maxWidth:'52%'}}>
          <div style={{fontFamily:'Jost,sans-serif', fontSize:'0.65rem', letterSpacing:'0.45em',
            color:'#C9A84C', textTransform:'uppercase', marginBottom:'1.5rem',
            display:'flex', alignItems:'center', gap:'1rem'}}>
            <span style={{width:'40px', height:'0.5px', background:'#C9A84C', display:'block'}}/>
            Miami's Premier Luxury Rug Gallery
          </div>
          <h1 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'clamp(3rem,5vw,5.5rem)',
            fontWeight:300, lineHeight:1.05, color:'#F7F2E8', marginBottom:'0.5rem'}}>
            The World's<br/><em style={{fontStyle:'italic', color:'#E2C47A'}}>Finest</em><br/>
            Hand-Knotted<br/>Persian Rugs
          </h1>
          <p style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1.05rem', color:'#9A8A78',
            margin:'1.5rem 0 2.5rem', lineHeight:1.8, maxWidth:'480px'}}>
            Over 30,000 luxury rugs from Persia, Tibet, India, Pakistan &amp; Turkey — each a masterpiece of ancient craftsmanship.
          </p>
          <div style={{display:'flex', gap:'1rem'}}>
            <Link to="/shop" className="btn-gold">Shop Collection</Link>
            <Link to="/shop?featured=true" className="btn-outline">Explore Antiques</Link>
          </div>
        </div>

        <div style={{position:'absolute', bottom:'3rem', left:'4rem', display:'flex', gap:'3rem'}}>
          {[['30,000+','Unique Rugs'],['6','Countries'],['40+','Years Heritage']].map(([n,l]) => (
            <div key={l}>
              <div style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2rem', fontWeight:300, color:'#C9A84C'}}>{n}</div>
              <div style={{fontSize:'0.6rem', letterSpacing:'0.25em', textTransform:'uppercase', color:'#9A8A78', marginTop:'2px'}}>{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section style={{padding:'7rem 4rem', background:'#171210'}}>
        <div className="section-eyebrow">Curated Excellence</div>
        <h2 className="section-title">Shop by <em style={{fontStyle:'italic', color:'#E2C47A'}}>Collection</em></h2>
        <p className="section-subtitle">Each collection represents centuries of weaving tradition, sourced directly from master artisans.</p>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:'rgba(201,168,76,0.12)', border:'1px solid rgba(201,168,76,0.12)'}}>
          {(collections.length > 0 ? collections : [
            {_id:'1',name:'Silk Master Collection'},{_id:'2',name:'Jewels of Persia'},
            {_id:'3',name:'Bokhara Rugs'},{_id:'4',name:'Kazak / Khyber'},
            {_id:'5',name:'Antique Tribal'},{_id:'6',name:'Museum Rugs'},
            {_id:'7',name:'Palace Rugs'},{_id:'8',name:'Tapestry'},
            {_id:'9',name:'Kilim Collection'},{_id:'10',name:'Vintage Overdye'},
            {_id:'11',name:'Oceanic Rugs'},{_id:'12',name:'Contemporary'},
          ]).map((col, i) => (
            <Link key={col._id} to={`/collections`}
              style={{background:'#201A16', padding:'2rem 1.5rem', minHeight:'180px', display:'flex',
                flexDirection:'column', justifyContent:'flex-end', textDecoration:'none',
                borderBottom:'2px solid transparent', transition:'all 0.3s', position:'relative'}}
              onMouseEnter={e=>{e.currentTarget.style.background='#2A221C'; e.currentTarget.style.borderBottomColor='#C9A84C';}}
              onMouseLeave={e=>{e.currentTarget.style.background='#201A16'; e.currentTarget.style.borderBottomColor='transparent';}}>
              <div style={{position:'absolute', top:'1rem', right:'1.5rem',
                fontFamily:'Cormorant Garamond,serif', fontSize:'3rem', fontWeight:300,
                color:'rgba(201,168,76,0.1)', lineHeight:1}}>{String(i+1).padStart(2,'0')}</div>
              <div style={{fontFamily:'Cinzel,serif', fontSize:'0.72rem', letterSpacing:'0.15em',
                textTransform:'uppercase', color:'#E2C47A', marginBottom:'0.4rem'}}>{col.name}</div>
              <div style={{fontSize:'0.65rem', letterSpacing:'0.15em', color:'#C9A84C'}}>Explore →</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── COLORS ── */}
      <section style={{padding:'7rem 4rem', background:'#0D0A08'}}>
        <div className="section-eyebrow">Color is Emotional</div>
        <h2 className="section-title">Shop by <em style={{fontStyle:'italic', color:'#E2C47A'}}>Color</em></h2>
        <p className="section-subtitle">Colors communicate, influence, and transform your living space.</p>
        <div style={{display:'grid', gridTemplateColumns:'repeat(5,1fr)', gap:'16px'}}>
          {colors.map(c => (
            <Link key={c.name} to={`/shop?color=${c.name.toLowerCase()}`}
              style={{overflow:'hidden', border:'1px solid rgba(201,168,76,0.1)', transition:'transform 0.3s', textDecoration:'none', display:'block'}}
              onMouseEnter={e=>{e.currentTarget.style.transform='scale(1.03)'; e.currentTarget.style.borderColor='rgba(201,168,76,0.5)';}}
              onMouseLeave={e=>{e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.borderColor='rgba(201,168,76,0.1)';}}>
              <div style={{height:'120px', background:c.bg}}/>
              <div style={{background:'#201A16', padding:'0.8rem'}}>
                <div style={{fontFamily:'Cinzel,serif', fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'#E2C47A'}}>{c.name}</div>
                <div style={{fontSize:'0.6rem', color:'#9A8A78', marginTop:'2px'}}>{c.count} Rugs</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURED ── */}
      <section style={{padding:'7rem 4rem', background:'#171210'}}>
        <div className="section-eyebrow">New Arrivals</div>
        <h2 className="section-title">Featured <em style={{fontStyle:'italic', color:'#E2C47A'}}>Masterpieces</em></h2>
        <p className="section-subtitle">Each rug is a singular work of art — the detail, clarity and color combinations are simply mesmerizing.</p>
        {featured.length > 0 ? (
          <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.5rem'}}>
            {featured.map(rug => <RugCard key={rug._id} rug={rug}/>)}
          </div>
        ) : (
          <div style={{textAlign:'center', padding:'4rem', color:'#9A8A78', fontFamily:'Cormorant Garamond,serif', fontSize:'1.1rem'}}>
            No featured rugs yet. Add rugs via the API to see them here.
          </div>
        )}
        <div style={{textAlign:'center', marginTop:'3rem'}}>
          <Link to="/shop" className="btn-outline">View All 30,000+ Rugs</Link>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section style={{padding:'7rem 4rem', background:'#0D0A08', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'6rem', alignItems:'center'}}>
        <div style={{width:'100%', aspectRatio:'4/5', background:'linear-gradient(145deg,#2A1A0E,#1A0E08,#3D2210)',
          border:'1px solid rgba(201,168,76,0.2)', display:'flex', alignItems:'center', justifyContent:'center'}}>
          <div style={{fontFamily:'Cormorant Garamond,serif', fontSize:'3.5rem', color:'rgba(201,168,76,0.15)', textAlign:'center', fontStyle:'italic', lineHeight:1.1, padding:'2rem'}}>
            Hand-Knotted<br/>Since<br/>Centuries
          </div>
        </div>
        <div>
          <div style={{fontFamily:'Jost,sans-serif', fontSize:'0.6rem', letterSpacing:'0.45em',
            color:'#C9A84C', textTransform:'uppercase', marginBottom:'1rem'}}>Our Heritage</div>
          <h2 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2.8rem', fontWeight:300, color:'#F7F2E8', lineHeight:1.1, marginBottom:'1.5rem'}}>
            A Lifetime of<br/><em style={{fontStyle:'italic', color:'#E2C47A'}}>Extraordinary</em><br/>Discovery
          </h2>
          <p style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1.1rem', lineHeight:1.9, color:'#D4C4A8', marginBottom:'1rem'}}>
            Walking into Azhar's can be something of an overwhelming experience. Nowhere else in the Americas can you witness such a vast selection of outstanding Persian rugs in one place.
          </p>
          <p style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1rem', lineHeight:1.9, color:'#9A8A78'}}>
            "Timeless craftsmanship meets luxury living — a tradition we carry forward with every rug we bring to you."
          </p>
          <div style={{fontFamily:'Cormorant Garamond,serif', fontSize:'2rem', fontStyle:'italic', color:'#C9A84C', marginTop:'1.5rem'}}>Azhar</div>
          <div style={{fontSize:'0.6rem', letterSpacing:'0.3em', textTransform:'uppercase', color:'#9A8A78', marginTop:'4px'}}>Founder & Master Curator</div>
          <div style={{marginTop:'2rem', display:'flex', gap:'1rem'}}>
            <Link to="/about" className="btn-gold" style={{fontSize:'0.6rem'}}>Our Story</Link>
            <Link to="/services" className="btn-outline" style={{fontSize:'0.6rem'}}>Services</Link>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{padding:'7rem 4rem', background:'#171210'}}>
        <div className="section-eyebrow">Client Stories</div>
        <h2 className="section-title">What Our <em style={{fontStyle:'italic', color:'#E2C47A'}}>Clients Say</em></h2>
        <div style={{display:'flex', gap:'1.5rem', overflowX:'auto', paddingBottom:'1rem', marginTop:'3rem'}}>
          {(testimonials.length > 0 ? testimonials : [
            { _id:'1', author:'Robert Jackson', text:'The rug looks better than I can remember! After cleaning it looks absolutely magnificent. Simply extraordinary work.', rating:5 },
            { _id:'2', author:'Melinda Frye', text:'They were INCREDIBLE. Came to our house, cleaned the rug beautifully and delivered it back. Such seamless, professional service.', rating:5 },
            { _id:'3', author:'Susan B Grandone', text:'I entrusted my 100% silk Persian rug to Azhar\'s. Coffee stain, fringe repair, sun fading — they did a truly beautiful job.', rating:5 },
            { _id:'4', author:'Forrest Brandt', text:'Our 30-year-old rugs look like new! Prices are competitive, pickup and delivery professional, results are fantastic.', rating:5 },
          ]).map(t => (
            <div key={t._id} style={{minWidth:'300px', flexShrink:0, background:'#201A16',
              border:'1px solid rgba(201,168,76,0.12)', padding:'2rem', position:'relative'}}>
              <div style={{position:'absolute', top:'1.5rem', right:'1.5rem',
                fontFamily:'Cormorant Garamond,serif', fontSize:'3rem', color:'rgba(201,168,76,0.1)', lineHeight:1}}>"</div>
              <div style={{display:'flex', gap:'3px', marginBottom:'1rem'}}>
                {[...Array(t.rating || 5)].map((_,i) => (
                  <svg key={i} viewBox="0 0 12 12" width="12" style={{fill:'#C9A84C'}}>
                    <polygon points="6,1 7.5,4.5 11,5 8.5,7.5 9,11 6,9.5 3,11 3.5,7.5 1,5 4.5,4.5"/>
                  </svg>
                ))}
              </div>
              <p style={{fontFamily:'Cormorant Garamond,serif', fontSize:'1rem', lineHeight:1.8,
                color:'#D4C4A8', marginBottom:'1.5rem', fontStyle:'italic'}}>{t.text}</p>
              <div style={{fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase', color:'#C9A84C'}}>— {t.author}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
