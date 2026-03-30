import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  FaCommentDots,
  FaPaperPlane,
  FaRobot,
  FaWandMagicSparkles,
  FaXmark,
} from "react-icons/fa6";
import { getCurrentUser } from "../services/authService";
import { getDocuments } from "../services/documentService";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

function createLocalAssistantReply(prompt, documents) {
  const normalizedPrompt = prompt.trim().toLowerCase();

  // FAQ Response Object
  const faqResponses = {
    // Đăng nhập & Tài khoản
    "đăng nhập|login|account|tài khoản": () =>
      "📝 **Hướng dẫn Đăng nhập**\n\n1. Nhấn nút Đăng nhập ở góc trên cùng\n2. Dùng tài khoản demo: `demo@edushare.vn` / `123456`\n3. Hoặc đăng ký tài khoản mới với email của bạn\n\nSau đăng nhập, bạn có thể:\n- Theo dõi người khác\n- Đăng tải tài liệu riêng\n- Bình luận trên tài liệu",
    
    // Đăng tải tài liệu
    "đăng tải|upload|share|chia sẻ": () =>
      "📤 **Cách Đăng tải Tài liệu**\n\n1. Đảm bảo bạn đã đăng nhập\n2. Nhấn nút 📄 **Đăng tải** (góc dưới phải)\n3. Chọn file PDF, Word, Excel...\n4. Nhập thông tin:\n   - Tên tài liệu\n   - Mô tả/tóm tắt\n   - Chọn môn học, cấp độ\n5. Nhấn **Công bố** để chia sẻ",
    
    // Bình luận & Tương tác
    "bình luận|comment|trả lời|reply|hỏi": () =>
      "💬 **Cách Bình luận & Trả lời**\n\n1. Vào trang chi tiết tài liệu\n2. Cuộn xuống phần **Bình luận**\n3. Nhập ý kiến hoặc câu hỏi\n4. Nhấn **Gửi** để chia sẻ\n5. Tác giả hoặc người khác có thể trả lời\n\n💡 Mẹo: Hỏi rõ ràng để nhận được câu trả lời tốt hơn!",
    
    // Theo dõi & Thông báo
    "theo dõi|follow|notification|thông báo": () =>
      "🔔 **Theo dõi Người khác & Nhận Thông báo**\n\n1. Xem **Thông tin tác giả** trên tài liệu\n2. Nhấn nút **Theo dõi** (Follow)\n3. Bạn sẽ nhận thông báo khi:\n   - Người đó đăng tài liệu mới\n   - Bình luận trên tài liệu của bạn\n   - Người mà bạn theo dõi có hoạt động\n\n📱 Kiểm tra **Chuông thông báo** (🔔) ở trên cùng",
    
    // Tìm kiếm tài liệu
    "tìm|search|tìm kiếm": () => {
      const matchedDocs = documents.filter((doc) => {
        const haystack = [doc.title, doc.category, doc.school, doc.summary].join(" ").toLowerCase();
        return normalizedPrompt.split(/\s+/).some((word) => word.length > 2 && haystack.includes(word));
      });

      if (matchedDocs.length > 0) {
        return `📚 **Tài liệu tìm thấy (${matchedDocs.length}):**\n\n${matchedDocs
          .slice(0, 5)
          .map((doc, idx) => `${idx + 1}. **${doc.title}**\n   🏫 ${doc.school}\n   📂 ${doc.category}\n   ⭐ ${doc.rating} (${doc.ratingCount} đánh giá)`)
          .join("\n\n")}`;
      }
      return "❌ Không tìm thấy tài liệu phù hợp. Hãy thử từ khóa khác hoặc xem danh sách tất cả tài liệu ở thư viện.";
    },

    // Phân loại môn học
    "môn học|subject|lập trình|toán|tiếng anh|lịch sử": () => {
      const categories = [...new Set(documents.map((doc) => doc.category).filter(Boolean))];
      return `📚 **Các môn học có sẵn:**\n\n${categories.map((cat) => `• ${cat}`).join("\n")}\n\nBạn có thể tìm kiếm theo tên môn học hoặc xem Thư viện để lọc theo danh mục.`;
    },

    // Trường học
    "trường|school|đại học|thpt": () => {
      const schools = [...new Set(documents.map((doc) => doc.school).filter(Boolean))];
      return `🏫 **Các trường có tài liệu:**\n\n${schools.map((s) => `• ${s}`).join("\n")}\n\nNhấn vào **Thư viện** để lọc theo trường học bạn cần.`;
    },

    // Xem tài liệu
    "xem|view|document|tài liệu": () =>
      "👁️ **Cách Xem Tài liệu**\n\n1. Tìm tài liệu mong muốn\n2. Nhấn **Xem tài liệu** hoặc tên tài liệu\n3. Xem nội dung chi tiết\n4. 📥 Tải về để lưu trên máy\n5. 💬 Bình luận hoặc đặt câu hỏi\n\n💡 Đã xem lần 1? Nó sẽ lưu trong **Thư viện > Đã tải**",

    // Thao tác chung
    "cách sử dụng|help|hướng dẫn|làm sao": () =>
      "🎯 **Mình có thể giúp bạn với:**\n\n1️⃣ **Tìm tài liệu** - Hỏi tên, môn học, hoặc chủ đề\n2️⃣ **Hướng dẫn sử dụng** - Hỏi cách đăng nhập, đăng tải, bình luận\n3️⃣ **Thông tin tài liệu** - Hỏi về các tài liệu có sẵn\n4️⃣ **Theo dõi người khác** - Hỏi cách nhận thông báo\n\n💬 Hỏi bất cứ điều gì! Nếu mình không biết, mình sẽ nói thẳng 😊",
  };

  // Kiểm tra từng pattern
  for (const [pattern, reply] of Object.entries(faqResponses)) {
    if (pattern.split("|").some((p) => normalizedPrompt.includes(p))) {
      return reply();
    }
  }

  // Fallback: Tìm tài liệu nếu không trùng FAQ
  const matchedDocs = documents.filter((doc) => {
    const haystack = [doc.title, doc.category, doc.school, doc.summary].join(" ").toLowerCase();
    return normalizedPrompt.split(/\s+/).some((word) => word.length > 2 && haystack.includes(word));
  });

  if (matchedDocs.length > 0) {
    return `📚 **Tài liệu phù hợp:**\n\n${matchedDocs
      .slice(0, 4)
      .map((doc, idx) => `${idx + 1}. **${doc.title}** ⭐ ${doc.rating}\n   📂 ${doc.category} • 🏫 ${doc.school}`)
      .join("\n\n")}`;
  }

  return "🤔 Mình chưa hiểu hết, nhưng bạn có thể:\n\n• Tìm kiếm tài liệu bằng từ khóa\n• Hỏi về cách sử dụng ứng dụng\n• Xem **Thư viện** để khám phá tài liệu\n• Hoặc hỏi mình tiếp 😊";
}

