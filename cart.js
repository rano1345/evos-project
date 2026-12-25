const CART_KEY = "evos_cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "null");

if (!Array.isArray(cart)) {
  cart = JSON.parse(localStorage.getItem("cart") || "[]");
}

let orderType = localStorage.getItem("orderType") || "";
const orderTypeEl = document.getElementById("orderType");
if (orderTypeEl) {
  orderTypeEl.textContent = orderType;
}

function money(number) {
  return (Number(number) || 0).toLocaleString("ru-RU") + " so'm";
}

function showCart() {
  const list = document.getElementById("cartList");
  const footer = document.getElementById("cartFooter");
  if (!list) return;

  if (!cart || cart.length === 0) {
    list.innerHTML = "<p>Savat bo'sh</p>";
    if (footer) footer.classList.add("yashirin");
    return;
  }

  let html = "";
  let total = 0;

  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    const qty = Number(item.qty) || 1;
    const price = Number(item.price) || 0;
    total += price * qty;

    html += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="info">
          <h3>${item.name}</h3>
          <b>${money(price)}</b>
        </div>
        <div class="qty">
          <button onclick="minus(${i})">-</button>
          <span>${qty}</span>
          <button onclick="plus(${i})">+</button>
        </div>
      </div>`;
  }

  list.innerHTML = html;
  const totalEl = document.getElementById("cartTotal");
  if (totalEl) totalEl.textContent = money(total);
  if (footer) footer.classList.remove("yashirin");
}

function plus(index) {
  cart[index].qty = (Number(cart[index].qty) || 1) + 1;
  save();
}

function minus(index) {
  cart[index].qty = (Number(cart[index].qty) || 1) - 1;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  save();
}

function save() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  showCart();
}

function order() {
  alert("Buyurtmangiz qabul qilindi!");
  cart = [];
  localStorage.removeItem("cart");
  save();
}

showCart();