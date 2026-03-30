import {
  FaFileCode,
  FaFilePdf,
  FaFilter,
  FaGraduationCap,
  FaSliders,
} from "react-icons/fa6";

function FilterSidebar({ filters, setFilters }) {
  const toggle = (type, value) => {
    setFilters({
      ...filters,
      [type]: filters[type] === value ? "" : value,
    });
  };

  return (
    <div className="w-64 rounded-2xl bg-white p-5 shadow">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
          <FaSliders />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">Bộ lọc</h3>
          <p className="text-xs text-slate-400">Lọc nhanh tài liệu</p>
        </div>
      </div>

      <p className="mb-3 inline-flex items-center gap-2 font-semibold text-slate-700">
        <FaGraduationCap className="text-blue-600" />
        Cấp học
      </p>
      {["Đại học", "Cao học"].map((lvl) => (
        <label
          key={lvl}
          className="mb-2 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-slate-50"
        >
          <input type="checkbox" checked={filters.level === lvl} onChange={() => toggle("level", lvl)} />
          <span className="text-sm text-slate-600">{lvl}</span>
        </label>
      ))}

      <p className="mb-3 mt-4 inline-flex items-center gap-2 font-semibold text-slate-700">
        <FaFilter className="text-blue-600" />
        Loại file
      </p>
      {[
        { key: "pdf", label: "PDF", icon: FaFilePdf },
        { key: "code", label: "Code", icon: FaFileCode },
      ].map((item) => {
        const Icon = item.icon;
        return (
          <label
            key={item.key}
            className="mb-2 flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-slate-50"
          >
            <input
              type="checkbox"
              checked={filters.type === item.key}
              onChange={() => toggle("type", item.key)}
            />
            <Icon className={item.key === "pdf" ? "text-red-500" : "text-indigo-500"} />
            <span className="text-sm text-slate-600">{item.label}</span>
          </label>
        );
      })}
    </div>
  );
}

export default FilterSidebar;
