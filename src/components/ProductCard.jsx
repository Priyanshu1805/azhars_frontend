import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './ProductCard.module.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const price = product.salePrice || product.price;
  const discount = product.salePrice
    ? Math.round(((product.price - product.salePrice) / product.price) * 100)
    : 0;

  return (
    <div className={styles.card}>
      <Link to={`/shop/${product._id}`} className={styles.imgWrap}>
        {product.images?.[0] ? (
          <img src={product.images[0]} alt={product.name} loading="lazy" />
        ) : (
          <div className={styles.placeholder}>
            <svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" width="100%">
              <rect width="200" height="150" fill="#2A1A0E"/>
              <rect x="8" y="8" width="184" height="134" fill="none" stroke="#C9A84C" strokeWidth="0.8" opacity="0.4"/>
              <ellipse cx="100" cy="75" rx="50" ry="38" fill="none" stroke="#C9A84C" strokeWidth="1" opacity="0.35"/>
              <ellipse cx="100" cy="75" rx="25" ry="19" fill="#C9A84C" opacity="0.08"/>
            </svg>
          </div>
        )}

        {product.badges?.length > 0 && (
          <div className={styles.badges}>
            {product.badges.slice(0, 2).map((b) => (
              <span key={b} className={styles.badge}>{b}</span>
            ))}
          </div>
        )}
        {discount > 0 && (
          <span className={styles.discount}>−{discount}%</span>
        )}
      </Link>

      <div className={styles.info}>
        <div className={styles.origin}>{product.origin}</div>
        <Link to={`/shop/${product._id}`} className={styles.name}>{product.name}</Link>
        <div className={styles.size}>{product.size?.label}</div>

        <div className={styles.footer}>
          <div className={styles.pricing}>
            <span className={styles.salePrice}>${price.toLocaleString()}</span>
            {product.salePrice && (
              <span className={styles.origPrice}>${product.price.toLocaleString()}</span>
            )}
          </div>
          <button
            className={styles.cartBtn}
            onClick={() => addToCart(product)}
            aria-label="Add to cart"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
