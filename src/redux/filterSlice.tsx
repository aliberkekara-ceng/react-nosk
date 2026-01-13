import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface FilterState {
  searchQuery: string;
  status: "all" | "active" | "completed";
  sortBy: "date_desc" | "date_asc" | "alpha_asc";
  currentPage: number;
}

const initialState: FilterState = {
  searchQuery: "",
  status: "all",
  sortBy: "date_desc",
  currentPage: 1,
};

export const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.currentPage = 1;
    },
    setStatusFilter: (state, action: PayloadAction<FilterState["status"]>) => {
      state.status = action.payload;
      state.currentPage = 1;
    },
    setSortBy: (state, action: PayloadAction<FilterState["sortBy"]>) => {
      state.sortBy = action.payload;
      state.currentPage = 1;
    },
    setCurrentPage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
    resetFilters: (state) => {
      state.searchQuery = "";
      state.status = "all";
      state.sortBy = "date_desc";
      state.currentPage = 1;
    },
  },
});

export const {
  setSearchQuery,
  setStatusFilter,
  setSortBy,
  setCurrentPage,
  resetFilters,
} = filterSlice.actions;
export default filterSlice.reducer;
