import { Link } from 'react-router-dom';

export default function About() {
  return (
    <div style={{paddingTop:'80px',background:'var(--dark)'}}>
      <section style={{padding:'7rem 5%',maxWidth:'900px',margin:'0 auto',textAlign:'center'}}>
        <p className="section-eyebrow">Our Heritage</p>
        <h1 className="section-title">About <em>Azhar's Oriental Rugs</em></h1>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.15rem',color:'var(--text-light)',lineHeight:1.9,marginBottom:'2rem'}}>
          Walking into Azhar's can be something of an overwhelming experience. Nowhere else in the Americas can you see such a vast selection of outstanding Persian rugs &amp; contemporary rugs in one place. At Azhar's you'll see thousands of examples of the finest work produced in the rug weaving centers of China, India, Pakistan, Tibet and the ancient lands of Persia. Each rug is hand knotted from 100% natural wool &amp; silk.
        </p>
        <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.15rem',color:'var(--text-light)',lineHeight:1.9,marginBottom:'2rem'}}>
          Azhar himself is a world traveler who has spent decades sourcing the finest rugs directly from artisans in their villages. His deep knowledge of traditional craftsmanship and ancient Persian weaving heritage ensures every piece in our collection meets the highest standards of quality and authenticity.
        </p>
        <div style={{marginTop:'3rem',padding:'2rem',background:'var(--dark-3)',border:'1px solid rgba(201,168,76,0.15)'}}>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.4rem',fontStyle:'italic',color:'var(--gold-light)',lineHeight:1.6}}>
            "Timeless craftsmanship meets luxury living — a tradition we carry forward with every rug we bring to you."
          </p>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.8rem',fontStyle:'italic',color:'var(--gold)',marginTop:'1rem'}}>Azhar</p>
          <p style={{fontSize:'0.6rem',letterSpacing:'0.3em',textTransform:'uppercase',color:'var(--text-muted)',marginTop:'4px'}}>Founder &amp; Master Curator</p>
        </div>
        <div style={{marginTop:'3rem'}}>
          <p style={{fontSize:'0.75rem',color:'var(--text-muted)',letterSpacing:'0.15em',marginBottom:'0.5rem'}}>MIAMI SHOWROOM</p>
          <p style={{color:'var(--text-light)'}}>10175 South Dixie Hwy, Miami, FL 33156</p>
          <p style={{color:'var(--gold)',marginTop:'4px'}}>(305) 666-3451</p>
          <p style={{fontSize:'0.75rem',color:'var(--text-muted)',marginTop:'4px'}}>Mon–Sat: 10am–7pm &nbsp;|&nbsp; Sun: Noon–6pm</p>
        </div>
        <Link to="/shop" className="btn-gold" style={{marginTop:'2.5rem',display:'inline-block'}}>Explore Our Collection</Link>
      </section>
    </div>
  );
}
