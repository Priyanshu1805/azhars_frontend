import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import RugCard from '../components/RugCard';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function Shop() {
  const [rugs, setRugs]           = useState([]);
  const [total, setTotal]         = useState(0);
  const [page, setPage]           = useState(1);
  const [pages, setPages]         = useState(1);
  const [loading, setLoading]     = useState(false);
  const [collections, setCollections] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();

  const color      = searchParams.get('color') || '';
  const collection = searchParams.get('collection') || '';
  const featured   = searchParams.get('featured') || '';
  const search     = searchParams.get('search') || '';

  useEffect(() => {
    axios.get(`${API}/collections`).then(r => setCollections(r.data.collections)).catch(()=>{});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit:9 });
    if (color)      params.append('color', color);
    if (collection) params.append('collection', collection);
    if (featured)   params.append('featured', featured);
    if (search)     params.append('search', search);

    axios.get(`${API}/rugs?${params}`)
      .then(r => { setRugs(r.data.rugs); setTotal(r.data.total); setPages(r.data.pages); })
      .catch(()=>{})
      .finally(() => setLoading(false));
  }, [color, collection, featured, search, page]);

  const colors = ['Black','Blue','Beige','Green','Grey','Red','Orange','Brown','Yellow','Multi'];

  return (
    <div style={{paddingTop:'80px', minHeight:'100vh', background:'#0D0A08'}}>
      <div style={{padding:'4rem 4rem 2rem', borderBottom:'0.5px solid rgba(201,168,76,0.15)'}}>
        <h1 style={{fontFamily:'Cormorant Garamond,serif', fontSize:'3rem', fontWeight:300, color:'#F7F2E8'}}>
          {featured ? 'Featured Rugs' : search ? `Search: "${search}"` : 'All Rugs'}
        </h1>
        <p style={{color:'#9A8A78', marginTop:'0.5rem'}}>{total} rugs found</p>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'240px 1fr', gap:'0', minHeight:'80vh'}}>
        {/* Filters Sidebar */}
        <div style={{background:'#171210', padding:'2rem', borderRight:'0.5px solid rgba(201,168,76,0.1)'}}>
          <div style={{fontFamily:'Cinzel,serif', fontSize:'0.65rem', letterSpacing:'0.2em',
            textTransform:'uppercase', color:'#C9A84C', marginBottom:'1.5rem'}}>Filters</div>

          <div style={{marginBottom:'2rem'}}>
            <div style={{fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase',
              color:'#9A8A78', marginBottom:'1rem'}}>Collection</div>
            {collections.map(col => (
              <div key={col._id} style={{fontSize:'0.82rem', color: collection===col._id ? '#C9A84C' : '#9A8A78',
                marginBottom:'0.6rem', cursor:'pointer', transition:'color 0.2s'}}
                onClick={() => setSearchParams({ collection: collection===col._id ? '' : col._id })}>
                {col.name}
              </div>
            ))}
          </div>

          <div>
            <div style={{fontSize:'0.65rem', letterSpacing:'0.2em', textTransform:'uppercase',
              color:'#9A8A78', marginBottom:'1rem'}}>Color</div>
            {colors.map(c => (
              <div key={c} style={{display:'flex', alignItems:'center', gap:'8px',
                marginBottom:'0.6rem', cursor:'pointer'}}
                onClick={() => setSearchParams({ color: color===c.toLowerCase() ? '' : c.toLowerCase() })}>
                <div style={{width:'12px', height:'12px', borderRadius:'50%',
                  border: color===c.toLowerCase() ? '2px solid #C9A84C' : '1px solid #9A8A78'}}/>
                <span style={{fontSize:'0.82rem', color: color===c.toLowerCase() ? '#C9A84C' : '#9A8A78'}}>{c}</span>
              </div>
            ))}
          </div>

          {(color || collection || featured) && (
            <button onClick={() => setSearchParams({})}
              style={{marginTop:'2rem', background:'none', border:'0.5px solid rgba(201,168,76,0.3)',
                color:'#9A8A78', padding:'0.5rem 1rem', cursor:'pointer', width:'100%',
                fontFamily:'Cinzel,serif', fontSize:'0.6rem', letterSpacing:'0.15em'}}>
              Clear Filters
            </button>
          )}
        </div>

        {/* Grid */}
        <div style={{padding:'2rem'}}>
          {loading ? (
            <div style={{textAlign:'center', padding:'4rem', color:'#9A8A78',
              fontFamily:'Cormorant Garamond,serif', fontSize:'1.2rem'}}>Loading masterpieces...</div>
          ) : rugs.length > 0 ? (
            <>
              <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1.5rem'}}>
                {rugs.map(rug => <RugCard key={rug._id} rug={rug}/>)}
              </div>
              {pages > 1 && (
                <div style={{display:'flex', justifyContent:'center', gap:'1rem', marginTop:'3rem'}}>
                  {[...Array(pages)].map((_,i) => (
                    <button key={i} onClick={() => setPage(i+1)}
                      style={{background: page===i+1 ? '#C9A84C' : 'transparent',
                        color: page===i+1 ? '#0D0A08' : '#C9A84C',
                        border:'0.5px solid #C9A84C', padding:'0.5rem 1rem',
                        cursor:'pointer', fontFamily:'Cinzel,serif', fontSize:'0.6rem'}}>
                      {i+1}
                    </button>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div style={{textAlign:'center', padding:'6rem', color:'#9A8A78',
              fontFamily:'Cormorant Garamond,serif', fontSize:'1.1rem'}}>
              No rugs found. Try adjusting your filters.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
