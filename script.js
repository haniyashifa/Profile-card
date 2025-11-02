// 🌟 Select DOM Elements
const nameField = document.getElementById("name");
const hobbyField = document.getElementById("hobby").querySelector("span");
const viewCount = document.getElementById("views");
const updateNameBtn = document.getElementById("updateNameBtn");
const randomHobbyBtn = document.getElementById("randomHobbyBtn");
const viewBtn = document.getElementById("viewBtn");
const nameInput = document.getElementById("nameInput");
const profilePic = document.getElementById("profile-pic");

// 🌈 Array of hobbies
const hobbies = [
  "Designing with passion 🎨",
  "Exploring new technologies 💡",
  "Reading inspiring stories 📚",
  "Creative writing ✍️",
  "Coding with coffee ☕",
  "Traveling & photography 🌍",
  "Music and mindfulness 🎶"
];

// ✨ Update Name
updateNameBtn.addEventListener("click", () => {
  const newName = nameInput.value.trim();
  if (!newName) {
    alert("Please enter your name 🌸");
    return;
  }

  nameField.textContent = newName;
  nameInput.value = "";

  nameField.style.transition = "color 0.6s ease, transform 0.4s ease";
  nameField.style.color = "#ffcc70";
  nameField.style.transform = "scale(1.05)";
  setTimeout(() => {
    nameField.style.transform = "scale(1)";
  }, 400);
});

// 🎲 Random Hobby Selection
randomHobbyBtn.addEventListener("click", () => {
  const randomIndex = Math.floor(Math.random() * hobbies.length);
  hobbyField.style.opacity = 0;
  setTimeout(() => {
    hobbyField.textContent = hobbies[randomIndex];
    hobbyField.style.opacity = 1;
    hobbyField.style.transition = "opacity 0.6s ease";
  }, 250);
});

// 🔥 Persistent Profile Views Counter (Closure + LocalStorage)
const createCounter = () => {
  let count = parseInt(localStorage.getItem("profileViews")) || 0;

  const updateDisplay = () => {
    viewCount.textContent = `👁 Profile Views: ${count}`;
    viewCount.style.transition = "transform 0.3s ease, color 0.3s ease";
    viewCount.style.transform = "scale(1.1)";
    viewCount.style.color = "#ffd500";
    setTimeout(() => {
      viewCount.style.transform = "scale(1)";
      viewCount.style.color = "#e0f7fa";
    }, 300);
  };

  const increment = () => {
    count++;
    localStorage.setItem("profileViews", count);
    updateDisplay();
  };

  // Initial display when page loads
  updateDisplay();

  return { increment };
};

const counter = createCounter();

// 🪄 Auto-increment on page load
window.addEventListener("load", () => {
  counter.increment();
});

// 🖱 Manual increment button (still works)
viewBtn.addEventListener("click", () => counter.increment());

// 🖼 Interactive Profile Picture (random change + glow)
profilePic.addEventListener("click", () => {
  const randomNum = Math.floor(Math.random() * 100) + 1;
  profilePic.src = `https://picsum.photos/400?random=${randomNum}`;

  // Temporary glowing border effect
  profilePic.style.boxShadow = "0 0 15px #ffcc70";
  setTimeout(() => {
    profilePic.style.boxShadow = "none";
  }, 600);
});
