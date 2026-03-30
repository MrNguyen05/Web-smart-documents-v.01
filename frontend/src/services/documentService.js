const STORAGE_KEY = "edushare-documents";
const DOCUMENTS_UPDATED_EVENT = "edushare-documents-updated";
const SESSION_KEY = "edushare-session";
const NOTIFICATIONS_KEY = "edushare-notifications";
const DOWNLOADED_IDS_KEY = "edushare-downloaded-ids";
const UPLOADED_IDS_KEY = "edushare-uploaded-ids";

const seedDocuments = [
  {
    id: 1,
    title: "Cấu trúc dữ liệu & Giải thuật",
    type: "pdf",
    level: "Đại học",
    school: "Đại học Bách Khoa",
    views: "2.4k",
    downloads: "856",
    rating: "4.8",
    ratingCount: 128,
    author: "Khoa CNTT",
    authorId: 2,
    time: "2 giờ trước",
    category: "Thuật toán",
    subject: "Cấu trúc dữ liệu",
    collection: "downloaded",
    fileName: "cau-truc-du-lieu.pdf",
    summary:
      "Bộ tài liệu nhập môn về cấu trúc dữ liệu cơ bản, giải thuật tìm kiếm, sắp xếp và phân tích độ phức tạp.",
    content: [
      "Chương 1 giới thiệu mảng, danh sách liên kết, stack và queue cùng ưu nhược điểm của từng cấu trúc.",
      "Chương 2 trình bày các thuật toán sắp xếp phổ biến như bubble sort, merge sort, quick sort và cách đánh giá Big-O.",
      "Chương 3 đi vào cây, đồ thị, BFS, DFS và các bài toán ứng dụng thường gặp trong kiểm tra giữa kỳ.",
    ],
    comments: [
      {
        id: 101,
        author: "Minh Anh",
        time: "10 phút trước",
        content: "Phần giải thích về DFS rất dễ hiểu, mình ôn thi nhanh hơn hẳn.",
        replies: [
          {
            id: 1011,
            author: "Khoa CNTT",
            time: "Vừa xong",
            content: "Cảm ơn bạn, mình sẽ cập nhật thêm bài tập luyện tập ở bản tiếp theo.",
          },
        ],
      },
      {
        id: 102,
        author: "Quang Huy",
        time: "1 giờ trước",
        content: "Nếu thêm vài bài tập cuối chương nữa thì quá ổn luôn.",
        replies: [],
      },
    ],
  },
  {
    id: 2,
    title: "Machine Learning & Neural Networks",
    type: "docx",
    level: "Cao học",
    school: "Đại học Công nghệ",
    views: "1.8k",
    downloads: "432",
    rating: "4.7",
    ratingCount: 92,
    author: "Sang Dev",
    authorId: 3,
    time: "1 ngày trước",
    category: "AI",
    subject: "Machine Learning",
    collection: "downloaded",
    fileName: "machine-learning-notes.docx",
    summary:
      "Tài liệu tổng quan về supervised learning, neural network cơ bản và pipeline huấn luyện model.",
    content: [
      "Phần mở đầu tóm tắt các nhóm bài toán regression, classification và clustering với ví dụ thực tế.",
      "Phần giữa đi vào perceptron, backpropagation, activation functions và quy trình train-validation-test.",
      "Phần cuối minh họa bằng một project phân loại ảnh nhỏ, kèm checklist để tránh overfitting.",
    ],
    comments: [
      {
        id: 201,
        author: "Thảo Vy",
        time: "30 phút trước",
        content: "Mình thích đoạn giải thích backpropagation, ngắn mà rõ.",
        replies: [],
      },
    ],
  },
  {
    id: 3,
    title: "Ngữ pháp tiếng Anh học thuật",
    type: "pdf",
    level: "THPT",
    school: "Trung học Phổ thông",
    views: "980",
    downloads: "210",
    rating: "4.6",
    ratingCount: 67,
    author: "Tổ Ngoại ngữ",
    authorId: 4,
    time: "3 ngày trước",
    category: "Ngoại ngữ",
    subject: "Tiếng Anh",
    collection: "downloaded",
    fileName: "ngu-phap-hoc-thuat.pdf",
    summary:
      "Tổng hợp các chuyên đề ngữ pháp thường gặp trong đề thi và bài viết học thuật cơ bản.",
    content: [
      "Tài liệu hệ thống lại thì hiện tại đơn, hiện tại hoàn thành, mệnh đề quan hệ và câu bị động.",
      "Mỗi chuyên đề đều có ví dụ song ngữ, lỗi sai thường gặp và bài luyện tập ngắn cuối phần.",
      "Phần cuối là bộ note nhanh để ôn tập trước khi kiểm tra trên lớp hoặc luyện thi.",
    ],
    comments: [
      {
        id: 301,
        author: "Lan Chi",
        time: "Hôm qua",
        content: "Bảng tóm tắt mệnh đề quan hệ rất dễ học thuộc.",
        replies: [],
      },
    ],
  },
  {
    id: 4,
    title: "Giải tích 1 - Chuỗi và Tích phân",
    type: "pdf",
    level: "Đại học",
    school: "Đại học Kinh tế Quốc dân",
    views: "1.2k",
    downloads: "154",
    rating: "4.9",
    ratingCount: 24,
    author: "Sinh viên Demo",
    authorId: 1,
    time: "20/05/2024",
    category: "Đại học",
    subject: "Giải tích 1",
    collection: "uploaded",
    fileName: "giai-tich-1.pdf",
    summary:
      "Tài liệu tổng hợp lý thuyết trọng tâm, bài tập mẫu và hướng dẫn giải chi tiết cho phần chuỗi và tích phân.",
    content: [
      "Phần 1 nhắc lại điều kiện hội tụ của chuỗi số và chuỗi hàm, kèm bảng công thức cốt lõi.",
      "Phần 2 tổng hợp các dạng tích phân hay gặp và mẹo chọn phương pháp giải nhanh.",
      "Phần 3 là bộ bài tập mẫu có lời giải ngắn gọn để ôn trước kỳ thi.",
    ],
    comments: [
      {
        id: 401,
        author: "Nguyễn Văn An",
        time: "1 giờ trước",
        content: "Tài liệu rất chi tiết, cảm ơn bạn đã chia sẻ!",
        replies: [],
      },
    ],
  },
];

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function readCurrentUser() {
  if (!canUseStorage()) return null;

  const raw = window.localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function getOwnerKey() {
  return String(readCurrentUser()?.id || "guest");
}

function getDefaultCollectionMap(key) {
  const collectionName = key === DOWNLOADED_IDS_KEY ? "downloaded" : "uploaded";
  const seedIds = seedDocuments
    .filter((doc) => doc.collection === collectionName)
    .map((doc) => doc.id);

  return {
    guest: seedIds,
  };
}

function readCollectionMap(key) {
  if (!canUseStorage()) return getDefaultCollectionMap(key);

  const raw = window.localStorage.getItem(key);
  if (!raw) {
    const defaults = getDefaultCollectionMap(key);
    window.localStorage.setItem(key, JSON.stringify(defaults));
    return defaults;
  }

  try {
    return JSON.parse(raw);
  } catch {
    const defaults = getDefaultCollectionMap(key);
    window.localStorage.setItem(key, JSON.stringify(defaults));
    return defaults;
  }
}

function writeCollectionMap(key, collections) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(key, JSON.stringify(collections));
  window.dispatchEvent(new CustomEvent(DOCUMENTS_UPDATED_EVENT));
}

