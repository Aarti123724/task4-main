// --- TO-DO APP ---
function addTask() {
  const taskInput = document.getElementById("taskInput");
  const taskList = document.getElementById("taskList");
  if (taskInput.value.trim()) {
    const li = document.createElement("li");
    li.textContent = taskInput.value;
    taskList.appendChild(li);
    saveTasks();
    taskInput.value = "";
  }
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => tasks.push(li.textContent));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  const taskList = document.getElementById("taskList");
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task;
    taskList.appendChild(li);
  });
}
loadTasks();

// --- PRODUCT LISTING ---
const products = [
  { name: "Mackup Kit", category: "Beauty", price: 999, rating: 4.5, img: "product.jpg" },  //--set according to you or change product and add image also of product
  { name: "Lipstick", category: "Lipstick", price: 29, rating: 4.0, img: "product7.jpg" }, //--set according to you or change product and add image also of product
  // Add more products here
];

function renderProducts(data) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";
  data.forEach((p) => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}" />
        <h4>${p.name}</h4>
        <p>Price: $${p.price}</p>
        <p>Rating: ${p.rating}</p>
      </div>
    `;
  });
}

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  let filtered = products;
  if (category !== "all") {
    filtered = filtered.filter((p) => p.category === category);
  }
  sortAndRender(filtered);
}

function sortProducts() {
  filterProducts();
}

function sortAndRender(data) {
  const sortBy = document.getElementById("sortFilter").value;
  if (sortBy === "price") {
    data.sort((a, b) => a.price - b.price);
  } else if (sortBy === "rating") {
    data.sort((a, b) => b.rating - a.rating);
  }
  renderProducts(data);
}

renderProducts(products);