import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, getCollections, getTestimonials, subscribeNewsletter } from '../api';
import ProductCard from '../components/ProductCard';
import toast from 'react-hot-toast';
import styles from './Home.module.css';

const COLORS = [
  { name: 'Black',  bg: 'linear-gradient(145deg,#0D0D0D,#2A2A2A)', count: '48'  },
  { name: 'Blue',   bg: 'linear-gradient(145deg,#0A1628,#1A3A6B)', count: '120' },
  { name: 'Beige',  bg: 'linear-gradient(145deg,#E8D5A8,#A88540)', count: '95'  },
  { name: 'Green',  bg: 'linear-gradient(145deg,#0A2A1A,#1A6B3A)', count: '63'  },
  { name: 'Grey',   bg: 'linear-gradient(145deg,#3A3A3A,#9A9A9A)', count: '78'  },
  { name: 'Red',    bg: 'linear-gradient(145deg,#5C1A1A,#B03A3A)', count: '142' },
  { name: 'Orange', bg: 'linear-gradient(145deg,#3D2200,#B86800)', count: '41'  },
  { name: 'Brown',  bg: 'linear-gradient(145deg,#1A1000,#7A5020)', count: '57'  },
  { name: 'Yellow', bg: 'linear-gradient(145deg,#2A2A00,#AAAA20)', count: '33'  },
  { name: 'Multi',  bg: 'linear-gradient(145deg,#1A0A2A,#5A3A8A)', count: '200+'},
];

const SERVICES = [
  { icon: '✦', name: 'Rug Washing',   desc: 'Professional deep cleaning using traditional methods. Your rug emerges looking as magnificent as the day it was woven.' },
  { icon: '◈', name: 'Rug Repair',    desc: 'Expert weaving restoration by skilled artisans who understand the ancient techniques used to create your precious rug.' },
  { icon: '◇', name: 'Restoration',   desc: 'Museum-grade restoration — faded colors revived, worn areas re-woven, fringes restored to original beauty.' },
  { icon: '◉', name: 'Delivery',      desc: 'White-glove pickup and delivery. Our team handles your precious rug with the utmost care, from your door to ours.' },
];