function addDocumentIdToCollection(key, documentId) {
  const collections = readCollectionMap(key);
  const ownerKey = getOwnerKey();
  const currentIds = Array.isArray(collections[ownerKey]) ? collections[ownerKey] : [];

  if (!currentIds.includes(documentId)) {
    collections[ownerKey] = [documentId, ...currentIds];
    writeCollectionMap(key, collections);
  }
}

function removeDocumentIdFromCollections(key, documentId) {
  const collections = readCollectionMap(key);
  const updated = Object.fromEntries(
    Object.entries(collections).map(([ownerKey, ids]) => [
      ownerKey,
      Array.isArray(ids) ? ids.filter((id) => String(id) !== String(documentId)) : [],
    ]),
  );

  writeCollectionMap(key, updated);
}

function removeDocumentIdFromCurrentCollection(key, documentId) {
  const collections = readCollectionMap(key);
  const ownerKey = getOwnerKey();
  const currentIds = Array.isArray(collections[ownerKey]) ? collections[ownerKey] : [];

  collections[ownerKey] = currentIds.filter((id) => String(id) !== String(documentId));
  writeCollectionMap(key, collections);
}

function pushNotification(notification) {
  if (!canUseStorage()) return;

  const raw = window.localStorage.getItem(NOTIFICATIONS_KEY);
  const notifications = raw ? JSON.parse(raw) : [];

  notifications.unshift({
    id: Date.now(),
    read: false,
    ...notification,
  });

  window.localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications.slice(0, 50)));
  window.dispatchEvent(new CustomEvent("edushare-notifications-updated"));
}

function normalizeComment(comment) {
  return {
    ...comment,
    replies: Array.isArray(comment.replies) ? comment.replies : [],
  };
}

