'use client';
import { useState } from 'react';
import HeritageCard from '@/components/molecules/HeritageCard';
import SearchForm from '@/components/molecules/SearchForm';

/** Searchable, responsive grid of heritage cards. */
export default function HeritageGrid({ sites }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const categories = [...new Set(sites.map((s) => s.category))];

  const q = query.trim().toLowerCase();
  const results = sites.filter((s) =>
    (!category || s.category === category) &&
    `${s.name} ${s.location} ${s.category}`.toLowerCase().includes(q));

  return (
    <>
      <SearchForm query={query} category={category} categories={categories}
        onQuery={setQuery} onCategory={setCategory}
        onReset={() => { setQuery(''); setCategory(''); }} />
      <p role="status" className="text text-muted">{results.length} of {sites.length} sites shown</p>
      <ul className="grid">
        {results.map((s) => <li key={s.slug}><HeritageCard site={s} /></li>)}
      </ul>
    </>
  );
}
