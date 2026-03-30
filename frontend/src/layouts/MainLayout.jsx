import React from 'react';
import Sidebar from '../components/Sidebar';
import TopActionsBar from '../components/TopActionsBar';
import '../styles/MainLayout.css';

/**
 * MainLayout Component
 * 📌 Layout chung cho tất cả các page
 * - Sidebar trái
 * - Main content ở giữa
 */
const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <TopActionsBar />
      <div className="main-layout__body">
        <Sidebar />
        <main className="main-layout__main">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
