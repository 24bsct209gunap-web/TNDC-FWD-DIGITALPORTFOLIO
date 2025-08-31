// Dynamically add projects
const projects = [
  { title: "Portfolio Website", description: "A responsive website built with HTML, CSS, JS." },
  { title: "Todo App", description: "A simple todo list using JavaScript." }
];
const projectList = document.getElementById("project-list");
projects.forEach(project => {
  const div = document.createElement("div");
  div.innerHTML = `<h3>${project.title}</h3><p>${project.description}</p>`;
  projectList.appendChild(div);
});

// Handle contact form submission
document.getElementById("contactForm").onsubmit = function(e) {
  e.preventDefault();
  document.getElementById("response").textContent = "Thank you for reaching out!";
  this.reset();
};