function normalizeDocument(doc) {
  return {
    rating: "4.8",
    ratingCount: 0,
    school: "Khác",
    collection: "downloaded",
    subject: doc.category || "Tổng hợp",
    fileName: `${doc.title || "tai-lieu"}.pdf`,
    ...doc,
    comments: Array.isArray(doc.comments) ? doc.comments.map(normalizeComment) : [],
  };
}

function parseCompactNumber(value) {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return 0;

  const normalized = value.trim().toLowerCase().replace(/,/g, ".");
  const numeric = Number.parseFloat(normalized);
  if (Number.isNaN(numeric)) return 0;
  if (normalized.endsWith("k")) return Math.round(numeric * 1000);
  if (normalized.endsWith("m")) return Math.round(numeric * 1000000);
  return Math.round(numeric);
}

function parseRatingValue(value) {
  if (typeof value === "number") return value;
  if (typeof value !== "string") return 0;

  const numeric = Number.parseFloat(value.replace(",", "."));
  return Number.isNaN(numeric) ? 0 : numeric;
}

function formatCompactNumber(value) {
  if (value >= 1000000) {
    return `${(value / 1000000).toFixed(value % 1000000 === 0 ? 0 : 1)}m`;
  }

  if (value >= 1000) {
    return `${(value / 1000).toFixed(value % 1000 === 0 ? 0 : 1)}k`;
  }

  return String(value);
}

function mergeWithSeedDocuments(documents) {
  const normalizedDocs = documents.map(normalizeDocument);
  const existingIds = new Set(normalizedDocs.map((doc) => String(doc.id)));
  const missingSeeds = seedDocuments
    .filter((doc) => !existingIds.has(String(doc.id)))
    .map(normalizeDocument);

  return [...normalizedDocs, ...missingSeeds];
}

function readDocuments() {
  if (!canUseStorage()) return seedDocuments.map(normalizeDocument);

  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const normalizedSeeds = seedDocuments.map(normalizeDocument);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedSeeds));
    return normalizedSeeds;
  }

  try {
    return mergeWithSeedDocuments(JSON.parse(raw));
  } catch {
    const normalizedSeeds = seedDocuments.map(normalizeDocument);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(normalizedSeeds));
    return normalizedSeeds;
  }
}

function writeDocuments(documents) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(documents.map(normalizeDocument)));
  window.dispatchEvent(new CustomEvent(DOCUMENTS_UPDATED_EVENT));
}

export function getDocuments() {
  return readDocuments();
}

export function getDocumentById(id) {
  return readDocuments().find((doc) => String(doc.id) === String(id));
}

export function addDocument(document) {
  const documents = readDocuments();
  const currentUser = readCurrentUser();
  const newDocument = normalizeDocument({
    id: Date.now(),
    title: document.title,
    type: document.type || "pdf",
    level: document.level || "Đại học",
    school: document.school || "Khác",
    subject: document.subject || document.category || document.school || "Tổng hợp",
    views: "0",
    downloads: "0",
    rating: "Mới",
    ratingCount: 0,
    author: document.author || currentUser?.name || "Bạn",
    authorId: document.authorId || currentUser?.id || null,
    time: new Date().toLocaleDateString("vi-VN"),
    category: document.category || document.school || "Khác",
    collection: "uploaded",
    fileName: document.fileName,
    summary: document.summary || document.description || "Tài liệu mới được đăng tải.",
    content:
      document.content && document.content.length > 0
        ? document.content
        : [
            document.description || "Tài liệu đang được cập nhật nội dung xem trước.",
            `Tên file: ${document.fileName}`,
          ],
    comments: [],
  });

  const updated = [newDocument, ...documents];
  writeDocuments(updated);
  addDocumentIdToCollection(UPLOADED_IDS_KEY, newDocument.id);
  return newDocument;
}

export function removeDocument(documentId) {
  const documents = readDocuments();
  const updated = documents.filter((doc) => String(doc.id) !== String(documentId));
  writeDocuments(updated);
  removeDocumentIdFromCollections(DOWNLOADED_IDS_KEY, documentId);
  removeDocumentIdFromCollections(UPLOADED_IDS_KEY, documentId);
}

export function addDocumentComment(documentId, content, author = "Bạn") {
  const documents = readDocuments();
  const currentUser = readCurrentUser();
  const updated = documents.map((doc) => {
    if (String(doc.id) !== String(documentId)) return doc;

    return {
      ...doc,
      comments: [
        ...doc.comments,
        {
          id: Date.now(),
          author,
          time: "Vừa xong",
          content,
          replies: [],
        },
      ],
    };
  });

  writeDocuments(updated);
  const nextDocument = updated.find((doc) => String(doc.id) === String(documentId));

  if (
    nextDocument?.authorId &&
    currentUser &&
    String(nextDocument.authorId) !== String(currentUser.id)
  ) {
    pushNotification({
      type: "comment",
      documentId: nextDocument.id,
      documentTitle: nextDocument.title,
      commentAuthorId: currentUser.id,
      commentAuthorName: currentUser.name,
      documentAuthorId: nextDocument.authorId,
      preview: content.slice(0, 80),
      timestamp: new Date().toISOString(),
    });
  }

  return nextDocument;
}

