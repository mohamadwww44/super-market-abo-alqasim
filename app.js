const WHATSAPP_NUMBER = "963934260502";

const HERO_SLIDES = [
  {
    badge: "وفّر 20%",
    title: "إندومي أكواب",
    priceText: "3 بـ 12,000 ل.س",
    subPriceText: "5,000 ل.س / للقطعة",
    cartName: "إندومي أكواب (عرض 3)",
    cartPrice: 12000,
    unitPrice: 5000,
    offerQty: 3,
    offerPrice: 12000,
    image: "صور 1/اندومي علب.jpg"
  },
  {
    badge: "عرض خاص",
    title: "زيت دوار الشمس 1 لتر",
    priceText: "2 بـ 52,000 ل.س",
    subPriceText: "28,000 ل.س / للقطعة",
    cartName: "زيت دوار الشمس 1 لتر (عرض 2)",
    cartPrice: 52000,
    unitPrice: 28000,
    offerQty: 2,
    offerPrice: 52000,
    image: "صور 1/زيت قلي.jpg"
  },
  {
    badge: "وفّر 15%",
    title: "ريد بوول مشروب طاقة",
    priceText: "3 بـ 50.000 ل.س",
    subPriceText: "20.000 ل.س / للقطعة",
    cartName: " ريد بوول مشروب طاقة (عرض 3)",
    cartPrice: 50000,
    unitPrice: 20000,
    offerQty: 3,
    offerPrice: 50000,
    image: "صور 1/ريد بوول.jpg"
  }
];

const DEALS_PRODUCTS = [
  {
    id: "kinder-bueno",
    name: "كيندر بوينو",
    badge: "3 بـ 12,000",
    price: 5000,
    offerQty: 3,
    offerPrice: 12000,
    priceLabel: "5,000 ل.س / القطعة",
    category: "offers",
    image: "صور 1/كندر شوكولا.jpg"
  },
  {
    id: "lays-family",
    name: "شيبس كرانش عائلي",
    badge: "عرض",
    price: 9000,
    priceLabel: "9,000 ل.س",
    category: "offers",
    image: "صور 1/ليز.jpg"
  },
  {
    id: "mint-gum",
    name: "علكة نعناع",
    badge: "وفّر 15%",
    price: 4500,
    discountPercent: 15,
    priceLabel: "4,500 ل.س / ظرف",
    category: "offers",
    image: "صور 1/علك.jpg"
  },
  {
    id: "nutella-350",
    name: "نوتيلا 350 غ",
    badge: "تخفيض",
    price: 68000,
    priceLabel: "68,000 ل.س",
    category: "offers",
    image: "صور 1/نوتيلا.jpg"
  }
];

const DRINKS_PRODUCTS = [
  { name: "بيبسي 330 مل", badge: "عالمي", price: 6000, priceLabel: "6,000 ل.س", category: "drinks", image: "صور 1/rro.jpg.jpg" },
  { name: "كوكا كولا 1 لتر", badge: "عالمي", price: 12000, priceLabel: "12,000 ل.س", category: "drinks", image: "صور 1/كوكاكولا.jpg" },
  { name: "ريد بول مشروب طاقة", badge: "عالمي", price: 18000, priceLabel: "18,000 ل.س", category: "drinks", image: "صور 1/ريد بوول.jpg" },
  { name: "سفن اب 330 مل", badge: "", price: 6000, priceLabel: "6,000 ل.س", category: "drinks", image: "صور 1/سفن اب.jpg" },
  { name: "قهوة سريعة التحضير", badge: "", price: 22000, priceLabel: "22,000 ل.س", category: "drinks", image: "صور 1/قهوة.jpg" },
  { name: "عصير راني برتقال", badge: "", price: 7500, priceLabel: "7,500 ل.س", category: "drinks", image: "صور 1/عصير.jpg" }
];

