import type { FilterOption } from "../types/task";
import { filterOptions } from "../utils/helpers";

interface FilterTabsProps {
  currentFilter: FilterOption;
  counts: Record<FilterOption, number>;
  onChange: (filter: FilterOption) => void;
}

export const FilterTabs = ({ currentFilter, counts, onChange }: FilterTabsProps) => (
  <div className="filter-row">
    {filterOptions.map((option) => (
      <button
        key={option}
        className={`filter-btn ${currentFilter === option ? "active" : ""}`}
        onClick={() => onChange(option)}
      >
        {option} <span className="filter-count">{counts[option]}</span>
      </button>
    ))}
  </div>
);
