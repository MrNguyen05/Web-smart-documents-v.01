import React, { useEffect, useMemo, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { logoutUser } from '../store/slices/authSlice';
import { getDocuments, subscribeDocuments } from '../services/documentService';
import {
  closeAllDropdowns,
  toggleAppearancePanel,
  setSearchQuery,
  toggleNotificationDropdown,
  toggleUserDropdown,
} from '../store/slices/uiSlice';
import './TopActionsBar.css';

const pageTitle = {
  home: 'Trang chủ hệ thống',
  archive: 'Kho tài liệu',
  upload: 'Đăng tải tài liệu',
};

const pageSearchPlaceholder = {
  home: 'Tìm tên tài liệu, môn học...',
  archive: 'Tìm tên tài liệu, môn học...',
  upload: 'Tìm tài liệu...',
};

const returnMap = {
  home: {
    path: '/',
    label: 'trang chủ',
  },
  archive: {
    path: '/library',
    label: 'kho tài liệu',
  },
  upload: {
    path: '/upload',
    label: 'đăng tải',
  },
};

const TopActionsBar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const wrapperRef = useRef(null);
  const [documents, setDocuments] = useState(() => getDocuments());
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { activePage, searchQuery, isNotificationOpen, isUserMenuOpen } = useSelector(
    (state) => state.ui,
  );
  const { notifications } = useSelector((state) => state.notifications);
  const { user } = useSelector((state) => state.auth);

  const unreadCount = useMemo(
    () => notifications.filter((notification) => !notification.isRead).length,
    [notifications],
  );
  const searchResults = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    if (!keyword) return [];

    return documents
      .filter((doc) =>
        [doc.title, doc.author, doc.school, doc.subject, doc.category, doc.summary]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(keyword),
      )
      .slice(0, 6);
  }, [documents, searchQuery]);

  useEffect(() => {
    return subscribeDocuments(setDocuments);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        dispatch(closeAllDropdowns());
        setIsSearchOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [dispatch]);

  const handleLogout = () => {
    dispatch(logoutUser());
    dispatch(closeAllDropdowns());
    navigate('/login');
  };

  const handleOpenDocument = (documentId) => {
    setIsSearchOpen(false);
    navigate(`/doc/${documentId}`, {
      state: {
        returnTo: returnMap[activePage] || returnMap.archive,
      },
    });
  };

  return (
    <div ref={wrapperRef} className="top-actions-bar">
      <div className="top-actions-bar__title">
        {pageTitle[activePage] || 'Trang chủ hệ thống'}
      </div>

      <div className="top-actions-bar__actions">
        <div className="top-actions-search-wrap">
          <div className="top-actions-search">
            <i className="fas fa-search top-actions-search__icon"></i>
            <input
              type="text"
              className="top-actions-search__input"
              placeholder={pageSearchPlaceholder[activePage] || 'Tìm tài liệu...'}
              value={searchQuery}
              onChange={(event) => {
                dispatch(setSearchQuery(event.target.value));
                setIsSearchOpen(true);
              }}
              onFocus={() => {
                if (searchQuery.trim()) {
                  setIsSearchOpen(true);
                }
              }}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  setIsSearchOpen(true);
                }
              }}
            />
          </div>

          {isSearchOpen && searchQuery.trim() ? (
            <div className="top-actions-search-results">
              <div className="top-actions-search-results__header">
                <span>Kết quả tìm kiếm</span>
                <span>{searchResults.length} tài liệu</span>
              </div>

              <div className="top-actions-search-results__body">
                {searchResults.length > 0 ? (
                  searchResults.map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      className="top-actions-search-result"
                      onClick={() => handleOpenDocument(doc.id)}
                    >
                      <span className="top-actions-search-result__type">
                        {String(doc.type || 'file').toUpperCase()}
                      </span>
                      <span className="top-actions-search-result__content">
                        <span className="top-actions-search-result__title">{doc.title}</span>
                        <span className="top-actions-search-result__meta">
                          {[doc.author, doc.school, doc.subject].filter(Boolean).join(' · ')}
                        </span>
                      </span>
                    </button>
                  ))
                ) : (
                  <p className="top-actions-empty">Không tìm thấy tài liệu phù hợp</p>
                )}
              </div>
            </div>
          ) : null}
        </div>

        <div className="top-actions-dropdown">
          <button
            type="button"
            className="top-actions-button"
            onClick={() => dispatch(toggleNotificationDropdown())}
          >
            <i className="far fa-bell"></i>
            {unreadCount > 0 ? <span className="top-actions-badge">{unreadCount}</span> : null}
          </button>

          {isNotificationOpen ? (
            <div className="top-actions-menu">
              <div className="top-actions-menu__header">
                <span>Thông báo</span>
                {unreadCount > 0 ? (
                  <span className="top-actions-menu__meta">{unreadCount} mới</span>
                ) : null}
              </div>

              <div className="top-actions-menu__content">
                {notifications.length > 0 ? (
                  notifications.slice(0, 5).map((notification) => (
                    <div
                      key={notification.id}
                      className={`top-actions-notification ${
                        notification.isRead ? '' : 'is-unread'
                      }`}
                    >
                      <p className="top-actions-notification__title">
                        {notification.userName || notification.title || 'Thông báo mới'}
                      </p>
                      <p className="top-actions-notification__text">
                        {notification.content || notification.fileName || 'Bạn có cập nhật mới.'}
                      </p>
                      <p className="top-actions-notification__time">
                        {notification.time || 'Vừa xong'}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="top-actions-empty">Chưa có thông báo mới</p>
                )}
              </div>
            </div>
          ) : null}
        </div>

        <div className="top-actions-dropdown">
          <button
            type="button"
            className="top-actions-button top-actions-button--avatar"
            onClick={() => dispatch(toggleUserDropdown())}
          >
            <span className="top-actions-avatar">{user?.name?.charAt(0) || 'S'}</span>
          </button>

          {isUserMenuOpen ? (
            <div className="top-actions-menu top-actions-menu--user">
              <div className="top-actions-menu__header top-actions-menu__header--stack">
                <span className="top-actions-user__label">Tài khoản</span>
                <span className="top-actions-user__name">{user?.name || 'Sinh viên'}</span>
                <span className="top-actions-user__email">
                  {user?.email || 'Đăng nhập để đồng bộ dữ liệu'}
                </span>
              </div>

              <div className="top-actions-menu__content">
                <button type="button" className="top-actions-menu__item">
                  <i className="fas fa-user-circle"></i>
                  Thông tin tài khoản
                </button>
                <button
                  type="button"
                  className="top-actions-menu__item"
                  onClick={() => dispatch(toggleAppearancePanel())}
                >
                  <i className="fas fa-palette"></i>
                  Tùy chỉnh giao diện
                </button>
                <button
                  type="button"
                  className="top-actions-menu__item top-actions-menu__item--danger"
                  onClick={handleLogout}
                >
                  <i className="fas fa-sign-out-alt"></i>
                  Đăng xuất
                </button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default TopActionsBar;
