import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import documentReducer from './slices/documentSlice';
import notificationReducer from './slices/notificationSlice';
import uiReducer from './slices/uiSlice';
import chatReducer from './slices/chatSlice';

/**
 * Redux Store Configuration
 * 🔧 Tất cả slices được combine tại đây
 */

export const store = configureStore({
  reducer: {
    auth: authReducer,
    documents: documentReducer,
    notifications: notificationReducer,
    ui: uiReducer,
    chat: chatReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore non-serializable values in chat messages
        ignoredActions: ['chat/addChatMessage'],
        ignoredPaths: ['chat.messages'],
      },
    }),
  devTools: import.meta.env.MODE !== 'production',
});

export default store;
