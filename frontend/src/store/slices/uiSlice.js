import { createSlice } from '@reduxjs/toolkit';

/**
 * REDUX SLICE: UI
 * 🎨 Quản lý: Active page, dropdowns, modals, search query
 */

const initialState = {
  activePage: 'home',
  isNotificationOpen: false,
  isUserMenuOpen: false,
  isAppearanceOpen: false,
  isSidebarOpen: true,
  searchQuery: '',
  theme: localStorage.getItem('theme') || 'light',
  fontSize: localStorage.getItem('fontSize') || 'md',
  buttonSize: localStorage.getItem('buttonSize') || 'md',
  radius: localStorage.getItem('radius') || 'soft',
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setActivePage: (state, action) => {
      state.activePage = action.payload;
      // Close dropdowns when changing page
      state.isNotificationOpen = false;
      state.isUserMenuOpen = false;
      state.isAppearanceOpen = false;
    },
    toggleNotificationDropdown: (state) => {
      state.isNotificationOpen = !state.isNotificationOpen;
      state.isUserMenuOpen = false; // Close user menu
    },
    toggleUserDropdown: (state) => {
      state.isUserMenuOpen = !state.isUserMenuOpen;
      state.isNotificationOpen = false; // Close notification
    },
    closeAllDropdowns: (state) => {
      state.isNotificationOpen = false;
      state.isUserMenuOpen = false;
    },
    toggleAppearancePanel: (state) => {
      state.isAppearanceOpen = !state.isAppearanceOpen;
      state.isNotificationOpen = false;
      state.isUserMenuOpen = false;
    },
    closeAppearancePanel: (state) => {
      state.isAppearanceOpen = false;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    setTheme: (state, action) => {
      state.theme = action.payload;
      localStorage.setItem('theme', action.payload);
    },
    setFontSize: (state, action) => {
      state.fontSize = action.payload;
      localStorage.setItem('fontSize', action.payload);
    },
    setButtonSize: (state, action) => {
      state.buttonSize = action.payload;
      localStorage.setItem('buttonSize', action.payload);
    },
    setRadius: (state, action) => {
      state.radius = action.payload;
      localStorage.setItem('radius', action.payload);
    },
    resetAppearance: (state) => {
      state.theme = 'light';
      state.fontSize = 'md';
      state.buttonSize = 'md';
      state.radius = 'soft';
      localStorage.setItem('theme', 'light');
      localStorage.setItem('fontSize', 'md');
      localStorage.setItem('buttonSize', 'md');
      localStorage.setItem('radius', 'soft');
    },
  },
});

export const {
  setActivePage,
  toggleNotificationDropdown,
  toggleUserDropdown,
  closeAllDropdowns,
  toggleAppearancePanel,
  closeAppearancePanel,
  setSearchQuery,
  toggleSidebar,
  setTheme,
  setFontSize,
  setButtonSize,
  setRadius,
  resetAppearance,
} = uiSlice.actions;

export default uiSlice.reducer;
