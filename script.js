const API_URL = "https://6b2e3684e8db50601fe1fdf0.mockapi.io/menu";
const CART_KEY = "evos_cart";
const categories = [
  "Yangiliklar",
  "Aksiyalar",
  "Lavash",
  "Burgerlar",
  "Hot-dog",
  "Garnirlar",
  "Ichimliklar",
  "Desertlar",
  "Bolalarga",
];

let orderType = localStorage.getItem("orderType") || "";
let menu = [];
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");

function setType(type) {
  orderType = type;
  localStorage.setItem("orderType", type);

  const orderTypeEl = document.getElementById("orderType");
  if (orderTypeEl) {
    orderTypeEl.textContent = type;
  }

  document.getElementById("type").classList.add("yashirin");
  document.getElementById("shop").classList.remove("yashirin");
  updateCartButton();
}

if (orderType !== "") {
  setType(orderType);
}

async function loadMenu() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("API xatosi: " + response.status);
    }
    menu = await response.json();
    showMenu(menu);
    updateCartButton();
  } catch (err) {
    console.error("Menyu yuklanmadi:", err);
    document.getElementById("products").innerHTML =
      "<p>Menyu yuklanmadi. Qayta urinib ko'ring.</p>";
  }
}

function money(number) {
  return (Number(number) || 0).toLocaleString("ru-RU") + " so'm";
}

function showMenu(items = menu) {
  let side = "";
  let html = "";

  for (const name of categories) {
    const foods = items.filter((food) => food.cat === name);
    if (foods.length === 0) continue;

    side += `<a href="#${name}"><img src="${foods[0].img}" alt="">${name}</a>`;

    html += `<h2 id="${name}">${name}</h2><div class="grid">`;
    for (const food of foods) {
      let oldPrice = "";
      if (Number(food.old) > 0) {
        oldPrice = `<s>${money(food.old)}</s>`;
      }
      html += `
        <div class="card">
          <img src="${food.img}" alt="${food.name}">
          <h3>${food.name}</h3>
          ${oldPrice}
          <b>${money(food.price)}</b>
          <button onclick="addToCart('${food.id}')">Savatga</button>
        </div>`;
    }
    html += "</div>";
  }

  if (html === "") {
    html = "<p>Hech narsa topilmadi.</p>";
  }

  document.getElementById("categories").innerHTML = side;
  document.getElementById("products").innerHTML = html;
}

function toggleSearch() {
  const bar = document.getElementById("searchBar");
  if (!bar) return;
  bar.classList.toggle("yashirin");

  const input = document.getElementById("searchInput");
  if (!bar.classList.contains("yashirin") && input) {
    input.focus();
  }
}

function searchMenu() {
  const input = document.getElementById("searchInput");
  const q = (input ? input.value : "").trim().toLowerCase();

  if (!q) {
    showMenu(menu);
    return;
  }

  const filtered = menu.filter((food) =>
    String(food.name || "").toLowerCase().includes(q)
  );
  showMenu(filtered);
}

function clearSearch() {
  const input = document.getElementById("searchInput");
  if (input) input.value = "";
  showMenu(menu);
}

function addToCart(id) {
  if (!menu.length) return;

  const food = menu.find((item) => String(item.id) === String(id));
  if (!food) return;

  const existing = cart.find((item) => String(item.id) === String(id));
  if (existing) {
    existing.qty = (Number(existing.qty) || 1) + 1;
  } else {
    cart.push({
      id: food.id,
      name: food.name,
      price: Number(food.price) || 0,
      img: food.img,
      qty: 1,
    });
  }

  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  updateCartButton();
}

function updateCartButton() {
  const btn = document.getElementById("bottomCart");
  if (!btn) return;

  let count = 0;
  let total = 0;

  for (const item of cart) {
    const qty = Number(item.qty) || 1;
    const price = Number(item.price) || 0;
    count += qty;
    total += price * qty;
  }

  if (count > 0) {
    btn.classList.remove("yashirin");
    btn.textContent = `Savat (${count}) — ${money(total)}`;
  } else {
    btn.classList.add("yashirin");
  }
}

loadMenu();