const CLEANING_PRODUCTS = [
  { name: "سائل جلي فيري 750 مل", badge: "أصلي", price: 28000, priceLabel: "28,000 ل.س", category: "cleaning", image: "صور 1/سائل جلي.jpg" },
  { name: "دروبوس بطعم الكولا", badge: "أصلي", price: 28000, priceLabel: "28,000 ل.س", category: "cleaning", image: "صور 1/دروبوس كولا.jpg" },
  { name: "زيت الزيتون", badge: "أصلي", price: 28000, priceLabel: "28,000 ل.س", category: "cleaning", image: "صور 1/زيت زيتون.jpg" },
  { name: "فريز فريش", badge: "أصلي", price: 28000, priceLabel: "28,000 ل.س", category: "cleaning", image: "صور 1/فريز.jpg" }
];

const FOOD_PRODUCTS = [
  { name: "أرز كابوس 1 كغ", badge: "ممتاز", price: 24000, priceLabel: "24,000 ل.س", category: "food", image: "صور 1/رز كابوس.jpg" },
  { name: "فروج طازج", badge: "", price: 14000, priceLabel: "98,000 ل.س", category: "food", image: "صور 1/فروج.jpg" },
  { name: "زيت دوار الشمس 1 لتر", badge: "", price: 28000, priceLabel: "28,000 ل.س", category: "food", image: "صور 1/زيت قلي.jpg" },
  { name: "معكرونة إيطالية 400 غ", badge: "", price: 10000, priceLabel: "10,000 ل.س", category: "food", image: "صور 1/معكرونة.jpg" },
  { name: "علبة تونة قطعة واحدة", badge: "", price: 22000, priceLabel: "22,000 ل.س", category: "food", image: "صور 1/طونا.jpg" }
];

const INSTANT_PRODUCTS = [
  { name: "اندومي خضار", badge: "الأكثر مبيعاً", price: 5000, priceLabel: "5,000 ل.س", category: "instant", image: "صور 1/اندومي.jpg" },
  { name: "نودلز كوري حار", badge: "حار", price: 15000, priceLabel: "15,000 ل.س", category: "instant", image: "صور 1/نودلز.jpg" },
  { name: "ماجي ", badge: "علب صغيرة", price: 6500, priceLabel: "6,500 ل.س", category: "instant", image: "صور 1/ماجي.jpg" },
  { name: "نشاء بودرة", badge: "", price: 11000, priceLabel: "11,000 ل.س", category: "instant", image: "صور 1/نشاء.jpg" },
  { name:"مخلل علب", badge: "", price: 11000, priceLabel: "22,000 ل.س", category: "instant", image: "صور 1/محلل.jpg" },
];
function buildProductCatalog() {
  const map = new Map();

  const register = (item, fallbackUnitPrice) => {
    const key = item.name.trim();
    const basePrice = typeof fallbackUnitPrice === "number" ? fallbackUnitPrice : item.price;
    const existing = map.get(key) || { name: key, price: basePrice };

    map.set(key, {
      name: key,
      price: typeof basePrice === "number" ? basePrice : existing.price,
      offerQty: item.offerQty ?? existing.offerQty ?? null,
      offerPrice: item.offerPrice ?? existing.offerPrice ?? null,
      discountPercent: item.discountPercent ?? existing.discountPercent ?? null
    });
  };

  HERO_SLIDES.forEach((slide) => {
    register(
      {
        name: slide.cartName,
        price: slide.unitPrice ?? slide.cartPrice,
        offerQty: slide.offerQty ?? null,
        offerPrice: slide.offerPrice ?? null
      },
      slide.unitPrice ?? slide.cartPrice
    );
  });

  [DEALS_PRODUCTS, DRINKS_PRODUCTS, CLEANING_PRODUCTS, FOOD_PRODUCTS, INSTANT_PRODUCTS].forEach((list) => {
    list.forEach((item) => register(item, item.price));
  });

  return map;
}

const PRODUCT_CATALOG = buildProductCatalog();

let currentSlide = 0;
let activeCategory = "all";
let cart = [];

