// Theme Toggle
let themeBtn = document.getElementById("themeBtn");
themeBtn.onclick = function() {
  document.body.classList.toggle("dark");
  themeBtn.innerText = document.body.classList.contains("dark") 
    ? "Light Mode" : "Dark Mode";
};

// Greeting Interaction
let greetBtn = document.getElementById("greetBtn");
let msg = document.getElementById("message");

greetBtn.onclick = function() {
  let name = document.getElementById("nameInput").value;
  msg.innerText = "Hello, " + (name || "Guest") + "! 😊";
};
