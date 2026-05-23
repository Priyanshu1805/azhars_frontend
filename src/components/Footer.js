import React from 'react';
import { Link } from 'react-router-dom';

const s = {
  footer: { background:'#171210', borderTop:'0.5px solid rgba(201,168,76,0.2)', padding:'5rem 4rem 2rem' },
  grid: { display:'grid', gridTemplateColumns:'2fr 1fr 1fr 1fr', gap:'4rem', marginBottom:'4rem' },
  brand: { fontFamily:'Cinzel, serif', fontSize:'1.2rem', letterSpacing:'0.15em', color:'#C9A84C', marginBottom:'1rem' },
  tagline: { fontFamily:'Cormorant Garamond, serif', fontSize:'1rem', fontStyle:'italic',
    color:'#9A8A78', lineHeight:1.7, marginBottom:'1.5rem' },
  contact: { fontSize:'0.8rem', color:'#9A8A78', lineHeight:2 },
  heading: { fontFamily:'Cinzel, serif', fontSize:'0.62rem', letterSpacing:'0.25em',
    textTransform:'uppercase', color:'#C9A84C', marginBottom:'1.2rem' },
  links: { listStyle:'none' },
  link: { fontSize:'0.82rem', color:'#9A8A78', display:'block', marginBottom:'0.7rem', transition:'color 0.3s' },
  divider: { height:'0.5px', background:'rgba(201,168,76,0.15)', margin:'2rem 0' },
  bottom: { display:'flex', justifyContent:'space-between', alignItems:'center' },
  copy: { fontSize:'0.7rem', color:'#9A8A78', letterSpacing:'0.1em' },
  newsletter: { display:'flex' },
  input: { flex:1, background:'#2A221C', border:'0.5px solid rgba(201,168,76,0.2)',
    borderRight:'none', padding:'0.7rem 1rem', fontSize:'0.8rem', color:'#F7F2E8',
    fontFamily:'Jost, sans-serif', outline:'none' },
  subBtn: { background:'#C9A84C', color:'#0D0A08', border:'none', padding:'0.7rem 1rem',
    fontFamily:'Cinzel, serif', fontSize:'0.55rem', letterSpacing:'0.15em',
    textTransform:'uppercase', cursor:'pointer' }
};

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div style={s.grid}>
        <div>
          <div style={s.brand}>Azhar's Oriental Rugs</div>
          <p style={s.tagline}>"Nowhere else in the Americas can you experience such a vast selection of outstanding Persian rugs in one extraordinary place."</p>
          <div style={s.contact}>
            <div><strong style={{color:'#D4C4A8'}}>Address</strong><br/>10175 South Dixie Hwy, Miami, FL 33156</div>
            <div style={{marginTop:'0.8rem'}}><strong style={{color:'#D4C4A8'}}>Phone</strong><br/>(305) 666-3451</div>
            <div style={{marginTop:'0.8rem'}}><strong style={{color:'#D4C4A8'}}>Hours</strong><br/>Mon–Sat: 10am–7pm · Sun: Noon–6pm</div>
          </div>
        </div>
        <div>
          <div style={s.heading}>Collections</div>
          <ul style={s.links}>
            {['Silk Master','Jewels of Persia','Museum Rugs','Palace Rugs','Kilim','Contemporary'].map(c => (
              <li key={c}><Link to="/collections" style={s.link}
                onMouseEnter={e=>e.target.style.color='#C9A84C'}
                onMouseLeave={e=>e.target.style.color='#9A8A78'}>{c}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div style={s.heading}>Services</div>
          <ul style={s.links}>
            {['Rug Washing','Rug Repair','Restoration','Delivery','Consultation'].map(s2 => (
              <li key={s2}><Link to="/services" style={s.link}
                onMouseEnter={e=>e.target.style.color='#C9A84C'}
                onMouseLeave={e=>e.target.style.color='#9A8A78'}>{s2}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div style={s.heading}>Newsletter</div>
          <p style={{fontSize:'0.8rem', color:'#9A8A78', lineHeight:1.7, marginBottom:'1rem'}}>
            Get curated rug stories, new arrivals &amp; exclusive offers.
          </p>
          <div style={s.newsletter}>
            <input style={s.input} type="email" placeholder="Your email address"/>
            <button style={s.subBtn}>Subscribe</button>
          </div>
        </div>
      </div>
      <div style={s.divider}/>
      <div style={s.bottom}>
        <div style={s.copy}>© 2025 Azhar's Oriental Rugs. All Rights Reserved. | Miami, Florida</div>
      </div>
    </footer>
  );
}
