// name, category, price, notes, bottle colour
const products = [
  ["Midnight Musk", "Men", 3200, "Musk and cedar", "#22304f"],
  ["Rose Velvet", "Women", 2900, "Rose and vanilla", "#8c2448"],
  ["Ocean Breeze", "Men", 2400, "Sea salt and lime", "#14627a"],
  ["Jasmine Pearl", "Women", 2600, "Jasmine and pear", "#9a8550"],
  ["Black Leather", "Men", 3800, "Leather and tobacco", "#3a2a22"],
  ["Vanilla Silk", "Women", 2700, "Vanilla and caramel", "#a8742f"],
  ["Lavender Mist", "Women", 2300, "Lavender and lily", "#584386"],
  ["Green Vetiver", "Men", 3000, "Vetiver and mint", "#2d5a35"]
].map(([name, type, price, notes, color]) => ({ name, type, price, notes, color }));

const cart = {};
const $ = (id) => document.getElementById(id);
const getTotal = () => Object.entries(cart).reduce((sum, [i, q]) => sum + products[i].price * q, 0);

function showProducts(filter) {
  $("products").innerHTML = products.map((p, i) => filter !== "All" && p.type !== filter ? "" : `
    <article class="card">
      <div class="bottle" style="--liquid:${p.color}" aria-hidden="true"></div>
      <h3>${p.name}</h3>
      <p>${p.notes}<br>${p.type}, 50 ml</p>
      <p class="price">Rs ${p.price}</p>
      <button class="btn" data-add="${i}">Add to cart</button>
    </article>`).join("");
}

function showCart() {
  $("items").innerHTML = Object.entries(cart).map(([i, q]) => `
    <li><span>${products[i].name} x ${q}</span>
    <span><button data-remove="${i}" aria-label="Remove one">−</button>
    <button data-add="${i}" aria-label="Add one">+</button></span></li>`).join("") || "<li>Your cart is empty.</li>";
  $("total").textContent = getTotal();
  $("count").textContent = Object.values(cart).reduce((a, b) => a + b, 0);
}

document.addEventListener("click", (event) => {
  const el = event.target;
  const { add, remove, filter } = el.dataset;
  if (add !== undefined) { cart[add] = (cart[add] || 0) + 1; $("status").textContent = ""; showCart(); }
  if (remove !== undefined) { if (--cart[remove] === 0) delete cart[remove]; showCart(); }
  if (filter) {
    document.querySelector(".active").classList.remove("active");
    el.classList.add("active");
    showProducts(filter);
  }
  if (el.dataset.close !== undefined) el.closest("dialog").close();
});

$("openCart").addEventListener("click", () => $("cart").showModal());

$("orderForm").addEventListener("submit", (event) => {
  event.preventDefault();
  if (!getTotal()) { $("status").textContent = "Add a perfume first."; return; }
  const rows = Object.entries(cart).map(([i, q]) =>
    `<tr><td>${products[i].name} x ${q}</td><td>Rs ${products[i].price * q}</td></tr>`).join("");
  $("receipt").innerHTML = `
    <h2>Noor Oud</h2>
    <p>Order no: NO-${Date.now().toString().slice(-6)}<br>${new Date().toLocaleString()}</p>
    <p id="customer"></p>
    <table>${rows}<tr><th>Total</th><th>Rs ${getTotal()}</th></tr></table>
    <p>Payment: cash on delivery<br>Shukriya for your order!</p>`;
  // textContent stops typed text being read as HTML
  const data = new FormData(event.target);
  $("customer").textContent = `${data.get("customer")} | ${data.get("phone")} | ${data.get("address")}`;
  for (const key in cart) delete cart[key];
  showCart();
  event.target.reset();
  $("cart").close();
  $("popup").showModal();
});

$("print").addEventListener("click", () => window.print());

showProducts("All");
showCart();
