/* Dá»¯ liá»‡u máº«u giÃºp website cháº¡y Ä‘Æ°á»£c ngay khi chÆ°a ná»‘i backend. */
const products = [
  {
    id: 1,
    name: "Armchair Xoay Mercury",
    price: 15000000,
    category: "Sofa & gháº¿",
    rating: 4.5,
    tags: ["Hiá»‡n Ä‘áº¡i", "Da tháº­t"],
    size: "KÃ­ch thÆ°á»›c:D760 - R810 - C800 mm",
    material: "Cháº¥t liá»‡u:81% Polyester, 19% Acrylic. Váº£i Boucle 6JS6 Tráº¯ng.",
    image: "https://images.unsplash.com/photo-1540574163026-643ea20ade25?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 2,
    name: "Sofa Ground",
    price: 2500000,
    category: "Sofa & gháº¿",
    rating: 4.5,
    tags: ["Tá»‘i giáº£n", "Kim loáº¡i"],
    size: "KÃ­ch thÆ°á»›c:D1800 - R850 - C780 mm",
    material: "Cháº¥t liá»‡u:Khung gá»—, ná»‡m mÃºt Ä‘Ã n há»“i, váº£i bá»‘ cao cáº¥p.",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 3,
    name: "BÃ n trÃ  máº·t Ä‘Ã¡ Oval",
    price: 7000000,
    category: "BÃ n vÃ  ká»‡",
    rating: 4,
    tags: ["Trang trá»ng", "Kim loáº¡i"],
    size: "KÃ­ch thÆ°á»›c:D1200 - R650 - C420 mm",
    material: "Cháº¥t liá»‡u:Máº·t Ä‘Ã¡ vÃ¢n mÃ¢y, chÃ¢n thÃ©p máº¡ vÃ ng.",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 4,
    name: "Ká»‡ báº¿p tá»‘i giáº£n",
    price: 10000000,
    category: "BÃ n vÃ  ká»‡",
    rating: 4.5,
    tags: ["Tá»‘i giáº£n", "Gá»— tá»± nhiÃªn"],
    size: "KÃ­ch thÆ°á»›c tÃ¹y chá»‰nh theo máº·t báº±ng thá»±c táº¿.",
    material: "Cháº¥t liá»‡u:Gá»— cÃ´ng nghiá»‡p chá»‘ng áº©m, phá»§ laminate.",
    image: "https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 5,
    name: "Gháº¿ nghá»‰ Nordic",
    price: 3000000,
    category: "Trang trÃ­",
    rating: 4.5,
    tags: ["Hiá»‡n Ä‘áº¡i", "Da tháº­t"],
    size: "KÃ­ch thÆ°á»›c:D720 - R760 - C880 mm",
    material: "Cháº¥t liá»‡u:Váº£i lÃ´ng cá»«u nhÃ¢n táº¡o, chÃ¢n xoay thÃ©p.",
    image: "https://images.unsplash.com/photo-1519947486511-46149fa0a254?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 6,
    name: "GiÆ°á»ng bá»c ná»‡m Alto",
    price: 1500000,
    category: "PhÃ²ng ngá»§",
    rating: 4.5,
    tags: ["Cá»• Ä‘iá»ƒn", "Gá»— tá»± nhiÃªn"],
    size: "KÃ­ch thÆ°á»›c:D2000 - R1800 - C1050 mm",
    material: "Cháº¥t liá»‡u:Gá»— tá»± nhiÃªn, bá»c váº£i nhung chá»‘ng bÃ¡m bá»¥i.",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 7,
    name: "Tá»§ Ä‘áº§u giÆ°á»ng",
    price: 12000000,
    category: "PhÃ²ng ngá»§",
    rating: 3.5,
    tags: ["Trang trá»ng", "Gá»— tá»± nhiÃªn"],
    size: "KÃ­ch thÆ°á»›c:D500 - R400 - C520 mm",
    material: "Cháº¥t liá»‡u:Gá»— veneer sá»“i, ray giáº£m cháº¥n.",
    image: "https://images.unsplash.com/photo-1615874694520-474822394e73?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 8,
    name: "Bá»™ tranh decor",
    price: 15000000,
    category: "Trang trÃ­",
    rating: 4,
    tags: ["Hiá»‡n Ä‘áº¡i", "Trang trá»ng"],
    size: "KÃ­ch thÆ°á»›c:500 x 700 mm má»—i tranh.",
    material: "Cháº¥t liá»‡u:Khung composite, máº·t mica chá»‘ng lÃ³a.",
    image: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?auto=format&fit=crop&w=900&q=80"
  }
];