export function addDocumentReply(documentId, commentId, content, author = "Bạn") {
  const documents = readDocuments();
  const updated = documents.map((doc) => {
    if (String(doc.id) !== String(documentId)) return doc;

    return {
      ...doc,
      comments: doc.comments.map((comment) => {
        if (String(comment.id) !== String(commentId)) return comment;

        return {
          ...comment,
          replies: [
            ...comment.replies,
            {
              id: Date.now(),
              author,
              time: "Vừa xong",
              content,
            },
          ],
        };
      }),
    };
  });

  writeDocuments(updated);
  return updated.find((doc) => String(doc.id) === String(documentId));
}

function updateDocumentMetric(documentId, key, amount = 1) {
  const documents = readDocuments();
  let nextDocument = null;

  const updated = documents.map((doc) => {
    if (String(doc.id) !== String(documentId)) return doc;

    nextDocument = {
      ...doc,
      [key]: formatCompactNumber(parseCompactNumber(doc[key]) + amount),
    };

    return nextDocument;
  });

  writeDocuments(updated);
  return nextDocument;
}

export function incrementDocumentViews(documentId, amount = 1) {
  return updateDocumentMetric(documentId, "views", amount);
}

export function incrementDocumentDownloads(documentId, amount = 1) {
  return updateDocumentMetric(documentId, "downloads", amount);
}

export function markDocumentDownloaded(documentId) {
  addDocumentIdToCollection(DOWNLOADED_IDS_KEY, documentId);
}

export function removeDownloadedDocument(documentId) {
  removeDocumentIdFromCurrentCollection(DOWNLOADED_IDS_KEY, documentId);
}

export function removeUploadedDocument(documentId) {
  removeDocumentIdFromCurrentCollection(UPLOADED_IDS_KEY, documentId);
}

export function getDownloadedDocumentIds() {
  const collections = readCollectionMap(DOWNLOADED_IDS_KEY);
  const storedIds = collections[getOwnerKey()] || [];

  if (storedIds.length > 0) {
    return storedIds;
  }

  return readDocuments()
    .filter((doc) => doc.collection === "downloaded")
    .map((doc) => doc.id);
}

export function getUploadedDocumentIds() {
  const collections = readCollectionMap(UPLOADED_IDS_KEY);
  const storedIds = collections[getOwnerKey()] || [];
  const currentUser = readCurrentUser();

  if (currentUser) {
    const authoredIds = readDocuments()
      .filter((doc) => String(doc.authorId) === String(currentUser.id))
      .map((doc) => doc.id);

    return [...new Set([...storedIds, ...authoredIds])];
  }

  const guestUploadedIds = readDocuments()
    .filter((doc) => doc.collection === "uploaded")
    .map((doc) => doc.id);

  return [...new Set([...storedIds, ...guestUploadedIds])];
}

export function rateDocumentLocally(documentId, nextRating) {
  const ratingValue = Number(nextRating);
  if (!Number.isFinite(ratingValue) || ratingValue < 1 || ratingValue > 5) {
    return getDocumentById(documentId);
  }

  const documents = readDocuments();
  let updatedDocument = null;

  const updated = documents.map((doc) => {
    if (String(doc.id) !== String(documentId)) return doc;

    const currentAverage = parseRatingValue(doc.rating);
    const currentCount = Number(doc.ratingCount) || 0;
    const average =
      currentCount === 0
        ? ratingValue
        : (currentAverage * currentCount + ratingValue) / (currentCount + 1);

    updatedDocument = {
      ...doc,
      rating: average.toFixed(1),
      ratingCount: currentCount + 1,
    };

    return updatedDocument;
  });

  writeDocuments(updated);
  return updatedDocument || getDocumentById(documentId);
}

export function subscribeDocuments(callback) {
  if (typeof window === "undefined") return () => {};

  const handleCustomEvent = () => callback(getDocuments());
  const handleStorage = (event) => {
    if (event.key === STORAGE_KEY) {
      callback(getDocuments());
    }
  };

  window.addEventListener(DOCUMENTS_UPDATED_EVENT, handleCustomEvent);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener(DOCUMENTS_UPDATED_EVENT, handleCustomEvent);
    window.removeEventListener("storage", handleStorage);
  };
}
