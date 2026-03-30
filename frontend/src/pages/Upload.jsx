import React, { useState, useRef, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setActivePage } from '../store/slices/uiSlice';
import { useDocuments } from '../hooks';
import MainLayout from '../layouts/MainLayout';
import '../styles/Upload.css';

const Upload = () => {
  const dispatch = useDispatch();
  const { upload, isLoading } = useDocuments();
  
  useEffect(() => {
    dispatch(setActivePage('upload'));
  }, [dispatch]);
  
  const [file, setFile] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState(null);
  const [statusMessage, setStatusMessage] = useState('');
  
  const fileInputRef = useRef(null);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    level: 'lop10',
    school: 'Trung học Phổ thông',
    subject: 'toan',
    category: 'documents'
  });

  const [errors, setErrors] = useState({});

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const droppedFiles = e.dataTransfer.files;
    if (droppedFiles && droppedFiles.length > 0) {
      handleFileSelect(droppedFiles[0]);
    }
  };

  const handleFileSelect = (selectedFile) => {
    const maxSize = 50 * 1024 * 1024;
    const allowedTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/vnd.ms-excel',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-powerpoint',
      'application/vnd.openxmlformats-officedocument.presentationml.presentation',
      'text/csv',
      'image/jpeg',
      'image/png',
      'image/gif',
    ];

    if (selectedFile.size > maxSize) {
      setStatusMessage('File quá lớn. Vui lòng chọn file dưới 50MB.');
      setUploadStatus('error');
      return;
    }

    if (!allowedTypes.includes(selectedFile.type)) {
      setStatusMessage('Loại file không được hỗ trợ. Vui lòng chọn PDF, Word, PowerPoint hoặc ảnh.');
      setUploadStatus('error');
      return;
    }

    setFile(selectedFile);
    setUploadStatus(null);
    setStatusMessage('');
    setUploadProgress(0);
    setErrors(prev => ({
      ...prev,
      file: ''
    }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!file) {
      newErrors.file = 'Vui lòng chọn một file';
    }
    
    if (!formData.title.trim()) {
      newErrors.title = 'Tiêu đề là bắt buộc';
    }
    
    if (!formData.description.trim()) {
      newErrors.description = 'Mô tả là bắt buộc';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    try {
      const uploadData = new FormData();
      uploadData.append('file', file);
      uploadData.append('title', formData.title);
      uploadData.append('description', formData.description);
      uploadData.append('level', formData.level);
      uploadData.append('school', formData.school);
      uploadData.append('subject', formData.subject);
      uploadData.append('category', formData.category);

      setUploadStatus(null);
      setStatusMessage('');

      for (let i = 0; i <= 70; i += 10) {
        setUploadProgress(i);
        await new Promise(resolve => setTimeout(resolve, 200));
      }

      await upload(uploadData).unwrap();
      setUploadProgress(100);

      setUploadStatus('success');
      setStatusMessage('Tải file thành công! Tài liệu đã xuất hiện trong kho của bạn và danh sách chung.');
      
      setTimeout(() => {
        setFile(null);
        setFormData({
          title: '',
          description: '',
          level: 'lop10',
          school: 'Trung học Phổ thông',
          subject: 'toan',
          category: 'documents'
        });
        setUploadProgress(0);
        setUploadStatus(null);
        setStatusMessage('');
      }, 2000);
    } catch (error) {
      setUploadStatus('error');
      setUploadProgress(0);
      setStatusMessage(error?.message || 'Lỗi khi tải file. Vui lòng thử lại.');
    }
  };

  const handleFileInputChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const removeFile = () => {
    setFile(null);
    setUploadProgress(0);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <MainLayout>
      <div className="page-container">
        <div className="page-header">
          <p className="page-header__subtitle">Chia sẻ với cộng đồng</p>
          <h1 className="page-header__title">Tải lên tài liệu</h1>
          <p className="page-header__description">
            Chia sẻ các tài liệu học tập của bạn với cộng đồng. Giúp đỡ học sinh khác 
            và nhận được sự đánh giá từ cộng đồng.
          </p>
        </div>

        <div className="page-section">
          <form onSubmit={handleSubmit} className="upload-form">
            <div className="form-group">
              <label className="form-label">Chọn tài liệu</label>
              
              {!file ? (
                <div
                  className={`drop-zone ${dragActive ? 'active' : ''} ${errors.file ? 'error' : ''}`}
                  onDragEnter={handleDrag}
                  onDragLeave={handleDrag}
                  onDragOver={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <div className="drop-zone-content">
                    <div className="drop-icon">
                      <i className="fas fa-cloud-upload-alt"></i>
                    </div>
                    <h3 className="drop-title">Kéo file vào đây</h3>
                    <p className="drop-subtitle">hoặc click để chọn file từ máy tính</p>
                    <p className="drop-info">Tối đa 50MB • PDF, Word, Excel, PowerPoint, Ảnh</p>
                  </div>
                  <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    onChange={handleFileInputChange}
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.csv,.ppt,.pptx,.jpg,.jpeg,.png,.gif"
                  />
                </div>
              ) : (
                <div className="file-selected">
                  <div className="file-info">
                    <div className="file-icon">
                      {getFileIcon(file.type)}
                    </div>
                    <div className="file-details">
                      <p className="file-name">{file.name}</p>
                      <p className="file-size">{formatFileSize(file.size)}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-remove"
                    onClick={removeFile}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              )}
              
              {errors.file && <p className="error-message">{errors.file}</p>}
            </div>

            {file && (
              <>
                <div className="form-group">
                  <label htmlFor="title" className="form-label">Tiêu đề tài liệu *</label>
                  <input
                    id="title"
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleInputChange}
                    placeholder="Ví dụ: Bài giải Toán lớp 10 - Phương trình bậc hai"
                    className={`form-input ${errors.title ? 'input-error' : ''}`}
                  />
                  {errors.title && <p className="error-message">{errors.title}</p>}
                </div>

                <div className="form-group">
                  <label htmlFor="description" className="form-label">Mô tả tài liệu *</label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Mô tả chi tiết về nội dung tài liệu, chủ đề, và lợi ích cho học sinh..."
                    rows="4"
                    className={`form-textarea ${errors.description ? 'input-error' : ''}`}
                  ></textarea>
                  {errors.description && <p className="error-message">{errors.description}</p>}
                </div>

                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="level" className="form-label">Khối lớp</label>
                    <select
                      id="level"
                      name="level"
                      value={formData.level}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="lop10">Lớp 10</option>
                      <option value="lop11">Lớp 11</option>
                      <option value="lop12">Lớp 12</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="school" className="form-label">Phân loại trường</label>
                    <select
                      id="school"
                      name="school"
                      value={formData.school}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="Trung học Phổ thông">Trung học Phổ thông</option>
                      <option value="THPT Chuyên">THPT Chuyên</option>
                      <option value="Đại học Bách Khoa">Đại học Bách Khoa</option>
                      <option value="Đại học Công nghệ">Đại học Công nghệ</option>
                      <option value="Đại học Kinh tế Quốc dân">Đại học Kinh tế Quốc dân</option>
                      <option value="FPT University">FPT University</option>
                      <option value="Khác">Khác</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="subject" className="form-label">Môn học</label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="form-select"
                    >
                      <option value="toan">Toán</option>
                      <option value="ly">Vật Lý</option>
                      <option value="hoa">Hóa</option>
                      <option value="sinh">Sinh</option>
                      <option value="van">Văn</option>
                      <option value="anh">Anh</option>
                    </select>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="category" className="form-label">Loại tài liệu</label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="form-select"
                  >
                    <option value="documents">Tài liệu</option>
                    <option value="exercises">Bài tập</option>
                    <option value="exams">Đề thi</option>
                    <option value="solutions">Lời giải</option>
                    <option value="notes">Ghi chú</option>
                  </select>
                </div>

                {uploadProgress > 0 && uploadProgress < 100 && (
                  <div className="form-group">
                    <p className="progress-label">Đang tải lên... {uploadProgress}%</p>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: `${uploadProgress}%` }}></div>
                    </div>
                  </div>
                )}

                {uploadStatus && (
                  <div className={`status-message status-${uploadStatus}`}>
                    <i className={uploadStatus === 'success' ? 'fas fa-check-circle' : 'fas fa-exclamation-circle'}></i>
                    <span>{statusMessage}</span>
                  </div>
                )}
              </>
            )}

            <div className="form-actions">
              <button
                type="submit"
                disabled={!file || isLoading || (uploadProgress > 0 && uploadProgress < 100)}
                className="btn btn-submit"
              >
                {isLoading || (uploadProgress > 0 && uploadProgress < 100) ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Đang tải...
                  </>
                ) : (
                  <>
                    <i className="fas fa-upload"></i>
                    Tải lên tài liệu
                  </>
                )}
              </button>
            </div>
          </form>

          <div className="upload-info">
            <h3 className="info-title">
              <i className="fas fa-lightbulb"></i>
              Mẹo khi chia sẻ tài liệu
            </h3>
            <ul className="info-list">
              <li>Chọn tiêu đề rõ ràng, dễ tìm kiếm</li>
              <li>Mô tả chi tiết nội dung để người dùng biết được tài liệu cần tìm</li>
              <li>Đảm bảo tài liệu có chất lượng cao và hữu ích cho cộng đồng</li>
              <li>Tuân thủ quy định về bản quyền và đạo đức học tập</li>
            </ul>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

function getFileIcon(type) {
  if (type.includes('pdf')) return '📄';
  if (type.includes('word')) return '📝';
  if (type.includes('excel') || type.includes('spreadsheet') || type.includes('csv')) return '📈';
  if (type.includes('powerpoint') || type.includes('presentation')) return '📊';
  if (type.includes('image')) return '🖼️';
  return '📁';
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

export default Upload;
