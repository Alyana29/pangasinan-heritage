import Button from '@/components/atoms/Button';

/** Controlled search and category filter. The parent owns the state. */
export default function SearchForm({ query, category, categories, onQuery, onCategory, onReset }) {
  return (
    <form className="search" role="search" onSubmit={(e) => e.preventDefault()}>
      <label>
        <span className="sr-only">Search by name, location or category</span>
        <input type="search" placeholder="Search heritage sites" value={query}
          onChange={(e) => onQuery(e.target.value)} />
      </label>
      <label>
        <span className="sr-only">Filter by category</span>
        <select value={category} onChange={(e) => onCategory(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((c) => <option key={c}>{c}</option>)}
        </select>
      </label>
      <Button variant="secondary" onClick={onReset}>Clear</Button>
    </form>
  );
}
