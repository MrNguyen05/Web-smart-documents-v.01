import React, { useState, useEffect } from 'react';
import { useUI, useDocuments } from '../hooks';
import DocumentCard from '../components/DocumentCard';
import './Archive.css';

const Archive = () => {
  const { theme } = useUI();
  const { documents, isLoading, downloadDocument } = useDocuments();
  const [activeTab, setActiveTab] = useState('downloaded'); // 'downloaded' | 'uploaded'
  const [selectedDoc, setSelectedDoc] = useState(null);

  // Bộ lọc
  const [fileType, setFileType] = useState('all');
  const [school, setSchool] = useState('');
  const [subject, setSubject] = useState('');
  const [search, setSearch] = useState('');

  // Lấy danh sách trường/môn từ documents
  const schoolOptions = Array.from(new Set(documents.map(doc => doc.school))).filter(Boolean);
  const subjectOptions = Array.from(new Set(documents.map(doc => doc.subject))).filter(Boolean);

  // Filter documents based on tab
  const tabDocuments = activeTab === 'downloaded' 
    ? documents.filter(doc => doc.isDownloaded)
    : documents.filter(doc => doc.uploadedBy === 'currentUser'); // Replace with actual current user check

  // Lọc tài liệu theo filter
  const filteredDocs = tabDocuments.filter(doc => {
    const matchType = fileType === 'all' || doc.type === fileType;
    const matchSchool = !school || doc.school === school;
    const matchSubject = !subject || doc.subject === subject;
    const matchSearch = !search || doc.title.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSchool && matchSubject && matchSearch;
  });

  const handleCardClick = (doc) => {
    setSelectedDoc(doc);
  };

  const handleDownload = (doc) => {
    downloadDocument(doc.id);
  };

  const handleDeleteDownloaded = (docId) => {
    // Remove from local downloads
    // This would be implemented with a delete action
    console.log('Delete downloaded:', docId);
  };

  const handleDeleteUploaded = (docId) => {
    // Delete the uploaded document
    // This would dispatch deleteDocument from Redux
    console.log('Delete uploaded:', docId);
  };

  const emptyStates = {
    downloaded: {
      icon: '📥',
      title: 'Chưa có file tải về',
      message: 'Các file bạn tải về sẽ có trong đây'
    },
    uploaded: {
      icon: '📤',
      title: 'Chưa có file đăng',
      message: 'Hãy tải lên file của bạn để chia sẻ với cộng đồng'
    }
  };

  const emptyState = emptyStates[activeTab];

  return (
    <div className="archive-page">
      {/* Bộ lọc */}
      <div className="archive-filters">
        <select className="filter-select" value={fileType} onChange={e => setFileType(e.target.value)}>
          <option value="all">Tất cả</option>
          <option value="pdf">PDF</option>
          <option value="word">Word</option>
          <option value="slide">Slide</option>
          <option value="excel">Excel</option>
        </select>
        <select className="filter-select" value={school} onChange={e => setSchool(e.target.value)}>
          <option value="">Tất cả trường</option>
          {schoolOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <select className="filter-select" value={subject} onChange={e => setSubject(e.target.value)}>
          <option value="">Tất cả môn</option>
          {subjectOptions.map(s => <option key={s} value={s}>{s}</option>)}
        </select>
        <input
          className="filter-search"
          type="text"
          placeholder="Tìm kiếm tài liệu..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {/* Tabs */}
      <div className="archive-tabs">
        <button
          className={`tab-button ${activeTab === 'downloaded' ? 'active' : ''}`}
          onClick={() => setActiveTab('downloaded')}
        >
          <i className="fas fa-download"></i>
          File đã tải về
          {tabDocuments.length > 0 && <span className="tab-badge">{tabDocuments.length}</span>}
        </button>
        <button
          className={`tab-button ${activeTab === 'uploaded' ? 'active' : ''}`}
          onClick={() => setActiveTab('uploaded')}
        >
          <i className="fas fa-upload"></i>
          File đã đăng
          {tabDocuments.length > 0 && <span className="tab-badge">{tabDocuments.length}</span>}
        </button>
      </div>

      {/* Content Area */}
      {isLoading ? (
        <div className="loading">
          <i className="fas fa-spinner fa-spin"></i>
          <span>Đang tải...</span>
        </div>
      ) : filteredDocs.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">{emptyState.icon}</div>
          <h3 className="empty-title">{emptyState.title}</h3>
          <p className="empty-message">{emptyState.message}</p>
        </div>
      ) : (
        <>
          {activeTab === 'downloaded' ? (
            // Downloaded files list view
            <div className="archive-list">
              {filteredDocs.map((doc) => (
                <div key={doc.id} className="archive-item">
                  <div className="item-header">
                    <div className="item-info">
                      <div className="item-icon" style={{ background: getIconColor(doc.type) }}>
                        {getFileIcon(doc.type)}
                      </div>
                      <div className="item-details">
                        <h4 className="item-title">{doc.title}</h4>
                        <p className="item-meta">
                          <span>{doc.downloadedAt || 'Mới tải'}</span>
                          <span>•</span>
                          <span>{formatFileSize(doc.size)}</span>
                        </p>
                      </div>
                    </div>
                    <div className="item-actions">
                      <button
                        className="btn-icon"
                        title="Tải xuống lại"
                        onClick={() => handleDownload(doc)}
                      >
                        <i className="fas fa-download"></i>
                      </button>
                      <button
                        className="btn-icon btn-danger"
                        title="Xóa khỏi tải về"
                        onClick={() => handleDeleteDownloaded(doc.id)}
                      >
                        <i className="fas fa-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            // Uploaded files list view
            <div className="archive-list">
              {filteredDocs.map((doc) => (
                <div key={doc.id} className="archive-item">
                  <div className="item-header">
                    <div className="item-info">
                      <div className="item-icon" style={{ background: getIconColor(doc.type) }}>
                        {getFileIcon(doc.type)}
                      </div>
                      <div className="item-details">
                        <h4 className="item-title">
                          <a href={`/profile/${doc.author?.id || doc.author}`}>{doc.title}</a>
                        </h4>
                        <p className="item-meta">
                          <span>{doc.school}</span>
                          <span>•</span>
                          <span>{doc.subject}</span>
                          <span>•</span>
                          <span>Người đăng: <a href={`/profile/${doc.author?.id || doc.author}`}>{doc.author?.name || doc.author}</a></span>
                        </p>
                        <div className="item-stats">
                          <span title="Lượt xem"><i className="far fa-eye"></i> {doc.views || 0}</span>
                          <span title="Lượt tải"><i className="fas fa-download"></i> {doc.downloads || 0}</span>
                          <span title="Đánh giá"><i className="fas fa-star"></i> {doc.rating || 0}</span>
                          <span title="Bình luận"><i className="far fa-comment"></i> {doc.comments?.length || 0}</span>
                        </div>
                      </div>
                    </div>
                    <div className="item-actions">
                      <button className="btn-icon" title="Tải xuống" onClick={() => handleDownload(doc)}>
                        <i className="fas fa-download"></i>
                      </button>
                      <button className="btn-icon" title="Theo dõi người đăng">
                        <i className="fas fa-user-plus"></i>
                      </button>
                      <button className="btn-icon" title="Xem chi tiết" onClick={() => handleCardClick(doc)}>
                        <i className="fas fa-eye"></i>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}

      {/* Detail Modal */}
      {selectedDoc && (
        <div className="modal-overlay" onClick={() => setSelectedDoc(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setSelectedDoc(null)}
            >
              ✕
            </button>

            <div className="document-detail">
              {/* Header */}
              <div className="detail-header">
                <div style={{ flex: 1 }}>
                  <div className="detail-tag">{selectedDoc.type.toUpperCase()}</div>
                  <h2 className="detail-title">{selectedDoc.title}</h2>
                  <p className="detail-summary">{selectedDoc.description}</p>
                </div>
                <div className="detail-icon" style={{ background: getIconColor(selectedDoc.type) + '20' }}>
                  {getFileIcon(selectedDoc.type)}
                </div>
              </div>

              {/* Author */}
              <div className="detail-author">
                <div className="author-avatar">
                  {selectedDoc.author?.name?.[0] || '?'}
                </div>
                <div>
                  <p className="author-label">Người chia sẻ</p>
                  <p className="author-name">{selectedDoc.author?.name}</p>
                  <p className="author-school">{selectedDoc.author?.school}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="detail-stats">
                <div className="stat-item">
                  <div className="stat-label">Lượt tải</div>
                  <div className="stat-value">{selectedDoc.downloads || 0}</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Lượt xem</div>
                  <div className="stat-value">{selectedDoc.views || 0}</div>
                </div>
                <div className="stat-item">
                  <div className="stat-label">Đánh giá</div>
                  <div className="stat-value">{selectedDoc.rating || 0}/5 ⭐</div>
                </div>
              </div>

              {/* Actions */}
              <div className="detail-actions">
                <button className="btn btn--primary" onClick={() => handleDownload(selectedDoc)}>
                  <i className="fas fa-download"></i>
                  Tải về
                </button>
                <button className="btn btn--icon">
                  <i className="fas fa-heart"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper functions
function getFileIcon(type) {
  const icons = {
    pdf: '📄',
    word: '📝',
    slide: '📊',
    image: '🖼️',
    video: '🎥',
  };
  return icons[type] || '📁';
}

function getIconColor(type) {
  const colors = {
    pdf: '#ea580c',      // Orange
    word: '#2563eb',     // Blue
    slide: '#f97316',    // Orange-Light
    image: '#06b6d4',    // Cyan
    video: '#8b5cf6',    // Purple
  };
  return colors[type] || '#9ca3af';
}

function formatFileSize(bytes) {
  if (!bytes) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }
  return `${size.toFixed(1)} ${units[unitIndex]}`;
}

export default Archive;
