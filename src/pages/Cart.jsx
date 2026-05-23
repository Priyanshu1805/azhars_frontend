import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import styles from './Cart.module.css';

export default function Cart() {
  const { items, removeFromCart, updateQty, total, clearCart } = useCart();

  if (!items.length) return (
    <div className={styles.empty}>
      <p>Your cart is empty</p>
      <Link to="/shop" className="btn-gold" style={{marginTop:'1.5rem',display:'inline-block'}}>Explore Rugs</Link>
    </div>
  );

  return (
    <div className={styles.page}>
      <div className="container">
        <p className="section-eyebrow">Your Selection</p>
        <h1 className="section-title">Shopping <em>Cart</em></h1>
        <div className={styles.layout}>
          <div className={styles.items}>
            {items.map((item) => (
              <div key={item._id} className={styles.item}>
                <div className={styles.itemImg}>
                  {item.images?.[0] ? <img src={item.images[0]} alt={item.name}/> : <div className={styles.imgPlaceholder}/>}
                </div>
                <div className={styles.itemInfo}>
                  <div className={styles.itemName}>{item.name}</div>
                  <div className={styles.itemOrigin}>{item.origin}</div>
                  <div className={styles.itemSize}>{item.size?.label}</div>
                </div>
                <div className={styles.itemQty}>
                  <button onClick={() => updateQty(item._id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
                </div>
                <div className={styles.itemPrice}>
                  ${((item.salePrice || item.price) * item.qty).toLocaleString()}
                </div>
                <button className={styles.removeBtn} onClick={() => removeFromCart(item._id)}>✕</button>
              </div>
            ))}
          </div>
          <div className={styles.summary}>
            <h3 className={styles.summaryTitle}>Order Summary</h3>
            <div className={styles.summaryRow}><span>Subtotal</span><span>${total.toLocaleString()}</span></div>
            <div className={styles.summaryRow}><span>Shipping</span><span>Complimentary</span></div>
            <div className={styles.summaryDivider}/>
            <div className={`${styles.summaryRow} ${styles.totalRow}`}><span>Total</span><span>${total.toLocaleString()}</span></div>
            <button className="btn-gold" style={{width:'100%',marginTop:'1.5rem'}}>Proceed to Checkout</button>
            <button onClick={clearCart} className={styles.clearCart}>Clear Cart</button>
          </div>
        </div>
      </div>
    </div>
  );
}
