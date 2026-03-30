import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchQuery, toggleNotificationDropdown, toggleUserDropdown } from '../store/slices/uiSlice';
import './Navbar.css';

/**
 * Navbar Component
 * 📌 Mục đích: Thanh trên cùng với search, notification, user menu
 * 📐 Layout: height 96px, sticky top
 */
const Navbar = () => {
  const dispatch = useDispatch();
  const { activePage, searchQuery, isNotificationOpen, isUserMenuOpen } = useSelector(
    state => state.ui
  );
  const { notifications } = useSelector(state => state.notifications);
  const { user } = useSelector(state => state.auth);

  const pageTitle = {
    home: 'Trang chủ',
    archive: 'Kho tài liệu',
    upload: 'Đăng tải',
  };

  const searchPlaceholder = {
    home: 'Tìm trong kho...',
    archive: 'Tìm trong kho...',
    upload: 'Tìm tài liệu...',
  };

  const handleSearchChange = (e) => {
    dispatch(setSearchQuery(e.target.value));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="navbar">
      {/* Left: Page Title */}
      <div className="navbar__left">
        <p className="navbar__subtitle">Chào mừng quay lại,</p>
        <h1 className="navbar__title">{pageTitle[activePage] || 'Trang chủ'}</h1>
      </div>

      {/* Right: Search + Actions */}
      <div className="navbar__right">
        {/* Search Bar */}
        <div className="search-bar">
          <i className="fas fa-search search-bar__icon"></i>
          <input
            type="text"
            className="search-bar__input"
            placeholder={searchPlaceholder[activePage] || 'Tìm tài liệu...'}
            value={searchQuery}
            onChange={handleSearchChange}
          />
        </div>

        {/* Notification Dropdown */}
        <div className="navbar__dropdown notification-dropdown">
          <button
            className="navbar__button notification-button"
            onClick={() => dispatch(toggleNotificationDropdown())}
          >
            <i className="far fa-bell"></i>
            {unreadCount > 0 && <span className="notification-badge">{unreadCount}</span>}
          </button>

          {isNotificationOpen && (
            <div className="dropdown-menu notification-menu">
              <div className="dropdown-menu__header">
                <span>Bình luận từ file của tôi</span>
                {unreadCount > 0 && <span className="badge">{unreadCount} mới</span>}
              </div>
              <div className="dropdown-menu__content">
                {notifications.length > 0 ? (
                  notifications.slice(0, 5).map(notif => (
                    <div key={notif.id} className="notification-item" data-unread={!notif.isRead}>
                      <img src={notif.userAvatar} alt={notif.userName} className="notification-item__avatar" />
                      <div className="notification-item__content">
                        <p className="notification-item__title">
                          <strong>{notif.userName}</strong> đã bình luận file của bạn
                        </p>
                        <p className="notification-item__file">{notif.fileName}</p>
                        <p className="notification-item__text">"{notif.content}"</p>
                        <p className="notification-item__time">{notif.time}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="dropdown-empty">Không có thông báo mới</p>
                )}
              </div>
              <div className="dropdown-menu__footer">
                <button className="link-button">Đánh dấu đã đọc tất cả</button>
              </div>
            </div>
          )}
        </div>

        {/* User Menu Dropdown */}
        <div className="navbar__dropdown user-dropdown">
          <button
            className="navbar__button user-button"
            onClick={() => dispatch(toggleUserDropdown())}
          >
            <div className="user-avatar">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} />
              ) : (
                <span>{user?.name?.charAt(0) || 'S'}</span>
              )}
            </div>
          </button>

          {isUserMenuOpen && (
            <div className="dropdown-menu user-menu">
              <div className="dropdown-menu__header user-header">
                <p className="user-header__label">Thông tin cá nhân</p>
                <p className="user-header__name">{user?.name || 'Sinh Viên Ưu Tú'}</p>
                <p className="user-header__email">{user?.email || 'sinhvien@edudoc.vn'}</p>
              </div>
              <div className="dropdown-menu__content">
                <button className="menu-item">
                  <i className="fas fa-user-circle"></i>
                  Cài đặt tài khoản
                </button>
                <button className="menu-item">
                  <i className="fas fa-palette"></i>
                  Tùy chọn giao diện
                </button>
                <div className="menu-divider"></div>
                <button className="menu-item menu-item--danger">
                  <i className="fas fa-sign-out-alt"></i>
                  Đăng xuất
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