const demoAccount = {
  name: "Khách Hàng Demo",
  email: "demo@aicjc.com",
  phone: "0900000000",
  identity: "demo@aicjc.com",
  password: "123456"
};

let currentPage = "home";
let currentProduct = products[0];
let currentQty = 1;
let currentFilter = "all";
let currentTag = "";
let forgotStep = 1;
let cart = JSON.parse(localStorage.getItem("aicCart") || "[]");
let registeredUsers = JSON.parse(localStorage.getItem("aicUsers") || "[]");
let loggedUser = JSON.parse(localStorage.getItem("aicLoggedUser") || "null");

const pages = document.querySelectorAll("[data-page]");
const navLinks = document.querySelectorAll("[data-route]");
const mainNav = document.getElementById("mainNav");
const siteHeader = document.getElementById("siteHeader");
const toast = document.getElementById("toast");

function money(value) {
  return new Intl.NumberFormat("vi-VN").format(value) + "Ä‘";
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2600);
}

/* HÃ m router: áº©n/hiá»‡n section theo hash Ä‘á»ƒ giáº£ láº­p website nhiá»u trang. */
function showPage(page) {
  currentPage = document.querySelector(`[data-page="${page}"]`) ? page : "home";
  pages.forEach((section) => section.classList.toggle("active", section.dataset.page === currentPage));
  siteHeader.classList.toggle("commerce-mode", ["products", "detail", "checkout", "account"].includes(currentPage));

  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === currentPage);
  });

  if (mainNav) mainNav.classList.remove("open");
  if (currentPage === "products") renderProducts();
  if (currentPage === "detail") renderDetail();
  if (currentPage === "checkout") renderCheckout();
  if (currentPage === "account") renderAccount();
  if (currentPage === "forgot") renderForgot();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goTo(page) {
  location.hash = page;
  showPage(page);
}

navLinks.forEach((item) => {
  item.addEventListener("click", (event) => {
    const route = item.dataset.route;
    if (!route) return;
    event.preventDefault();

    // RiÃªng cÃ¡c danh má»¥c á»Ÿ trang chá»§ truyá»n thÃªm filter sang trang sáº£n pháº©m.
    if (item.dataset.category) {
      currentFilter = item.dataset.category;
    }

    if (route === "account" && !loggedUser) {
      showToast("Vui lÃ²ng Ä‘Äƒng nháº­p trÆ°á»›c khi xem tÃ i khoáº£n.");
      goTo("auth");
      return;
    }
    goTo(route);
  });
});

document.getElementById("menuToggle").addEventListener("click", () => {
  mainNav.classList.toggle("open");
});

window.addEventListener("hashchange", () => showPage(location.hash.replace("#", "") || "home"));

function productCard(product) {
  return `
    <button class="product-card" type="button" data-product="${product.id}">
      <img src="${product.image}" alt="${product.name}">
      <b>${money(product.price)}</b>
      <small>${product.name}</small>
      <small>${product.rating}â˜…</small>
    </button>
  `;
}

function filteredProducts() {
  const keyword = document.getElementById("productSearch").value.trim().toLowerCase();
  let list = products.filter((product) => {
    const byCategory = currentFilter === "all" || product.category === currentFilter;
    const byTag = !currentTag || product.tags.includes(currentTag);
    const bySearch = !keyword || product.name.toLowerCase().includes(keyword);
    return byCategory && byTag && bySearch;
  });

  const sort = document.getElementById("sortSelect").value;
  if (sort === "priceAsc") list.sort((a, b) => a.price - b.price);
  if (sort === "priceDesc") list.sort((a, b) => b.price - a.price);
  if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
  return list;
}

