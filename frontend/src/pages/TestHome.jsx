
import { useEffect, useMemo, useState } from 'react';
import {
  followUser,
  getCurrentUser,
  getFollowerCount,
  getNotifications,
  getUserById,
  isFollowing,
  logoutUser,
  subscribeAuth,
  subscribeFollows,
  subscribeNotifications,
  unfollowUser,
} from '../services/authService';
import {
  getDocuments,
  incrementDocumentDownloads,
  subscribeDocuments,
} from '../services/documentService';

const UI_PREFS_KEY = 'edushare-ui-prefs';

function readPreferences() {
  if (typeof window === 'undefined') {
    return { fontSize: 'md', buttonSize: 'md' };
  }

  try {
    const raw = window.localStorage.getItem(UI_PREFS_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return {
      fontSize: parsed.fontSize || 'md',
      buttonSize: parsed.buttonSize || 'md',
    };
  } catch {
    return { fontSize: 'md', buttonSize: 'md' };
  }
}

function NotificationCard({ notification }) {
  const title =
    notification.type === 'follow'
      ? `${notification.followerName} vừa theo dõi bạn`
      : `${notification.commentAuthorName} vừa bình luận tài liệu`;
  const detail =
    notification.documentTitle || 'Có hoạt động mới trong kho tài liệu của bạn.';

  return (
    <div className={`rounded-2xl border p-3 ${notification.read ? 'border-gray-100 bg-white' : 'border-blue-100 bg-blue-50/70'}`}>
      <p className="text-xs font-bold text-[#1b254b]">{title}</p>
      <p className="mt-1 text-[11px] leading-5 text-gray-500">{detail}</p>
    </div>
  );
}

function ArchiveCard({ doc, currentUser, onOpenDoc, onOpenAuthor, onToggleFollow, onDownload }) {
  const author = getUserById(doc.authorId);
  const authorName = author?.name || doc.author;
  const followerCount = doc.authorId ? getFollowerCount(doc.authorId) : 0;
  const following =
    currentUser && doc.authorId ? isFollowing(currentUser.id, doc.authorId) : false;
  const canFollow =
    currentUser && doc.authorId ? String(currentUser.id) !== String(doc.authorId) : false;

  return (
    <article className="glass-card rounded-[24px] border border-gray-200 bg-white p-6 shadow-sm hover:shadow-lg transition-all">
      <div className="flex items-start justify-between gap-4">
        <div className="h-16 w-16 rounded-[20px] bg-blue-50 flex items-center justify-center text-blue-600">
          <i className="fas fa-book-open text-2xl"></i>
        </div>
        <div className="flex flex-wrap justify-end gap-2">
          <span className="rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase text-blue-600">
            {doc.type}
          </span>
          <span className="rounded-full bg-orange-50 px-3 py-1 text-[10px] font-bold text-orange-600">
            {doc.subject || doc.category}
          </span>
        </div>
      </div>

      <button type="button" onClick={() => onOpenDoc(doc)} className="mt-5 text-left">
        <h4 className="text-xl font-bold text-[#1b254b] line-clamp-2">{doc.title}</h4>
      </button>

      <p className="mt-2 text-xs font-semibold text-gray-400">
        {doc.school} • {doc.level} • {doc.fileName}
      </p>
      <p className="mt-3 line-clamp-3 text-sm leading-6 text-gray-500">{doc.summary}</p>

      <div className="mt-5 flex flex-wrap gap-2 text-[11px] font-bold text-gray-500">
        <span className="rounded-full bg-gray-100 px-3 py-2">
          <i className="far fa-comment-dots mr-1.5 text-blue-500"></i>
          {doc.comments?.length || 0} comment
        </span>
        <span className="rounded-full bg-gray-100 px-3 py-2">
          <i className="far fa-eye mr-1.5 text-blue-500"></i>
          {doc.views} xem
        </span>
        <span className="rounded-full bg-gray-100 px-3 py-2">
          <i className="fas fa-download mr-1.5 text-green-500"></i>
          {doc.downloads} tải
        </span>
        <span className="rounded-full bg-gray-100 px-3 py-2">
          <i className="fas fa-star mr-1.5 text-orange-500"></i>
          {doc.rating} đánh giá
        </span>
      </div>

      <div className="mt-5 rounded-[22px] border border-gray-100 bg-[#f8faff] p-4">
        <div className="flex items-start justify-between gap-4">
          <button type="button" onClick={() => onOpenAuthor(doc.authorId)} className="flex items-center gap-3 text-left">
            <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-sm font-bold text-white">
              {authorName?.[0]?.toUpperCase() || 'U'}
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">Người đăng</p>
              <p className="text-sm font-bold text-[#1b254b]">{authorName}</p>
              <p className="text-[11px] text-gray-500">{followerCount} người theo dõi</p>
            </div>
          </button>

          {canFollow ? (
            <button
              type="button"
              onClick={() => onToggleFollow(doc.authorId)}
              className={`rounded-2xl px-4 py-3 text-xs font-bold transition ${
                following ? 'bg-[#1b254b] text-white hover:bg-blue-600' : 'bg-blue-600 text-white hover:bg-blue-500'
              }`}
            >
              {following ? 'Đang theo dõi' : 'Theo dõi'}
            </button>
          ) : (
            <div className="rounded-2xl bg-white px-4 py-3 text-[11px] font-bold text-gray-400">
              {currentUser ? 'Tài khoản của bạn' : 'Đăng nhập để theo dõi'}
            </div>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">
        <button
          type="button"
          onClick={() => onDownload(doc)}
          className="rounded-2xl bg-[#1b254b] px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-600"
        >
          Tải về
        </button>
        <button
          type="button"
          onClick={() => onOpenDoc(doc)}
          className="rounded-2xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
        >
          Xem tài liệu
        </button>
      </div>
    </article>
  );
}

const TestHome = () => {
  const [currentPage, setCurrentPage] = useState('archive');
  const [pageTitle, setPageTitle] = useState('Kho tài liệu');
  const [searchPlaceholder, setSearchPlaceholder] = useState('Tìm trong kho của bạn...');
  const [currentUser, setCurrentUser] = useState(() => getCurrentUser());
  const [documents, setDocuments] = useState(() => getDocuments());
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [notificationDot, setNotificationDot] = useState(true);
  const [archiveTab, setArchiveTab] = useState('downloaded');
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [selectedAuthorId, setSelectedAuthorId] = useState(null);
  const [prefs] = useState(() => readPreferences());
  const [, setActivityVersion] = useState(0);
  const [search, setSearch] = useState('');
  const [fileType, setFileType] = useState('all');
  const [school, setSchool] = useState('all');
  const [subject, setSubject] = useState('all');

  const switchPage = (pageId, title, placeholder) => {
    setCurrentPage(pageId);
    setPageTitle(title);
    setSearchPlaceholder(placeholder);
    setNotificationOpen(false);
    setUserDropdownOpen(false);
  };

  const toggleDropdown = (dropdownName) => {
    if (dropdownName === 'notification') {
      setNotificationOpen(!notificationOpen);
      setUserDropdownOpen(false);
      if (!notificationOpen) setNotificationDot(false);
    } else if (dropdownName === 'user') {
      setUserDropdownOpen(!userDropdownOpen);
      setNotificationOpen(false);
    }
  };

  const handleDocumentClick = () => {
    setNotificationOpen(false);
    setUserDropdownOpen(false);
  };

  useEffect(() => subscribeDocuments(setDocuments), []);
  useEffect(() => subscribeAuth(setCurrentUser), []);
  useEffect(() => subscribeFollows(() => setActivityVersion((value) => value + 1)), []);
  useEffect(() => subscribeNotifications(() => setActivityVersion((value) => value + 1)), []);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    window.localStorage.setItem(UI_PREFS_KEY, JSON.stringify(prefs));
    document.documentElement.dataset.fontSize = prefs.fontSize;
    document.documentElement.dataset.buttonSize = prefs.buttonSize;
  }, [prefs]);

  const schools = useMemo(
    () => [...new Set(documents.map((doc) => doc.school).filter(Boolean))].sort(),
    [documents],
  );
  const subjects = useMemo(
    () => [...new Set(documents.map((doc) => doc.subject || doc.category).filter(Boolean))].sort(),
    [documents],
  );
  const fileTypes = useMemo(
    () => [...new Set(documents.map((doc) => (doc.type || '').toLowerCase()).filter(Boolean))].sort(),
    [documents],
  );
  const notifications = currentUser ? getNotifications(currentUser.id) : [];
  const unreadNotifications = notifications.filter((item) => !item.read);

  const archiveDocuments = useMemo(() => {
    const source = documents.filter((doc) => doc.collection === archiveTab);
    const keyword = search.trim().toLowerCase();

    return source.filter((doc) => {
      const haystack = [
        doc.title,
        doc.summary,
        doc.school,
        doc.subject,
        doc.category,
        doc.author,
        doc.fileName,
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      const matchType = fileType === 'all' || doc.type?.toLowerCase() === fileType;
      const matchSchool = school === 'all' || doc.school === school;
      const matchSubject = subject === 'all' || (doc.subject || doc.category) === subject;
      const matchKeyword = !keyword || haystack.includes(keyword);

      return matchType && matchSchool && matchSubject && matchKeyword;
    });
  }, [archiveTab, documents, fileType, school, subject, search]);

  const selectedAuthor = selectedAuthorId ? getUserById(selectedAuthorId) : null;

  const selectedAuthorDocs = useMemo(
    () => documents.filter((doc) => String(doc.authorId) === String(selectedAuthorId)),
    [documents, selectedAuthorId],
  );

  const handleDownload = (doc) => {
    incrementDocumentDownloads(doc.id);
  };

  const handleFollow = (authorId) => {
    if (!currentUser || !authorId || String(currentUser.id) === String(authorId)) return;

    if (isFollowing(currentUser.id, authorId)) {
      unfollowUser(authorId);
      return;
    }

    followUser(authorId);
  };

  const handleLogout = () => {
    logoutUser();
    setUserDropdownOpen(false);
  };

  const resetArchiveFilters = () => {
    setFileType('all');
    setSchool('all');
    setSubject('all');
    setSearch('');
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#f4f7fe]" onClick={handleDocumentClick}>
      {/* SIDEBAR */}
      <aside className="sidebar w-[85px] hover:w-[260px] h-screen bg-white border-r border-gray-100 flex flex-col z-50 transition-all duration-400 cubic-bezier(0.4, 0, 0.2, 1) overflow-hidden">
        <div className="p-6 flex items-center mb-8">
          <div className="min-w-[40px] h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
            <i className="fas fa-book-open"></i>
          </div>
          <span className="nav-label opacity-0 transition-opacity duration-300 ml-4 text-xl font-bold tracking-tight">EduDoc</span>
        </div>
        <nav className="flex-1 px-3 space-y-2">
          <button
            onClick={() => switchPage('home', 'Bảng điều khiển', 'Tìm tài liệu học tập...')}
            className={`w-full flex items-center p-4 rounded-xl transition-all group ${
              currentPage === 'home'
                ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600'
                : 'text-gray-400 hover:text-blue-600'
            }`}
          >
            <i className="fas fa-th-large text-xl min-w-[30px] text-center"></i>
            <span className="nav-label opacity-0 transition-opacity duration-300 ml-4 font-bold">Bảng điều khiển</span>
          </button>
          <button
            onClick={() => switchPage('archive', 'Kho tài liệu', 'Tìm trong kho của bạn...')}
            className={`w-full flex items-center p-4 rounded-xl transition-all group ${
              currentPage === 'archive'
                ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600'
                : 'text-gray-400 hover:text-blue-600'
            }`}
          >
            <i className="fas fa-folder text-xl min-w-[30px] text-center"></i>
            <span className="nav-label opacity-0 transition-opacity duration-300 ml-4 font-bold">Kho tài liệu</span>
          </button>
          <button
            onClick={() => switchPage('upload', 'Tải lên tài liệu', 'Tìm tài liệu học tập...')}
            className={`w-full flex items-center p-4 rounded-xl transition-all group ${
              currentPage === 'upload'
                ? 'text-blue-600 bg-blue-50 border-r-4 border-blue-600'
                : 'text-gray-400 hover:text-blue-600'
            }`}
          >
            <i className="fas fa-cloud-upload-alt text-xl min-w-[30px] text-center"></i>
            <span className="nav-label opacity-0 transition-opacity duration-300 ml-4 font-bold">Tải lên mới</span>
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* HEADER */}
        <header className="h-24 px-10 flex items-center justify-between sticky top-0 bg-[#f4f7fe]/80 backdrop-blur-md z-40">
          <div className="flex flex-col">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Chào mừng quay lại,</p>
            <h1 className="text-2xl font-bold text-[#1b254b]">{pageTitle}</h1>
          </div>

          <div className="flex items-center gap-4 bg-white p-2 rounded-[30px] shadow-sm border border-white relative">
            <div className="flex items-center px-5 py-2.5 w-64 md:w-80 bg-[#f4f7fe] rounded-[25px]">
              <i className="fas fa-search text-gray-400 mr-3"></i>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="bg-transparent border-none outline-none text-sm w-full font-medium"
              />
            </div>

            {/* NOTIFICATION BUTTON */}
            <div className="relative">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDropdown('notification');
                }}
                className="relative w-10 h-10 flex items-center justify-center rounded-2xl text-gray-400 hover:bg-gray-50 hover:text-blue-600 transition"
              >
                <i className="far fa-bell text-xl"></i>
                {(notificationDot || unreadNotifications.length > 0) && (
                  <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
                )}
              </button>

              {notificationOpen && (
                <div className="absolute right-0 mt-4 w-80 bg-white rounded-3xl border border-gray-100 z-[60] overflow-hidden shadow-lg">
                  <div className="p-4 border-b border-gray-50 flex justify-between items-center bg-gray-50/50">
                    <span className="font-bold text-sm">Bình luận từ file của tôi</span>
                    <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full font-bold">2 mới</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto custom-scroll">
                    <div className="p-4 hover:bg-blue-50/50 cursor-pointer transition border-b border-gray-50">
                      <div className="flex gap-3">
                        <img src="https://ui-avatars.com/api/?name=Hoang+Anh&background=random" className="w-8 h-8 rounded-full" alt="avatar" />
                        <div className="flex flex-col">
                          <p className="text-[11px] text-gray-500"><span className="font-bold text-gray-800 text-xs">Hoàng Anh</span> đã bình luận file của bạn</p>
                          <p className="text-[11px] text-blue-600 font-semibold italic mt-0.5">"Giải thuật cấu trúc dữ liệu"</p>
                          <p className="text-[11px] text-gray-700 mt-1 line-clamp-2">"File này hay quá, bạn có thêm phần bài tập không?"</p>
                          <p className="text-[9px] text-gray-400 mt-1 uppercase font-bold">5 phút trước</p>
                        </div>
                      </div>
                    </div>
                    <div className="p-4 hover:bg-blue-50/50 cursor-pointer transition">
                      <div className="flex gap-3">
                        <img src="https://ui-avatars.com/api/?name=Linh+Tran&background=random" className="w-8 h-8 rounded-full" alt="avatar" />
                        <div className="flex flex-col">
                          <p className="text-[11px] text-gray-500"><span className="font-bold text-gray-800 text-xs">Linh Trần</span> đã hỏi một câu</p>
                          <p className="text-[11px] text-blue-600 font-semibold italic mt-0.5">"Bài tập Java cơ bản"</p>
                          <p className="text-[11px] text-gray-700 mt-1 line-clamp-2">"Lỗi ở dòng 15 là sao thế bạn?"</p>
                          <p className="text-[9px] text-gray-400 mt-1 uppercase font-bold">2 giờ trước</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-3 text-center bg-gray-50 border-t border-gray-100">
                    <button className="text-[11px] font-bold text-blue-600 hover:underline uppercase tracking-tight">Đánh dấu đã đọc tất cả</button>
                  </div>
                </div>
              )}
            </div>

            {/* USER DROPDOWN */}
            <div className="relative">
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  toggleDropdown('user');
                }}
                className="w-11 h-11 rounded-2xl overflow-hidden border-2 border-blue-100 cursor-pointer shadow-sm hover:scale-105 transition-transform"
              >
                <img src="https://ui-avatars.com/api/?name=User&background=3b82f6&color=fff" className="w-full h-full object-cover" alt="user-avatar" />
              </div>

              {userDropdownOpen && (
                <div className="absolute right-0 mt-4 w-64 bg-white rounded-3xl border border-gray-100 z-[60] overflow-hidden shadow-lg">
                  <div className="p-5 border-b border-gray-50 bg-blue-50/30">
                    <p className="text-xs font-bold text-blue-600 uppercase mb-1">Thông tin cá nhân</p>
                    <p className="font-bold text-[#1b254b]">Sinh Viên Ưu Tú</p>
                    <p className="text-[11px] text-gray-400 italic">sinhvien@edudoc.vn</p>
                  </div>
                  <div className="p-2">
                    <button className="w-full text-left px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl transition-all flex items-center gap-3">
                      <i className="fas fa-user-circle text-gray-400"></i> Cài đặt tài khoản
                    </button>
                    <button className="w-full text-left px-4 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 hover:text-blue-600 rounded-xl transition-all flex items-center gap-3">
                      <i className="fas fa-magic text-gray-400"></i> Tùy chọn giao diện
                    </button>
                    <div className="h-[1px] bg-gray-50 my-2 mx-4"></div>
                    <button onClick={handleLogout} className="w-full text-left px-4 py-3 text-sm font-bold text-red-500 hover:bg-red-50 rounded-xl transition-all flex items-center gap-3">
                      <i className="fas fa-sign-out-alt"></i> Đăng xuất
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* MAIN SCROLLABLE AREA */}
        <div className="flex-1 overflow-y-auto p-10 space-y-10 custom-scroll">
          {/* HOME PAGE */}
          {currentPage === 'home' && (
            <div className="space-y-10">
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-card p-6 flex flex-col gap-4 bg-white rounded-[24px] border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Loại file</span>
                  <div className="flex flex-wrap gap-2">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Tất cả</button>
                    <button className="bg-white border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-50">Word</button>
                    <button className="bg-white border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-50">Excel</button>
                  </div>
                </div>
                <div className="glass-card p-6 flex flex-col gap-4 lg:col-span-2 bg-white rounded-[24px] border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Lọc nhanh</span>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <select className="bg-[#f4f7fe] border-none px-4 py-2 rounded-xl text-xs font-bold outline-none">
                      <option>Cấp học</option>
                    </select>
                    <select className="bg-[#f4f7fe] border-none px-4 py-2 rounded-xl text-xs font-bold outline-none">
                      <option>Môn học</option>
                    </select>
                    <button className="bg-blue-600 text-white font-bold text-xs rounded-xl h-full">Áp dụng</button>
                  </div>
                </div>
              </section>

              <section className="space-y-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <i className="fas fa-fire text-orange-500"></i> Tài liệu tiêu biểu
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  <div className="glass-card p-6 group bg-white rounded-[24px] border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all">
                    <div className="h-44 bg-blue-50 rounded-[20px] mb-5 flex items-center justify-center relative overflow-hidden">
                      <i className="fas fa-file-powerpoint text-6xl text-orange-400 opacity-20"></i>
                      <span className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-[10px] font-bold text-orange-600">SLIDE</span>
                    </div>
                    <h4 className="font-bold text-lg line-clamp-1">Kế hoạch Marketing 2026</h4>
                    <p className="text-[11px] text-gray-400 mt-1 italic">Đại học Kinh Tế • Năm 3</p>
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-50">
                      <div className="flex items-center gap-4 text-gray-400 text-[11px] font-bold">
                        <span><i className="far fa-eye mr-1.5 text-blue-500"></i> 1.2k</span>
                        <span><i className="fas fa-download mr-1.5 text-green-500"></i> 450</span>
                      </div>
                      <button className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center">
                        <i className="fas fa-download text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          )}

          {currentPage === 'archive' && (
            <div className="space-y-8">
              <section className="grid grid-cols-1 lg:grid-cols-[280px_minmax(0,1fr)] gap-6">
                <div className="glass-card p-6 flex flex-col gap-4 bg-white rounded-[24px] border border-gray-200">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Loại file</span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setFileType('all')}
                      className={`px-4 py-2 rounded-xl text-xs font-bold ${fileType === 'all' ? 'bg-blue-600 text-white' : 'bg-white border border-gray-100'}`}
                    >
                      Tất cả
                    </button>
                    {fileTypes.slice(0, 4).map((type) => (
                      <button
                        key={type}
                        onClick={() => setFileType(type)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold ${fileType === type ? 'bg-blue-600 text-white' : 'bg-white border border-gray-100'}`}
                      >
                        {type.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="glass-card p-6 flex flex-col gap-4 bg-white rounded-[24px] border border-gray-200">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Lọc nhanh</span>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                    <select
                      value={school}
                      onChange={(e) => setSchool(e.target.value)}
                      className="bg-[#f4f7fe] border-none px-4 py-3 rounded-xl text-xs font-bold outline-none"
                    >
                      <option value="all">Trường</option>
                      {schools.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="bg-[#f4f7fe] border-none px-4 py-3 rounded-xl text-xs font-bold outline-none"
                    >
                      <option value="all">Môn học</option>
                      {subjects.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </select>
                    <div className="bg-[#f4f7fe] px-4 py-3 rounded-xl text-xs font-bold text-gray-500 flex items-center">
                      {archiveDocuments.length} file phù hợp
                    </div>
                    <button
                      onClick={resetArchiveFilters}
                      className="bg-blue-600 text-white font-bold text-xs rounded-xl h-full"
                    >
                      Áp dụng / reset
                    </button>
                  </div>
                </div>
              </section>

              <div className="flex items-center border-b border-gray-200">
                <button
                  onClick={() => setArchiveTab('downloaded')}
                  className={`sub-tab px-8 py-4 font-bold text-sm transition-all ${
                    archiveTab === 'downloaded'
                      ? 'text-blue-600 border-b-4 border-blue-600'
                      : 'text-gray-400 border-b-4 border-transparent'
                  }`}
                >
                  Tài liệu tải về
                </button>
                <button
                  onClick={() => setArchiveTab('uploaded')}
                  className={`sub-tab px-8 py-4 font-bold text-sm transition-all ${
                    archiveTab === 'uploaded'
                      ? 'text-blue-600 border-b-4 border-blue-600'
                      : 'text-gray-400 border-b-4 border-transparent'
                  }`}
                >
                  Tài liệu đăng
                </button>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {archiveDocuments.length === 0 ? (
                  <div className="glass-card p-10 bg-white rounded-[24px] border border-dashed border-gray-300 text-center text-gray-500">
                    Không có tài liệu phù hợp với bộ lọc hiện tại.
                  </div>
                ) : (
                  archiveDocuments.map((doc) => (
                    <ArchiveCard
                      key={doc.id}
                      doc={doc}
                      currentUser={currentUser}
                      onOpenDoc={setSelectedDoc}
                      onOpenAuthor={setSelectedAuthorId}
                      onToggleFollow={handleFollow}
                      onDownload={handleDownload}
                    />
                  ))
                )}
              </div>
            </div>
          )}

          {/* ARCHIVE PAGE */}
          {currentPage === '__legacy_archive__' && (
            <div className="space-y-8">
              <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="glass-card p-6 flex flex-col gap-4 bg-white rounded-[24px] border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Loại file trong kho</span>
                  <div className="flex flex-wrap gap-2">
                    <button className="bg-blue-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Tất cả</button>
                    <button className="bg-white border border-gray-100 px-4 py-2 rounded-xl text-xs font-bold hover:bg-gray-50">PDF</button>
                  </div>
                </div>
                <div className="glass-card p-6 flex flex-col gap-4 lg:col-span-2 bg-white rounded-[24px] border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all">
                  <span className="text-xs font-bold text-blue-500 uppercase tracking-widest">Tìm theo môn học</span>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <select className="bg-[#f4f7fe] border-none px-4 py-2 rounded-xl text-xs font-bold outline-none">
                      <option>Lập trình</option>
                    </select>
                    <select className="bg-[#f4f7fe] border-none px-4 py-2 rounded-xl text-xs font-bold outline-none">
                      <option>Mới nhất</option>
                    </select>
                    <button className="bg-blue-600 text-white font-bold text-xs rounded-xl h-full">Lọc kho</button>
                  </div>
                </div>
              </section>

              <div className="flex items-center border-b border-gray-200">
                <button
                  onClick={() => setArchiveTab('downloaded')}
                  className={`sub-tab px-8 py-4 font-bold text-sm transition-all ${
                    archiveTab === 'downloaded'
                      ? 'text-blue-600 border-b-4 border-blue-600'
                      : 'text-gray-400 border-b-4 border-transparent'
                  }`}
                >
                  File đã tải về
                </button>
                <button
                  onClick={() => setArchiveTab('uploaded')}
                  className={`sub-tab px-8 py-4 font-bold text-sm transition-all ${
                    archiveTab === 'uploaded'
                      ? 'text-blue-600 border-b-4 border-blue-600'
                      : 'text-gray-400 border-b-4 border-transparent'
                  }`}
                >
                  File đã đăng
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {archiveTab === 'downloaded' ? (
                  <div className="glass-card p-6 bg-white rounded-[24px] border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all">
                    <div className="h-32 bg-orange-50 rounded-2xl mb-4 flex items-center justify-center">
                      <i className="fas fa-file-pdf text-4xl text-orange-400"></i>
                    </div>
                    <h4 className="font-bold text-md">Giải thuật cấu trúc dữ liệu</h4>
                    <div className="flex justify-between items-center mt-4">
                      <span className="text-[10px] text-gray-400 font-bold uppercase">Môn: Lập trình</span>
                      <button className="text-red-500 text-sm">
                        <i className="fas fa-trash-alt"></i>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="glass-card p-6 bg-white rounded-[24px] border border-gray-200 hover:shadow-lg hover:border-blue-500 transition-all">
                    <div className="h-32 bg-blue-50 rounded-2xl mb-4 flex items-center justify-center">
                      <i className="fas fa-file-word text-4xl text-blue-400"></i>
                    </div>
                    <h4 className="font-bold text-md">Bài tập Java cơ bản</h4>
                    <div className="flex justify-between items-center mt-4 text-[10px] font-bold text-gray-400">
                      <span>Vừa đăng</span>
                      <span className="text-green-500">Đã duyệt</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* UPLOAD PAGE */}
          {currentPage === 'upload' && (
            <div className="glass-card p-20 border-2 border-dashed border-blue-200 flex flex-col items-center justify-center space-y-6 bg-white rounded-[24px]">
              <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                <i className="fas fa-cloud-upload-alt text-3xl"></i>
              </div>
              <h2 className="text-2xl font-bold">Sẵn sàng chia sẻ tài liệu?</h2>
              <button className="bg-blue-600 text-white px-10 py-4 rounded-2xl font-bold">Chọn file ngay</button>
            </div>
          )}
        </div>
      </main>

      {selectedDoc && (
        <div className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm p-4" onClick={() => setSelectedDoc(null)}>
          <div
            className="mx-auto mt-8 max-w-4xl rounded-[32px] bg-white p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase text-blue-600">
                  {selectedDoc.type}
                </span>
                <h2 className="mt-4 text-3xl font-bold text-[#1b254b]">{selectedDoc.title}</h2>
                <p className="mt-2 text-sm text-gray-500">
                  {selectedDoc.school} • {selectedDoc.subject || selectedDoc.category} • {selectedDoc.author}
                </p>
                <p className="mt-4 text-sm leading-7 text-gray-600">{selectedDoc.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#f4f7fe] text-gray-500"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-[#f4f7fe] p-4 text-sm font-bold text-gray-600">{selectedDoc.comments?.length || 0} comment</div>
              <div className="rounded-2xl bg-[#f4f7fe] p-4 text-sm font-bold text-gray-600">{selectedDoc.views} xem</div>
              <div className="rounded-2xl bg-[#f4f7fe] p-4 text-sm font-bold text-gray-600">{selectedDoc.downloads} tải</div>
              <div className="rounded-2xl bg-[#f4f7fe] p-4 text-sm font-bold text-gray-600">{selectedDoc.rating} đánh giá</div>
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[24px] border border-gray-100 p-5">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-500">Bình luận</p>
                <div className="mt-4 space-y-3">
                  {(selectedDoc.comments || []).length === 0 ? (
                    <div className="rounded-2xl bg-[#f4f7fe] p-4 text-sm text-gray-500">Chưa có bình luận nào.</div>
                  ) : (
                    selectedDoc.comments.map((comment) => (
                      <div key={comment.id} className="rounded-2xl bg-[#f8faff] p-4">
                        <p className="text-sm font-bold text-[#1b254b]">
                          {comment.author}
                          <span className="ml-2 text-xs font-normal text-gray-400">{comment.time}</span>
                        </p>
                        <p className="mt-2 text-sm leading-6 text-gray-600">{comment.content}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-[24px] border border-gray-100 p-5">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-500">Người đăng</p>
                  <button
                    type="button"
                    onClick={() => setSelectedAuthorId(selectedDoc.authorId)}
                    className="mt-4 flex items-center gap-3 text-left"
                  >
                    <div className="h-12 w-12 rounded-2xl bg-blue-600 flex items-center justify-center text-sm font-bold text-white">
                      {selectedDoc.author?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1b254b]">{selectedDoc.author}</p>
                      <p className="text-xs text-gray-500">
                        {selectedDoc.authorId ? getFollowerCount(selectedDoc.authorId) : 0} người theo dõi
                      </p>
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleDownload(selectedDoc)}
                  className="w-full rounded-2xl bg-blue-600 px-5 py-4 text-sm font-bold text-white transition hover:bg-blue-500"
                >
                  Tải về tài liệu
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedAuthor && (
        <div className="fixed inset-0 z-[95] bg-black/40 backdrop-blur-sm p-4" onClick={() => setSelectedAuthorId(null)}>
          <div
            className="ml-auto h-full max-w-md rounded-[32px] bg-[#1b254b] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-blue-200">Người đăng</p>
                <h3 className="mt-3 text-3xl font-bold">{selectedAuthor.name}</h3>
                <p className="mt-2 text-sm text-white/60">{selectedAuthor.email}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAuthorId(null)}
                className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-3">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs text-white/50">Tài liệu</p>
                <p className="mt-2 text-2xl font-bold">{selectedAuthorDocs.length}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs text-white/50">Followers</p>
                <p className="mt-2 text-2xl font-bold">{getFollowerCount(selectedAuthor.id)}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs text-white/50">Comment</p>
                <p className="mt-2 text-2xl font-bold">
                  {selectedAuthorDocs.reduce((sum, doc) => sum + (doc.comments?.length || 0), 0)}
                </p>
              </div>
            </div>

            {currentUser && String(currentUser.id) !== String(selectedAuthor.id) ? (
              <button
                type="button"
                onClick={() => handleFollow(selectedAuthor.id)}
                className={`mt-6 w-full rounded-2xl px-5 py-4 text-sm font-bold transition ${
                  isFollowing(currentUser.id, selectedAuthor.id)
                    ? 'bg-white text-[#1b254b] hover:bg-blue-50'
                    : 'bg-blue-500 text-white hover:bg-blue-400'
                }`}
              >
                {isFollowing(currentUser.id, selectedAuthor.id) ? 'Đang theo dõi' : 'Theo dõi người đăng'}
              </button>
            ) : null}
          </div>
        </div>
      )}

      {/* CHATBOT */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end">
        {chatbotOpen && (
          <div className="w-80 h-[480px] bg-white rounded-[32px] shadow-2xl border border-gray-100 flex flex-col mb-4 overflow-hidden animate-slideIn">
            <div className="p-5 bg-blue-600 text-white flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <i className="fas fa-robot text-sm"></i>
                </div>
                <div>
                  <p className="text-sm font-bold leading-none">EduDoc AI</p>
                  <p className="text-[10px] text-blue-100 mt-1">Đang trực tuyến</p>
                </div>
              </div>
              <button onClick={() => setChatbotOpen(false)} className="text-white/80 hover:text-white">
                <i className="fas fa-times"></i>
              </button>
            </div>

            <div className="flex-1 p-5 overflow-y-auto custom-scroll space-y-4 bg-gray-50/50">
              <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 text-xs shadow-sm max-w-[85%]">
                Chào bạn! Mình có thể giúp gì cho việc học tập của bạn hôm nay?
              </div>
            </div>

            <div className="p-4 bg-white border-t border-gray-100 flex gap-2">
              <input
                type="text"
                placeholder="Hỏi EduDoc AI..."
                className="flex-1 bg-gray-100 border-none px-4 py-2 rounded-xl text-xs outline-none focus:ring-1 focus:ring-blue-600 transition"
              />
              <button className="w-9 h-9 bg-blue-600 text-white rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                <i className="fas fa-paper-plane text-xs"></i>
              </button>
            </div>
          </div>
        )}

        <button
          onClick={() => setChatbotOpen(!chatbotOpen)}
          className="w-14 h-14 bg-blue-600 text-white rounded-2xl shadow-xl shadow-blue-200 flex items-center justify-center hover:scale-110 active:scale-95 transition-all"
        >
          <i className="fas fa-comment-dots text-2xl"></i>
        </button>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
        
        body { 
          font-family: 'Plus Jakarta Sans', sans-serif; 
          background-color: #f4f7fe; 
          color: #1b254b; 
        }

        .sidebar { 
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1); 
          white-space: nowrap; 
        }

        .sidebar:hover { 
          box-shadow: 20px 0 40px rgba(0,0,0,0.03); 
        }

        .nav-label { 
          transition: opacity 0.3s ease; 
        }

        .sidebar:hover .nav-label { 
          opacity: 1; 
        }

        .glass-card { 
          position: relative; 
          overflow: hidden; 
        }

        .glass-card:hover { 
          transform: translateY(-8px); 
        }

        .custom-scroll::-webkit-scrollbar { 
          width: 6px; 
        }

        .custom-scroll::-webkit-scrollbar-thumb { 
          background: #e2e8f0; 
          border-radius: 10px; 
        }

        @keyframes slideIn { 
          from { 
            opacity: 0; 
            transform: translateX(20px); 
          } 
          to { 
            opacity: 1; 
            transform: translateX(0); 
          } 
        }

        .animate-slideIn {
          animation: slideIn 0.3s ease;
        }

        .cubic-bezier {
          transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
        }
      `}</style>
    </div>
  );
};

export default TestHome;
