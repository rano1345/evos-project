let orderType = "";
function setType(type) { // 1-ekrandan 2-ekranga otish
  orderType = type;
  document.getElementById("orderType").textContent = "Tanlandi: " + type;
  document.getElementById("type").classList.add("yashirin");   
  document.getElementById("shop").classList.remove("yashirin");  
}