// const toggleBtn = document.getElementById("themeToggle");
// const body = document.body;

// // Load saved theme
// const savedTheme = localStorage.getItem("theme");

// if (savedTheme) {
//   body.className = savedTheme;
//   toggleBtn.textContent = savedTheme === "dark" ? "🌙" : "☀️";
// } else {
//   body.classList.add("dark");
// }

// // Toggle theme
// toggleBtn.addEventListener("click", () => {
//   if (body.classList.contains("dark")) {
//     body.classList.replace("dark", "light");
//     localStorage.setItem("theme", "light");
//     toggleBtn.textContent = "☀️";
//   } else {
//     body.classList.replace("light", "dark");
//     localStorage.setItem("theme", "dark");
//     toggleBtn.textContent = "🌙";
//   }
// });

/* Typed Text */
const roles = [
  "Python Developer",
  "Data Scientist",
  "Flask Backend Engineer",
  "Machine Learning Enthusiast"
];

let i = 0, j = 0;
let current = "", isDeleting = false;
const typed = document.querySelector(".typed-text");

function typeEffect(){
  if(i < roles.length){
    if(!isDeleting && j <= roles[i].length){
      current = roles[i].substring(0, j++);
    } 
    if(isDeleting && j >= 0){
      current = roles[i].substring(0, j--);
    }

    typed.textContent = current;

    if(j === roles[i].length){
      isDeleting = true;
      setTimeout(typeEffect, 1200);
      return;
    }

    if(isDeleting && j === 0){
      isDeleting = false;
      i++;
    }
  } else {
    i = 0;
  }
  setTimeout(typeEffect, isDeleting ? 60 : 120);
}

typeEffect();

/* Modal */
function openModal(project){
  const modal = document.getElementById("modal");
  const body = document.getElementById("modal-body");

  const projects = {
    bookstore: `
      <h2>Bookstore Management</h2>
      <p>Flask + database CRUD app.</p>
      <a href="https://github.com/VirajThakur03/Bookstore-Management-" target="_blank">View on GitHub</a>
    `,
    currencyConverter: `
      <h2>Currency Converter</h2>
      <p>HTML + JS real-time currency conversion tool.</p>
      <a href="https://github.com/VirajThakur03/Currency-Converter-" target="_blank">View on GitHub</a>
    `,
    speechEmotion: `
      <h2>Speech Emotion Recognition</h2>
      <p>A JavaScript project to classify emotion from speech.</p>
      <a href="https://github.com/VirajThakur03/Speech-Emotion-Recognition-" target="_blank">View on GitHub</a>
    `,
    aimTrainer: `
      <h2>Aim Trainer</h2>
      <p>Python-based aim training game.</p>
      <a href="https://github.com/VirajThakur03/Aim-Trainer" target="_blank">View on GitHub</a>
    `,
    passwordNLP: `
      <h2>Password Strength Predictor (NLP)</h2>
      <p>Notebook project predicting strength based on NLP.</p>
      <a href="https://github.github.com/VirajThakur03/Predict-Password-strength-using-NLP" target="_blank">View on GitHub</a>
    `
  };

  body.innerHTML = projects[project] || "<p>Project details not found.</p>";
  modal.classList.remove("hidden");
}

function closeModal(){
  document.getElementById("modal").classList.add("hidden");
}