function renderProducts() {
  const grid = document.getElementById("productGrid");
  const list = filteredProducts();
  grid.innerHTML = list.map(productCard).join("") || "<p>KhÃ´ng tÃ¬m tháº¥y sáº£n pháº©m phÃ¹ há»£p.</p>";

  document.querySelectorAll("[data-filter]").forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === currentFilter);
  });

  renderRelated();
  bindProductCards();
}

function renderRelated() {
  document.getElementById("relatedList").innerHTML = products.slice(0, 5).map(productCard).join("");
}

function bindProductCards() {
  document.querySelectorAll("[data-product]").forEach((card) => {
    card.addEventListener("click", () => {
      currentProduct = products.find((item) => item.id === Number(card.dataset.product));
      currentQty = 1;
      goTo("detail");
    });
  });
}

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderProducts();
  });
});

document.querySelectorAll("[data-tag]").forEach((button) => {
  button.addEventListener("click", () => {
    currentTag = currentTag === button.dataset.tag ? "" : button.dataset.tag;
    renderProducts();
  });
});

document.getElementById("productSearch").addEventListener("input", renderProducts);
document.getElementById("sortSelect").addEventListener("change", renderProducts);
document.getElementById("searchButton").addEventListener("click", renderProducts);
document.getElementById("lookupOrder").addEventListener("click", () => {
  const code = document.getElementById("orderCode").value.trim();
  showToast(code === "AIC123" ? "ÄÆ¡n AIC123 Ä‘ang Ä‘Æ°á»£c giao vÃ  láº¯p Ä‘áº·t." : "KhÃ´ng tÃ¬m tháº¥y Ä‘Æ¡n hÃ ng demo.");
});

function renderDetail() {
  document.getElementById("detailImage").src = currentProduct.image;
  document.getElementById("detailName").textContent = currentProduct.name;
  document.getElementById("detailSize").textContent = currentProduct.size;
  document.getElementById("detailMaterial").textContent = currentProduct.material;
  document.getElementById("detailPrice").textContent = money(currentProduct.price);
  document.getElementById("detailQty").textContent = currentQty;

  // DÃ¹ng cÃ¹ng áº£nh sáº£n pháº©m Ä‘á»ƒ táº¡o 4 thumbnail mÃ´ phá»ng cÃ¡c gÃ³c nhÃ¬n trong prototype.
  document.getElementById("thumbRow").innerHTML = [1, 2, 3, 4].map(() => `
    <button type="button"><img src="${currentProduct.image}" alt="áº¢nh phá»¥ ${currentProduct.name}"></button>
  `).join("");
}

document.querySelectorAll("[data-qty]").forEach((button) => {
  button.addEventListener("click", () => {
    currentQty = Math.max(1, currentQty + Number(button.dataset.qty));
    document.getElementById("detailQty").textContent = currentQty;
  });
});

function addToCart(product, qty = 1) {
  const found = cart.find((item) => item.id === product.id);
  if (found) found.qty += qty;
  else cart.push({ id: product.id, qty });
  localStorage.setItem("aicCart", JSON.stringify(cart));
  updateCartCount();
}

document.getElementById("addCart").addEventListener("click", () => {
  addToCart(currentProduct, currentQty);
  showToast("ÄÃ£ thÃªm sáº£n pháº©m vÃ o giá» hÃ ng.");
});

document.getElementById("buyNow").addEventListener("click", () => {
  addToCart(currentProduct, currentQty);
  goTo("checkout");
});

document.getElementById("favoriteButton").addEventListener("click", () => {
  showToast("ÄÃ£ thÃªm vÃ o danh sÃ¡ch yÃªu thÃ­ch demo.");
});