export default function ChatbotWidget() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [mode, setMode] = useState("gemini");
  const currentUser = useMemo(() => getCurrentUser(), [location.pathname, isOpen]);
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content: currentUser
        ? `Xin chào ${currentUser.name}, mình có thể hỗ trợ tìm tài liệu, gợi ý nội dung học và hướng dẫn thao tác trong EduShare.`
        : "Xin chào, mình là chatbot AI của EduShare. Bạn có thể hỏi về tài liệu, đăng tải file hoặc bình luận.",
    },
  ]);

  const contextDocuments = useMemo(
    () => getDocuments(),
    [location.pathname, isOpen],
  );

  const sendMessage = async () => {
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;

    const nextMessages = [...messages, { id: Date.now(), role: "user", content: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/api/chatbot`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: trimmed,
          history: nextMessages.slice(-6).map((message) => ({
            role: message.role,
            content: message.content,
          })),
          context: contextDocuments.map((doc) => ({
            title: doc.title,
            school: doc.school,
            category: doc.category,
            summary: doc.summary,
          })),
        }),
      });

      const data = await response.json();
      const reply = data?.reply || data?.message || "Mình chưa nhận được phản hồi từ Gemini.";
      setMode("gemini");

      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: "assistant", content: reply },
      ]);
    } catch {
      setMode("local");
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: createLocalAssistantReply(trimmed, contextDocuments),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-40 right-4 z-[90] md:bottom-20 md:right-8">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="chatbot-bounce adaptive-icon-button flex h-20 w-20 items-center justify-center rounded-full bg-[linear-gradient(135deg,#111827,#f97316)] text-white shadow-[0_24px_60px_rgba(249,115,22,0.28)] transition hover:scale-110 text-xl font-bold"
          aria-label="Mở chatbot EduShare"
        >
          {isOpen ? <FaXmark className="text-2xl" /> : <FaRobot className="text-2xl" />}
        </button>
      </div>

      {isOpen ? (
        <div className="fixed bottom-40 left-3 right-3 z-[90] w-auto overflow-hidden rounded-[32px] border border-black/5 bg-white/95 text-slate-900 shadow-[0_40px_100px_rgba(15,23,42,0.18)] backdrop-blur-xl md:bottom-28 md:left-auto md:right-8 md:w-[420px]">
          <div className="border-b border-slate-200 bg-[radial-gradient(circle_at_top_right,rgba(249,115,22,0.22),transparent_34%),linear-gradient(180deg,#ffffff,#f8fafc)] px-5 py-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-orange-500">
                  <FaCommentDots className="text-[14px]" />
                  {mode === "gemini" ? "Gemini Assistant" : "Local Assistant"}
                </p>
                <h3 className="mt-2 text-3xl font-bold text-[#1b254b] tracking-tight leading-tight">Chatbot EduShare</h3>
                <p className="mt-2 text-sm leading-6 text-gray-400 font-medium">
                  {mode === "gemini"
                    ? "Trả lời bằng Gemini, ưu tiên hỗ trợ tài liệu và thao tác trong hệ thống."
                    : "Backend Gemini chưa sẵn sàng, chatbot đang trả lời bằng dữ liệu tài liệu cục bộ."}
                </p>
              </div>
              <div className="rounded-full bg-orange-50 px-3 py-2 text-xs font-black text-orange-500 tracking-widest">
                {mode === "gemini" ? "AI Live" : "Offline Mode"}
              </div>
            </div>
          </div>

          <div className="max-h-[48vh] space-y-3 overflow-y-auto bg-[linear-gradient(180deg,rgba(255,255,255,0.92),rgba(248,250,252,0.96))] p-4 md:max-h-[420px]">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`rounded-[24px] px-4 py-3 text-sm leading-6 whitespace-pre-line ${
                  message.role === "assistant"
                    ? "mr-10 border border-orange-100 bg-white text-slate-700 shadow-sm"
                    : "ml-10 bg-orange-500 text-white font-semibold"
                }`}
              >
                {message.content}
              </div>
            ))}

            {isLoading ? (
              <div className="mr-10 rounded-[24px] border border-orange-100 bg-white px-4 py-3 text-sm text-slate-500 shadow-sm">
                <span className="inline-flex items-center gap-2">
                  <FaWandMagicSparkles className="text-orange-500 text-[14px]" />
                  Gemini đang soạn câu trả lời...
                </span>
              </div>
            ) : null}
          </div>

          <div className="border-t border-slate-200 bg-white/80 p-4">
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
                placeholder="Nhập câu hỏi cho Gemini..."
                className="adaptive-input flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-[15px] text-slate-700 outline-none placeholder:text-slate-400 focus:border-orange-300 font-medium"
              />
              <button
                type="button"
                onClick={sendMessage}
                disabled={isLoading}
                className="adaptive-icon-button flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-500 text-white text-[18px] font-bold transition hover:bg-orange-400 disabled:cursor-not-allowed disabled:bg-orange-300 uppercase"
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