export default function Home() {
  const [featured, setFeatured]         = useState([]);
  const [collections, setCollections]   = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [email, setEmail]               = useState('');
  const [loading, setLoading]           = useState(true);

  useEffect(() => {
    Promise.all([
      getProducts({ featured: true, limit: 6 }),
      getCollections(),
      getTestimonials(),
    ]).then(([p, c, t]) => {
      setFeatured(p.products || []);
      setCollections(c.collections || []);
      setTestimonials(t.testimonials || []);
    }).catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    try {
      const res = await subscribeNewsletter(email);
      toast.success(res.message);
      setEmail('');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg} />
        <div className={styles.heroPattern} />
        <div className={styles.heroRugFrame}>
          <svg viewBox="0 0 400 500" xmlns="http://www.w3.org/2000/svg" className={styles.rugSvg}>
            <defs>
              <pattern id="gp" width="40" height="40" patternUnits="userSpaceOnUse">
                <rect width="40" height="40" fill="#1A0E08"/>
                <circle cx="20" cy="20" r="8" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.4"/>
                <circle cx="20" cy="20" r="3" fill="#C9A84C" opacity="0.18"/>
                <line x1="0" y1="20" x2="40" y2="20" stroke="#C9A84C" strokeWidth="0.3" opacity="0.25"/>
                <line x1="20" y1="0" x2="20" y2="40" stroke="#C9A84C" strokeWidth="0.3" opacity="0.25"/>
              </pattern>
            </defs>
            <rect width="400" height="500" fill="url(#gp)"/>
            <rect x="12" y="12" width="376" height="476" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
            <rect x="20" y="20" width="360" height="460" fill="none" stroke="#C9A84C" strokeWidth="0.5" opacity="0.3"/>
            <ellipse cx="200" cy="250" rx="85" ry="105" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.45"/>
            <ellipse cx="200" cy="250" rx="52" ry="68" fill="none" stroke="#C9A84C" strokeWidth="0.7" opacity="0.35"/>
            <ellipse cx="200" cy="250" rx="22" ry="28" fill="#C9A84C" opacity="0.14"/>
            {[60,340].map((x) => [60,440].map((y) => (
              <circle key={`${x}${y}`} cx={x} cy={y} r="18" fill="none" stroke="#C9A84C" strokeWidth="0.8" opacity="0.35"/>
            )))}
          </svg>
        </div>

        <div className={styles.heroContent}>
          <p className={styles.heroEyebrow}>Miami's Premier Luxury Rug Gallery</p>
          <h1 className={styles.heroTitle}>
            The World's<br/>
            <em>Finest</em><br/>
            Hand-Knotted<br/>
            Persian Rugs
          </h1>
          <p className={styles.heroSubtitle}>
            Over 30,000 luxury rugs from Persia, Tibet, India, Pakistan &amp; Turkey — each a masterpiece of ancient craftsmanship.
          </p>
          <div className={styles.heroBtns}>
            <Link to="/shop" className="btn-gold">Shop Collection</Link>
            <Link to="/shop?featured=true" className="btn-outline">Explore Antiques</Link>
          </div>
        </div>

        <div className={styles.heroStats}>
          {[['30,000+','Unique Rugs'],['6','Countries'],['40+','Years of Heritage']].map(([n,l]) => (
            <div key={l} className={styles.statItem}>
              <div className={styles.statNum}>{n}</div>
              <div className={styles.statLabel}>{l}</div>
            </div>
          ))}
        </div>

        <div className={styles.scrollHint}>
          <span>Scroll</span>
          <div className={styles.scrollLine}/>
        </div>
      </section>

      {/* ── COLLECTIONS ── */}
      <section className={styles.collections}>
        <div className="container">
          <p className="section-eyebrow">Curated Excellence</p>
          <h2 className="section-title">Shop by <em>Collection</em></h2>
          <p className="section-subtitle">Each collection represents centuries of weaving tradition, sourced directly from master artisans.</p>
          <div className={styles.collGrid}>
            {(collections.length ? collections : Array(8).fill(null)).map((c, i) => (
              <Link
                key={c?._id || i}
                to={c ? `/collections/${c.slug}` : '#'}
                className={styles.collCard}
              >
                <span className={styles.collNum}>{String(i + 1).padStart(2,'0')}</span>
                <span className={styles.collName}>{c?.name || '...'}</span>
                <span className={styles.collArrow}>Explore →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      <section className={styles.featuredSec}>
        <div className="container">
          <p className="section-eyebrow">New Arrivals</p>
          <h2 className="section-title">Featured <em>Masterpieces</em></h2>
          <p className="section-subtitle">Each rug is a singular work of art — the detail, clarity and color combinations are simply mesmerizing.</p>
          {loading ? (
            <div className="spinner"/>
          ) : (
            <div className={styles.productsGrid}>
              {featured.map((p) => <ProductCard key={p._id} product={p}/>)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/shop" className="btn-outline">View All 30,000+ Rugs</Link>
          </div>
        </div>
      </section>

      {/* ── COLORS ── */}
      <section className={styles.colorsSec}>
        <div className="container">
          <p className="section-eyebrow">Color is Emotional</p>
          <h2 className="section-title">Shop by <em>Color</em></h2>
          <p className="section-subtitle">Colors communicate, influence, and transform your living space. Find your perfect tonal harmony.</p>
          <div className={styles.colorsGrid}>
            {COLORS.map((c) => (
              <Link key={c.name} to={`/shop?color=${c.name}`} className={styles.colorCard}>
                <div className={styles.colorSwatch} style={{ background: c.bg }}/>
                <div className={styles.colorLabel}>
                  <div className={styles.colorName}>{c.name}</div>
                  <div className={styles.colorCount}>{c.count} Rugs</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className={styles.about}>
        <div className={styles.aboutVisual}>
          <div className={styles.aboutFrame}>
            <svg viewBox="0 0 300 380" width="100%" xmlns="http://www.w3.org/2000/svg" opacity="0.5">
              <rect x="8" y="8" width="284" height="364" fill="none" stroke="#C9A84C" strokeWidth="1"/>
              <rect x="16" y="16" width="268" height="348" fill="none" stroke="#C9A84C" strokeWidth="0.4"/>
              <ellipse cx="150" cy="190" rx="80" ry="100" fill="none" stroke="#C9A84C" strokeWidth="0.8"/>
              <ellipse cx="150" cy="190" rx="40" ry="50" fill="#C9A84C" opacity="0.08"/>
            </svg>
          </div>
        </div>
        <div className={styles.aboutText}>
          <p className="section-eyebrow" style={{justifyContent:'flex-start',marginBottom:'1rem'}}>Our Heritage</p>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.8rem',fontWeight:300,lineHeight:1.1,marginBottom:'1.5rem'}}>
            A Lifetime of<br/><em style={{fontStyle:'italic',color:'var(--gold-light)'}}>Extraordinary</em><br/>Discovery
          </h2>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.1rem',color:'var(--text-light)',lineHeight:1.9,marginBottom:'1rem'}}>
            Walking into Azhar's can be something of an overwhelming experience. Nowhere else in the Americas can you witness such a vast selection of outstanding Persian rugs in one place.
          </p>
          <p style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1.1rem',color:'var(--text-light)',lineHeight:1.9,marginBottom:'1.5rem'}}>
            Each rug is hand-knotted from 100% natural wool &amp; silk — sourced directly from artisan villages across Persia, China, India, Pakistan, and Tibet.
          </p>
          <blockquote style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'1rem',fontStyle:'italic',color:'var(--text-muted)',borderLeft:'2px solid var(--gold)',paddingLeft:'1rem',marginBottom:'2rem'}}>
            "Timeless craftsmanship meets luxury living."
          </blockquote>
          <div style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2rem',fontStyle:'italic',color:'var(--gold)'}}>Azhar</div>
          <div style={{fontSize:'0.6rem',letterSpacing:'0.3em',textTransform:'uppercase',color:'var(--text-muted)',marginBottom:'2rem'}}>Founder &amp; Master Curator</div>
          <Link to="/about" className="btn-outline">Our Story</Link>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className={styles.servicesSec}>
        <div className="container">
          <p className="section-eyebrow">Expert Care</p>
          <h2 className="section-title">Our <em>Services</em></h2>
          <p className="section-subtitle">Complete luxury rug care — from professional washing and expert repair to careful restoration and white-glove delivery.</p>
          <div className={styles.servicesGrid}>
            {SERVICES.map((s) => (
              <div key={s.name} className={styles.serviceCard}>
                <div className={styles.serviceIconRing}>{s.icon}</div>
                <div className={styles.serviceName}>{s.name}</div>
                <p className={styles.serviceDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className={styles.testimonialsSec}>
        <div className="container">
          <p className="section-eyebrow">Client Stories</p>
          <h2 className="section-title">What Our <em>Clients Say</em></h2>
          <div className={styles.testimonialsTrack}>
            {(testimonials.length ? testimonials : []).map((t) => (
              <div key={t._id} className={styles.testCard}>
                <div className={styles.testMark}>"</div>
                <div className={styles.testStars}>{'★'.repeat(t.rating)}</div>
                <p className={styles.testQuote}>{t.content}</p>
                <div className={styles.testAuthor}>— {t.author}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className={styles.newsletter}>
        <div className="container">
          <div className={styles.newsletterBox}>
            <p className="section-eyebrow">Stay Connected</p>
            <h2 className="section-title" style={{marginBottom:'0.5rem'}}>Exclusive <em>Offers &amp; Stories</em></h2>
            <p className="section-subtitle" style={{marginBottom:'2rem'}}>Get curated rug stories, new arrivals and exclusive member offers delivered to you.</p>
            <form onSubmit={handleSubscribe} className={styles.newsletterForm}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className={styles.newsletterInput}
              />
              <button type="submit" className="btn-gold">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
