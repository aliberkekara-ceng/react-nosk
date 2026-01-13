import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../redux/store";
import { 
  setSearchQuery, 
  setStatusFilter, 
  setSortBy, 
  setCurrentPage, 
  resetFilters,
  type FilterState
} from "../redux/filterSlice";

export const useFilters = () => {
  const dispatch = useDispatch();
  const filters = useSelector((state: RootState) => state.filter);

  const handleSearchChange = (query: string) => {
    dispatch(setSearchQuery(query));
  };

  const handleStatusChange = (status: FilterState["status"]) => {
    dispatch(setStatusFilter(status));
  };

  const handleSortChange = (sortBy: FilterState["sortBy"]) => {
    dispatch(setSortBy(sortBy));
  };

  const handlePageChange = (page: number) => {
    dispatch(setCurrentPage(page));
  };

  const handleReset = () => {
    dispatch(resetFilters());
  };

  return {
    ...filters,
    setSearchQuery: handleSearchChange,
    setStatusFilter: handleStatusChange,
    setSortBy: handleSortChange,
    setCurrentPage: handlePageChange,
    resetFilters: handleReset,
  };
};

