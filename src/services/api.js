const docs = [
  {
    title: "Cấu trúc dữ liệu",
    type: "pdf",
    views: "2.4k",
    downloads: "856",
  },
  {
    title: "Machine Learning",
    type: "code",
    views: "1.8k",
    downloads: "432",
  },
];

const list = document.getElementById("docList");
const searchInput = document.getElementById("searchInput");

function render(data) {
  list.innerHTML = "";

  data.forEach(doc => {
    list.innerHTML += `
      <div class="card">
        <div class="icon">
          <i class="fas ${doc.type === "pdf" ? "fa-file-pdf" : "fa-file-code"}"></i>
        </div>
        <h4>${doc.title}</h4>
        <p>👁 ${doc.views} | ⬇ ${doc.downloads}</p>
        <button class="download"><i class="fas fa-download"></i></button>
      </div>
    `;
  });
}

render(docs);

/* SEARCH */
searchInput.addEventListener("input", () => {
  const value = searchInput.value.toLowerCase();
  const filtered = docs.filter(d => d.title.toLowerCase().includes(value));
  render(filtered);
});

/* FILTER TOGGLE */
function toggleFilter() {
  const body = document.getElementById("filterBody");
  const arrow = document.getElementById("arrow");

  body.style.display = body.style.display === "none" ? "block" : "none";
  arrow.classList.toggle("fa-rotate-180");
}

/* USER MENU */
function toggleUserMenu() {
  const menu = document.getElementById("userMenu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}