function formatSYP(amount) {
  return Math.round(amount).toLocaleString("en-US") + " ل.س";
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/'/g, "&#39;")
    .replace(/"/g, "&quot;");
}

function calculateCartItemPricing(item) {
  const qty = Math.max(0, Number(item.qty) || 0);
  const meta = PRODUCT_CATALOG.get(item.name.trim());
  const unitPrice = meta && typeof meta.price === "number" ? meta.price : Number(item.price) || 0;

  let total = 0;
  let note = "";

  if (meta && meta.offerQty && meta.offerPrice && qty >= meta.offerQty) {
    const bundles = Math.floor(qty / meta.offerQty);
    const remainder = qty % meta.offerQty;
    total = bundles * meta.offerPrice + remainder * unitPrice;
    note = remainder > 0 ? `عرض ${bundles}×${meta.offerQty} + ${remainder} قطعة` : `عرض ${bundles}×${meta.offerQty}`;
  } else if (meta && meta.discountPercent) {
    const discountedUnit = unitPrice * (1 - meta.discountPercent / 100);
    total = discountedUnit * qty;
    note = `خصم ${meta.discountPercent}%`;
  } else {
    total = unitPrice * qty;
  }

  return { unitPrice, total, note };
}

function renderHero() {
  const slide = HERO_SLIDES[currentSlide];
  const banner = document.getElementById("heroBanner");
  if (!banner) return;

  const imgHtml = slide.image
    ? `<img src="${escapeAttr(slide.image)}" alt="${escapeAttr(slide.title)}" onerror="this.style.display='none'">`
    : `<i class="fa-solid fa-basket-shopping" style="font-size:32px;color:#E65D25;"></i>`;

  banner.innerHTML = `
    <div class="hero-info">
      <div class="save-badge"><i class="fa-solid fa-tag"></i> ${slide.badge}</div>
      <div class="hero-title">${slide.title}</div>
      <div class="hero-price">${slide.priceText}</div>
      <div class="hero-subprice">${slide.subPriceText}</div>
      <button type="button" class="order-now-btn" onclick="addToCart('${escapeAttr(slide.cartName)}', ${slide.unitPrice ?? slide.cartPrice})">
        اطلب الآن <i class="fa-solid fa-arrow-left"></i>
      </button>
    </div>
    <div class="hero-img-box">${imgHtml}</div>
  `;

  const dots = document.getElementById("heroDots");
  if (dots) {
    dots.innerHTML = HERO_SLIDES.map(
      (_, idx) =>
        `<button type="button" class="hero-dot ${idx === currentSlide ? "active" : ""}" onclick="goToSlide(${idx})" aria-label="عرض ${idx + 1}"></button>`
    ).join("");
  }
}

function goToSlide(index) {
  currentSlide = index;
  renderHero();
}

function createProductCard(item) {
  const badgeHtml = item.badge ? `<span class="card-badge">${item.badge}</span>` : "";
  const imgHtml = item.image
    ? `<img src="${escapeAttr(item.image)}" alt="${escapeAttr(item.name)}" class="product-img" onerror="this.style.display='none'">`
    : `<div class="product-img" style="display:flex;align-items:center;justify-content:center;color:#9CA3AF;font-size:24px;"><i class="fa-solid fa-box-open"></i></div>`;

  return `
    <div class="product-card" data-name="${item.name.toLowerCase()}" data-cat="${item.category}">
      ${badgeHtml}
      ${imgHtml}
      <div class="product-name">${item.name}</div>
      <div class="product-price">${item.priceLabel}</div>
      <button type="button" class="add-btn" onclick="addToCart('${escapeAttr(item.name)}', ${item.price})">+ أضف</button>
    </div>
  `;
}

function renderSection(listId, blockId, products, sectionCat, query) {
  const blockEl = document.getElementById(blockId);
  const listEl = document.getElementById(listId);
  if (!blockEl || !listEl) return;

  const catVisible = activeCategory === "all" || activeCategory === sectionCat;
  const filtered = products.filter((item) => !query || item.name.toLowerCase().includes(query));

  if (!catVisible || (query && filtered.length === 0)) {
    blockEl.style.display = "none";
    return;
  }

  blockEl.style.display = "block";
  listEl.innerHTML = filtered.length
    ? filtered.map(createProductCard).join("")
    : `<div class="empty-msg">لا توجد منتجات مطابقة</div>`;
}

function renderProducts() {
  const input = document.getElementById("searchInput");
  const query = input ? input.value.trim().toLowerCase() : "";
  renderSection("dealsList", "block-offers", DEALS_PRODUCTS, "offers", query);
  renderSection("drinksList", "block-drinks", DRINKS_PRODUCTS, "drinks", query);
  renderSection("cleaningList", "block-cleaning", CLEANING_PRODUCTS, "cleaning", query);
  renderSection("foodList", "block-food", FOOD_PRODUCTS, "food", query);
  renderSection("instantList", "block-instant", INSTANT_PRODUCTS, "instant", query);
}

function selectCategory(cat) {
  activeCategory = cat;
  document.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.cat === cat);
  });
  renderProducts();
}

