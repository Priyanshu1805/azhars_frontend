import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { getProducts, getCollections } from '../api';
import ProductCard from '../components/ProductCard';
import styles from './Shop.module.css';

const COLORS   = ['Black','Blue','Beige','Green','Grey','Multi','Orange','Brown','Red','Yellow'];
const SIZES    = ["3' × 5'","4' × 6'","5' × 7'","6' × 9'","8' × 10'","9' × 12'","10' × 14'","12' × 18'"];
const SORT_OPT = [
  { value: '-createdAt',  label: 'Newest First' },
  { value: 'salePrice',   label: 'Price: Low to High' },
  { value: '-salePrice',  label: 'Price: High to Low' },
  { value: '-rating.average', label: 'Top Rated' },
];

export default function Shop() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [total,    setTotal]    = useState(0);
  const [pages,    setPages]    = useState(1);
  const [loading,  setLoading]  = useState(true);
  const [collections, setCollections] = useState([]);

  const [filters, setFilters] = useState({
    collection: params.get('collection') || '',
    color:      params.get('color') || '',
    size:       params.get('size') || '',
    minPrice:   '',
    maxPrice:   '',
    featured:   params.get('featured') || '',
    newArrival: params.get('newArrival') || '',
    sort:       '-createdAt',
    page:       1,
  });

  useEffect(() => { getCollections().then((d) => setCollections(d.collections || [])); }, []);

  useEffect(() => {
    setLoading(true);
    const query = {};
    Object.entries(filters).forEach(([k, v]) => { if (v) query[k] = v; });
    getProducts(query)
      .then((d) => { setProducts(d.products || []); setTotal(d.total || 0); setPages(d.pages || 1); })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  const setFilter = (key, value) =>
    setFilters((prev) => ({ ...prev, [key]: value, page: 1 }));

  const clearFilters = () =>
    setFilters({ collection:'', color:'', size:'', minPrice:'', maxPrice:'', featured:'', newArrival:'', sort:'-createdAt', page:1 });

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div className="container">
          <p className="section-eyebrow">Explore</p>
          <h1 className="section-title">Our <em>Collection</em></h1>
          <p style={{textAlign:'center',color:'var(--text-muted)',fontSize:'0.85rem'}}>{total} rugs available</p>
        </div>
      </div>

      <div className={`container ${styles.layout}`}>
        {/* SIDEBAR */}
        <aside className={styles.sidebar}>
          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Collections</h3>
            <label className={`${styles.filterOpt} ${!filters.collection ? styles.active : ''}`}>
              <input type="radio" name="collection" value="" onChange={() => setFilter('collection','')} checked={!filters.collection}/> All Collections
            </label>
            {collections.map((c) => (
              <label key={c._id} className={`${styles.filterOpt} ${filters.collection === c._id ? styles.active : ''}`}>
                <input type="radio" name="collection" value={c._id} onChange={() => setFilter('collection', c._id)} checked={filters.collection === c._id}/> {c.name}
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Color</h3>
            {COLORS.map((c) => (
              <label key={c} className={`${styles.filterOpt} ${filters.color === c ? styles.active : ''}`}>
                <input type="radio" name="color" value={c} onChange={() => setFilter('color', filters.color === c ? '' : c)} checked={filters.color === c}/> {c}
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Size</h3>
            {SIZES.map((s) => (
              <label key={s} className={`${styles.filterOpt} ${filters.size === s ? styles.active : ''}`}>
                <input type="radio" name="size" value={s} onChange={() => setFilter('size', filters.size === s ? '' : s)} checked={filters.size === s}/> {s}
              </label>
            ))}
          </div>

          <div className={styles.filterGroup}>
            <h3 className={styles.filterTitle}>Price Range</h3>
            <div className={styles.priceInputs}>
              <input type="number" placeholder="Min $" value={filters.minPrice} onChange={(e) => setFilter('minPrice', e.target.value)} className={styles.priceInput}/>
              <span>—</span>
              <input type="number" placeholder="Max $" value={filters.maxPrice} onChange={(e) => setFilter('maxPrice', e.target.value)} className={styles.priceInput}/>
            </div>
          </div>

          <button onClick={clearFilters} className={styles.clearBtn}>Clear All Filters</button>
        </aside>

        {/* MAIN */}
        <main className={styles.main}>
          <div className={styles.toolbar}>
            <span className={styles.resultCount}>{total} results</span>
            <select value={filters.sort} onChange={(e) => setFilter('sort', e.target.value)} className={styles.sortSelect}>
              {SORT_OPT.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>

          {loading ? (
            <div className="spinner"/>
          ) : products.length === 0 ? (
            <div className={styles.empty}>
              <p>No rugs found matching your filters.</p>
              <button onClick={clearFilters} className="btn-outline" style={{marginTop:'1rem'}}>Clear Filters</button>
            </div>
          ) : (
            <div className={styles.grid}>
              {products.map((p) => <ProductCard key={p._id} product={p}/>)}
            </div>
          )}

          {pages > 1 && (
            <div className={styles.pagination}>
              {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setFilters((prev) => ({ ...prev, page: p }))}
                  className={`${styles.pageBtn} ${filters.page === p ? styles.activePage : ''}`}
                >{p}</button>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
