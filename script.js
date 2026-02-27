// ==============================
// State
// ==============================
let count = 0;
let usersLoaded = false;

// ==============================
// DOM Elements
// ==============================
const counterDisplay = document.getElementById("counter-value");
const userGrid = document.getElementById("user-grid");
const themeToggle = document.getElementById("theme-toggle");
const loadUsersBtn = document.getElementById("load-users");

const incrementBtn = document.getElementById("increment");
const decrementBtn = document.getElementById("decrement");
const resetBtn = document.getElementById("reset");

// ==============================
// Counter Logic
// ==============================
const updateCounter = () => {
  counterDisplay.textContent = count;

  counterDisplay.style.transform = "scale(1.1)";
  setTimeout(() => counterDisplay.style.transform = "scale(1)", 150);
};

incrementBtn.addEventListener("click", () => {
  count++;
  updateCounter();
});

decrementBtn.addEventListener("click", () => {
  if (count > 0) count--;
  updateCounter();
});

resetBtn.addEventListener("click", () => {
  count = 0;
  updateCounter();
});

// ==============================
// Theme Toggle
// ==============================
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️" : "⚙️";
});

// ==============================
// Load Users
// ==============================
loadUsersBtn.addEventListener("click", async () => {
  if (usersLoaded) return;

  userGrid.innerHTML = `<p class="loading">Loading users...</p>`;

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) throw new Error("Network response was not ok");

    const users = await response.json();
    userGrid.innerHTML = "";

    users.forEach(({ name, email, phone, company }) => {
      const card = document.createElement("div");
      card.className = "user-card";

      card.innerHTML = `
        <h4>${name}</h4>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Company:</strong> ${company.name}</p>
      `;

      userGrid.appendChild(card);
    });

    usersLoaded = true;

  } catch (error) {
    userGrid.innerHTML = `<p class="error">Failed to load users.</p>`;
    console.error("Error:", error);
  }
});
