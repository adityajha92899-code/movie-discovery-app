import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { searchMovies, discoverMovies } from "../utils/api";

// Async thunk for search
export const fetchSearch = createAsyncThunk(
  "movies/fetchSearch",
  async ({ query, page }, { rejectWithValue }) => {
    try {
      const res = await searchMovies(query, page);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

// Async thunk for discover (filters)
export const fetchDiscover = createAsyncThunk(
  "movies/fetchDiscover",
  async (params, { rejectWithValue }) => {
    try {
      const res = await discoverMovies(params);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const moviesSlice = createSlice({
  name: "movies",
  initialState: {
    searchResults: [],
    totalPages:    0,
    totalResults:  0,
    currentPage:   1,
    query:         "",
    filters: {
      genre: "",
      sort:  "popularity.desc",
      year:  "",
    },
    status: "idle",  // idle | loading | succeeded | failed
    error:  null,
  },
  reducers: {
    setQuery:   (state, action) => { state.query       = action.payload; state.currentPage = 1; },
    setPage:    (state, action) => { state.currentPage = action.payload; },
    setFilters: (state, action) => { state.filters     = { ...state.filters, ...action.payload }; state.currentPage = 1; },
    clearSearch:(state)         => { state.searchResults = []; state.query = ""; state.currentPage = 1; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSearch.pending,    (state) => { state.status = "loading"; state.error = null; })
      .addCase(fetchSearch.fulfilled,  (state, action) => {
        state.status       = "succeeded";
        state.searchResults = action.payload.results;
        state.totalPages   = action.payload.total_pages;
        state.totalResults = action.payload.total_results;
      })
      .addCase(fetchSearch.rejected,   (state, action) => { state.status = "failed"; state.error = action.payload; })
      .addCase(fetchDiscover.pending,  (state) => { state.status = "loading"; state.error = null; })
      .addCase(fetchDiscover.fulfilled,(state, action) => {
        state.status        = "succeeded";
        state.searchResults = action.payload.results;
        state.totalPages    = action.payload.total_pages;
        state.totalResults  = action.payload.total_results;
      })
      .addCase(fetchDiscover.rejected, (state, action) => { state.status = "failed"; state.error = action.payload; });
  },
});

export const { setQuery, setPage, setFilters, clearSearch } = moviesSlice.actions;
export default moviesSlice.reducer;
