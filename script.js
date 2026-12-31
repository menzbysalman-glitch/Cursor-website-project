const products = [
  {
    id: "merino-crew",
    name: "Merino Crew Knit",
    category: "clothes",
    price: 89,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=900&q=80",
    description: "A fine merino crew with a close, comfortable knit for layering through the week."
  },
  {
    id: "wool-trouser",
    name: "Tailored Wool Trouser",
    category: "clothes",
    price: 145,
    sizes: ["30", "32", "34", "36"],
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=80",
    description: "A straight wool trouser with a clean break. Dress it up or wear it with a knit."
  },
  {
    id: "oxford-shirt",
    name: "Oxford Cloth Shirt",
    category: "clothes",
    price: 78,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
    description: "A crisp cotton oxford with a soft collar, made to be worn open or with a tie."
  },
  {
    id: "overcoat",
    name: "Double-Breasted Overcoat",
    category: "clothes",
    price: 320,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=900&q=80",
    description: "A heavy wool overcoat with a strong shoulder and room enough for a jacket underneath."
  },
  {
    id: "hoodie",
    name: "Heavyweight Hoodie",
    category: "clothes",
    price: 110,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80",
    description: "Brushed cotton fleece with a quieter fit than a gym hoodie."
  },
  {
    id: "denim-jacket",
    name: "Relaxed Denim Jacket",
    category: "clothes",
    price: 165,
    sizes: ["S", "M", "L", "XL"],
    image: "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?auto=format&fit=crop&w=900&q=80",
    description: "Washed indigo denim with a straight body and metal buttons."
  },
  {
    id: "derby",
    name: "Leather Derby",
    category: "shoes",
    price: 210,
    sizes: ["8", "9", "10", "11", "12"],
    image: "https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=900&q=80",
    description: "Polished calf leather with a leather sole. The shoe for meetings and dinners."
  },
  {
    id: "chelsea",
    name: "Chelsea Boot",
    category: "shoes",
    price: 240,
    sizes: ["8", "9", "10", "11", "12"],
    image: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=900&q=80",
    description: "A pull-on boot in oiled leather, easy with trousers or denim."
  },
  {
    id: "sneaker",
    name: "Court Sneaker",
    category: "shoes",
    price: 130,
    sizes: ["8", "9", "10", "11", "12"],
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    description: "A low leather court shoe with a clean cupsole and no loud branding."
  },
  {
    id: "loafer",
    name: "Suede Loafer",
    category: "shoes",
    price: 185,
    sizes: ["8", "9", "10", "11", "12"],
    image: "https://images.unsplash.com/photo-1531310197839-ccf54634509e?auto=format&fit=crop&w=900&q=80",
    description: "Soft suede with a low heel. Slip them on when the shirt stays untucked."
  },
  {
    id: "belt",
    name: "Leather Belt",
    category: "accessories",
    price: 65,
    sizes: ["S", "M", "L"],
    image: "https://images.unsplash.com/photo-1624222247344-550fb60583c2?auto=format&fit=crop&w=900&q=80",
    description: "A 3cm bridle-leather belt with a brushed silver buckle."
  },
  {
    id: "watch",
    name: "Steel Wristwatch",
    category: "accessories",
    price: 190,
    sizes: ["One size"],
    image: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=80",
    description: "A slim steel watch with a clean dial and a leather strap."
  },
  {
    id: "sunglasses",
    name: "Acetate Sunglasses",
    category: "accessories",
    price: 95,
    sizes: ["One size"],
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=900&q=80",
    description: "Dark lenses in a slightly squared acetate frame."
  },
  {
    id: "cap",
    name: "Wool Cap",
    category: "accessories",
    price: 42,
    sizes: ["One size"],
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=900&q=80",
    description: "A soft wool cap with a short brim. One size, with a little give."
  },
  {
    id: "card-holder",
    name: "Card Holder",
    category: "accessories",
    price: 48,
    sizes: ["One size"],
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=80",
    description: "Vegetable-tanned leather, slim enough for a front pocket."
  }
];

const money = (value) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

const grid = document.querySelector("#product-grid");
const emptyNote = document.querySelector("#empty-note");
const cartCount = document.querySelector("#cart-count");
const cartBody = document.querySelector("#cart-body");
const cartFoot = document.querySelector("#cart-foot");
const cartTotal = document.querySelector("#cart-total");
const shipNote = document.querySelector("#ship-note");
const drawer = document.querySelector("#cart-drawer");
const overlay = document.querySelector("#overlay");
const checkoutForm = document.querySelector("#checkout-form");
const checkoutMessage = document.querySelector("#checkout-message");
const dialog = document.querySelector("#product-dialog");
const productForm = document.querySelector("#product-form");

let filter = "all";
let cart = loadCart();
let activeProduct = null;
let activeSize = null;

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem("menz-cart") || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem("menz-cart", JSON.stringify(cart));
}

function renderProducts() {
  const list = products.filter((product) => filter === "all" || product.category === filter);
  emptyNote.hidden = list.length > 0;
  grid.innerHTML = list
    .map(
      (product) => `
        <article class="product-card">
          <button class="product-open" type="button" data-id="${product.id}">
            <img src="${product.image}" alt="${product.name}" />
          </button>
          <div class="product-meta">
            <p class="tag">${product.category}</p>
            <div class="product-top">
              <h3>${product.name}</h3>
              <p class="price">${money(product.price)}</p>
            </div>
            <button class="quick-add" type="button" data-id="${product.id}">Add to bag</button>
          </div>
        </article>`
    )
    .join("");
}

function setFilter(next) {
  filter = next;
  document.querySelectorAll(".filter").forEach((button) => {
    const selected = button.dataset.filter === next;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-selected", String(selected));
  });
  renderProducts();
}

