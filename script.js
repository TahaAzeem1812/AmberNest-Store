const categoryLabels = {
  electronics: "Electronics",
  fashion: "Fashion",
  "home-living": "Home & Living",
  groceries: "Groceries",
  beauty: "Beauty",
  sports: "Sports",
  books: "Books"
};

const categorySeeds = {
  electronics: [
    { name: "Smartphone X", price: 499, image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=500&q=80" },
    { name: "Wireless Headphones", price: 89, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=500&q=80" },
    { name: "Ultra Laptop", price: 899, image: "https://images.unsplash.com/photo-1517336714739-489689fd1ca8?auto=format&fit=crop&w=500&q=80" },
    { name: "Smartwatch Pro", price: 149, image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=500&q=80" },
    { name: "Gaming Mouse", price: 39, image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?auto=format&fit=crop&w=500&q=80" },
    { name: "Bluetooth Speaker", price: 64, image: "https://images.unsplash.com/photo-1580894908361-967195033215?auto=format&fit=crop&w=500&q=80" },
    { name: "Tablet Air", price: 279, image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=500&q=80" },
    { name: "4K Monitor", price: 249, image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=500&q=80" }
  ],
  fashion: [
    { name: "Casual T-Shirt", price: 25, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
    { name: "Running Shoes", price: 75, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80" },
    { name: "Denim Jacket", price: 60, image: "https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=500&q=80" },
    { name: "Classic Handbag", price: 55, image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=500&q=80" },
    { name: "Summer Dress", price: 48, image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=500&q=80" },
    { name: "Stylish Sunglasses", price: 32, image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=80" },
    { name: "Formal Shirt", price: 42, image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=500&q=80" },
    { name: "Leather Wallet", price: 29, image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=500&q=80" }
  ],
  "home-living": [
    { name: "Modern Table Lamp", price: 42, image: "https://images.unsplash.com/photo-1517705008128-361805f42e86?auto=format&fit=crop&w=500&q=80" },
    { name: "Comfort Chair", price: 120, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=80" },
    { name: "Luxury Sofa", price: 340, image: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&w=500&q=80" },
    { name: "Wooden Accent Chair", price: 145, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=80" },
    { name: "Minimal Wall Clock", price: 35, image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=80" },
    { name: "Soft Cushion Set", price: 28, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=80" },
    { name: "Dining Table", price: 255, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=500&q=80" },
    { name: "Decor Vase", price: 24, image: "https://images.unsplash.com/photo-1616627453542-3965b6b0f24b?auto=format&fit=crop&w=500&q=80" }
  ],
  groceries: [
    { name: "Fresh Vegetables Pack", price: 18, image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=500&q=80" },
    { name: "Fruit Basket", price: 22, image: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?auto=format&fit=crop&w=500&q=80" },
    { name: "Fresh Bread", price: 6, image: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=500&q=80" },
    { name: "Organic Juice", price: 9, image: "https://images.unsplash.com/photo-1467453678174-768ec283a940?auto=format&fit=crop&w=500&q=80" },
    { name: "Healthy Salad Box", price: 11, image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=500&q=80" },
    { name: "Bakery Croissants", price: 8, image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=500&q=80" },
    { name: "Daily Milk Pack", price: 7, image: "https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&w=500&q=80" },
    { name: "Premium Rice Bag", price: 16, image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=500&q=80" }
  ],
  beauty: [
    { name: "Glow Serum", price: 34, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=500&q=80" },
    { name: "Hydrating Cream", price: 29, image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=500&q=80" },
    { name: "Matte Lipstick", price: 18, image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=500&q=80" },
    { name: "Luxury Perfume", price: 58, image: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=500&q=80" },
    { name: "Shampoo Care", price: 16, image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=500&q=80" },
    { name: "Skincare Mask", price: 14, image: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=500&q=80" },
    { name: "Makeup Brush Kit", price: 25, image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=500&q=80" },
    { name: "Body Lotion", price: 17, image: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=500&q=80" }
  ],
  sports: [
    { name: "Training Shoes", price: 82, image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80" },
    { name: "Fitness Dumbbells", price: 48, image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=500&q=80" },
    { name: "Yoga Mat", price: 24, image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?auto=format&fit=crop&w=500&q=80" },
    { name: "Sports Bottle", price: 14, image: "https://images.unsplash.com/photo-1605296867304-46d5465a13f1?auto=format&fit=crop&w=500&q=80" },
    { name: "Gym Bag", price: 31, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80" },
    { name: "Football Kit", price: 56, image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=500&q=80" },
    { name: "Cycling Helmet", price: 44, image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80" },
    { name: "Resistance Band", price: 19, image: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=500&q=80" }
  ],
  books: [
    { name: "Business Growth Guide", price: 21, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=80" },
    { name: "Creative Thinking Book", price: 19, image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=500&q=80" },
    { name: "Programming Handbook", price: 28, image: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=500&q=80" },
    { name: "Design Inspiration", price: 24, image: "https://images.unsplash.com/photo-1541963463532-d68292c34b19?auto=format&fit=crop&w=500&q=80" },
    { name: "History Archive", price: 23, image: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?auto=format&fit=crop&w=500&q=80" },
    { name: "Mindset Mastery", price: 18, image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=500&q=80" },
    { name: "Travel Stories", price: 17, image: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&w=500&q=80" },
    { name: "Science Explorer", price: 26, image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=500&q=80" }
  ]
};

const catalogStorageKey = "ambernest-catalog-products";
const cartStorageKey = "ambernest-cart-items";
const adminAuthStorageKey = "ambernest-admin-authenticated";
const storage = createStorageHelper();
const sessionStorageHelper = createSessionStorageHelper();

const categoryProductsGrid = document.getElementById("category-products");
const featuredProductsGrid = document.getElementById("featured-products");
const featuredProductsSection = document.getElementById("featured-products-section");
const searchInput = document.querySelector(".nav-search input");
const cartItemsList = document.getElementById("cart-items");
const selectedProductText = document.getElementById("selected-product");
const cartCountText = document.getElementById("cart-count");
const cartTotalText = document.getElementById("cart-total");
const headerCartCount = document.getElementById("header-cart-count");
const menuButton = document.querySelector(".menu-btn");
const openCartButton = document.getElementById("open-cart-btn");
const closeCartButton = document.getElementById("close-cart-btn");
const checkoutButton = document.getElementById("checkout-btn");
const cartModal = document.getElementById("cart-modal");
const adminForm = document.getElementById("admin-form");
const adminLoginPanel = document.getElementById("admin-login-panel");
const adminLoginForm = document.getElementById("admin-login-form");
const adminLoginUsername = document.getElementById("admin-login-username");
const adminLoginPassword = document.getElementById("admin-login-password");
const adminLoginMessage = document.getElementById("admin-login-message");
const adminEditIdInput = document.getElementById("admin-edit-id");
const adminCategoryInput = document.getElementById("admin-category");
const adminNameInput = document.getElementById("admin-name");
const adminPriceInput = document.getElementById("admin-price");
const adminDescriptionInput = document.getElementById("admin-description");
const adminImageInput = document.getElementById("admin-image");
const adminRatingInput = document.getElementById("admin-rating");
const adminStockInput = document.getElementById("admin-stock");
const adminSubmitButton = document.getElementById("admin-submit-btn");
const adminCancelButton = document.getElementById("admin-cancel-btn");

const productDetailsContainer = document.getElementById("product-details-container");
const relatedProductsGrid = document.getElementById("related-products-grid");
const relatedProductsSection = document.getElementById("related-products-section");
const adminMessage = document.getElementById("admin-message");
const adminProductsList = document.getElementById("admin-products-list");
const adminTotalAdded = document.getElementById("admin-total-added");
const adminTools = document.getElementById("admin-tools");

let cartItems = getSavedCartItems();
let currentSearchTerm = "";
let currentAdminCategory = "";
let siteMenuOverlay = null;

syncCatalogStorage();

function generateCategoryProducts(category, count) {
  const seeds = categorySeeds[category];

  return Array.from({ length: count }, function (_, index) {
    const seed = seeds[index % seeds.length];
    const seriesNumber = index + 1;
    const priceOffset = (index % 7) * 3 + Math.floor(index / seeds.length);

    return {
      id: `${category}-${seriesNumber}`,
      name: `${seed.name} ${seriesNumber}`,
      price: seed.price + priceOffset,
      image: seed.image,
      rating: 0,
      reviewsCount: 0,
      reviewsList: [],
      stock: 10,
      description: `Experience the premium quality of our ${seed.name} ${seriesNumber}. Designed with modern aesthetics and built for durability, this is a top choice in the ${categoryLabels[category]} category. Perfect for everyday use and crafted to exceed expectations.`
    };
  });
}

function createDefaultCatalog() {
  const catalog = {};

  Object.keys(categoryLabels).forEach(function (category) {
    catalog[category] = generateCategoryProducts(category, 200);
  });

  return catalog;
}

function syncCatalogStorage() {
  const defaultCatalog = createDefaultCatalog();
  const savedCatalog = getSavedCatalog();
  const mergedCatalog = {};

  Object.keys(defaultCatalog).forEach(function (category) {
    const savedItems = savedCatalog[category] || [];
    const savedById = new Map();

    savedItems.forEach(function (product) {
      savedById.set(product.id, product);
    });

    mergedCatalog[category] = defaultCatalog[category].map(function (product) {
      const savedProd = savedById.get(product.id);
      if (savedProd) {
        if (!savedProd.description) {
          savedProd.description = product.description;
        }
        if (savedProd.rating === undefined) {
          savedProd.rating = 0;
          savedProd.reviewsCount = 0;
          savedProd.reviewsList = [];
        }
        return savedProd;
      }
      return product;
    });

    savedItems.forEach(function (product) {
      const alreadyIncluded = mergedCatalog[category].some(function (catalogProduct) {
        return catalogProduct.id === product.id;
      });

      if (!alreadyIncluded) {
        mergedCatalog[category].push(product);
      }
    });
  });

  // Enforce accuracy: Recalculate all ratings based only on verified reviews
  Object.keys(mergedCatalog).forEach(function (category) {
    mergedCatalog[category].forEach(function (product) {
      const verified = (product.reviewsList || []).filter(r => r.isVerified);
      product.reviewsCount = verified.length;
      if (product.reviewsCount > 0) {
        const total = verified.reduce((sum, r) => sum + r.rating, 0);
        product.rating = parseFloat((total / product.reviewsCount).toFixed(1));
      } else {
        product.rating = 0;
      }
      
      if (product.stock === undefined) {
        product.stock = 10;
      }
    });
  });

  saveCatalogProducts(mergedCatalog);
}

function getSavedCatalog() {
  const savedCatalog = storage.getItem(catalogStorageKey);

  if (!savedCatalog) {
    return {};
  }

  try {
    return JSON.parse(savedCatalog);
  } catch (error) {
    return {};
  }
}

function getCatalogProducts() {
  const savedCatalog = getSavedCatalog();

  if (Object.keys(savedCatalog).length === 0) {
    return createDefaultCatalog();
  }

  return savedCatalog;
}

function saveCatalogProducts(catalog) {
  storage.setItem(catalogStorageKey, JSON.stringify(catalog));
}

function getSavedCartItems() {
  const savedCart = storage.getItem(cartStorageKey);

  if (!savedCart) {
    return [];
  }

  try {
    return JSON.parse(savedCart).map(function (item) {
      if (typeof item === "string") {
        const matchedProduct = findProductByName(item);

        return {
          name: item,
          price: matchedProduct ? matchedProduct.price : 0
        };
      }

      return {
        name: item.name,
        price: Number(item.price) || 0,
        quantity: Number(item.quantity) || 1
      };
    });
  } catch (error) {
    return [];
  }
}

function saveCartItems() {
  storage.setItem(cartStorageKey, JSON.stringify(cartItems));
}

function createStorageHelper() {
  try {
    const probeKey = "__ambernest_storage_probe__";
    window.localStorage.setItem(probeKey, probeKey);
    window.localStorage.removeItem(probeKey);

    return {
      getItem: function (key) {
        return window.localStorage.getItem(key);
      },
      setItem: function (key, value) {
        window.localStorage.setItem(key, value);
      }
    };
  } catch (error) {
    const memoryStore = {};

    return {
      getItem: function (key) {
        return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
      },
      setItem: function (key, value) {
        memoryStore[key] = String(value);
      }
    };
  }
}

function createSessionStorageHelper() {
  try {
    const probeKey = "__ambernest_session_probe__";
    window.sessionStorage.setItem(probeKey, probeKey);
    window.sessionStorage.removeItem(probeKey);

    return {
      getItem: function (key) {
        return window.sessionStorage.getItem(key);
      },
      setItem: function (key, value) {
        window.sessionStorage.setItem(key, value);
      }
    };
  } catch (error) {
    const memoryStore = {};

    return {
      getItem: function (key) {
        return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : null;
      },
      setItem: function (key, value) {
        memoryStore[key] = String(value);
      }
    };
  }
}

function isAdminPage() {
  return Boolean(adminForm || adminLoginPanel);
}

function hasAdminAccess() {
  return sessionStorageHelper.getItem(adminAuthStorageKey) === "true";
}

function setAdminAccess(isAllowed) {
  sessionStorageHelper.setItem(adminAuthStorageKey, isAllowed ? "true" : "false");
}

function findProductByName(productName) {
  const allProducts = getCatalogProducts();
  const categories = Object.keys(allProducts);

  for (let index = 0; index < categories.length; index += 1) {
    const category = categories[index];
    const matchedProduct = allProducts[category].find(function (product) {
      return product.name === productName;
    });

    if (matchedProduct) {
      return matchedProduct;
    }
  }

  return null;
}

function findProductBySearchTerm(term) {
  const normalizedTerm = normalizeSearchValue(term);

  if (!normalizedTerm) {
    return null;
  }

  const allProducts = getCatalogProducts();
  const categories = Object.keys(allProducts);

  for (let index = 0; index < categories.length; index += 1) {
    const category = categories[index];
    const matchedProduct = allProducts[category].find(function (product) {
      const searchableText = [
        product.name,
        categoryLabels[category],
        category
      ].join(" ");

      return normalizeSearchValue(searchableText).includes(normalizedTerm);
    });

    if (matchedProduct) {
      return { product: matchedProduct, category: category };
    }
  }

  return null;
}

function createProductId(category) {
  return `${category}-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getStarsHtml(rating) {
  let starsHtml = '';
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(rating)) {
      starsHtml += '<span class="star filled">★</span>';
    } else if (i === Math.ceil(rating) && !Number.isInteger(rating)) {
      starsHtml += '<span class="star half-filled">★</span>';
    } else {
      starsHtml += '<span class="star empty">☆</span>';
    }
  }
  return starsHtml;
}

function getProductCardMarkup(product, category, index = 0) {
  const staggerDelay = (index * 60) % 600;
  const descriptionSnippet = product.description ? product.description.substring(0, 70) + '...' : '';
  const rating = product.rating || 0;
  const reviewsCount = product.reviewsCount || 0;
  
  const starsHtml = getStarsHtml(rating);

  return `
    <article class="product-card product-animate" style="animation-delay: ${staggerDelay}ms">
      <a href="product.html?id=${product.id}" class="product-card-link">
        <div class="product-card-img-wrapper">
          <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
          <span class="product-tag">${escapeHtml(categoryLabels[category])}</span>
        </div>
        <div class="product-card-content">
          <h3>${escapeHtml(product.name)}</h3>
          <div class="product-rating">
            ${starsHtml} <span class="rating-text">${rating} (${reviewsCount})</span>
          </div>
          <p class="product-card-desc">${escapeHtml(descriptionSnippet)}</p>
          <p class="price">$${product.price}</p>
        </div>
      </a>
      <div class="product-card-actions">
        <button type="button" class="buy-btn" data-product="${escapeHtml(product.name)}" data-price="${product.price}">Buy Now</button>
        <button type="button" class="add-cart-btn" data-product="${escapeHtml(product.name)}" data-price="${product.price}">+ Cart</button>
      </div>
    </article>
  `;
}

function normalizeSearchValue(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function findCategoryBySearchTerm(term) {
  const normalizedTerm = normalizeSearchValue(term);

  if (!normalizedTerm) {
    return "";
  }

  return Object.keys(categoryLabels).find(function (category) {
    const normalizedLabel = normalizeSearchValue(categoryLabels[category]);
    const normalizedSlug = normalizeSearchValue(category);

    return normalizedLabel === normalizedTerm || normalizedSlug === normalizedTerm;
  }) || "";
}

function getFeaturedCategoryFromUrl() {
  try {
    const currentUrl = new URL(window.location.href);
    const featuredCategory = currentUrl.searchParams.get("featured");

    return categoryLabels[featuredCategory] ? featuredCategory : "";
  } catch (error) {
    return "";
  }
}

function getSearchTermFromUrl() {
  try {
    const currentUrl = new URL(window.location.href);
    return currentUrl.searchParams.get("search") || "";
  } catch (error) {
    return "";
  }
}

function updateSearchInUrl(term) {
  try {
    const currentUrl = new URL(window.location.href);

    if (term) {
      currentUrl.searchParams.set("search", term);
    } else {
      currentUrl.searchParams.delete("search");
    }

    window.history.replaceState({}, "", currentUrl.toString());
  } catch (error) {
    return;
  }
}

function getSearchEmptyState(container, message) {
  if (!container) {
    return null;
  }

  let emptyState = container.querySelector(".search-empty-state");

  if (!emptyState) {
    emptyState = document.createElement("p");
    emptyState.className = "empty-admin-state search-empty-state";
    emptyState.hidden = true;
    container.appendChild(emptyState);
  }

  emptyState.textContent = message;
  return emptyState;
}

function filterCollection(container, selector, term, emptyMessage) {
  if (!container) {
    return;
  }

  const normalizedTerm = normalizeSearchValue(term);
  const items = Array.from(container.querySelectorAll(selector));
  const emptyState = getSearchEmptyState(container, emptyMessage);

  if (!normalizedTerm) {
    items.forEach(function (item) {
      item.hidden = false;
    });

    if (emptyState) {
      emptyState.hidden = true;
    }

    return;
  }

  let visibleCount = 0;

  items.forEach(function (item) {
    const matches = normalizeSearchValue(item.textContent).includes(normalizedTerm);
    item.hidden = !matches;

    if (matches) {
      visibleCount += 1;
    }
  });

  if (emptyState) {
    emptyState.hidden = visibleCount > 0 || items.length === 0;
  }
}

function applySearchFilters() {
  const term = currentSearchTerm;
  const homeCategoryGrid = document.querySelector("#market-categories .product-grid");

  filterCollection(
    homeCategoryGrid,
    ".category-card",
    term,
    "No categories match your search."
  );

  filterCollection(
    featuredProductsGrid,
    ".product-card",
    term,
    "No featured products match your search."
  );

  filterCollection(
    categoryProductsGrid,
    ".product-card",
    term,
    "No products match your search in this category."
  );
}

const categoryPaging = {};

function renderCategoryProducts() {
  if (!categoryProductsGrid) {
    return;
  }

  const category = categoryProductsGrid.getAttribute("data-category");
  const allProducts = getCatalogProducts();
  const categoryItems = allProducts[category] || [];
  
  if (!categoryPaging[category]) {
    categoryPaging[category] = 20;
  }
  
  const currentLimit = categoryPaging[category];
  const visibleItems = categoryItems.slice(0, currentLimit);
  
  let categoryMarkup = "";
  visibleItems.forEach(function (product, index) {
    categoryMarkup += getProductCardMarkup(product, category, index);
  });

  categoryProductsGrid.innerHTML = categoryMarkup;

  let showMoreBtn = document.getElementById("show-more-category");
  if (categoryItems.length > currentLimit) {
    if (!showMoreBtn) {
      showMoreBtn = document.createElement("button");
      showMoreBtn.id = "show-more-category";
      showMoreBtn.className = "primary-btn show-more-btn";
      showMoreBtn.textContent = "Show More Products";
      showMoreBtn.style.display = "block";
      showMoreBtn.style.margin = "3rem auto";
      categoryProductsGrid.after(showMoreBtn);
      
      showMoreBtn.addEventListener("click", function() {
          categoryPaging[category] += 20;
          renderCategoryProducts();
          
          // Smooth scroll to the new items if desired, but simple re-render is fine
      });
    }
  } else if (showMoreBtn) {
    showMoreBtn.remove();
  }

  applySearchFilters();
}

function renderFeaturedProducts() {
  if (!featuredProductsGrid) {
    return;
  }

  const allProducts = getCatalogProducts();
  const selectedCategory = getFeaturedCategoryFromUrl();
  const featuredItems = selectedCategory
    ? (allProducts[selectedCategory] || []).slice(0, 8).map(function (product) {
        return [product, selectedCategory];
      })
    : [
        [allProducts.electronics[4], "electronics"],
        [allProducts.fashion[9], "fashion"],
        [allProducts["home-living"][13], "home-living"],
        [allProducts.groceries[7], "groceries"],
        [allProducts.beauty[16], "beauty"],
        [allProducts.sports[11], "sports"],
        [allProducts.books[14], "books"],
        [allProducts.electronics[27], "electronics"]
      ];

  let featuredMarkup = "";

  featuredItems.forEach(function (entry, index) {
    if (entry[0]) {
      featuredMarkup += getProductCardMarkup(entry[0], entry[1], index);
    }
  });

  featuredProductsGrid.innerHTML = featuredMarkup;

  if (featuredProductsSection) {
    const heading = featuredProductsSection.querySelector("h2");

    if (heading) {
      heading.textContent = selectedCategory
        ? `${categoryLabels[selectedCategory]} Trending Products`
        : "Featured Products";
    }
  }

  applySearchFilters();
}

function getAdminProductCardMarkup(product, category) {
  return `
    <article class="admin-product-card">
      <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}">
      <div class="admin-product-info">
        <span class="admin-cat-label">${escapeHtml(categoryLabels[category])}</span>
        <h3>${escapeHtml(product.name)}</h3>
        <p>$${product.price}</p>
        <div class="admin-prod-actions">
          <span class="stock-badge">📦 Stock: ${product.stock !== undefined ? product.stock : 10}</span>
          <button class="header-action-btn secondary-btn edit-btn" data-id="${product.id}" data-category="${category}">Edit</button>
          <button type="button" class="header-action-btn secondary-btn admin-reviews-btn" data-id="${product.id}" data-category="${category}">Reviews (${product.reviewsCount || 0})</button>
          <button type="button" class="header-action-btn danger-btn admin-delete-btn" data-id="${product.id}" data-category="${category}">Delete</button>
        </div>
      </div>
      <div class="admin-product-reviews-list hidden" id="admin-reviews-${product.id}" style="padding: 1rem; background: var(--surface-soft); border-radius: 8px; margin-top: 1rem; border: 1px solid var(--line);">
        <!-- Reviews will be injected here -->
      </div>
    </article>
  `;
}


function getAdminCategorySectionMarkup(category, products, isOpen) {
  return `
    <section class="admin-category-group ${isOpen ? "is-open" : ""}">
      <button type="button" class="admin-category-head" data-category-toggle="${category}" aria-expanded="${isOpen ? "true" : "false"}">
        <div>
          <span class="product-tag">${escapeHtml(categoryLabels[category])}</span>
          <h3>${escapeHtml(categoryLabels[category])}</h3>
        </div>
        <div class="admin-category-meta">
          <strong>${products.length} Products</strong>
          <span class="admin-category-arrow">${isOpen ? "-" : "+"}</span>
        </div>
      </button>
      <div class="admin-category-items ${isOpen ? "" : "hidden-admin-category"}">
        ${products.map(function (product) {
          return getAdminProductCardMarkup(product, product.category);
        }).join("")}
      </div>
    </section>
  `;
}

function getFlattenedCatalogProducts() {
  const catalog = getCatalogProducts();
  const flattenedProducts = [];

  Object.keys(catalog).forEach(function (category) {
    catalog[category].forEach(function (product) {
      flattenedProducts.push({ ...product, category: category });
    });
  });

  return flattenedProducts;
}

function renderAdminProductsList(searchTerm) {
  if (!adminProductsList) {
    return;
  }

  const flattenedProducts = getFlattenedCatalogProducts();
  const normalizedTerm = normalizeSearchValue(searchTerm);
  const visibleProducts = normalizedTerm
    ? flattenedProducts.filter(function (product) {
        const searchableText = [
          product.name,
          categoryLabels[product.category],
          product.category,
          product.price
        ].join(" ");

        return normalizeSearchValue(searchableText).includes(normalizedTerm);
      })
    : flattenedProducts;

  if (adminTotalAdded) {
    adminTotalAdded.innerHTML = normalizedTerm
      ? `${visibleProducts.length} of ${flattenedProducts.length} Products`
      : `${flattenedProducts.length} Products`;
  }

  if (flattenedProducts.length === 0) {
    adminProductsList.innerHTML = '<p class="empty-admin-state">No products found. Use the form to create your first one.</p>';
    return;
  }

  if (visibleProducts.length === 0) {
    adminProductsList.innerHTML = '<p class="empty-admin-state">No saved products match your search.</p>';
    return;
  }

  const groupedProducts = {};

  visibleProducts.forEach(function (product) {
    if (!groupedProducts[product.category]) {
      groupedProducts[product.category] = [];
    }

    groupedProducts[product.category].push(product);
  });

  adminProductsList.innerHTML = Object.keys(categoryLabels).map(function (category) {
    const categoryProducts = groupedProducts[category];

    if (!categoryProducts || categoryProducts.length === 0) {
      return "";
    }

    const isOpen = normalizedTerm ? true : currentAdminCategory === category;

    return getAdminCategorySectionMarkup(category, categoryProducts, isOpen);
  }).join("");
}

function updateHeaderStats() {
  if (headerCartCount) {
    headerCartCount.innerHTML = `${cartItems.length} Items`;
  }
}

function updateCartDisplay(productName, quantityAdded = 1) {
  updateHeaderStats();

  if (!cartItemsList || !selectedProductText || !cartCountText || !cartTotalText) {
    return;
  }

  const currentProductName = productName || (cartItems.length > 0 ? cartItems[cartItems.length - 1].name : "None");
  const qtyAddedText = quantityAdded > 1 ? ` (x${quantityAdded})` : "";
  
  const totalPrice = cartItems.reduce(function (sum, item) {
    return sum + (Number(item.price) * (Number(item.quantity) || 1));
  }, 0);

  const totalItemsCount = cartItems.reduce(function (sum, item) {
    return sum + (Number(item.quantity) || 1);
  }, 0);

  selectedProductText.innerHTML = `Selected Product: <strong>${escapeHtml(currentProductName)}</strong>${qtyAddedText}`;
  cartCountText.innerHTML = `Total Items: ${totalItemsCount}`;
  cartTotalText.innerHTML = `Estimated Total: $${totalPrice.toFixed(2)}`;

  if (cartItems.length === 0) {
    cartItemsList.innerHTML = "<li>No items added yet.</li>";
    return;
  }

  cartItemsList.innerHTML = cartItems.map(function (item, index) {
    const qty = item.quantity || 1;
    const qtyText = qty > 1 ? `<span class="cart-item-qty">x${qty}</span>` : '';
    return `
      <li>
        <div class="cart-item-copy">
          <span>${escapeHtml(item.name)} ${qtyText}</span>
          <strong>$${(item.price * qty).toFixed(2)}</strong>
        </div>
        <button type="button" class="cart-remove-btn" data-cart-index="${index}">Remove</button>
      </li>
    `;
  }).join("");
}

function removeCartItem(index) {
  if (index < 0 || index >= cartItems.length) {
    return;
  }

  cartItems.splice(index, 1);
  saveCartItems();
  updateCartDisplay();
}

function handleCartItemClicks(event) {
  const removeButton = event.target.closest(".cart-remove-btn");

  if (!removeButton) {
    return;
  }

  removeCartItem(Number(removeButton.getAttribute("data-cart-index")));
}

function openCartModal() {
  if (!cartModal) {
    return;
  }

  cartModal.classList.remove("hidden");
  document.body.classList.add("cart-open");
}

function closeCartModal() {
  if (!cartModal) {
    return;
  }

  cartModal.classList.add("hidden");
  document.body.classList.remove("cart-open");
}

function handleCheckout() {
  if (cartItems.length === 0) {
    alert("Your cart is empty. Please add items before checking out.");
    return;
  }
  window.location.href = "checkout.html";
}

function resetAdminForm(message) {
  if (!adminForm) {
    return;
  }

  adminForm.reset();
  adminEditIdInput.value = "";
  if (adminDescriptionInput) adminDescriptionInput.value = "";
  if (adminRatingInput) adminRatingInput.value = "";
  adminSubmitButton.innerHTML = "Add Product to Store";
  adminCancelButton.classList.add("hidden-btn");

  if (adminMessage && message) {
    adminMessage.innerHTML = message;
  }
}

function saveOrUpdateProduct(productData) {
  const catalog = getCatalogProducts();
  const editId = adminEditIdInput.value;

  if (!catalog[productData.category]) {
    catalog[productData.category] = [];
  }

  if (editId) {
    Object.keys(catalog).forEach(function (category) {
      catalog[category] = catalog[category].filter(function (product) {
        return product.id !== editId;
      });
    });

    catalog[productData.category].push({
      id: editId,
      name: productData.name,
      price: productData.price,
      stock: productData.stock,
      description: productData.description || "",
      rating: Number(productData.rating) || 0,
      reviewsCount: 0,
      reviewsList: [],
      image: productData.image
    });
  } else {
    catalog[productData.category].push({
      id: createProductId(productData.category),
      name: productData.name,
      price: productData.price,
      stock: productData.stock,
      description: productData.description || "",
      rating: Number(productData.rating) || 4.5,
      reviewsCount: 0,
      reviewsList: [],
      image: productData.image
    });
  }

  saveCatalogProducts(catalog);
}

function handleAdminFormSubmit(event) {
  event.preventDefault();

  const category = adminCategoryInput.value;
  const productName = adminNameInput.value.trim();
  const productPrice = parseFloat(adminPriceInput.value);
  const stock = parseInt(adminStockInput.value, 10) || 0;
  const productDescription = adminDescriptionInput.value.trim();
  const productRating = Number(adminRatingInput.value);
  const productImage = adminImageInput.value.trim();
  const isEditMode = Boolean(adminEditIdInput.value);

  if (!category || !productName || !productPrice || !productImage || !productDescription) {
    adminMessage.innerHTML = "Please fill in every field before saving the product.";
    return;
  }

  saveOrUpdateProduct({
    category: category,
    name: productName,
    price: productPrice,
    stock: stock,
    description: productDescription,
    rating: productRating,
    image: productImage
  });

  renderCategoryProducts();
  renderFeaturedProducts();
  renderAdminProductsList(currentSearchTerm);

  resetAdminForm(
    isEditMode
      ? `${escapeHtml(productName)} was updated successfully.`
      : `${escapeHtml(productName)} was added to ${escapeHtml(categoryLabels[category])}.`
  );
}

function startEditingProduct(productId, category) {
  const catalog = getCatalogProducts();
  const matchedProduct = (catalog[category] || []).find(function (product) {
    return product.id === productId;
  });

  if (!matchedProduct) {
    return;
  }

  adminEditIdInput.value = matchedProduct.id;
  adminCategoryInput.value = category;
  adminNameInput.value = matchedProduct.name;
  adminPriceInput.value = matchedProduct.price;
  adminDescriptionInput.value = matchedProduct.description || "";
  adminRatingInput.value = matchedProduct.rating || "";
  adminImageInput.value = matchedProduct.image;
  if (adminStockInput) adminStockInput.value = matchedProduct.stock !== undefined ? matchedProduct.stock : 10;
  
  adminSubmitButton.textContent = "Update Product";
  adminCancelButton.classList.remove("hidden-btn");
  adminMessage.innerHTML = `Editing ${escapeHtml(matchedProduct.name)}.`;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteProduct(productId, category) {
  const catalog = getCatalogProducts();
  const matchedProduct = (catalog[category] || []).find(function (product) {
    return product.id === productId;
  });

  if (!matchedProduct) {
    return;
  }

  const shouldDelete = confirm(`Delete ${matchedProduct.name} from ${categoryLabels[category]}?`);

  if (!shouldDelete) {
    return;
  }

  catalog[category] = catalog[category].filter(function (product) {
    return product.id !== productId;
  });

  saveCatalogProducts(catalog);
  renderCategoryProducts();
  renderFeaturedProducts();
  renderAdminProductsList(currentSearchTerm);
  resetAdminForm(`${escapeHtml(matchedProduct.name)} was deleted from the catalog.`);
}

function handleAdminListClicks(event) {
  const categoryToggle = event.target.closest("[data-category-toggle]");
  const editButton = event.target.closest(".admin-edit-btn");
  const deleteButton = event.target.closest(".admin-delete-btn");
  const reviewsButton = event.target.closest(".admin-reviews-btn");
  const deleteReviewBtn = event.target.closest(".admin-delete-review-btn");
  const verifyReviewBtn = event.target.closest(".admin-verify-review-btn");

  if (categoryToggle) {
    const selectedCategory = categoryToggle.getAttribute("data-category-toggle");
    currentAdminCategory = currentAdminCategory === selectedCategory ? "" : selectedCategory;
    renderAdminProductsList(currentSearchTerm);
    return;
  }

  if (editButton) {
    startEditingProduct(editButton.getAttribute("data-id"), editButton.getAttribute("data-category"));
  }

  if (deleteButton) {
    deleteProduct(deleteButton.getAttribute("data-id"), deleteButton.getAttribute("data-category"));
  }

  if (reviewsButton) {
    toggleAdminProductReviews(reviewsButton.getAttribute("data-id"), reviewsButton.getAttribute("data-category"));
  }

  if (deleteReviewBtn) {
    deleteReviewAdmin(
        deleteReviewBtn.getAttribute("data-product-id"),
        deleteReviewBtn.getAttribute("data-category"),
        parseInt(deleteReviewBtn.getAttribute("data-index"), 10)
    );
  }

  if (verifyReviewBtn) {
    verifyReviewAdmin(
        verifyReviewBtn.getAttribute("data-product-id"),
        verifyReviewBtn.getAttribute("data-category"),
        parseInt(verifyReviewBtn.getAttribute("data-index"), 10)
    );
  }
}

function toggleAdminProductReviews(productId, category) {
  const reviewsListDiv = document.getElementById(`admin-reviews-${productId}`);
  if (!reviewsListDiv) return;

  if (!reviewsListDiv.classList.contains("hidden")) {
    reviewsListDiv.classList.add("hidden");
    return;
  }

  const catalog = getCatalogProducts();
  const product = (catalog[category] || []).find(p => p.id === productId);
  if (!product) return;

  reviewsListDiv.classList.remove("hidden");
  
  if (!product.reviewsList || product.reviewsList.length === 0) {
    reviewsListDiv.innerHTML = '<p style="color: #777; font-style: italic;">No reviews for this product.</p>';
    return;
  }

  reviewsListDiv.innerHTML = `
    <h4 style="margin-bottom: 1rem; border-bottom: 1px solid var(--line); padding-bottom: 0.5rem;">Manage Reviews</h4>
    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${product.reviewsList.map((rev, index) => `
        <div style="display: flex; justify-content: space-between; align-items: flex-start; background: #fff; padding: 0.8rem; border-radius: 6px; border: 1px solid var(--line);">
          <div style="flex: 1;">
            <div style="margin-bottom: 0.3rem;">
              <strong>${escapeHtml(rev.user)}</strong> 
              <span style="font-size: 0.85rem; color: #f39c12; margin-left: 0.5rem;">${getStarsHtml(rev.rating)}</span>
              <span style="font-size: 0.75rem; color: #999; margin-left: 0.5rem;">${escapeHtml(rev.date)}</span>
              ${rev.isVerified ? 
                '<span style="color: #2e7d32; font-size: 0.7rem; font-weight: bold; margin-left: 0.5rem;">[Verified Accuracy]</span>' : 
                '<span style="color: #d32f2f; font-size: 0.7rem; font-weight: bold; margin-left: 0.5rem;">[Pending Verification]</span>'}
            </div>
            <p style="font-size: 0.9rem; color: #555; line-height: 1.4;">${escapeHtml(rev.comment)}</p>
          </div>
          <div style="display: flex; gap: 0.5rem; margin-left: 1rem;">
            ${!rev.isVerified ? `
              <button type="button" class="header-action-btn primary-btn admin-verify-review-btn" 
                      data-product-id="${productId}" data-category="${category}" data-index="${index}"
                      style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Verify</button>
            ` : ''}
            <button type="button" class="header-action-btn danger-btn admin-delete-review-btn" 
                    data-product-id="${productId}" data-category="${category}" data-index="${index}"
                    style="padding: 0.4rem 0.8rem; font-size: 0.8rem;">Delete</button>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

function deleteReviewAdmin(productId, category, reviewIndex) {
    const catalog = getCatalogProducts();
    const product = (catalog[category] || []).find(p => p.id === productId);
    if (!product || !product.reviewsList) return;

    const review = product.reviewsList[reviewIndex];
    if (!confirm(`Are you sure you want to delete the review from ${review.user}?`)) return;

    product.reviewsList.splice(reviewIndex, 1);
    product.reviewsCount = product.reviewsList.length;

    if (product.reviewsCount > 0) {
        const totalRating = product.reviewsList.reduce((sum, r) => sum + r.rating, 0);
        product.rating = parseFloat((totalRating / product.reviewsCount).toFixed(1));
    } else {
        product.rating = 0;
    }

    saveCatalogProducts(catalog);
    
    // Refresh UI
    renderAdminProductsList(currentSearchTerm);
    toggleAdminProductReviews(productId, category); // Keep it open
    renderCategoryProducts();
    renderFeaturedProducts();
}

function verifyReviewAdmin(productId, category, reviewIndex) {
    const catalog = getCatalogProducts();
    const product = (catalog[category] || []).find(p => p.id === productId);
    if (!product || !product.reviewsList) return;

    product.reviewsList[reviewIndex].isVerified = true;
    
    // Update product rating based on new verified list
    const verifiedReviews = product.reviewsList.filter(rev => rev.isVerified);
    product.reviewsCount = verifiedReviews.length;
    if (product.reviewsCount > 0) {
        const totalRating = verifiedReviews.reduce((sum, r) => sum + r.rating, 0);
        product.rating = parseFloat((totalRating / product.reviewsCount).toFixed(1));
    }

    saveCatalogProducts(catalog);
    
    // Refresh UI
    renderAdminProductsList(currentSearchTerm);
    toggleAdminProductReviews(productId, category);
    renderCategoryProducts();
    renderFeaturedProducts();
}

function addItemToCart(productName, productPrice, quantity = 1) {
  const existingItem = cartItems.find(item => item.name === productName);
  if (existingItem) {
    existingItem.quantity = (existingItem.quantity || 1) + quantity;
  } else {
    cartItems.push({
      name: productName,
      price: Number(productPrice) || 0,
      quantity: quantity
    });
  }

  saveCartItems();
  updateCartDisplay(productName, quantity);
}

function handleBuyClicks(event) {
  const buyButton = event.target.closest(".buy-btn");
  const addCartButton = event.target.closest(".add-cart-btn");
  const clickedButton = buyButton || addCartButton;

  if (!clickedButton) {
    return;
  }

  let quantity = 1;
  if (clickedButton.id === "detail-add-cart-btn" || clickedButton.id === "detail-buy-btn") {
    const qtyInput = document.getElementById("product-quantity");
    if (qtyInput) {
      quantity = parseInt(qtyInput.value, 10) || 1;
    }
  }

  addItemToCart(
    clickedButton.getAttribute("data-product"),
    clickedButton.getAttribute("data-price"),
    quantity
  );

  if (buyButton) {
    openCartModal();
  } else {
    // Show a small animation or open cart modal for add-cart too
    openCartModal();
  }
}

function initializeScrollAnimations() {
  if (typeof window.IntersectionObserver !== "function") {
    return;
  }

  const animatedElements = document.querySelectorAll(
    ".hero-panel, .feature-strip, .products-section, .page-heading, .admin-layout"
  );

  if (animatedElements.length === 0) {
    return;
  }

  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  animatedElements.forEach(function (element) {
    revealObserver.observe(element);
  });
}

function renderProductDetailsPage() {
  console.log("renderProductDetailsPage called");
  if (!productDetailsContainer) {
    console.log("No container");
    return;
  }

  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');
  console.log("Product ID:", productId);

  if (!productId) {
    productDetailsContainer.innerHTML = '<div style="text-align: center; padding: 4rem;"><h2>Product not found.</h2><a href="index.html" class="primary-btn header-action-btn" style="display:inline-block; margin-top:1rem;">Return Home</a></div>';
    return;
  }

  const allProducts = getCatalogProducts();
  let foundProduct = null;
  let foundCategory = null;

  for (const [category, products] of Object.entries(allProducts)) {
    const match = products.find(p => p.id === productId);
    if (match) {
      foundProduct = match;
      foundCategory = category;
      break;
    }
  }

  if (!foundProduct) {
    productDetailsContainer.innerHTML = '<div style="text-align: center; padding: 4rem;"><h2>Product not found.</h2><a href="index.html" class="primary-btn header-action-btn" style="display:inline-block; margin-top:1rem;">Return Home</a></div>';
    return;
  }

  const descriptionText = foundProduct.description || "A premium product built for your everyday needs.";
  const allReviews = foundProduct.reviewsList || [];
  const verifiedReviews = allReviews.filter(rev => rev.isVerified);
  const pendingReviews = allReviews.filter(rev => !rev.isVerified);
  
  const reviewsCount = verifiedReviews.length;
  let rating = 0;
  if (reviewsCount > 0) {
    const totalRating = verifiedReviews.reduce((sum, r) => sum + r.rating, 0);
    rating = parseFloat((totalRating / reviewsCount).toFixed(1));
  } else {
    rating = 0;
  }
  
  const starsHtml = getStarsHtml(rating);
  
  let reviewsHtml = "";
  
  if (allReviews.length === 0) {
    reviewsHtml = '<p style="text-align: center; color: #777; padding: 2rem;">No reviews yet. Be the first to share your thoughts!</p>';
  } else {
    // Show pending reviews first for the user who just submitted
    const renderReview = (rev, isPending) => `
      <div class="product-review-item" style="padding: 1.5rem 0; border-bottom: 1px solid var(--line); opacity: ${isPending ? '0.7' : '1'};">
        <div class="review-meta" style="margin-bottom: 0.5rem; display: flex; align-items: center; gap: 1rem; flex-wrap: wrap;">
          <strong style="color: var(--primary);">${escapeHtml(rev.user)}</strong>
          <span class="review-stars" style="font-size: 0.9rem;">${getStarsHtml(rev.rating)}</span>
          <span class="review-date" style="font-size: 0.8rem; color: #777;">${escapeHtml(rev.date)}</span>
          ${isPending ? 
            `<span class="pending-badge" style="background: #fff3e0; color: #ef6c00; font-size: 0.75rem; padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: bold; border: 1px solid #ffe0b2;">Pending Verification</span>` :
            `<span class="verified-badge" style="background: #e8f5e9; color: #2e7d32; font-size: 0.75rem; padding: 0.2rem 0.5rem; border-radius: 4px; font-weight: bold; display: flex; align-items: center; gap: 0.3rem;">
              <svg style="width: 12px; height: 12px;" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path></svg>
              Accurate Review
            </span>`
          }
        </div>
        <p class="review-comment" style="line-height: 1.5; color: #444;">${escapeHtml(rev.comment)}</p>
      </div>
    `;

    reviewsHtml = pendingReviews.map(rev => renderReview(rev, true)).join("") + 
                  verifiedReviews.map(rev => renderReview(rev, false)).join("");
  }

  productDetailsContainer.innerHTML = `
    <div class="product-details-layout" style="margin-bottom: 3rem;">
      <div class="product-details-image">
        <img src="${escapeHtml(foundProduct.image)}" alt="${escapeHtml(foundProduct.name)}">
      </div>
      <div class="product-details-info">
        <span class="product-tag" style="position:static; margin-bottom:1rem; box-shadow:none;">${escapeHtml(categoryLabels[foundCategory])}</span>
        <h1>${escapeHtml(foundProduct.name)}</h1>
        <div class="product-rating" style="margin-bottom: 1.5rem; font-size: 1.2rem; display: flex; align-items: center; gap: 0.5rem;">
          ${starsHtml} <span class="rating-text" style="font-size: 1rem; color: #555;">${rating} (${reviewsCount} reviews)</span>
        </div>
        <p class="product-details-price">$${foundProduct.price}</p>
        <p class="product-details-desc" style="margin-bottom: 2rem; color: #666; font-size: 1.05rem;">${escapeHtml(descriptionText.substring(0, 150))}...</p>
        
        <div class="product-quantity-selector" style="margin-bottom: 1.5rem; display: flex; align-items: center; gap: 1rem;">
          <label for="product-quantity" style="font-weight: bold;">Quantity:</label>
          <input type="number" id="product-quantity" value="1" min="1" max="99" style="width: 70px; padding: 0.6rem; border: 1px solid var(--line); border-radius: 8px; font-family: inherit;">
        </div>
        <div class="product-details-actions" style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; width: 100%; margin-bottom: 3rem;">
          <button class="header-action-btn primary-btn buy-btn" 
            data-id="${foundProduct.id}" 
            data-category="${foundCategory}"
            data-product="${escapeHtml(foundProduct.name)}" data-price="${foundProduct.price}"
            ${foundProduct.stock <= 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
            ${foundProduct.stock <= 0 ? 'Out of Stock' : 'Buy Now'}
          </button>
          <button class="header-action-btn secondary-btn add-cart-btn" 
            data-id="${foundProduct.id}" 
            data-category="${foundCategory}"
            data-product="${escapeHtml(foundProduct.name)}" data-price="${foundProduct.price}"
            ${foundProduct.stock <= 0 ? 'disabled style="opacity: 0.5; cursor: not-allowed;"' : ''}>
            Add to Cart
          </button>
        </div>
        
        <div class="product-details-meta" style="padding-top: 2rem; border-top: 1px solid var(--line);">
          <p style="margin-bottom: 0.5rem;"><strong>Category:</strong> ${escapeHtml(categoryLabels[foundCategory])}</p>
          <p style="margin-bottom: 0.5rem;"><strong>Available Stock:</strong> <span style="color: ${foundProduct.stock > 0 ? '#2e7d32' : '#c62828'}; font-weight: bold;">${foundProduct.stock > 0 ? foundProduct.stock + ' units' : 'Out of Stock'}</span></p>
          <p style="margin-bottom: 0.5rem;"><strong>Product ID:</strong> ${escapeHtml(foundProduct.id)}</p>
          <p><strong>Availability:</strong> <span style="color: ${foundProduct.stock > 0 ? '#2e7d32' : '#c62828'};">${foundProduct.stock > 0 ? 'In Stock' : 'Out of Stock'}</span></p>
        </div>
      </div>
    </div>

    <div class="product-tabs-container" style="margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--line);">
      <div class="product-tabs" style="display: flex; gap: 3rem; border-bottom: 1px solid var(--line); margin-bottom: 2.5rem;">
        <button class="tab-btn active" data-tab="desc" style="padding: 1rem 0; background: none; border: none; font-weight: bold; font-size: 1.1rem; cursor: pointer; color: var(--primary); border-bottom: 2px solid var(--primary); margin-bottom: -1px;">Description</button>
        <button class="tab-btn" data-tab="specs" style="padding: 1rem 0; background: none; border: none; font-weight: bold; font-size: 1.1rem; cursor: pointer; color: #777;">Specifications</button>
        <button class="tab-btn" data-tab="reviews" style="padding: 1rem 0; background: none; border: none; font-weight: bold; font-size: 1.1rem; cursor: pointer; color: #777;">Reviews (${reviewsCount})</button>
      </div>
      
      <div class="tab-content" id="tab-desc">
        <p style="line-height: 1.8; font-size: 1.1rem; color: #444; max-width: 800px;">${escapeHtml(descriptionText)}</p>
      </div>
      
      <div class="tab-content hidden" id="tab-specs">
        <div style="max-width: 600px;">
          <ul style="list-style: none; padding: 0;">
            <li style="padding: 1rem 0; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between;"><strong>Material</strong> <span style="color: #666;">Premium Grade Sustainable Material</span></li>
            <li style="padding: 1rem 0; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between;"><strong>Dimensions</strong> <span style="color: #666;">Standard 10 x 10 x 5 inches</span></li>
            <li style="padding: 1rem 0; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between;"><strong>Warranty</strong> <span style="color: #666;">2 Year Global Manufacturer Warranty</span></li>
            <li style="padding: 1rem 0; border-bottom: 1px solid var(--line); display: flex; justify-content: space-between;"><strong>Weight</strong> <span style="color: #666;">0.75 kg / 1.65 lbs</span></li>
            <li style="padding: 1rem 0; display: flex; justify-content: space-between;"><strong>Care</strong> <span style="color: #666;">Wipe clean with a damp cloth</span></li>
          </ul>
        </div>
      </div>
      
      <div class="tab-content hidden" id="tab-reviews">
        <div class="write-review-panel" style="background: var(--surface-soft); padding: 2rem; border-radius: 12px; margin-bottom: 3rem;">
          <h3 style="margin-bottom: 1.5rem;">Write a Customer Review</h3>
          <form id="customer-review-form">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
              <div>
                <label style="display: block; font-weight: bold; margin-bottom: 0.5rem;">Your Name</label>
                <input type="text" id="review-user" placeholder="Enter your name" required style="width: 100%; padding: 0.8rem; border: 1px solid var(--line); border-radius: 8px; font-family: inherit;">
              </div>
              <div>
                <label style="display: block; font-weight: bold; margin-bottom: 0.5rem;">Rating (1-5)</label>
                <select id="review-rating" required style="width: 100%; padding: 0.8rem; border: 1px solid var(--line); border-radius: 8px; font-family: inherit;">
                  <option value="5">5 Stars - Excellent</option>
                  <option value="4">4 Stars - Very Good</option>
                  <option value="3">3 Stars - Good</option>
                  <option value="2">2 Stars - Fair</option>
                  <option value="1">1 Star - Poor</option>
                </select>
              </div>
            </div>
            <div style="margin-bottom: 1.5rem;">
              <label style="display: block; font-weight: bold; margin-bottom: 0.5rem;">Your Comment</label>
              <textarea id="review-comment" rows="4" placeholder="Share your experience with this product..." required style="width: 100%; padding: 0.8rem; border: 1px solid var(--line); border-radius: 8px; font-family: inherit;"></textarea>
            </div>
            <button type="submit" class="primary-btn header-action-btn" style="padding: 1rem 2rem;">Submit Review</button>
          </form>
        </div>
        
        <div class="product-reviews-list">
          ${reviewsHtml || '<p>No reviews yet for this product. Be the first to review!</p>'}
        </div>
      </div>
    </div>
  `;

  const tabButtons = productDetailsContainer.querySelectorAll(".tab-btn");
  tabButtons.forEach(btn => {
    btn.addEventListener("click", function() {
      const target = this.getAttribute("data-tab");
      
      tabButtons.forEach(b => {
          b.classList.remove("active");
          b.style.color = "#777";
          b.style.borderBottom = "none";
      });
      
      this.classList.add("active");
      this.style.color = "var(--primary)";
      this.style.borderBottom = "2px solid var(--primary)";
      
      productDetailsContainer.querySelectorAll(".tab-content").forEach(content => {
        content.classList.add("hidden");
      });
      productDetailsContainer.querySelector(`#tab-${target}`).classList.remove("hidden");
    });
  });

  const reviewForm = productDetailsContainer.querySelector("#customer-review-form");
  if (reviewForm) {
    reviewForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const userName = document.getElementById("review-user").value.trim();
      const ratingVal = parseInt(document.getElementById("review-rating").value, 10);
      const commentText = document.getElementById("review-comment").value.trim();
      
      const newReview = {
        user: userName,
        rating: ratingVal,
        comment: commentText,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        isVerified: false
      };
      
      if (!foundProduct.reviewsList) foundProduct.reviewsList = [];
      foundProduct.reviewsList.unshift(newReview);
      
      foundProduct.reviewsCount = foundProduct.reviewsList.length;
      const totalRating = foundProduct.reviewsList.reduce((sum, r) => sum + r.rating, 0);
      foundProduct.rating = parseFloat((totalRating / foundProduct.reviewsCount).toFixed(1));
      
      saveCatalogProducts(allProducts);
      alert("Thank you! Your review has been submitted and will be displayed once verified for accuracy.");
      renderProductDetailsPage();
      
      setTimeout(() => {
          const revBtn = productDetailsContainer.querySelector('[data-tab="reviews"]');
          if (revBtn) revBtn.click();
      }, 50);
    });
  }

  if (relatedProductsGrid && relatedProductsSection) {
    const relatedItems = allProducts[foundCategory].filter(p => p.id !== foundProduct.id).slice(0, 4);
    if (relatedItems.length > 0) {
      relatedProductsSection.style.display = 'block';
      let relatedMarkup = '';
      relatedItems.forEach((p, index) => {
        relatedMarkup += getProductCardMarkup(p, foundCategory, index);
      });
      relatedProductsGrid.innerHTML = relatedMarkup;
    }
  }
}

function handleSearchInput(event) {
  currentSearchTerm = event.target.value.trim();
  updateSearchInUrl(currentSearchTerm);
  renderAdminProductsList(currentSearchTerm);
  applySearchFilters();
}

function handleSearchKeydown(event) {
  if (event.key !== "Enter") {
    return;
  }

  const matchedCategory = findCategoryBySearchTerm(event.target.value);
  const matchedProduct = findProductBySearchTerm(event.target.value);

  if (!matchedCategory) {
    if (!matchedProduct) {
      return;
    }

    event.preventDefault();
    window.location.href = `${matchedProduct.category}.html?search=${encodeURIComponent(event.target.value.trim())}`;
    return;
  }

  event.preventDefault();
  window.location.href = `${matchedCategory}.html?search=${encodeURIComponent(event.target.value.trim())}`;
}

function getPrimaryMenuLinks() {
  return [
    { href: "index.html", label: "Home" },
    { href: "index.html#featured-products-section", label: "Trending Products" },
    { href: "index.html#market-categories", label: "Browse All Categories" }
  ];
}

function getCategoryMenuLinks() {
  return [
    { href: "electronics.html", label: "Electronics" },
    { href: "fashion.html", label: "Fashion" },
    { href: "home-living.html", label: "Home & Living" },
    { href: "groceries.html", label: "Groceries" },
    { href: "beauty.html", label: "Beauty" },
    { href: "sports.html", label: "Sports" },
    { href: "books.html", label: "Books" }
  ];
}

function getCurrentPageName() {
  const currentFile = window.location.pathname.split("/").pop() || "index.html";
  const currentPageMap = {
    "index.html": "Home",
    "admin.html": "Admin Panel",
    "electronics.html": "Electronics",
    "fashion.html": "Fashion",
    "home-living.html": "Home & Living",
    "groceries.html": "Groceries",
    "beauty.html": "Beauty",
    "sports.html": "Sports",
    "books.html": "Books"
  };

  return currentPageMap[currentFile] || "AmberNest";
}

function createMenuLinkMarkup(links) {
  return links.map(function (link) {
    return `<a href="${link.href}" class="site-menu-link">${link.label}</a>`;
  }).join("");
}

function ensureSiteMenu() {
  if (siteMenuOverlay) {
    return siteMenuOverlay;
  }

  siteMenuOverlay = document.createElement("div");
  siteMenuOverlay.className = "site-menu-overlay hidden";
  siteMenuOverlay.id = "site-menu-overlay";
  siteMenuOverlay.innerHTML = `
    <div class="site-menu-dialog" role="dialog" aria-modal="true" aria-labelledby="site-menu-title">
      <div class="site-menu-head">
        <div class="site-menu-brand">
          <div class="logo-mark footer-logo" aria-hidden="true">AN</div>
          <div>
            <span class="brand-kicker site-menu-kicker">Site Menu</span>
            <h2 id="site-menu-title">${escapeHtml(getCurrentPageName())}</h2>
          </div>
        </div>
        <button type="button" class="site-menu-close" id="site-menu-close" aria-label="Close menu">x</button>
      </div>
      <div class="site-menu-body">
        <section class="site-menu-section">
          <h3>Pages</h3>
          <div class="site-menu-links">
            ${createMenuLinkMarkup(getPrimaryMenuLinks())}
          </div>
        </section>
        <section class="site-menu-section">
          <h3>Categories</h3>
          <div class="site-menu-links">
            ${createMenuLinkMarkup(getCategoryMenuLinks())}
          </div>
        </section>
      </div>
    </div>
  `;

  document.body.appendChild(siteMenuOverlay);

  const closeButton = siteMenuOverlay.querySelector("#site-menu-close");
  const allLinks = siteMenuOverlay.querySelectorAll(".site-menu-link");

  if (closeButton) {
    closeButton.addEventListener("click", closeSiteMenu);
  }

  allLinks.forEach(function (link) {
    link.addEventListener("click", closeSiteMenu);
  });

  siteMenuOverlay.addEventListener("click", function (event) {
    if (event.target === siteMenuOverlay) {
      closeSiteMenu();
    }
  });

  return siteMenuOverlay;
}

function openSiteMenu() {
  const overlay = ensureSiteMenu();
  overlay.classList.remove("hidden");
  document.body.classList.add("menu-open");
}

function closeSiteMenu() {
  if (!siteMenuOverlay) {
    return;
  }

  siteMenuOverlay.classList.add("hidden");
  document.body.classList.remove("menu-open");
}

function updateAdminAccessUi() {
  if (!isAdminPage()) {
    return;
  }

  const isAllowed = hasAdminAccess();

  if (adminLoginPanel) {
    adminLoginPanel.classList.toggle("hidden-admin-layout", isAllowed);
  }

  if (adminForm) {
    const adminTools = document.getElementById("admin-tools");

    if (adminTools) {
      adminTools.classList.toggle("hidden-admin-layout", !isAllowed);
    }
  }
}

function handleAdminLoginSubmit(event) {
  event.preventDefault();

  const username = adminLoginUsername ? adminLoginUsername.value.trim() : "";
  const password = adminLoginPassword ? adminLoginPassword.value.trim() : "";

  if (username === "admin" && password === "admin") {
    setAdminAccess(true);
    updateAdminAccessUi();

    if (adminLoginMessage) {
      adminLoginMessage.textContent = "Access granted. Welcome to the admin panel.";
    }

    if (adminLoginForm) {
      adminLoginForm.reset();
    }

    return;
  }

  if (adminLoginMessage) {
    adminLoginMessage.textContent = "Incorrect username or password. Try admin / admin.";
  }
}

currentSearchTerm = getSearchTermFromUrl();

if (searchInput && currentSearchTerm) {
  searchInput.value = currentSearchTerm;
}

if (isAdminPage()) {
  setAdminAccess(false);
}

renderCategoryProducts();
renderFeaturedProducts();
renderAdminProductsList(currentSearchTerm);
updateCartDisplay();
initializeScrollAnimations();
applySearchFilters();
updateAdminAccessUi();

document.addEventListener("click", handleBuyClicks);

if (adminForm) {
  adminForm.addEventListener("submit", handleAdminFormSubmit);
}

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", handleAdminLoginSubmit);
}

if (adminCancelButton) {
  adminCancelButton.addEventListener("click", function () {
    resetAdminForm("Edit cancelled. You can add a new product now.");
  });
}

if (adminProductsList) {
  adminProductsList.addEventListener("click", handleAdminListClicks);
}

if (openCartButton) {
  openCartButton.addEventListener("click", openCartModal);
}

if (closeCartButton) {
  closeCartButton.addEventListener("click", closeCartModal);
}

if (checkoutButton) {
  checkoutButton.addEventListener("click", function(e) {
    if (cartItems.length === 0) {
      e.preventDefault();
      alert("Your cart is empty! Add at least one item before proceeding to checkout.");
    }
  });
}

if (cartModal) {
  cartModal.addEventListener("click", function (event) {
    if (event.target === cartModal) {
      closeCartModal();
    }
  });
}

if (cartItemsList) {
  cartItemsList.addEventListener("click", handleCartItemClicks);
}

if (searchInput) {
  searchInput.addEventListener("input", handleSearchInput);
  searchInput.addEventListener("keydown", handleSearchKeydown);
}

if (menuButton) {
  menuButton.addEventListener("click", openSiteMenu);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeSiteMenu();
  }
});
