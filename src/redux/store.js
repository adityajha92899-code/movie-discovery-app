import { configureStore } from "@reduxjs/toolkit";
import moviesReducer    from "./moviesSlice";
import favoritesReducer from "./favoritesSlice";
import uiReducer        from "./uiSlice";

export const store = configureStore({
  reducer: {
    movies:    moviesReducer,
    favorites: favoritesReducer,
    ui:        uiReducer,
  },
});
