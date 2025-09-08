const keywords = {
  html: [
    { word: "<html>", desc: "Root element of an HTML document", example: "<html> ... </html>" },
    { word: "<head>", desc: "Metadata container (title, links, meta)", example: "<head><title>My Page</title></head>" },
    { word: "<body>", desc: "Main content of the page", example: "<body><h1>Hello</h1></body>" },
    { word: "<a>", desc: "Creates a hyperlink", example: '<a href="https://example.com">Click Me</a>' },
    { word: "<img>", desc: "Embeds an image", example: '<img src="flower.jpg" alt="Flower">' },
    { word: "<form>", desc: "Creates a form for input", example: "<form><input type='text'></form>" },
    { word: "<video>", desc: "Embeds a video", example: "<video controls src='movie.mp4'></video>" }
  ],
  css: [
    { word: "color", desc: "Sets text color", example: "p { color: blue; }" },
    { word: "background", desc: "Sets background color/image", example: "body { background: pink; }" },
    { word: "margin", desc: "Spacing outside an element", example: "div { margin: 10px; }" },
    { word: "padding", desc: "Spacing inside an element", example: "div { padding: 15px; }" },
    { word: "display", desc: "Defines layout behavior", example: "div { display: flex; }" },
    { word: "grid", desc: "2D layout system for elements", example: "main { display: grid; grid-template-columns: 1fr 1fr; }" }
  ],
  js: [
    { word: "let", desc: "Declares a block-scoped variable", example: "let age = 25;" },
    { word: "const", desc: "Declares a constant variable", example: "const pi = 3.14;" },
    { word: "function", desc: "Defines a reusable function", example: "function greet(){ alert('Hello!'); }" },
    { word: "if / else", desc: "Conditional statements", example: "if(age > 18){ console.log('Adult'); } else { console.log('Minor'); }" },
    { word: "for", desc: "Loop over a block of code", example: "for(let i=0;i<5;i++){ console.log(i); }" },
    { word: "document.getElementById", desc: "Access an element by ID", example: "document.getElementById('demo').innerText='Hello';" }
  ],
  concepts: [
    { word: "Responsive Design", desc: "Adapts layout to all screens", example: "Use CSS media queries" },
    { word: "Semantic HTML", desc: "Meaningful tags improve SEO", example: "<header>, <main>, <footer>" },
    { word: "Accessibility", desc: "Ensures web is usable by all", example: 'Add alt="text" in images' },
    { word: "SEO", desc: "Optimizes site for search engines", example: "Use <meta name='description'>" }
  ]
};

// DOM Elements
const container = document.getElementById("keywordsContainer");
const tabs = document.querySelectorAll(".tab");
const searchBox = document.getElementById("searchBox");
const themeToggle = document.getElementById("themeToggle");
const tipText = document.getElementById("tipText");

let currentCategory = "html";

// Render cards
function renderCards(category, search = "") {
  container.innerHTML = "";
  keywords[category]
    .filter(item => 
      item.word.toLowerCase().includes(search.toLowerCase()) ||
      item.desc.toLowerCase().includes(search.toLowerCase())
    )
    .forEach(item => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <strong>${item.word}</strong>
        <p>${item.desc}</p>
        <code>${item.example}</code>
      `;
      card.addEventListener("click", () => {
        card.classList.toggle("active"); // expand/collapse example
      });
      container.appendChild(card);
    });
}

// Tabs
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentCategory = tab.dataset.category;
    renderCards(currentCategory, searchBox.value);
  });
});

// Search
searchBox.addEventListener("input", e => {
  renderCards(currentCategory, e.target.value);
});

// Theme Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeToggle.textContent = 
    document.body.classList.contains("dark") ? "☀️ Light Mode" : "🌙 Dark Mode";
});

// Tips
const tips = [
  "HTML5 introduced <article>, <section>, <nav> tags for semantic structure.",
  "Use alt text in images for accessibility and SEO.",
  "CSS Flexbox makes responsive layouts easier.",
  "Use const for values that never change.",
  "Always test your site on mobile devices."
];
tipText.textContent = tips[Math.floor(Math.random() * tips.length)];

// Initial render
renderCards(currentCategory);
