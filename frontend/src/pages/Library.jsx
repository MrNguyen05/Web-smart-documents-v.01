import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setActivePage } from '../store/slices/uiSlice';
import { fetchDocuments, setFilters } from '../store/slices/documentSlice';
import MainLayout from '../layouts/MainLayout';
import DocumentCard from '../components/DocumentCard';
import {
  getDownloadedDocumentIds,
  getUploadedDocumentIds,
  removeDownloadedDocument,
  removeUploadedDocument,
  subscribeDocuments,
} from '../services/documentService';
import '../styles/Library.css';

/**
 * Library Page (Kho tài liệu)
 * 📌 Hiển thị kho tài liệu với filter và danh sách tài liệu
 */
const Library = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { documents, isLoading, filters } = useSelector(state => state.documents);
  const [activeTab, setActiveTab] = useState('all');
  const [isLibraryExpanded, setIsLibraryExpanded] = useState(false);
  const [, setLibraryVersion] = useState(0);
  const downloadedIds = getDownloadedDocumentIds();
  const uploadedIds = getUploadedDocumentIds();
  const schoolOptions = [...new Set(documents.map(doc => doc.school).filter(Boolean))];
  const subjectOptions = [...new Set(documents.map(doc => doc.subject).filter(Boolean))];

  useEffect(() => {
    dispatch(setActivePage('archive'));
    dispatch(fetchDocuments());
  }, [dispatch]);

  useEffect(() => subscribeDocuments(() => setLibraryVersion((value) => value + 1)), []);

  const filtered = (() => {
    let result = documents;
    const downloadedLookup = new Set(downloadedIds.map((id) => String(id)));
    const uploadedLookup = new Set(uploadedIds.map((id) => String(id)));

    if (filters.fileType && filters.fileType !== 'all') {
      result = result.filter(doc => doc.type === filters.fileType);
    }

    if (filters.level) {
      result = result.filter(doc => doc.level === filters.level);
    }

    if (filters.subject) {
      result = result.filter(doc => doc.subject === filters.subject);
    }

    if (filters.school) {
      result = result.filter(doc => doc.school === filters.school);
    }

    if (activeTab === 'downloaded') {
      result = result.filter(doc => downloadedLookup.has(String(doc.id)));
    } else if (activeTab === 'uploaded') {
      result = result.filter(doc => uploadedLookup.has(String(doc.id)));
    }

    return result;
  })();

  const handleFileTypeFilter = (type) => {
    dispatch(setFilters({ ...filters, fileType: type }));
  };

  const handleSelectFilter = (key) => (event) => {
    dispatch(setFilters({ ...filters, [key]: event.target.value }));
  };

  const downloadedCount = documents.filter(doc => downloadedIds.includes(doc.id)).length;
  const uploadedCount = documents.filter(doc => uploadedIds.includes(doc.id)).length;
  const visibleDocuments = isLibraryExpanded ? filtered : filtered.slice(0, 4);

  const handleOpenDocument = (document) => {
    navigate(`/doc/${document.id}`, {
      state: {
        returnTo: {
          path: '/library',
          label: 'kho tài liệu',
        },
      },
    });
  };

  const handleDeleteDocument = async (documentId) => {
    const confirmed = window.confirm('Bạn muốn xóa file này khỏi kho tài liệu?');
    if (!confirmed) return;

    removeDownloadedDocument(documentId);
    removeUploadedDocument(documentId);
    dispatch(fetchDocuments());
  };

  return (
    <MainLayout>
      <div className="page-container">
        {/* Search & Filters */}
        <div className="page-section">
          {/* Filter Buttons */}
          <div className="library-filters">
            <div className="filter-group">
              <h4 className="filter-group-title">Loại file</h4>
              <div className="filter-buttons">
                {['all', 'pdf', 'word', 'excel', 'ppt'].map(type => (
                  <button
                    key={type}
                    className={`filter-btn ${filters.fileType === type ? 'active' : ''}`}
                    onClick={() => handleFileTypeFilter(type)}
                  >
                    {type === 'all' && 'Tất cả'}
                    {type === 'pdf' && 'PDF'}
                    {type === 'word' && 'Word'}
                    {type === 'excel' && 'Excel'}
                    {type === 'ppt' && 'PowerPoint'}
                  </button>
                ))}
              </div>
              <div className="library-filter-selects">
                <div className="library-filter-select-group">
                  <label className="library-filter-label" htmlFor="library-school-filter">
                    Lọc trường
                  </label>
                  <select
                    id="library-school-filter"
                    className="library-filter-select"
                    value={filters.school || ''}
                    onChange={handleSelectFilter('school')}
                  >
                    <option value="">Tất cả trường</option>
                    {schoolOptions.map(school => (
                      <option key={school} value={school}>
                        {school}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="library-filter-select-group">
                  <label className="library-filter-label" htmlFor="library-subject-filter">
                    Lọc môn học
                  </label>
                  <select
                    id="library-subject-filter"
                    className="library-filter-select"
                    value={filters.subject || ''}
                    onChange={handleSelectFilter('subject')}
                  >
                    <option value="">Tất cả môn học</option>
                    {subjectOptions.map(subject => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="page-section">
          <div className="library-tabs">
            <button
              className={`library-tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              <i className="fas fa-folder-open"></i>
              Tất cả ({documents.length})
            </button>
            <button
              className={`library-tab ${activeTab === 'downloaded' ? 'active' : ''}`}
              onClick={() => setActiveTab('downloaded')}
            >
              <i className="fas fa-trash"></i>
              Tải về ({downloadedCount})
            </button>
            <button
              className={`library-tab ${activeTab === 'uploaded' ? 'active' : ''}`}
              onClick={() => setActiveTab('uploaded')}
            >
              <i className="fas fa-cloud-upload-alt"></i>
              Đăng tải ({uploadedCount})
            </button>
          </div>
        </div>

        {/* Documents List */}
        <div className="page-section">
          <div className="library-documents-header">
            <div>
              <h3 className="library-documents-title">Danh sách tài liệu</h3>
              <p className="library-documents-caption">
                Hiển thị các file phù hợp với bộ lọc hiện tại.
              </p>
            </div>
            {filtered.length > 4 ? (
              <button
                type="button"
                className="library-documents-toggle"
                onClick={() => setIsLibraryExpanded(value => !value)}
              >
                {isLibraryExpanded ? 'Thu gọn' : 'Xem thêm'}
              </button>
            ) : null}
          </div>

          {isLoading ? (
            <div className="loading">
              <i className="fas fa-spinner fa-spin"></i> Đang tải...
            </div>
          ) : filtered.length > 0 ? (
            <div className="documents-grid">
              {visibleDocuments.map(doc => (
                <div
                  key={doc.id}
                  className="library-document-item"
                >
                  <DocumentCard
                    document={doc}
                    onCardClick={handleOpenDocument}
                  />
                  <button
                    type="button"
                    className="library-document-delete"
                    onClick={() => handleDeleteDocument(doc.id)}
                    title="Xóa khỏi kho"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-inbox"></i>
              <p>Không có tài liệu nào phù hợp</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Library;
