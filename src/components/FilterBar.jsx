import { Icon } from "../utils/icons.jsx";

export default function FilterBar({ search, onSearch, filters = [], sort, onSort, placeholder = "Search" }) {
  return (
    <div className="filter-bar">
      <label className="search-field">
        <Icon name="Search" className="h-4 w-4 text-muted" />
        <input value={search} onChange={(event) => onSearch(event.target.value)} placeholder={placeholder} />
      </label>
      {filters.map((filter) => (
        <label className="select-field" key={filter.label}>
          <span>{filter.label}</span>
          <select value={filter.value} onChange={(event) => filter.onChange(event.target.value)}>
            {filter.options.map((option) => <option key={option} value={option}>{option}</option>)}
          </select>
        </label>
      ))}
      {onSort && (
        <label className="select-field">
          <span>Sort</span>
          <select value={sort} onChange={(event) => onSort(event.target.value)}>
            <option>Featured</option>
            <option>Name</option>
            <option>Status</option>
          </select>
        </label>
      )}
    </div>
  );
}