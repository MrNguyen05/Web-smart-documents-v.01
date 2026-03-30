import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { setActivePage } from '../store/slices/uiSlice';
import './Sidebar.css';

/**
 * Sidebar Component
 * 📌 Mục đích: Menu điều hướng giữa các màn hình
 * 📐 Layout: sidebar rộng cố định theo dashboard
 */
const Sidebar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const activePage = useSelector(state => state.ui.activePage);

  const navItems = [
    {
      id: 'home',
      path: '/',
      icon: 'fas fa-home',
      label: 'Trang chủ',
    },
    {
      id: 'archive',
      path: '/library',
      icon: 'fas fa-folder',
      label: 'Kho tài liệu',
    },
    {
      id: 'upload',
      path: '/upload',
      icon: 'fas fa-cloud-upload-alt',
      label: 'Đăng tải',
    },
  ];

  const handleNavClick = (pageId, path) => {
    dispatch(setActivePage(pageId));
    navigate(path);
  };

  return (
    <aside className="sidebar">
      {/* Logo */}
      <div className="sidebar__logo">
        <div className="sidebar__logo-icon">
          <i className="fas fa-book-open"></i>
        </div>
        <span className="sidebar__logo-text">EduDoc</span>
      </div>

      {/* Navigation */}
      <nav className="sidebar__nav">
        {navItems.map(item => (
          <button
            key={item.id}
            className={`navbar-item ${activePage === item.id ? 'navbar-item--active' : ''}`}
            onClick={() => handleNavClick(item.id, item.path)}
            title={item.label}
          >
            <i className={`${item.icon} navbar-item__icon`}></i>
            <span className="navbar-item__label">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
