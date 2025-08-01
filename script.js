// To-Do List Logic
let todos = JSON.parse(localStorage.getItem("todos")) || [];

function renderTodos() {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";
  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${todo}</span>
      <button onclick="removeTodo(${index}, this)">Delete</button>
    `;
    list.appendChild(li);
  });
}

function addTodo() {
  const input = document.getElementById("todo-input");
  const value = input.value.trim();
  if (value) {
    todos.push(value);
    input.value = "";
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  }
}

function removeTodo(index, btn) {
  const li = btn.parentElement;
  li.classList.add("removed");
  setTimeout(() => {
    todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  }, 600);
}

renderTodos();

// Product Listing Logic
const products = [
  { name: "Headphones", price: 120, category: "audio", img: "https://shop.zebronics.com/cdn/shop/files/Zeb-Thunderpro-blue-pic-1.jpg?v=1709202990&width=1024" },
  { name: "Smart Watch", price: 150, category: "wearables", img: "https://www.titan.co.in/dw/image/v2/BKDD_PRD/on/demandware.static/-/Sites-titan-master-catalog/default/dw66fe4c98/images/Titan/Catalog/90188AP06_1.jpg?sw=600&sh=600" },
  { name: "Bluetooth Speaker", price: 80, category: "audio", img: "https://suprememobiles.in/cdn/shop/files/TemptSINQWithMicBluetoothSpeaker-Pink.png?v=1723270623" },
  { name: "Wireless Mouse", price: 40, category: "accessories", img: "https://kreo-tech.com/cdn/shop/files/Artboard_3_4.png?v=1753673135" },
  { name: "Keyboard", price: 60, category: "accessories", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcST548PtTfjgo8z9fLyNSzfcGvkHlRmoH1BDQ&s" },
  { name: "Laptop Stand", price: 70, category: "accessories", img: "https://m.media-amazon.com/images/I/71cOnHXOg9L.jpg" },
  { name: "Fitness Band", price: 110, category: "wearables", img: "https://www.vitsupp.in/wp-content/uploads/2016/02/Garmin-Vivosmart-Blue-Fitness-Band-1.jpg" },
  { name: "VR Headset", price: 200, category: "wearables", img: "https://www.jiomart.com/images/product/original/rv0gjnjse9/clego-virtual-reality-headset-3d-glasses-headset-vr-set-box-best-vr-headset-gift-for-kids-and-adults-for-3d-gaming-and-vr-videos-product-images-orv0gjnjse9-p602264140-0-202306090925.jpg?im=Resize=(420,420)" },
  { name: "Portable Charger", price: 50, category: "accessories", img: "https://www.portronics.com/cdn/shop/files/Artboard1_5f868df7-e28d-4e43-a42d-62be1fdb81b7.jpg?v=1722426514" },
  { name: "Drone", price: 300, category: "wearables", img: "https://m.media-amazon.com/images/I/51PpwI26rXL.jpg" },
  { name: "Action Camera", price: 250, category: "wearables", img: "https://m.media-amazon.com/images/I/61WXXeDFcnL._UF1000,1000_QL80_.jpg" },
  { name: "Earbuds", price: 90, category: "audio", img: "https://m.media-amazon.com/images/I/51fkoZe-K6L.jpg" }
];

function displayProducts(productList) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";
  productList.forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <img src="${product.img}" alt="${product.name}">
      <h4>${product.name}</h4>
      <p>Price: $${product.price}</p>
    `;
    container.appendChild(card);
  });
}

function sortProducts() {
  const sort = document.getElementById("sortSelect").value;
  let sorted = [...products];
  if (sort === "asc") sorted.sort((a, b) => a.price - b.price);
  else if (sort === "desc") sorted.sort((a, b) => b.price - a.price);
  filterProducts(sorted);
}

function filterProducts(list = products) {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categorySelect").value;
  const price = document.getElementById("priceRange").value;
  document.getElementById("priceValue").innerText = price;

  let filtered = list.filter(p => 
    p.name.toLowerCase().includes(search) &&
    (category === "all" || p.category === category) &&
    p.price <= price
  );

  displayProducts(filtered);
}

function updatePrice() {
  const price = document.getElementById("priceRange").value;
  document.getElementById("priceValue").innerText = price;
  filterProducts();
}

displayProducts(products);
