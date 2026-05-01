import { createSlice } from "@reduxjs/toolkit";

const loadFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem("ajcinema_favorites")) || [];
  } catch {
    return [];
  }
};

const saveToStorage = (favorites) => {
  localStorage.setItem("ajcinema_favorites", JSON.stringify(favorites));
};

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    items: loadFromStorage(),
  },
  reducers: {
    addFavorite: (state, action) => {
      const exists = state.items.find((m) => m.id === action.payload.id);
      if (!exists) {
        state.items.push(action.payload);
        saveToStorage(state.items);
      }
    },
    removeFavorite: (state, action) => {
      state.items = state.items.filter((m) => m.id !== action.payload);
      saveToStorage(state.items);
    },
    clearFavorites: (state) => {
      state.items = [];
      saveToStorage([]);
    },
  },
});

export const { addFavorite, removeFavorite, clearFavorites } = favoritesSlice.actions;
export const selectFavorites   = (state) => state.favorites.items;
export const selectIsFavorite  = (id)    => (state) => state.favorites.items.some((m) => m.id === id);
export default favoritesSlice.reducer;
