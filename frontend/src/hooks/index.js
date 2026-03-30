/**
 * Custom Hooks
 * 🎣 Hooks riêng cho app
 */

import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { loginUser, registerUser, logoutUser } from '../store/slices/authSlice';
import { fetchDocuments, uploadDocument, deleteDocument, setFilters } from '../store/slices/documentSlice';
import { fetchNotifications, markAsRead, markAllAsRead } from '../store/slices/notificationSlice';

// ==================== AUTH HOOKS ====================

export const useAuth = () => {
  const dispatch = useDispatch();
  const { user, isAuthenticated, isLoading, error } = useSelector(state => state.auth);

  const login = useCallback(
    async (email, password) => {
      return dispatch(loginUser({ email, password }));
    },
    [dispatch]
  );

  const register = useCallback(
    async (userData) => {
      return dispatch(registerUser(userData));
    },
    [dispatch]
  );

  const logout = useCallback(
    async () => {
      return dispatch(logoutUser());
    },
    [dispatch]
  );

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login,
    register,
    logout,
  };
};

// ==================== DOCUMENT HOOKS ====================

export const useDocuments = () => {
  const dispatch = useDispatch();
  const { documents, isLoading, error, filters, pagination } = useSelector(
    state => state.documents
  );

  const loadDocuments = useCallback(
    async (params = {}) => {
      return dispatch(fetchDocuments(params));
    },
    [dispatch]
  );

  const upload = useCallback(
    async (formData) => {
      return dispatch(uploadDocument(formData));
    },
    [dispatch]
  );

  const deleteDoc = useCallback(
    async (docId) => {
      return dispatch(deleteDocument(docId));
    },
    [dispatch]
  );

  const applyFilters = useCallback(
    (newFilters) => {
      dispatch(setFilters(newFilters));
    },
    [dispatch]
  );

  return {
    documents,
    isLoading,
    error,
    filters,
    pagination,
    loadDocuments,
    upload,
    deleteDoc,
    applyFilters,
  };
};

// ==================== NOTIFICATION HOOKS ====================

export const useNotifications = () => {
  const dispatch = useDispatch();
  const { notifications, unreadCount, isLoading, error } = useSelector(
    state => state.notifications
  );

  const loadNotifications = useCallback(
    async (params = {}) => {
      return dispatch(fetchNotifications(params));
    },
    [dispatch]
  );

  const markRead = useCallback(
    async (notifId) => {
      return dispatch(markAsRead(notifId));
    },
    [dispatch]
  );

  const markAllRead = useCallback(
    async () => {
      return dispatch(markAllAsRead());
    },
    [dispatch]
  );

  return {
    notifications,
    unreadCount,
    isLoading,
    error,
    loadNotifications,
    markRead,
    markAllRead,
  };
};

// ==================== UI HOOKS ====================

export const useUI = () => {
  const dispatch = useDispatch();
  const {
    activePage,
    isNotificationOpen,
    isUserMenuOpen,
    isAppearanceOpen,
    searchQuery,
    theme,
    fontSize,
    buttonSize,
    radius,
  } = useSelector(state => state.ui);

  return {
    activePage,
    isNotificationOpen,
    isUserMenuOpen,
    isAppearanceOpen,
    searchQuery,
    theme,
    fontSize,
    buttonSize,
    radius,
    dispatch,
  };
};

// ==================== CHAT HOOKS ====================

export const useChat = () => {
  const dispatch = useDispatch();
  const { isOpen, messages, isLoading } = useSelector(state => state.chat);

  return {
    isOpen,
    messages,
    isLoading,
    dispatch,
  };
};