function cartQty() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

function cartSum() {
  return cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + (product ? product.price * item.qty : 0);
  }, 0);
}

function renderCart() {
  cartCount.textContent = String(cartQty());
  cartFoot.hidden = cart.length === 0;
  if (cart.length === 0) {
    checkoutForm.hidden = true;
    cartBody.innerHTML = `<p class="empty-cart">Your bag is empty. Add a piece from the collection.</p>`;
    return;
  }

  cartBody.innerHTML = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id);
      if (!product) return "";
      return `
        <article class="cart-item">
          <img src="${product.image}" alt="" />
          <div>
            <h3>${product.name}</h3>
            <p>${money(product.price)} · Size ${item.size}</p>
            <div class="qty">
              <button type="button" data-action="dec" data-key="${item.key}" aria-label="Decrease quantity">−</button>
              <span>${item.qty}</span>
              <button type="button" data-action="inc" data-key="${item.key}" aria-label="Increase quantity">+</button>
              <button class="remove-btn" type="button" data-action="remove" data-key="${item.key}">Remove</button>
            </div>
          </div>
        </article>`;
    })
    .join("");

  const total = cartSum();
  cartTotal.textContent = money(total);
  shipNote.textContent = total >= 150 ? "Shipping is free on this order." : `Add ${money(150 - total)} for free shipping.`;
}

function addToCart(product, size) {
  const key = `${product.id}-${size}`;
  const existing = cart.find((item) => item.key === key);
  if (existing) existing.qty += 1;
  else cart.push({ key, id: product.id, size, qty: 1 });
  saveCart();
  renderCart();
  openCart();
}

function openCart() {
  drawer.classList.add("is-open");
  drawer.setAttribute("aria-hidden", "false");
  overlay.hidden = false;
}

function closeCart() {
  drawer.classList.remove("is-open");
  drawer.setAttribute("aria-hidden", "true");
  overlay.hidden = true;
  checkoutForm.hidden = true;
  checkoutMessage.textContent = "";
}

function openProduct(product) {
  activeProduct = product;
  activeSize = product.sizes[0];
  document.querySelector("#dialog-category").textContent = product.category;
  document.querySelector("#dialog-name").textContent = product.name;
  document.querySelector("#dialog-price").textContent = money(product.price);
  document.querySelector("#dialog-desc").textContent = product.description;
  document.querySelector("#dialog-photo").innerHTML = `<img src="${product.image}" alt="${product.name}" />`;
  document.querySelector("#size-options").innerHTML = product.sizes
    .map(
      (size) =>
        `<button type="button" data-size="${size}" class="${size === activeSize ? "is-selected" : ""}">${size}</button>`
    )
    .join("");
  dialog.showModal();
}

document.querySelectorAll(".filter").forEach((button) => {
  button.addEventListener("click", () => setFilter(button.dataset.filter));
});

document.querySelectorAll("[data-jump]").forEach((link) => {
  link.addEventListener("click", () => {
    setFilter(link.dataset.jump);
    document.querySelector("#mobile-nav").classList.remove("is-open");
    document.querySelector("#mobile-nav").hidden = true;
    document.querySelector("#menu-btn").setAttribute("aria-expanded", "false");
  });
});

grid.addEventListener("click", (event) => {
  const opener = event.target.closest(".product-open");
  const adder = event.target.closest(".quick-add");
  const id = (opener || adder)?.dataset.id;
  const product = products.find((entry) => entry.id === id);
  if (!product) return;
  if (adder) addToCart(product, product.sizes[0]);
  else openProduct(product);
});

document.querySelector("#size-options").addEventListener("click", (event) => {
  const button = event.target.closest("[data-size]");
  if (!button) return;
  activeSize = button.dataset.size;
  document.querySelectorAll("#size-options button").forEach((option) => {
    option.classList.toggle("is-selected", option === button);
  });
});

productForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!activeProduct || !activeSize) return;
  addToCart(activeProduct, activeSize);
  dialog.close();
});

document.querySelector("#open-cart").addEventListener("click", openCart);
document.querySelector("#close-cart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);

cartBody.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const item = cart.find((entry) => entry.key === button.dataset.key);
  if (!item) return;
  if (button.dataset.action === "inc") item.qty += 1;
  if (button.dataset.action === "dec") item.qty -= 1;
  if (button.dataset.action === "remove" || item.qty < 1) {
    cart = cart.filter((entry) => entry.key !== item.key);
  }
  saveCart();
  renderCart();
});

document.querySelector("#checkout-btn").addEventListener("click", () => {
  checkoutForm.hidden = false;
  checkoutMessage.textContent = "";
  checkoutForm.querySelector("input").focus();
});

checkoutForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(checkoutForm);
  const name = String(data.get("name") || "").trim();
  const firstName = name.split(" ")[0];
  cart = [];
  saveCart();
  checkoutForm.reset();
  checkoutForm.hidden = true;
  cartFoot.hidden = true;
  cartCount.textContent = "0";
  cartBody.innerHTML = `<p class="empty-cart">Thanks, ${firstName}. Your MENZ order is confirmed. This is a sample checkout, so nothing was charged.</p>`;
});

document.querySelector("#menu-btn").addEventListener("click", () => {
  const menu = document.querySelector("#mobile-nav");
  const open = menu.hidden;
  menu.hidden = !open;
  menu.classList.toggle("is-open", open);
  document.querySelector("#menu-btn").setAttribute("aria-expanded", String(open));
});

document.querySelector("#note-form").addEventListener("submit", (event) => {
  event.preventDefault();
  document.querySelector("#note-message").textContent = "You're on the list. We'll write when the next edit lands.";
  event.currentTarget.reset();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeCart();
});

renderProducts();
renderCart();
