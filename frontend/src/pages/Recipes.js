import React, { useEffect, useState, useCallback } from 'react';
import api from '../utils/api';
import RecipeCard from '../components/RecipeCard';
import './Recipes.css';

const CATEGORIES = ['All', 'Main Course', 'Snack', 'Dessert', 'Side Dish', 'Soup', 'Breakfast', 'Other'];
const SORT_OPTIONS = [
  { value: 'newest',     label: 'Newest First' },
  { value: 'oldest',     label: 'Oldest First' },
  { value: 'az',         label: 'A → Z' },
  { value: 'za',         label: 'Z → A' },
  { value: 'difficulty', label: 'By Difficulty' },
];

export default function Recipes() {
  const [recipes,  setRecipes]  = useState([]);
  const [loading,  setLoading]  = useState(true);
  const [sort,     setSort]     = useState('newest');
  const [category, setCategory] = useState('All');
  const [search,   setSearch]   = useState('');
  const [query,    setQuery]    = useState('');

  const fetchRecipes = useCallback(() => {
    setLoading(true);
    const params = { sort };
    if (category !== 'All') params.category = category;
    if (query) params.search = query;
    api.get('/recipes', { params })
      .then(res => setRecipes(res.data))
      .finally(() => setLoading(false));
  }, [sort, category, query]);

  useEffect(() => { fetchRecipes(); }, [fetchRecipes]);

  const handleSearch = (e) => {
    e.preventDefault();
    setQuery(search);
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Recipe Portfolio</h1>
          <p>Authentic Nepali recipes from our talented chefs</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Filters */}
          <div className="recipes-filters">
            {/* Search */}
            <form className="recipes-search" onSubmit={handleSearch}>
              <input
                type="text"
                className="form-control"
                placeholder="Search recipes…"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">Search</button>
            </form>

            {/* Sort */}
            <select
              className="form-control recipes-sort"
              value={sort}
              onChange={e => setSort(e.target.value)}
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Category Tabs */}
          <div className="category-tabs">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`cat-tab ${category === cat ? 'active' : ''}`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results */}
          {loading ? (
            <div className="spinner-wrap"><div className="spinner" /></div>
          ) : recipes.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🍽️</div>
              <h3>No recipes found</h3>
              <p>Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <>
              <p className="recipes-count">{recipes.length} recipe{recipes.length !== 1 ? 's' : ''} found</p>
              <div className="recipes-grid">
                {recipes.map(r => <RecipeCard key={r.id} recipe={r} />)}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