function filterProducts() {
  renderProducts();
}

function toggleShowAll(listId) {
  const target = document.getElementById(listId);
  if (target) target.classList.toggle("expanded");
}

function addToCart(name, price) {
  const existing = cart.find((item) => item.name === name);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  updateCartUI();
}

function changeQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }
  updateCartUI();
}

function updateCartUI() {
  const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const badge = document.getElementById("cartBadge");
  if (badge) badge.textContent = totalCount;

  const container = document.getElementById("cartItemsContainer");
  const totalEl = document.getElementById("cartTotalPrice");
  if (!container || !totalEl) return;

  if (cart.length === 0) {
    container.innerHTML = `<div class="empty-msg">السلة فارغة حالياً</div>`;
    totalEl.textContent = "0 ل.س";
    return;
  }

  let total = 0;
  container.innerHTML = cart
    .map((item, idx) => {
      const pricing = calculateCartItemPricing(item);
      total += pricing.total;
      const noteText = pricing.note ? ` (${pricing.note})` : "";

      return `
        <div class="cart-item">
          <div>
            <div style="font-weight:700;font-size:14px;">${item.name}</div>
            <div style="font-size:12px;color:#666;">${formatSYP(pricing.unitPrice)} × ${item.qty}${noteText} = <b>${formatSYP(pricing.total)}</b></div>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
            <span style="font-weight:800;">${item.qty}</span>
            <button type="button" class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
      `;
    })
    .join("");

  totalEl.textContent = formatSYP(total);
}

function openCart() {
  updateCartUI();
  const modal = document.getElementById("cartModal");
  if (modal) modal.classList.add("show");
  setActiveNav("cart");
}

function openAccount() {
  const modal = document.getElementById("accountModal");
  if (modal) modal.classList.add("show");
  setActiveNav("account");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("show");
  setActiveNav("home");
}

function closeModalOnBackdrop(event, id) {
  if (event.target && event.target.id === id) {
    closeModal(id);
  }
}

function setActiveNav(key) {
  const map = {
    home: "navHome",
    cats: "navCats",
    search: "navSearch",
    cart: "navCart",
    account: "navAccount"
  };
  Object.values(map).forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.classList.remove("active");
  });
  if (map[key]) {
    const activeEl = document.getElementById(map[key]);
    if (activeEl) activeEl.classList.add("active");
  }

  if (key === "home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else if (key === "cats") {
    const row = document.getElementById("categoriesRow");
    if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
  } else if (key === "search") {
    const input = document.getElementById("searchInput");
    if (input) input.focus();
  }
}

function sendWhatsApp() {
  if (cart.length === 0) {
    alert("السلة فارغة، أضف منتجات أولاً.");
    return;
  }

  const nameEl = document.getElementById("customerName");
  const addressEl = document.getElementById("customerAddress");
  const name = nameEl ? nameEl.value.trim() : "";
  const address = addressEl ? addressEl.value.trim() : "";

  const lines = ["مرحباً، أود إرسال سلة الطلب التالية من soper market ابو القاسم:"];
  if (name) lines.push(`الاسم: ${name}`);
  if (address) lines.push(`العنوان: ${address}`);
  lines.push("");

  let total = 0;
  cart.forEach((item) => {
    const pricing = calculateCartItemPricing(item);
    total += pricing.total;
    const noteText = pricing.note ? ` [${pricing.note}]` : "";
    lines.push(`• ${item.name} (${item.qty})${noteText} - ${formatSYP(pricing.total)}`);
  });

  lines.push("", `*المجموع الكلي: ${formatSYP(total)}*`);

  const encoded = encodeURIComponent(lines.join("\n"));
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, "_blank");
}

function sendDirectWhatsApp() {
  const msg = encodeURIComponent("مرحباً، أود الاستفسار عن طلب من soper market ابو القاسم.");
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
}

renderHero();
renderProducts();
updateCartUI();