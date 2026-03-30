import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaPaperPlane, FaRobot, FaXmark } from "react-icons/fa6";
import { getCurrentUser } from "../services/authService";
import { getDocuments } from "../services/documentService";

function createAssistantReply(prompt) {
  const normalizedPrompt = prompt.trim().toLowerCase();
  const documents = getDocuments();
  const matchedDocs = documents.filter((doc) => {
    const haystack = [doc.title, doc.category, doc.school, doc.summary].join(" ").toLowerCase();
    return normalizedPrompt.split(/\s+/).some((word) => word.length > 2 && haystack.includes(word));
  });

  if (normalizedPrompt.includes("đăng nhập") || normalizedPrompt.includes("login")) {
    return "Bạn có thể vào màn Đăng nhập để dùng tài khoản demo `demo@edushare.vn / 123456` hoặc tạo tài khoản mới. Sau khi đăng nhập, tên của bạn sẽ được dùng khi đăng tài liệu và bình luận.";
  }

  if (normalizedPrompt.includes("đăng tải") || normalizedPrompt.includes("upload")) {
    return "Để đăng tài liệu, vào màn Đăng tải rồi bấm nút `+` ở góc phải dưới. Bạn cần đăng nhập trước, sau đó có thể chọn file, nhập tên tài liệu, mô tả và phân loại.";
  }

  if (normalizedPrompt.includes("bình luận") || normalizedPrompt.includes("comment")) {
    return "Bạn có thể bình luận ngay trong trang chi tiết tài liệu. Nếu là tài liệu bạn đăng, toàn bộ comment sẽ được gom thêm ở màn Góp ý để bạn trả lời tập trung.";
  }

  if (matchedDocs.length > 0) {
    const topDocs = matchedDocs.slice(0, 2);
    return topDocs
      .map(
        (doc, index) =>
          `${index + 1}. ${doc.title} - ${doc.summary}`,
      )
      .join("\n");
  }

  if (normalizedPrompt.includes("gợi ý") || normalizedPrompt.includes("học")) {
    return "Mẹo nhanh: hãy chọn một tài liệu trong thư viện, đọc phần tóm tắt trước, rồi dùng ô bình luận để hỏi lại các phần bạn chưa rõ. Nếu bạn muốn, mình cũng có thể gợi ý tài liệu theo môn học như Toán, AI hoặc tiếng Anh.";
  }

  return "Mình đang là chatbot AI mô phỏng trong app local, nên hiện hỗ trợ tốt nhất cho việc hướng dẫn đăng nhập, đăng tải, bình luận và gợi ý tài liệu dựa trên dữ liệu đang có trong hệ thống.";
}

export default function ChatbotWidget() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const currentUser = useMemo(() => getCurrentUser(), [location.pathname, isOpen]);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content: currentUser
        ? `Xin chào ${currentUser.name}, mình có thể hỗ trợ bạn tìm tài liệu, đăng tải file hoặc giải thích cách dùng app.`
        : "Xin chào, mình là chatbot AI của EduShare. Bạn có thể hỏi về tài liệu, đăng tải file hoặc cách dùng hệ thống.",
    },
  ]);

  const sendMessage = () => {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMessage = { id: Date.now(), role: "user", content: trimmed };
    const assistantMessage = {
      id: Date.now() + 1,
      role: "assistant",
      content: createAssistantReply(trimmed),
    };

    setMessages((prev) => [...prev, userMessage, assistantMessage]);
    setInput("");
  };

  return (
    <>
      <div className="fixed bottom-8 right-8 z-[80]">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="chatbot-bounce flex h-16 w-16 items-center justify-center rounded-full bg-slate-900 text-white shadow-2xl transition hover:scale-110"
          aria-label="Mở chatbot EduShare"
        >
          {isOpen ? <FaXmark className="text-2xl" /> : <FaRobot className="text-2xl" />}
        </button>
      </div>

      {isOpen ? (
        <div className="fixed bottom-28 right-8 z-[80] w-[360px] overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-2xl">
          <div className="bg-slate-900 px-5 py-4 text-white">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-blue-300">AI Assistant</p>
            <h3 className="mt-1 text-xl font-black">Chatbot EduShare</h3>
            <p className="mt-1 text-sm text-slate-300">
              Hỏi về tài liệu, đăng tải, bình luận hoặc cách dùng hệ thống.
            </p>
          </div>

          <div className="max-h-[380px] space-y-3 overflow-y-auto bg-slate-50 p-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`rounded-2xl px-4 py-3 text-sm leading-6 ${
                  message.role === "assistant"
                    ? "bg-white text-slate-700"
                    : "ml-10 bg-blue-600 text-white"
                }`}
              >
                {message.content}
              </div>
            ))}
          </div>

          <div className="border-t border-slate-100 bg-white p-4">
            <div className="flex gap-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    sendMessage();
                  }
                }}
                placeholder="Nhập câu hỏi cho AI..."
                className="flex-1 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none focus:ring-2 focus:ring-blue-100"
              />
              <button
                type="button"
                onClick={sendMessage}
                className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white transition hover:bg-blue-700"
              >
                <FaPaperPlane />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
