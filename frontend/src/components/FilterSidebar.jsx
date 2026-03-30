function FilterSidebar({ filters, setFilters }) {
  const toggle = (type, value) => {
    setFilters({
      ...filters,
      [type]: filters[type] === value ? "" : value,
    });
  };

  return (
    <div className="bg-white p-5 rounded-2xl shadow w-64">
      <h3 className="font-bold mb-3">Bộ lọc</h3>

      <p className="font-semibold">Cấp học</p>
      {["Đại học", "Cao học"].map((lvl) => (
        <div key={lvl}>
          <input
            type="checkbox"
            onChange={() => toggle("level", lvl)}
          />{" "}
          {lvl}
        </div>
      ))}

      <p className="mt-4 font-semibold">Loại file</p>
      {["pdf", "code"].map((t) => (
        <div key={t}>
          <input
            type="checkbox"
            onChange={() => toggle("type", t)}
          />{" "}
          {t}
        </div>
      ))}
    </div>
  );
}

export default FilterSidebar;