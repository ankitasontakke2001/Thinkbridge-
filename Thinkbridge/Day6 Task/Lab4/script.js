// Keywords Data
const DATA = [
  // HTML
  {cat: "html", name: "doctype", desc: "Declares the document type and HTML version."},
  {cat: "html", name: "a", desc: "Defines a hyperlink."},
  {cat: "html", name: "img", desc: "Embeds an image into the document."},
  {cat: "html", name: "form", desc: "Container for input controls to submit data."},
  {cat: "html", name: "section", desc: "Defines a section in a document."},

  // CSS
  {cat: "css", name: "display", desc: "Defines how an element is displayed (block, flex, grid)."},
  {cat: "css", name: "position", desc: "Specifies positioning scheme (static, relative, absolute)."},
  {cat: "css", name: "flex", desc: "Flexbox layout system."},
  {cat: "css", name: "grid", desc: "Grid layout system."},
  {cat: "css", name: "transition", desc: "Creates smooth animations when properties change."},

  // JavaScript
  {cat: "js", name: "let", desc: "Declares block-scoped variables."},
  {cat: "js", name: "const", desc: "Declares block-scoped constants."},
  {cat: "js", name: "function", desc: "Defines reusable functions."},
  {cat: "js", name: "map", desc: "Creates a new array by applying a function."},
  {cat: "js", name: "filter", desc: "Creates a new array with elements that match a condition."}
];

// DOM Elements
const keywordsEl = document.getElementById("keywords");
const searchInput = document.getElementById("search");
const tabs = document.querySelectorAll(".tab");

// Render
function render() {
  const q = searchInput.value.toLowerCase();
  const activeTab = document.querySelector(".tab.active").dataset.cat;

  const filtered = DATA.filter(item => {
    if (activeTab !== "all" && item.cat !== activeTab) return false;
    return item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q);
  });

  keywordsEl.innerHTML = "";
  filtered.forEach(item => {
    const li = document.createElement("li");
    li.innerHTML = `
      <h3>${item.name}</h3>
      <p><strong>Category:</strong> ${item.cat.toUpperCase()}</p>
      <p>${item.desc}</p>
    `;
    keywordsEl.appendChild(li);
  });
}

// Events
searchInput.addEventListener("input", render);
tabs.forEach(btn => {
  btn.addEventListener("click", () => {
    tabs.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    render();
  });
});

// Initial render
render();
