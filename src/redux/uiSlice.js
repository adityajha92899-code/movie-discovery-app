import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    darkMode: localStorage.getItem("ajcinema_dark") !== "false",
  },
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem("ajcinema_dark", state.darkMode);
      document.documentElement.classList.toggle("dark", state.darkMode);
    },
    initDarkMode: (state) => {
      document.documentElement.classList.toggle("dark", state.darkMode);
    },
  },
});

export const { toggleDarkMode, initDarkMode } = uiSlice.actions;
export default uiSlice.reducer;
