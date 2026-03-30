import React from 'react';
import './DocumentCard.css';

/**
 * DocumentCard Component
 * 📄 Card hiển thị thông tin tài liệu
 */
const DocumentCard = ({
  document,
  onCardClick,
  onDownload,
  onDelete,
  actionType = 'download',
}) => {
  const getFileIcon = (type) => {
    const iconMap = {
      pdf: 'fas fa-file-pdf',
      word: 'fas fa-file-word',
      slide: 'fas fa-file-powerpoint',
      default: 'fas fa-file',
    };
    return iconMap[type?.toLowerCase()] || iconMap.default;
  };

  const getFileColor = (type) => {
    const colorMap = {
      pdf: '#ea580c',
      word: '#2563eb',
      slide: '#f97316',
    };
    return colorMap[type?.toLowerCase()] || '#6b7280';
  };

  return (
    <div className="document-card" onClick={() => onCardClick?.(document)}>
      {/* Thumbnail */}
      <div
        className="document-card__thumbnail"
        style={{ backgroundColor: getFileColor(document.type) }}
      >
        <i className={`${getFileIcon(document.type)} document-card__icon`}></i>
      </div>

      {/* Tag */}
      <div className="document-card__tag">{document.type?.toUpperCase()}</div>

      {/* Content */}
      <div className="document-card__content">
        <h3 className="document-card__title">{document.title}</h3>
        <p className="document-card__description">{document.summary}</p>

        {/* Meta Info */}
        <div className="document-card__meta">
          <span>{document.author?.name || document.author}</span>
          <span>•</span>
          <span>{document.school}</span>
        </div>

        {/* Stats */}
        <div className="document-card__stats">
          <span>
            <i className="far fa-eye"></i> {document.views || 0}
          </span>
          <span>
            <i className="fas fa-heart"></i> {document.likes || document.favorites || 0}
          </span>
        </div>

        {/* Level & Subject */}
        <div className="document-card__footer">
          <span className="badge badge--secondary">{document.level}</span>
          <span className="badge badge--secondary">{document.subject}</span>
        </div>
      </div>

      {/* Download Button */}
      <button
        className="document-card__download"
        onClick={(e) => {
          e.stopPropagation();
          onDownload?.(document.id);
        }}
        title="Tải về"
      >
        <i className="fas fa-download"></i>
      </button>
    </div>
  );
};

export default DocumentCard;
