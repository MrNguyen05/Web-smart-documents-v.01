/**
 * API Service Layer
 * 📡 Gọi backend API từ frontend
 * Base URL: lấy từ VITE_API_BASE_URL khi cần gọi backend thật
 */

import {
  addDocument as addLocalDocument,
  getDocumentById as getLocalDocumentById,
  getDocuments as getLocalDocuments,
  incrementDocumentDownloads,
  markDocumentDownloaded,
  removeDocument as removeLocalDocument,
} from './documentService';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.trim() || '';
const HAS_REMOTE_API = Boolean(API_BASE_URL);

// Helper function để gọi API
const subjectAlias = {
  'Cấu trúc dữ liệu': 'LT',
  'Machine Learning': 'LT',
  'Tiếng Anh': 'NN',
  'Giải tích 1': 'TOAN',
};

const levelAlias = {
  'Đại học': 'DH',
  'Cao học': 'DH',
  THPT: 'THPT',
  'Trung học Phổ thông': 'THPT',
};

const typeAlias = {
  docx: 'word',
  doc: 'word',
  ppt: 'slide',
  pptx: 'slide',
  xls: 'excel',
  xlsx: 'excel',
};

function normalizeType(type) {
  const key = String(type || '').toLowerCase();
  return typeAlias[key] || key || 'pdf';
}

const uploadLevelAlias = {
  lop10: 'Lớp 10',
  lop11: 'Lớp 11',
  lop12: 'Lớp 12',
};

const uploadSubjectAlias = {
  toan: 'Toán',
  ly: 'Vật Lý',
  hoa: 'Hóa',
  sinh: 'Sinh',
  van: 'Văn',
  anh: 'Anh',
};

const uploadCategoryAlias = {
  documents: 'Tài liệu',
  exercises: 'Bài tập',
  exams: 'Đề thi',
  solutions: 'Lời giải',
  notes: 'Ghi chú',
};

function toLegacyDocument(doc) {
  return {
    id: doc.id,
    title: doc.title,
    summary: doc.summary,
    type: normalizeType(doc.type),
    author: {
      name: doc.author,
      school: doc.school,
    },
    views: doc.views || 0,
    likes: doc.ratingCount || 0,
    downloads: doc.downloads || 0,
    rating: doc.rating || 0,
    level: levelAlias[doc.level] || doc.level || 'DH',
    subject: subjectAlias[doc.subject] || doc.subject || doc.category || 'LT',
    school: doc.school,
    fileName: doc.fileName,
  };
}

function buildLocalUploadDocument(formData) {
  const file = formData.get('file');
  const fileName = file?.name || 'tai-lieu-moi';
  const extension = fileName.split('.').pop()?.toLowerCase() || 'pdf';

  return {
    title: formData.get('title') || 'Tài liệu mới',
    description: formData.get('description') || '',
    summary: formData.get('description') || 'Tài liệu mới được đăng tải.',
    level: uploadLevelAlias[formData.get('level')] || formData.get('level') || 'Khác',
    school: formData.get('school') || 'Khác',
    subject:
      uploadSubjectAlias[formData.get('subject')] || formData.get('subject') || 'Tổng hợp',
    category:
      uploadCategoryAlias[formData.get('category')] || formData.get('category') || 'Tài liệu',
    type: normalizeType(extension),
    fileName,
    content: [
      formData.get('description') || 'Tài liệu đang được cập nhật nội dung xem trước.',
      `Tên file: ${fileName}`,
    ],
  };
}

function filterLocalDocumentsForLegacyApi(params = {}) {
  let documents = getLocalDocuments().map(toLegacyDocument);

  if (params.fileType && params.fileType !== 'all') {
    documents = documents.filter((doc) => doc.type === params.fileType);
  }

  if (params.level) {
    documents = documents.filter((doc) => doc.level === params.level);
  }

  if (params.subject) {
    documents = documents.filter((doc) => doc.subject === params.subject);
  }

  if (params.search || params.searchQuery) {
    const keyword = String(params.search || params.searchQuery).trim().toLowerCase();
    documents = documents.filter((doc) =>
      [doc.title, doc.summary, doc.author?.name, doc.school, doc.subject]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()
        .includes(keyword),
    );
  }

  return documents;
}

function isConnectionIssue(error) {
  const message = String(error?.message || '');
  return (
    message.includes('REMOTE_API_DISABLED') ||
    message.includes('Failed to fetch') ||
    message.includes('NetworkError') ||
    message.includes('Load failed') ||
    message.includes('fetch')
  );
}

const apiCall = async (endpoint, options = {}) => {
  if (!HAS_REMOTE_API) {
    throw new Error('REMOTE_API_DISABLED');
  }

  const token = localStorage.getItem('token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 204) {
    return { success: true };
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error?.message || 'API Error');
  }

  return data;
};

// ==================== AUTHENTICATION ====================

