import { useNavigate } from "react-router-dom";
import {
  FaArrowUpRightFromSquare,
  FaCode,
  FaDownload,
  FaEye,
  FaFilePdf,
  FaStar,
  FaUser,
} from "react-icons/fa6";

function DocumentCard({ doc }) {
  const navigate = useNavigate();
  const FileIcon = doc.type === "pdf" ? FaFilePdf : FaCode;

  return (
    <div className="group rounded-[2.5rem] border bg-white p-7 shadow transition hover:shadow-xl">
      <div className="relative mb-6 flex h-52 items-center justify-center rounded-3xl bg-slate-50">
        <FileIcon className={`text-6xl ${doc.type === "pdf" ? "text-red-500" : "text-indigo-500"}`} />

        <span className="absolute top-4 right-4 rounded-full bg-white px-3 py-1 text-xs font-bold">
          {doc.level}
        </span>
      </div>

      <h4
        className="cursor-pointer text-xl font-bold"
        onClick={() => navigate(`/document/${doc.id}`)}
      >
        {doc.title}
      </h4>

      <p className="mt-2 flex items-center gap-2 text-sm text-gray-400">
        <FaUser className="text-blue-500" />
        {doc.author} · {doc.time}
      </p>

      <div className="mt-5 flex justify-between">
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <FaEye className="text-blue-500" />
            {doc.views}
          </span>
          <span className="inline-flex items-center gap-1">
            <FaStar className="text-amber-500" />
            {doc.rating || "4.8"}
          </span>
        </div>

        <button className="inline-flex items-center gap-2 rounded bg-blue-600 px-3 py-2 text-white">
          <FaDownload />
          Xem file
          <FaArrowUpRightFromSquare className="text-xs" />
        </button>
      </div>
    </div>
  );
}

export default DocumentCard;
