import { createSlice } from '@reduxjs/toolkit';

/**
 * REDUX SLICE: Chat
 * 🤖 Quản lý: Chat window, messages, open/close state
 */

const initialState = {
  isOpen: false,
  messages: [
    {
      id: 1,
      sender: 'bot',
      content: 'Chào bạn! 👋 Mình có thể giúp gì cho việc học tập của bạn hôm nay?',
      timestamp: Date.now(),
    },
  ],
  isLoading: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    toggleChatbot: (state) => {
      state.isOpen = !state.isOpen;
    },
    openChatbot: (state) => {
      state.isOpen = true;
    },
    closeChatbot: (state) => {
      state.isOpen = false;
    },
    addChatMessage: (state, action) => {
      state.messages.push({
        id: state.messages.length + 1,
        ...action.payload,
      });
    },
    clearChatMessages: (state) => {
      state.messages = [];
    },
    setChatLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const {
  toggleChatbot,
  openChatbot,
  closeChatbot,
  addChatMessage,
  clearChatMessages,
  setChatLoading,
} = chatSlice.actions;

export default chatSlice.reducer;
