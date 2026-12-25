const API_URL = "https://6b2e3684e8db50601fe1fdf0.mockapi.io/menu";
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

let orderType = "";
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

function money(number) {
  return number.toLocaleString("ru-RU") + " so'm";
}

function showMenu() {
  let side = "";
  let html = "";

  for (const name of categories) {
    const foods = menu.filter((food) => food.cat === name);
    if (foods.length === 0) continue;

    side += `<a href="#${name}"><img src="${foods[0].img}" alt="">${name}</a>`;

    html += `<h2 id="${name}">${name}</h2><div class="grid">`;
    for (const food of foods) {
      let oldPrice = "";
      if (food.old > 0) {
        oldPrice = `<s>${money(food.old)}</s>`;
      }
      html += `
        <div class="card">
          <img src="${food.img}" alt="${food.name}">
          <h3>${food.name}</h3>
          ${oldPrice}
          <b>${money(food.price)}</b>
          <button>Savatga</button>
        </div>`;
    }
    html += "</div>";
  }

  document.getElementById("categories").innerHTML = side;
  document.getElementById("products").innerHTML = html;
}

loadMenu();
