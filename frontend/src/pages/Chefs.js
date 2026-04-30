import React, { useEffect, useState } from 'react';
import api from '../utils/api';
import ChefCard from '../components/ChefCard';
import './Chefs.css';

export default function Chefs() {
  const [chefs,   setChefs]   = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search,  setSearch]  = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/chefs')
      .then(res => { setChefs(res.data); setFiltered(res.data); })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      chefs.filter(c =>
        c.name.toLowerCase().includes(q) ||
        (c.specialty || '').toLowerCase().includes(q) ||
        (c.location  || '').toLowerCase().includes(q)
      )
    );
  }, [search, chefs]);

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Our Chefs</h1>
          <p>Meet the talented Nepali culinary experts behind RecipeNest</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Search */}
          <div className="chefs-search-bar">
            <input
              type="text"
              className="form-control"
              placeholder="🔍  Search by name, specialty or location…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : filtered.length === 0 ? (
            <div className="empty-state">
              <div className="icon">👨‍🍳</div>
              <h3>No chefs found</h3>
              <p>Try a different search term.</p>
            </div>
          ) : (
            <>
              <p className="chefs-count">{filtered.length} chef{filtered.length !== 1 ? 's' : ''} found</p>
              <div className="chefs-grid">
                {filtered.map(c => <ChefCard key={c.id} chef={c} />)}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