function updateCartCount() {
  document.getElementById("cartCount").textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

function renderCheckout() {
  if (!cart.length) {
    cart = [
      { id: 4, qty: 1 },
      { id: 1, qty: 1 },
      { id: 3, qty: 1 }
    ];
  }

  const wrap = document.getElementById("checkoutItems");
  wrap.innerHTML = cart.map((item) => {
    const product = products.find((entry) => entry.id === item.id);
    return `
      <article class="checkout-item">
        <img src="${product.image}" alt="${product.name}">
        <div>
          <h4>${product.name}</h4>
          <div>Sá»‘ lÆ°á»£ng:
            <span class="small-qty">
              <button type="button" data-cart-qty="${product.id}" data-change="-1">-</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-qty="${product.id}" data-change="1">+</button>
            </span>
          </div>
        </div>
        <b>${money(product.price * item.qty)}</b>
      </article>
    `;
  }).join("");

  document.querySelectorAll("[data-cart-qty]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = cart.find((entry) => entry.id === Number(button.dataset.cartQty));
      item.qty = Math.max(1, item.qty + Number(button.dataset.change));
      localStorage.setItem("aicCart", JSON.stringify(cart));
      renderCheckout();
      updateCartCount();
    });
  });

  const subtotal = cart.reduce((sum, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return sum + product.price * item.qty;
  }, 0);
  const discount = 45000;
  document.getElementById("subtotalText").textContent = money(subtotal);
  document.getElementById("discountText").textContent = money(discount);
  document.getElementById("totalText").textContent = money(Math.max(0, subtotal - discount));
}

document.getElementById("applyCoupon").addEventListener("click", () => {
  const coupon = document.getElementById("couponInput").value.trim().toUpperCase();
  showToast(coupon === "AIC45" ? "Ãp dá»¥ng mÃ£ giáº£m giÃ¡ thÃ nh cÃ´ng." : "Gá»£i Ã½ mÃ£ demo: AIC45");
});

document.getElementById("purchaseButton").addEventListener("click", () => {
  showToast("Äáº·t hÃ ng demo thÃ nh cÃ´ng. MÃ£ Ä‘Æ¡n: AIC123");
});

/* ÄÄƒng nháº­p demo: dÃ¹ng tÃ i khoáº£n máº«u hoáº·c tÃ i khoáº£n vá»«a Ä‘Äƒng kÃ½ trong localStorage. */
document.getElementById("loginSubmit").addEventListener("click", () => {
  const identity = document.getElementById("loginIdentity").value.trim();
  const password = document.getElementById("loginPassword").value;
  const found = [demoAccount, ...registeredUsers].find((user) => {
    return [user.identity, user.email, user.name, user.phone].includes(identity) && user.password === password;
  });

  if (!found) {
    showToast("Sai thÃ´ng tin Ä‘Äƒng nháº­p. HÃ£y thá»­ demo@aicjc.com / 123456.");
    return;
  }

  loggedUser = found;
  localStorage.setItem("aicLoggedUser", JSON.stringify(loggedUser));
  showToast("ÄÄƒng nháº­p thÃ nh cÃ´ng.");
  goTo("account");
});

document.getElementById("registerSubmit").addEventListener("click", () => {
  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const phone = document.getElementById("registerPhone").value.trim();
  const password = document.getElementById("registerPassword").value;
  const confirm = document.getElementById("registerConfirm").value;

  if (!name || !email || !phone || !password) {
    showToast("Vui lÃ²ng nháº­p Ä‘áº§y Ä‘á»§ thÃ´ng tin Ä‘Äƒng kÃ½.");
    return;
  }

  if (password !== confirm) {
    showToast("Máº­t kháº©u xÃ¡c nháº­n chÆ°a trÃ¹ng khá»›p.");
    return;
  }

  const user = { name, email, phone, identity: email, password };
  registeredUsers.push(user);
  localStorage.setItem("aicUsers", JSON.stringify(registeredUsers));
  loggedUser = user;
  localStorage.setItem("aicLoggedUser", JSON.stringify(loggedUser));
  showToast("ÄÄƒng kÃ½ thÃ nh cÃ´ng, Ä‘Ã£ Ä‘Äƒng nháº­p demo.");
  goTo("account");
});

function renderAccount() {
  if (!loggedUser) {
    goTo("auth");
    return;
  }
  document.getElementById("accountName").textContent = loggedUser.name || demoAccount.name;
  document.getElementById("accountEmail").textContent = loggedUser.email || demoAccount.email;
}

document.getElementById("logoutButton").addEventListener("click", () => {
  loggedUser = null;
  localStorage.removeItem("aicLoggedUser");
  showToast("ÄÃ£ Ä‘Äƒng xuáº¥t.");
  goTo("auth");
});

