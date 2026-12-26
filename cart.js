const CART_KEY = "evos_cart";
let cart = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
let orderType = localStorage.getItem("orderType") || "";
let payType = "";

const get = (id) => document.getElementById(id);
get("orderType").textContent = orderType;

function money(number) {
  return (Number(number) || 0).toLocaleString("ru-RU") + " so'm";
}

function getTotal() {
  let total = 0;
  for (const item of cart) {
    total += item.price * item.qty;
  }
  return total;
}

function showCart() {
  if (cart.length === 0) {
    get("cartList").innerHTML = "<p>Savat bo'sh</p>";
    get("cartFooter").classList.add("yashirin");
    return;
  }

  let html = "";
  for (let i = 0; i < cart.length; i++) {
    const item = cart[i];
    html += `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="info">
          <h3>${item.name}</h3>
          <b>${money(item.price)}</b>
        </div>
        <div class="qty">
          <button onclick="change(${i}, -1)">-</button>
          <span>${item.qty}</span>
          <button onclick="change(${i}, 1)">+</button>
        </div>
      </div>`;
  }
  get("cartList").innerHTML = html;
  get("cartTotal").textContent = money(getTotal());
  get("cartFooter").classList.remove("yashirin");
}

function change(i, step) {
  cart[i].qty += step;
  if (cart[i].qty <= 0) {
    cart.splice(i, 1);
  }
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  showCart();
}

// buyurtma raqamini ko'rsatish
function showDone(order) {
  get("cartArea").classList.add("yashirin");
  get("doneBox").classList.remove("yashirin");
  get("orderNumber").textContent = order.number;
  get("payInfo").textContent = order.info;
}

// savatni tozalash
get("clearBtn").addEventListener("click", () => {
  cart = [];
  localStorage.removeItem(CART_KEY);
  showCart();
});

get("orderBtn").addEventListener("click", () => {
  get("payBox").classList.remove("yashirin");
  get("orderBtn").classList.add("yashirin");
  // manzil faqat olib ketishda, naqd faqat shu yerda
  if (orderType === "Olib ketish") {
    get("cashBtn").classList.add("yashirin");
  } else {
    get("address").classList.add("yashirin");
  }
});

get("cashBtn").addEventListener("click", () => {
  payType = "Naqd";
  get("card").classList.add("yashirin");
  get("cashBtn").classList.add("active");
  get("cardBtn").classList.remove("active");
});

get("cardBtn").addEventListener("click", () => {
  payType = "Karta";
  get("card").classList.remove("yashirin");
  get("cardBtn").classList.add("active");
  get("cashBtn").classList.remove("active");
});

get("confirmBtn").addEventListener("click", () => {
  const error = get("error");

  if (get("phone").value.trim().length < 9) {
    error.textContent = "Telefon raqamini yozing";
    return;
  }
  if (orderType === "Olib ketish" && get("address").value.trim() === "") {
    error.textContent = "Manzilni yozing";
    return;
  }
  if (payType === "") {
    error.textContent = "To'lov turini tanlang";
    return;
  }
  if (payType === "Karta" && get("card").value.trim().length !== 16) {
    error.textContent = "Karta raqami 16 ta bo'lishi kerak";
    return;
  }

  const number = Number(localStorage.getItem("counter") || 0) + 1;
  const order = { number: number, info: `${payType}: ${money(getTotal())}` };

  localStorage.setItem("counter", number);
  localStorage.setItem("lastOrder", JSON.stringify(order));
  localStorage.removeItem(CART_KEY);
  localStorage.removeItem("orderType");
  showDone(order);
});

get("newBtn").addEventListener("click", () => {
  localStorage.removeItem("lastOrder");
  location.href = "index.html";
});

const lastOrder = JSON.parse(localStorage.getItem("lastOrder"));
if (lastOrder) {
  showDone(lastOrder);
} else {
  showCart();
}