export const login = async (email, password) => {
  return apiCall('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
};

export const register = async (userData) => {
  return apiCall('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  });
};

export const logout = async () => {
  return apiCall('/auth/logout', {
    method: 'POST',
  });
};

export const refreshToken = async (refreshToken) => {
  return apiCall('/auth/refresh-token', {
    method: 'POST',
    body: JSON.stringify({ refreshToken }),
  });
};

// ==================== DOCUMENTS ====================

export const getDocuments = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  try {
    return await apiCall(`/documents?${queryString}`);
  } catch (error) {
    if (!isConnectionIssue(error)) {
      throw error;
    }

    const documents = filterLocalDocumentsForLegacyApi(params);
    return {
      documents,
      pagination: {
        page: 1,
        limit: documents.length,
        total: documents.length,
      },
      offline: true,
    };
  }
};

export const getDocumentById = async (id) => {
  try {
    return await apiCall(`/documents/${id}`);
  } catch (error) {
    if (!isConnectionIssue(error)) {
      throw error;
    }

    const document = getLocalDocumentById(id);
    if (!document) {
      throw new Error('Document not found');
    }

    return {
      document: toLegacyDocument(document),
      offline: true,
    };
  }
};

export const uploadDocument = async (formData) => {
  if (!HAS_REMOTE_API) {
    return toLegacyDocument(addLocalDocument(buildLocalUploadDocument(formData)));
  }

  const token = localStorage.getItem('token');

  try {
    const response = await fetch(`${API_BASE_URL}/documents`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error?.message || 'Upload failed');
    }

    return response.json();
  } catch (error) {
    if (!isConnectionIssue(error)) {
      throw error;
    }

    return toLegacyDocument(addLocalDocument(buildLocalUploadDocument(formData)));
  }
};

export const deleteDocument = async (id) => {
  try {
    return await apiCall(`/documents/${id}`, {
      method: 'DELETE',
    });
  } catch (error) {
    if (!isConnectionIssue(error)) {
      throw error;
    }

    removeLocalDocument(id);
    return { success: true, offline: true };
  }
};

export const downloadDocument = async (id) => {
  const token = localStorage.getItem('token');
  try {
    const response = await fetch(`${API_BASE_URL}/documents/${id}/download`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (!response.ok) {
      throw new Error('Download failed');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `document_${id}`;
    a.click();
    window.URL.revokeObjectURL(url);
    markDocumentDownloaded(id);
    return { success: true };
  } catch (error) {
    if (!isConnectionIssue(error) && error.message !== 'Download failed') {
      throw error;
    }

    incrementDocumentDownloads(id);
    markDocumentDownloaded(id);
    return {
      success: true,
      offline: true,
      message: 'Backend chưa chạy, đã dùng dữ liệu local để mô phỏng tải file.',
    };
  }
};

export const rateDocument = async (id, rating, comment = '') => {
  return apiCall(`/documents/${id}/rate`, {
    method: 'POST',
    body: JSON.stringify({ rating, comment }),
  });
};

// ==================== COMMENTS ====================

export const addComment = async (documentId, content) => {
  return apiCall(`/documents/${documentId}/comments`, {
    method: 'POST',
    body: JSON.stringify({ content }),
  });
};

export const deleteComment = async (documentId, commentId) => {
  return apiCall(`/documents/${documentId}/comments/${commentId}`, {
    method: 'DELETE',
  });
};

// ==================== NOTIFICATIONS ====================

export const getNotifications = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return apiCall(`/notifications?${queryString}`);
};

export const markNotificationAsRead = async (id) => {
  return apiCall(`/notifications/${id}/read`, {
    method: 'PUT',
  });
};

export const markAllNotificationsAsRead = async () => {
  return apiCall('/notifications/mark-all-read', {
    method: 'PUT',
  });
};

// ==================== USERS ====================

export const getUserById = async (id) => {
  return apiCall(`/users/${id}`);
};

export const followUser = async (userId) => {
  return apiCall(`/users/${userId}/follow`, {
    method: 'POST',
  });
};

export const unfollowUser = async (userId) => {
  return apiCall(`/users/${userId}/follow`, {
    method: 'DELETE',
  });
};

export const getUserDocuments = async (userId, params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return apiCall(`/users/${userId}/documents?${queryString}`);
};

// ==================== SEARCH ====================

export const searchDocuments = async (params = {}) => {
  const queryString = new URLSearchParams(params).toString();
  return apiCall(`/search?${queryString}`);
};

// ==================== CHATBOT ====================

export const sendChatMessage = async (message) => {
  return apiCall('/chat/message', {
    method: 'POST',
    body: JSON.stringify({ message }),
  });
};

export default {
  // Auth
  login,
  register,
  logout,
  refreshToken,
  // Documents
  getDocuments,
  getDocumentById,
  uploadDocument,
  deleteDocument,
  downloadDocument,
  rateDocument,
  // Comments
  addComment,
  deleteComment,
  // Notifications
  getNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  // Users
  getUserById,
  followUser,
  unfollowUser,
  getUserDocuments,
  // Search
  searchDocuments,
  // Chatbot
  sendChatMessage,
};
