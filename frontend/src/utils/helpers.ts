import type { FilterOption } from "../types/task";

export const filterOptions: FilterOption[] = ["All", "Pending", "Completed"];

export const getFilterFromSearch = (search: string): FilterOption => {
  const params = new URLSearchParams(search);
  const query = params.get("filter");

  if (query === "Pending" || query === "Completed") {
    return query;
  }

  return "All";
};

export const persistFilterToUrl = (filter: FilterOption): void => {
  const params = new URLSearchParams(window.location.search);

  if (filter === "All") {
    params.delete("filter");
  } else {
    params.set("filter", filter);
  }

  const search = params.toString();
  window.history.replaceState(null, "", `${window.location.pathname}${search ? `?${search}` : ""}`);
};
