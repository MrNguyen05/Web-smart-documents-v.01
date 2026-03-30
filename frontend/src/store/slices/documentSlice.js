import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from '../../services/api';

/**
 * REDUX SLICE: Documents
 * 📄 Quản lý: Danh sách tài liệu, filter, search
 */

export const fetchDocuments = createAsyncThunk(
  'documents/fetchDocuments',
  async (params = {}, { rejectWithValue }) => {
    try {
      const response = await api.getDocuments(params);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const uploadDocument = createAsyncThunk(
  'documents/uploadDocument',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await api.uploadDocument(formData);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteDocument = createAsyncThunk(
  'documents/deleteDocument',
  async (documentId, { rejectWithValue }) => {
    try {
      await api.deleteDocument(documentId);
      return documentId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const downloadDocument = createAsyncThunk(
  'documents/downloadDocument',
  async (documentId, { rejectWithValue }) => {
    try {
      const response = await api.downloadDocument(documentId);
      return response;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  documents: [
    {
      id: 1,
      title: 'Kiến thức Lập trình Python cơ bản',
      summary: 'Tài liệu hướng dẫn từng bước học lập trình Python cho người mới bắt đầu',
      type: 'pdf',
      author: { name: 'Nguyễn Văn A', school: 'ĐHBK Hà Nội' },
      views: 1523,
      likes: 342,
      downloads: 342,
      rating: 4.5,
      level: 'THPT',
      subject: 'LT',
      school: 'ĐHBK Hà Nội'
    },
    {
      id: 2,
      title: 'Calculus và Đạo hàm - Bài giảng chi tiết',
      summary: 'Giải thích chi tiết về các khái niệm tính toán và đạo hàm',
      type: 'word',
      author: { name: 'Trần Thị B', school: 'ĐHSP Hà Nội' },
      views: 2145,
      likes: 567,
      downloads: 567,
      rating: 4.8,
      level: 'THPT',
      subject: 'TOAN',
      school: 'ĐHSP Hà Nội'
    },
    {
      id: 3,
      title: 'Vật lý Điện từ - Tổng hợp công thức',
      summary: 'Tổng hợp tất cả các công thức vật lý điện từ quan trọng',
      type: 'pdf',
      author: { name: 'Lê Văn C', school: 'ĐH Quốc gia Hà Nội' },
      views: 3267,
      likes: 891,
      downloads: 891,
      rating: 4.7,
      level: 'THPT',
      subject: 'VAT',
      school: 'ĐH Quốc gia Hà Nội'
    },
    {
      id: 4,
      title: 'Hóa học hữu cơ - Cơ chế phản ứng',
      summary: 'Hướng dẫn chi tiết về các cơ chế phản ứng hóa học',
      type: 'slide',
      author: { name: 'Phạm Thị D', school: 'ĐHBK TP.HCM' },
      views: 1876,
      likes: 423,
      downloads: 423,
      rating: 4.6,
      level: 'THPT',
      subject: 'HOA',
      school: 'ĐHBK TP.HCM'
    },
    {
      id: 5,
      title: 'JavaScript ES6+ - Modern Web Development',
      summary: 'Tài liệu giới thiệu các tính năng mới của JavaScript ES6',
      type: 'pdf',
      author: { name: 'Hoàng Văn E', school: 'FPT University' },
      views: 2543,
      likes: 756,
      downloads: 756,
      rating: 4.9,
      level: 'DH',
      subject: 'LT',
      school: 'FPT University'
    },
    {
      id: 6,
      title: 'React.js - Xây dựng ứng dụng web hiện đại',
      summary: 'Hướng dẫn toàn diện về React từ cơ bản đến nâng cao',
      type: 'word',
      author: { name: 'Võ Thị F', school: 'CĐ Công nghệ Hà Nội' },
      views: 3456,
      likes: 987,
      downloads: 987,
      rating: 5.0,
      level: 'DH',
      subject: 'LT',
      school: 'CĐ Công nghệ Hà Nội'
    },
  ],
  filteredDocuments: [],
  isLoading: false,
  error: null,
  filters: {
    fileType: 'all',
    level: '',
    subject: '',
    school: '',
    searchQuery: '',
  },
  pagination: {
    page: 1,
    limit: 20,
    total: 6,
  },
};

const documentSlice = createSlice({
  name: 'documents',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    setSearchQuery: (state, action) => {
      state.filters.searchQuery = action.payload;
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDocuments.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchDocuments.fulfilled, (state, action) => {
        state.isLoading = false;
        state.documents = action.payload.documents || [];
        state.pagination = action.payload.pagination || state.pagination;
      })
      .addCase(fetchDocuments.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(uploadDocument.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(uploadDocument.fulfilled, (state, action) => {
        state.isLoading = false;
        state.documents.unshift(action.payload);
      })
      .addCase(uploadDocument.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(deleteDocument.fulfilled, (state, action) => {
        state.documents = state.documents.filter(doc => doc.id !== action.payload);
      })
      .addCase(downloadDocument.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(downloadDocument.fulfilled, (state) => {
        state.isLoading = false;
      });
  },
});

export const { setFilters, setSearchQuery, clearFilters } = documentSlice.actions;
export default documentSlice.reducer;
