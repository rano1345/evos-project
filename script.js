let orderType = "";
function setType(type) {
  // 1-ekrandan 2-ekranga otish
  orderType = type;
  document.getElementById("orderType").textContent = "Tanlandi: " + type;
  document.getElementById("type").classList.add("yashirin");
  document.getElementById("shop").classList.remove("yashirin");
}

const API_URL = "https://6b2e3684e8db50601fe1fdf0.mockapi.io/menu";
let menu = [];
function setType(type) {
  orderType = type;
  document.getElementById("orderType").textContent = type;
  document.getElementById("type").classList.add("yashirin");
  document.getElementById("shop").classList.remove("yashirin");
}

async function loadMenu() {
  const response = await fetch(API_URL);
  menu = await response.json();
  showMenu();
}
function showMenu() {
  let html = "";
  for (const food of menu) {
    html += `
      <div class="card">
        <img src="${food.img}" alt="${food.name}">
        <h3>${food.name}</h3>
        <button>${food.price} so'm</button>
      </div>`;
  }
  document.getElementById("products").innerHTML = html;
}

loadMenu();
