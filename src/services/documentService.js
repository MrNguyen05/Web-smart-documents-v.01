const STORAGE_KEY = "edushare-documents";
const DOCUMENTS_UPDATED_EVENT = "edushare-documents-updated";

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
    time: "2 giờ trước",
    category: "Thuật toán",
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
    time: "1 ngày trước",
    category: "AI",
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
    time: "3 ngày trước",
    category: "Ngoại ngữ",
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
    time: "20/05/2024",
    category: "Đại học",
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
  {
    id: 5,
    title: "Lập trình Java cơ bản",
    type: "pptx",
    level: "Đại học",
    school: "Đại học Quốc gia Hà Nội",
    views: "860",
    downloads: "190",
    rating: "4.5",
    ratingCount: 41,
    author: "CLB Lập trình",
    time: "2 ngày trước",
    category: "Lập trình",
    collection: "downloaded",
    fileName: "lap-trinh-java-co-ban.pptx",
    summary: "Slide nhập môn Java gồm cú pháp cơ bản, OOP và bài tập thực hành trên lớp.",
    content: [
      "Giới thiệu cú pháp Java, biến, kiểu dữ liệu và cấu trúc điều khiển.",
      "Các khái niệm OOP như class, object, inheritance và polymorphism.",
      "Một số bài tập thực hành để luyện code Java cơ bản.",
    ],
    comments: [],
  },
  {
    id: 6,
    title: "Phân tích dữ liệu với Excel",
    type: "xlsx",
    level: "Cao học",
    school: "Đại học Ngoại thương",
    views: "540",
    downloads: "121",
    rating: "4.4",
    ratingCount: 28,
    author: "Nhóm Data Lab",
    time: "4 ngày trước",
    category: "Phân tích dữ liệu",
    collection: "downloaded",
    fileName: "phan-tich-du-lieu-excel.xlsx",
    summary: "Workbook mẫu tổng hợp pivot table, dashboard và hàm Excel phục vụ báo cáo.",
    content: [
      "Bộ sheet ví dụ dùng hàm IF, SUMIFS, XLOOKUP và conditional formatting.",
      "Dashboard mẫu trực quan hóa doanh thu, chi phí và tăng trưởng theo thời gian.",
    ],
    comments: [],
  },
  {
    id: 7,
    title: "Tài liệu Luật thương mại quốc tế",
    type: "doc",
    level: "Đại học",
    school: "Học viện Tài chính",
    views: "430",
    downloads: "88",
    rating: "4.3",
    ratingCount: 19,
    author: "Bộ môn Luật",
    time: "5 ngày trước",
    category: "Luật",
    collection: "downloaded",
    fileName: "luat-thuong-mai-quoc-te.doc",
    summary: "Tài liệu nền tảng về hợp đồng thương mại quốc tế, Incoterms và giải quyết tranh chấp.",
    content: [
      "Khái niệm và nguyên tắc cơ bản trong luật thương mại quốc tế.",
      "Các điều khoản chính của hợp đồng ngoại thương và điều kiện giao hàng.",
    ],
    comments: [],
  },
  {
    id: 8,
    title: "Hóa hữu cơ chuyên đề phản ứng",
    type: "txt",
    level: "THPT",
    school: "Đại học Sư phạm Hà Nội",
    views: "310",
    downloads: "57",
    rating: "4.2",
    ratingCount: 12,
    author: "Nhóm Hóa học",
    time: "1 tuần trước",
    category: "Hóa học",
    collection: "downloaded",
    fileName: "hoa-huu-co-chuyen-de-phan-ung.txt",
    summary: "Tóm tắt nhanh các nhóm phản ứng hữu cơ thường gặp và mẹo ghi nhớ.",
    content: [
      "Tổng hợp phản ứng cộng, thế, tách và oxi hóa khử trong hóa hữu cơ.",
      "Các lưu ý dễ nhầm khi làm bài tập phản ứng hữu cơ tổng hợp.",
    ],
    comments: [],
  },
];

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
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
    fileName: `${doc.title || "tai-lieu"}.pdf`,
    type: "pdf",
    comments: [],
    ...doc,
    comments: Array.isArray(doc.comments) ? doc.comments.map(normalizeComment) : [],
  };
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
  const newDocument = normalizeDocument({
    id: Date.now(),
    title: document.title,
    type: document.type || "pdf",
    level: document.level || "Đại học",
    school: document.school || "Khác",
    views: "0",
    downloads: "0",
    rating: "Mới",
    ratingCount: 0,
    author: document.author || "Bạn",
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
  return newDocument;
}

export function addDocumentComment(documentId, content, author = "Bạn") {
  const documents = readDocuments();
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
  return updated.find((doc) => String(doc.id) === String(documentId));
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
