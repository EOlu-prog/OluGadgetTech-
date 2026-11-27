
const products = [
  {
    name: "Phone Case",
    category: "Mobile Phone Accessories",
    price: 5000,
    icon: "📱"
  },
  {
    name: "Screen Protector",
    category: "Mobile Phone Accessories",
    price: 3000,
    icon: "🛡️"
  },
  {
    name: "Wireless Earbuds",
    category: "Audio Accessories",
    price: 18000,
    icon: "🎧"
  },
  {
    name: "Bluetooth Speaker",
    category: "Audio Accessories",
    price: 25000,
    icon: "🔊"
  },
  {
    name: "Wireless Mouse",
    category: "Computer Accessories",
    price: 12000,
    icon: "🖱️"
  },
  {
    name: "Wireless Keyboard",
    category: "Computer Accessories",
    price: 20000,
    icon: "⌨️"
  },
  {
    name: "Power Bank",
    category: "Power & Charging",
    price: 35000,
    icon: "🔋"
  },
  {
    name: "Fast Charger",
    category: "Power & Charging",
    price: 15000,
    icon: "🔌"
  },
  {
    name: "Smartwatch",
    category: "Smart Gadgets",
    price: 45000,
    icon: "⌚"
  },
  {
    name: "Fitness Band",
    category: "Smart Gadgets",
    price: 22000,
    icon: "📟"
  }
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortProducts = document.getElementById("sortProducts");
const emptyMessage = document.getElementById("emptyMessage");

let wishlist = [];

function formatPrice(price) {
  return "₦" + price.toLocaleString("en-NG");
}

function renderProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  const selectedCategory = categoryFilter.value;
  const sortValue = sortProducts.value;

  let filteredProducts = products.filter(product => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm) ||
      product.category.toLowerCase().includes(searchTerm);

    const matchesCategory =
      selectedCategory === "all" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  if (sortValue === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortValue === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortValue === "az") {
    filteredProducts.sort((a, b) =>
      a.name.localeCompare(b.name)
    );
  }

  productGrid.innerHTML = filteredProducts.map(product => {
    const isWishlisted = wishlist.includes(product.name);

    return `
      <article class="product-card">
        <div class="product-art">${product.icon}</div>

        <div class="product-info">
          <p class="product-category">${product.category}</p>
          <h3>${product.name}</h3>

          <p class="product-price">
            ${formatPrice(product.price)}
          </p>

          <div class="product-actions">
            <button
              type="button"
              class="order-btn"
              data-product="${product.name}"
            >
              Order Enquiry
            </button>

            <button
              type="button"
              class="wishlist-btn"
              data-wishlist="${product.name}"
              aria-label="${isWishlisted ? "Remove from" : "Add to"} wishlist"
              aria-pressed="${isWishlisted}"
            >
              ${isWishlisted ? "♥" : "♡"}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join("");

  emptyMessage.hidden = filteredProducts.length !== 0;
}

productGrid.addEventListener("click", event => {
  const wishlistButton = event.target.closest("[data-wishlist]");
  const orderButton = event.target.closest("[data-product]");

  if (wishlistButton) {
    const productName = wishlistButton.dataset.wishlist;

    if (wishlist.includes(productName)) {
      wishlist = wishlist.filter(item => item !== productName);
    } else {
      wishlist.push(productName);
    }

    renderProducts();
  }

  if (orderButton) {
    const productName = orderButton.dataset.product;
    alert(
      "You selected " + productName +
      ". Please contact the store to complete your order."
    );
  }
});

searchInput.addEventListener("input", renderProducts);
categoryFilter.addEventListener("change", renderProducts);
sortProducts.addEventListener("change", renderProducts);

document.querySelectorAll(".category-card").forEach(card => {
  card.addEventListener("click", () => {
    categoryFilter.value = card.dataset.category;
    renderProducts();
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", event => {
  event.preventDefault();

  newsletterMessage.textContent =
    "Thank you! This demo form is working, but subscriptions are not stored.";

  newsletterForm.reset();
});

document.getElementById("currentYear").textContent =
  new Date().getFullYear();

renderProducts();