function renderForgot() {
  const card = document.getElementById("forgotCard");
  if (forgotStep === 1) {
    card.innerHTML = `
      <h2>Äáº·t láº¡i máº­t kháº©u</h2>
      <p>Vui lÃ²ng nháº­p Ä‘á»‹a chá»‰ email/tÃªn Ä‘Äƒng nháº­p/sá»‘ Ä‘iá»‡n thoáº¡i Ä‘Ã£ Ä‘Äƒng kÃ½</p>
      <input id="forgotIdentity" placeholder="">
      <button type="button" id="forgotNext">TIáº¾P THEO</button>
    `;
  } else if (forgotStep === 2) {
    card.innerHTML = `
      <h2>Äáº·t láº¡i máº­t kháº©u</h2>
      <p>MÃ£ OTP Ä‘Ã£ Ä‘Æ°á»£c gá»­i Ä‘áº¿n email vui lÃ²ng kiá»ƒm tra tin nháº¯n vÃ  nháº­p mÃ£.</p>
      <input id="forgotOtp" placeholder="Nháº­p mÃ£ OTP">
      <button type="button" id="forgotConfirmOtp">XÃC NHáº¬N</button>
    `;
  } else {
    card.innerHTML = `
      <h2>Äáº·t láº¡i máº­t kháº©u</h2>
      <input id="newPassword" type="password" placeholder="Nháº­p máº­t kháº©u má»›i">
      <input id="newPasswordConfirm" type="password" placeholder="Nháº­p láº¡i máº­t kháº©u má»›i">
      <button type="button" id="forgotDone">XÃC NHáº¬N</button>
    `;
  }
  bindForgotButtons();
}

function bindForgotButtons() {
  const next = document.getElementById("forgotNext");
  const confirmOtp = document.getElementById("forgotConfirmOtp");
  const done = document.getElementById("forgotDone");

  if (next) {
    next.addEventListener("click", () => {
      forgotStep = 2;
      showToast("MÃ£ OTP demo lÃ  123456.");
      renderForgot();
    });
  }

  if (confirmOtp) {
    confirmOtp.addEventListener("click", () => {
      if (document.getElementById("forgotOtp").value.trim() !== "123456") {
        showToast("Nháº­p OTP demo: 123456");
        return;
      }
      forgotStep = 3;
      renderForgot();
    });
  }

  if (done) {
    done.addEventListener("click", () => {
      const password = document.getElementById("newPassword").value;
      const confirm = document.getElementById("newPasswordConfirm").value;
      if (!password || password !== confirm) {
        showToast("Máº­t kháº©u má»›i chÆ°a há»£p lá»‡ hoáº·c chÆ°a trÃ¹ng khá»›p.");
        return;
      }
      forgotStep = 1;
      showToast("Äá»•i máº­t kháº©u demo thÃ nh cÃ´ng.");
      goTo("auth");
    });
  }
}

function setupContactForms() {
  const modal = document.getElementById("contactModal");
  document.getElementById("openContactModal").addEventListener("click", () => modal.showModal());
  document.getElementById("closeContactModal").addEventListener("click", () => modal.close());
  document.getElementById("modalContactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    modal.close();
    showToast("ÄÃ£ gá»­i thÃ´ng tin liÃªn há»‡ demo.");
  });
  document.getElementById("homeContactForm").addEventListener("submit", (event) => {
    event.preventDefault();
    showToast("ÄÃ£ nháº­n thÃ´ng tin tÆ° váº¥n, AIC sáº½ liÃªn há»‡ láº¡i.");
  });
}

document.getElementById("prevRelated").addEventListener("click", () => showToast("ÄÃ£ chuyá»ƒn danh sÃ¡ch sáº£n pháº©m liÃªn quan."));
document.getElementById("nextRelated").addEventListener("click", () => showToast("ÄÃ£ chuyá»ƒn danh sÃ¡ch sáº£n pháº©m liÃªn quan."));

setupContactForms();
updateCartCount();
showPage(location.hash.replace("#", "") || "home");

