import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getProduct } from '../api';
import { useCart } from '../context/CartContext';
import styles from './ProductDetail.module.css';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    getProduct(id).then((d) => setProduct(d.product)).catch(console.error).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner" style={{marginTop:'10rem'}}/>;
  if (!product) return <div style={{textAlign:'center',padding:'8rem',color:'var(--text-muted)'}}>Product not found. <Link to="/shop" style={{color:'var(--gold)'}}>← Back to Shop</Link></div>;

  const price = product.salePrice || product.price;

  return (
    <div className={styles.page}>
      <div className="container">
        <div className={styles.breadcrumb}>
          <Link to="/shop">Shop</Link> <span>/</span> {product.name}
        </div>
        <div className={styles.layout}>
          <div className={styles.gallery}>
            <div className={styles.mainImg}>
              {product.images?.[0] ? (
                <img src={product.images[0]} alt={product.name}/>
              ) : (
                <svg viewBox="0 0 600 450" width="100%" xmlns="http://www.w3.org/2000/svg">
                  <rect width="600" height="450" fill="#2A1A0E"/>
                  <rect x="15" y="15" width="570" height="420" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.4"/>
                  <ellipse cx="300" cy="225" rx="130" ry="100" fill="none" stroke="#C9A84C" strokeWidth="1.5" opacity="0.35"/>
                  <ellipse cx="300" cy="225" rx="65" ry="50" fill="#C9A84C" opacity="0.07"/>
                </svg>
              )}
            </div>
          </div>
          <div className={styles.info}>
            <div className={styles.badges}>
              {product.badges?.map((b) => <span key={b} className={styles.badge}>{b}</span>)}
            </div>
            <h1 className={styles.name}>{product.name}</h1>
            <p className={styles.origin}>{product.origin}</p>
            <div className={styles.pricing}>
              <span className={styles.salePrice}>${price.toLocaleString()}</span>
              {product.salePrice && <span className={styles.origPrice}>${product.price.toLocaleString()}</span>}
              {product.salePrice && <span className={styles.saveBadge}>Save {Math.round(((product.price-product.salePrice)/product.price)*100)}%</span>}
            </div>
            <div className={styles.specs}>
              {[['Size', product.size?.label],['Material', product.material?.join(', ')],['Technique', product.technique],['Origin', product.origin],['Colors', product.colors?.join(', ')]].map(([k,v])=> v ? (
                <div key={k} className={styles.spec}><span className={styles.specKey}>{k}</span><span className={styles.specVal}>{v}</span></div>
              ) : null)}
            </div>
            <button className="btn-gold" onClick={() => addToCart(product)} style={{width:'100%',fontSize:'0.7rem',padding:'1.1rem'}}>
              Add to Cart
            </button>
            <p className={styles.helpText}>Call us at (305) 666-3451 for expert consultation</p>
          </div>
        </div>
      </div>
    </div>
  );
}
