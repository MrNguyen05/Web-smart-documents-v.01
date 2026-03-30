import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setActivePage } from '../store/slices/uiSlice';
import {
  downloadDocument,
  fetchDocuments,
  setFilters,
} from '../store/slices/documentSlice';
import MainLayout from '../layouts/MainLayout';
import DocumentCard from '../components/DocumentCard';
import '../styles/Home.css';

/**
 * Home Page (Dashboard)
 * 📌 Hiển thị tài liệu nổi bật + filter
 */
const Home = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { documents, isLoading, filters } = useSelector(state => state.documents);
  const { searchQuery } = useSelector(state => state.ui);
  const [filtered, setFiltered] = useState([]);
  const [isFeaturedExpanded, setIsFeaturedExpanded] = useState(false);
  const [isAllFilesExpanded, setIsAllFilesExpanded] = useState(false);
  const schoolOptions = [...new Set(documents.map(doc => doc.school).filter(Boolean))];
  const subjectOptions = [...new Set(documents.map(doc => doc.subject).filter(Boolean))];

  useEffect(() => {
    dispatch(setActivePage('home'));
    dispatch(fetchDocuments());
  }, [dispatch]);

  useEffect(() => {
    // Filter documents based on current filters
    let result = documents;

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

    if (searchQuery) {
      result = result.filter(doc =>
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (doc.description || doc.summary || '').toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setFiltered(result);
  }, [documents, filters, searchQuery]);

  const handleFileTypeFilter = (type) => {
    dispatch(setFilters({ ...filters, fileType: type }));
  };

  const handleSelectFilter = (key) => (event) => {
    dispatch(setFilters({ ...filters, [key]: event.target.value }));
  };

  const visibleDocuments = isFeaturedExpanded ? filtered : filtered.slice(0, 4);
  const visibleAllDocuments = isAllFilesExpanded ? documents : documents.slice(0, 4);

  const handleOpenDocument = (document) => {
    navigate(`/doc/${document.id}`, {
      state: {
        returnTo: {
          path: '/',
          label: 'trang chủ',
        },
      },
    });
  };

  const handleDownloadDocument = (documentId) => {
    dispatch(downloadDocument(documentId));
  };

  return (
    <MainLayout>
      <div className="page-container">
        {/* Filter Section */}
        <div className="page-section">
          <h3 className="page-section__title">
            <i className="fas fa-filter"></i>
            Lọc theo loại file
          </h3>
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
          <div className="filter-selects">
            <div className="filter-select-group">
              <label className="filter-select-label" htmlFor="home-school-filter">
                Lọc trường
              </label>
              <select
                id="home-school-filter"
                className="filter-select-input"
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

            <div className="filter-select-group">
              <label className="filter-select-label" htmlFor="home-subject-filter">
                Lọc môn học
              </label>
              <select
                id="home-subject-filter"
                className="filter-select-input"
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

        {/* Featured Documents */}
        <div className="page-section">
          <div className="featured-header">
            <h3 className="page-section__title">
              <i className="fas fa-fire"></i>
              Tài liệu tiêu biểu
            </h3>
            {filtered.length > 4 ? (
              <button
                type="button"
                className="featured-toggle"
                onClick={() => setIsFeaturedExpanded(value => !value)}
              >
                {isFeaturedExpanded ? 'Thu gọn' : 'Xem thêm'}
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
                <DocumentCard
                  key={doc.id}
                  document={doc}
                  onCardClick={handleOpenDocument}
                  onDownload={handleDownloadDocument}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-inbox"></i>
              <p>Không tìm thấy tài liệu nào</p>
            </div>
          )}
        </div>

        <div className="page-section">
          <div className="featured-header">
            <div>
              <h3 className="page-section__title">
                <i className="fas fa-folder-open"></i>
                Tất cả file trong web
              </h3>
              <p className="section-caption">
                Hiển thị toàn bộ tài liệu hiện có trong hệ thống để bạn duyệt nhanh.
              </p>
            </div>
            <div className="section-actions">
              <div className="section-count">{documents.length} file</div>
              {documents.length > 4 ? (
                <button
                  type="button"
                  className="featured-toggle"
                  onClick={() => setIsAllFilesExpanded(value => !value)}
                >
                  {isAllFilesExpanded ? 'Thu gọn' : 'Xem thêm'}
                </button>
              ) : null}
            </div>
          </div>

          {isLoading ? (
            <div className="loading">
              <i className="fas fa-spinner fa-spin"></i> Đang tải...
            </div>
          ) : documents.length > 0 ? (
            <div className="documents-grid">
              {visibleAllDocuments.map(doc => (
                <DocumentCard
                  key={`all-${doc.id}`}
                  document={doc}
                  onCardClick={handleOpenDocument}
                  onDownload={handleDownloadDocument}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <i className="fas fa-inbox"></i>
              <p>Hiện chưa có file nào trong hệ thống</p>
            </div>
          )}
        </div>
      </div>
    </MainLayout>
  );
};

export default Home;
