// ============================================================
// KONFIGURASI NOMOR WHATSAPP ADMIN SHIMAEJOY
// Ganti dengan nomor WhatsApp admin (format 628xxx tanpa tanda + atau spasi)
// ============================================================
const ADMIN_WA_NUMBER = '6288233446046';

const FIRST_PURCHASE_KEY = 'shimaejoy_first_purchase_used';
const CART_STORAGE_KEY = 'shimaejoy_order_cart';
const FIRST_PURCHASE_DISCOUNT_RATE = 0.15;

// Fallback katalog jika server PHP/MySQL belum aktif
const FALLBACK_PRODUCTS = [
  {
    id: 1,
    number: 1,
    name: 'Ganci Stroberi',
    category: 'Keychain',
    price: 18000,
    stock: 15,
    image: 'assets/images/ganci-stroberi.png',
    isPhoto: true,
    alt: 'Ganci Stroberi handmade',
    description: 'Gantungan kunci handmade rajut & charm stroberi merah ceria buatan tangan.',
    variants: ['Stroberi Merah', 'Stroberi Pink'],
    keywords: 'ganci stroberi keychain gantungan kunci strawberry merah pink'
  },
  {
    id: 2,
    number: 2,
    name: 'Felt Charm Keychain',
    category: 'Keychain',
    price: 16000,
    stock: 15,
    image: 'assets/images/produk-1.jpg',
    isPhoto: true,
    alt: 'Felt Charm Keychain karakter Snoopy, Miffy, dan apel',
    description: 'Gantungan kunci flanel jahit tangan bentuk bintang, apel, dan semanggi dengan karakter Snoopy & Miffy.',
    variants: ['Snoopy Bintang Biru', 'Snoopy Apel Merah', 'Miffy Semanggi Hijau', 'Apel Putih Merah', 'Apel Putih Hijau'],
    keywords: 'felt flanel charm keychain ganci gantungan kunci snoopy miffy bintang apel semanggi pita'
  },
  {
    id: 3,
    number: 3,
    name: 'Jepit Rambut Kancing Lucu',
    category: 'Hair Clip',
    price: 9000,
    stock: 20,
    image: 'assets/images/produk-2.jpg',
    isPhoto: true,
    alt: 'Jepit Rambut Kancing dan apel warna-warni',
    description: 'Jepit rambut handmade berhias kancing pastel, motif kotak gingham, bulan, kucing, dan buah apel.',
    variants: ['Biru Pastel', 'Kucing Pink', 'Apel Merah Kotak', 'Hati Merah Gingham', 'Kuning Apel', 'Hijau Apel'],
    keywords: 'jepit rambut hair clip kancing button apel kucing bulan gingham warna warni'
  },
  {
    id: 4,
    number: 4,
    name: 'Felt Card Holder Tomat & Bintang',
    category: 'Card Holder',
    price: 28000,
    stock: 10,
    image: 'assets/images/produk-3.jpg',
    isPhoto: true,
    alt: 'Felt Card Holder motif tomat dan bintang',
    description: 'Tempat kartu / photocard bahan flanel sulam tangan dengan detail tomat ceria, bintang, dan kancing.',
    variants: ['Merah Bintang Hijau', 'Biru Tomat Ceria'],
    keywords: 'card holder photocard tempat kartu flanel felt tomat tomato bintang kancing merah biru'
  },
  {
    id: 5,
    number: 5,
    name: 'Crochet Cup Holder Bunga',
    category: 'Rajut',
    price: 22000,
    stock: 12,
    image: 'assets/images/produk-4.jpg',
    isPhoto: true,
    alt: 'Crochet Cup Holder rajut dengan charm bunga',
    description: 'Tas gelas minuman rajut tangan (cup sleeve) praktis dengan hiasan bunga matahari, daisy, dan mawar.',
    variants: ['Coklat Bunga Matahari', 'Hijau Bunga Daisy', 'Hitam Bunga Oranye'],
    keywords: 'crochet rajut cup holder tas gelas minuman bunga matahari coklat hijau hitam'
  },
  {
    id: 6,
    number: 6,
    name: 'Crochet Drawstring Pouch',
    category: 'Rajut',
    price: 35000,
    stock: 8,
    image: 'assets/images/produk-5.jpg',
    isPhoto: true,
    alt: 'Crochet Drawstring Pouch serut rajut',
    description: 'Pouch serut rajut lembut motif semangka, semanggi keberuntungan, kucing hitam, dan bunga tulip.',
    variants: ['Semangka Merah', 'Kucing Hitam Lilac', 'Semanggi Pink', 'Tulip Cream'],
    keywords: 'crochet rajut pouch serut drawstring dompet mini semangka kucing tulip semanggi'
  },
  {
    id: 7,
    number: 7,
    name: 'Clay Charm Strap Bintang & Apel',
    category: 'Strap & Charm',
    price: 33000,
    stock: 10,
    image: 'assets/images/produk-6.jpg',
    isPhoto: true,
    alt: 'Clay Charm Strap bentuk bintang kuning dan apel merah',
    description: 'Gantungan clay handmade lukis tangan motif bintang berpita dan apel dengan tag keberuntungan.',
    variants: ['Bintang Kuning', 'Apel Merah'],
    keywords: 'clay charm strap gantungan tas hp bintang apel merah kuning tag handmade'
  },
  {
    id: 8,
    number: 8,
    name: 'Felt Photostrip Frame',
    category: 'Photo Frame',
    price: 5000,
    stock: 25,
    image: 'assets/images/produk-7.jpg',
    isPhoto: true,
    alt: 'Felt Photostrip Frame BFFS',
    description: 'Bingkai photostrip flanel hias pita gelombang, kancing bunga, dan renda emas untuk foto bersama sahabat.',
    variants: ['Biru Pink BFFS', 'Kuning Hijau Daisy'],
    keywords: 'felt flanel photostrip frame bingkai foto bff sahabat biru kuning pita bunga'
  },
  {
    id: 9,
    number: 9,
    name: 'Phone Strap Kancing & Kupu',
    category: 'Strap & Charm',
    price: 18000,
    stock: 14,
    image: 'assets/images/produk-8.jpg',
    isPhoto: true,
    alt: 'Phone Strap manik kancing dan kupu-kupu',
    description: 'Gantungan HP manik-manik dengan kancing lucu, charm kupu-kupu, hati, dan buah apel warna pastel.',
    variants: ['Biru Kupu-kupu', 'Pink Peach Hati', 'Merah Apel', 'Ungu Pastel'],
    keywords: 'phone strap gantungan hp manik kancing kupu butterfly hati apel pastel'
  },
  {
    id: 10,
    number: 10,
    name: 'Gelang Tali Kepang Bintang',
    category: 'Gelang',
    price: 14000,
    stock: 18,
    image: 'assets/images/produk-9.jpg',
    isPhoto: true,
    alt: 'Gelang Tali Kepang dengan manik bintang dan kerang',
    description: 'Gelang tali kepang etnik manis dengan manik batu alam, kerang mutiara, dan bandul bintang kaca.',
    variants: ['Bintang Biru Muda', 'Bintang Pink Kerang', 'Bintang Hijau Batu', 'Bintang Ungu Pastel'],
    keywords: 'gelang bracelet tali kepang manik bintang star kerang alam'
  },
  {
    id: 11,
    number: 11,
    name: 'Gelang Manik Pastel Star Bear',
    category: 'Gelang',
    price: 11000,
    stock: 20,
    image: 'assets/images/produk-10.jpg',
    isPhoto: true,
    alt: 'Gelang Manik Pastel dengan charm bintang dan gummy bear',
    description: 'Gelang manik warna-warni pastel dengan charm bintang imut dan gummy bear transparan yang menggemaskan.',
    variants: ['Pastel Bear (16 cm)', 'Pastel Bear (18 cm)'],
    keywords: 'gelang bracelet manik beads pastel rainbow bintang star gummy bear'
  }
];

let PRODUCTS = [...FALLBACK_PRODUCTS];

const CUSTOMER_CARE_INFO = {
  'how-to-order': 'Cara Order: Klik ikon Tas Belanja untuk memilih produk & varian, lalu klik ikon Akun untuk melengkapi data pengiriman dan lanjut ke WhatsApp.',
  payment: 'Pembayaran: Mendukung Transfer Bank (BCA/BRI/Mandiri), QRIS, dan E-Wallet (GoPay/OVO/DANA).',
  shipping: 'Pengiriman: Dikirim dari workshop ShiMaeJOY setiap Senin–Sabtu dengan kemasan aman.',
  faq: 'FAQ: Semua produk handmade dibuat terbatas. Diskon 15% Special Launch berlaku untuk pembelian pertama!'
};

const state = {
  query: '',
  cart: loadSavedCart(),
  highlightedId: null,
  activeVariantProductId: null,
  selectedVariant: '',
  variantQty: 1,
  isSubmittingOrder: false
};

const els = {
  openSearchBtn: document.getElementById('openSearchBtn'),
  closeSearchBtn: document.getElementById('closeSearchBtn'),
  searchOverlay: document.getElementById('searchOverlay'),
  modalSearchForm: document.getElementById('modalSearchForm'),
  modalSearchInput: document.getElementById('modalSearchInput'),
  clearSearchBtn: document.getElementById('clearSearchBtn'),
  searchResultMeta: document.getElementById('searchResultMeta'),
  searchResultsList: document.getElementById('searchResultsList'),

  openLaunchBtn: document.getElementById('openLaunchBtn'),
  footerShopLink: document.getElementById('footerShopLink'),
  launchOverlay: document.getElementById('launchOverlay'),
  closeLaunchBtn: document.getElementById('closeLaunchBtn'),
  launchScrollBody: document.getElementById('launchScrollBody'),

  catalogSearchForm: document.getElementById('catalogSearchForm'),
  catalogSearchInput: document.getElementById('catalogSearchInput'),
  filterChips: document.getElementById('filterChips'),
  promoBannerNote: document.getElementById('promoBannerNote'),
  catalogStatus: document.getElementById('catalogStatus'),
  catalogOrderCount: document.getElementById('catalogOrderCount'),
  openOrderFormFromCatalogBtn: document.getElementById('openOrderFormFromCatalogBtn'),
  productGrid: document.getElementById('productGrid'),

  variantOverlay: document.getElementById('variantOverlay'),
  closeVariantBtn: document.getElementById('closeVariantBtn'),
  variantImg: document.getElementById('variantImg'),
  variantCategory: document.getElementById('variantCategory'),
  variantProductName: document.getElementById('variantProductName'),
  variantPriceBox: document.getElementById('variantPriceBox'),
  variantOptions: document.getElementById('variantOptions'),
  variantQtyMinus: document.getElementById('variantQtyMinus'),
  variantQtyValue: document.getElementById('variantQtyValue'),
  variantQtyPlus: document.getElementById('variantQtyPlus'),
  confirmAddVariantBtn: document.getElementById('confirmAddVariantBtn'),
  orderNowVariantBtn: document.getElementById('orderNowVariantBtn'),

  splitTomatoStage: document.getElementById('splitTomatoStage'),

  cartBtn: document.getElementById('cartBtn'),
  cartBadge: document.getElementById('cartBadge'),
  orderBadge: document.getElementById('orderBadge'),

  accountBtn: document.getElementById('accountBtn'),
  accountOverlay: document.getElementById('accountOverlay'),
  closeAccountBtn: document.getElementById('closeAccountBtn'),
  browseFromAccountBtn: document.getElementById('browseFromAccountBtn'),

  quickAddProductSelect: document.getElementById('quickAddProductSelect'),
  quickAddVariantSelect: document.getElementById('quickAddVariantSelect'),
  quickAddQty: document.getElementById('quickAddQty'),
  quickAddBtn: document.getElementById('quickAddBtn'),

  cartItems: document.getElementById('cartItems'),
  cartFooter: document.getElementById('cartFooter'),
  cartSubtotal: document.getElementById('cartSubtotal'),
  cartDiscountRow: document.getElementById('cartDiscountRow'),
  cartDiscount: document.getElementById('cartDiscount'),
  cartBonusNote: document.getElementById('cartBonusNote'),
  cartTotal: document.getElementById('cartTotal'),

  orderFormContainer: document.getElementById('orderFormContainer'),
  orderCheckoutForm: document.getElementById('orderCheckoutForm'),
  orderNama: document.getElementById('orderNama'),
  orderNoHp: document.getElementById('orderNoHp'),
  orderAlamat: document.getElementById('orderAlamat'),
  orderCatatan: document.getElementById('orderCatatan'),
  submitOrderBtn: document.getElementById('submitOrderBtn'),

  orderSuccessBox: document.getElementById('orderSuccessBox'),
  successOrderCode: document.getElementById('successOrderCode'),
  orderSuccessSummary: document.getElementById('orderSuccessSummary'),
  openWaLinkBtn: document.getElementById('openWaLinkBtn'),
  newOrderBtn: document.getElementById('newOrderBtn'),

  toast: document.getElementById('toast')
};

let toastTimer = null;

function loadSavedCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart));
  } catch {
    // Abaikan jika storage dibatasi
  }
}

function isFirstPurchase() {
  try {
    return localStorage.getItem(FIRST_PURCHASE_KEY) !== 'true';
  } catch {
    return true;
  }
}

function getEffectivePrice(basePrice) {
  return isFirstPurchase()
    ? Math.round(basePrice * (1 - FIRST_PURCHASE_DISCOUNT_RATE))
    : basePrice;
}

function formatRupiah(amount) {
  return 'Rp ' + Number(amount || 0).toLocaleString('id-ID');
}

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 3400);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = String(text ?? '');
  return div.innerHTML;
}

async function loadProductsFromDB() {
  try {
    const res = await fetch('api/get_products.php?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    if (json.status === 'success' && Array.isArray(json.data) && json.data.length > 0) {
      PRODUCTS = json.data.map((p) => ({
        ...p,
        id: Number(p.id),
        number: Number(p.number ?? p.id),
        price: Number(p.price),
        stock: Number(p.stock ?? 0),
        variants: Array.isArray(p.variants) && p.variants.length > 0 ? p.variants : ['Standar'],
        keywords: p.keywords || `${p.name} ${p.category} ${p.description}`
      }));
    }
  } catch (err) {
    console.warn('Menggunakan katalog fallback karena API belum merespons:', err);
  }

  // Pastikan jumlah item di keranjang tidak melebihi stok terbaru dari DB
  state.cart = state.cart
    .map((entry) => {
      const product = PRODUCTS.find((p) => Number(p.id) === Number(entry.id));
      if (!product || product.stock <= 0) return null;
      return {
        ...entry,
        id: Number(product.id),
        qty: Math.min(entry.qty, product.stock)
      };
    })
    .filter(Boolean);
  saveCart();

  renderCatalog();
  renderModalResults();
  populateQuickAddProducts();
  renderOrderCart();
}

function filterProducts(rawQuery) {
  const normalized = rawQuery.trim().toLowerCase();
  if (!normalized) {
    return PRODUCTS;
  }

  const terms = normalized.split(/\s+/);
  return PRODUCTS.filter((item) => {
    const haystack = `${item.name} ${item.category} ${item.description} ${item.variants.join(' ')} ${item.keywords}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
}

function setSearchQuery(nextQuery) {
  state.query = nextQuery;
  els.modalSearchInput.value = nextQuery;
  els.catalogSearchInput.value = nextQuery;
  els.clearSearchBtn.hidden = nextQuery.trim() === '';
  updateActiveChip();
  renderCatalog();
  renderModalResults();
}

function updateActiveChip() {
  const normalized = state.query.trim().toLowerCase();
  els.filterChips.querySelectorAll('.chip').forEach((chip) => {
    const chipQuery = (chip.dataset.query || '').toLowerCase();
    chip.classList.toggle('is-active', chipQuery === normalized);
  });
}

function buildPriceMarkup(basePrice) {
  const firstPurchase = isFirstPurchase();
  const finalPrice = getEffectivePrice(basePrice);
  return `
    <div class="price-stack">
      ${firstPurchase ? `<span class="price-old">${formatRupiah(basePrice)}</span>` : ''}
      <div class="product-price-row">
        <span class="product-price">${formatRupiah(finalPrice)}</span>
        ${firstPurchase ? '<span class="discount-pill">-15%</span>' : ''}
      </div>
    </div>
  `;
}

function updateOrderBadges() {
  const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  if (els.cartBadge) {
    els.cartBadge.textContent = String(totalCount);
    els.cartBadge.hidden = totalCount === 0;
  }
  if (els.orderBadge) {
    els.orderBadge.textContent = String(totalCount);
    els.orderBadge.hidden = totalCount === 0;
  }
  if (els.catalogOrderCount) {
    els.catalogOrderCount.textContent = String(totalCount);
  }
}

function renderCatalog() {
  const results = filterProducts(state.query);
  const trimmed = state.query.trim();
  const firstPurchase = isFirstPurchase();

  els.promoBannerNote.textContent = firstPurchase
    ? 'Promo Pembelian Pertama Aktif: Semua harga otomatis mendapat diskon 15% + Gratis Kartu Ucapan Custom!'
    : 'Harga normal berlaku (promo diskon 15% pembelian pertama sudah digunakan).';

  if (trimmed) {
    els.catalogStatus.textContent = `Menampilkan ${results.length} dari ${PRODUCTS.length} produk untuk "${trimmed}".`;
  } else {
    els.catalogStatus.textContent = `Menampilkan semua ${PRODUCTS.length} produk handmade ShiMaeJOY.`;
  }

  els.productGrid.innerHTML = '';

  if (results.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <p>Produk dengan kata kunci "<strong></strong>" tidak ditemukan.</p>
      <button type="button" class="primary-pill-btn">Tampilkan Semua Produk</button>
    `;
    empty.querySelector('strong').textContent = trimmed;
    empty.querySelector('button').addEventListener('click', () => setSearchQuery(''));
    els.productGrid.appendChild(empty);
    return;
  }

  results.forEach((product) => {
    const isOutOfStock = product.stock <= 0;
    const card = document.createElement('article');
    card.className = 'product-card';
    card.id = `card-${product.id}`;
    if (state.highlightedId === product.id) {
      card.classList.add('is-highlighted');
    }

    const variantOptionsHtml = product.variants
      .map((v) => `<option value="${escapeHtml(v)}">${escapeHtml(v)}</option>`)
      .join('');

    card.innerHTML = `
      <div class="product-thumb ${product.isPhoto ? 'is-photo' : ''}">
        <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}">
      </div>
      <div class="product-meta-row">
        <p class="product-category"></p>
        <span class="stock-badge ${isOutOfStock ? 'is-empty' : ''}">
          ${isOutOfStock ? 'Stok Habis' : `Stok: ${product.stock}`}
        </span>
      </div>
      <h4></h4>
      <p class="product-desc"></p>
      <label class="card-variant-label">
        <span>Varian:</span>
        <select class="card-variant-select" ${isOutOfStock ? 'disabled' : ''}>
          ${variantOptionsHtml}
        </select>
      </label>
      <div class="product-card-footer">
        ${buildPriceMarkup(product.price)}
      </div>
      <div class="card-action-stack">
        <button type="button" class="link-pill-btn card-add-btn" ${isOutOfStock ? 'disabled' : ''}>
          + Tambah ke Pesanan
        </button>
        <button type="button" class="add-cart-btn card-order-btn" ${isOutOfStock ? 'disabled' : ''}>
          ${isOutOfStock ? 'Stok Habis' : 'Pesan Produk Ini'}
        </button>
      </div>
    `;

    card.querySelector('.product-category').textContent = `Produk ${product.number} • ${product.category}`;
    card.querySelector('h4').textContent = product.name;
    card.querySelector('.product-desc').textContent = product.description;

    const variantSelect = card.querySelector('.card-variant-select');
    card.querySelector('.card-add-btn').addEventListener('click', () => {
      addToCart(product.id, variantSelect.value, 1);
    });
    card.querySelector('.card-order-btn').addEventListener('click', () => {
      const added = addToCart(product.id, variantSelect.value, 1);
      if (added) {
        closeModal(els.launchOverlay);
        openOrderModal(false);
      }
    });

    els.productGrid.appendChild(card);
  });
}

function renderModalResults() {
  const results = filterProducts(state.query);
  const trimmed = state.query.trim();
  const firstPurchase = isFirstPurchase();

  els.searchResultMeta.textContent = trimmed
    ? `Ditemukan ${results.length} produk untuk "${trimmed}"`
    : `Semua koleksi (${results.length} produk) — ketik untuk menyaring`;

  els.searchResultsList.innerHTML = '';

  if (results.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `
      <p>Tidak ada produk yang cocok dengan "<strong></strong>".</p>
      <button type="button" class="link-pill-btn">Reset Pencarian</button>
    `;
    empty.querySelector('strong').textContent = trimmed;
    empty.querySelector('button').addEventListener('click', () => {
      setSearchQuery('');
      els.modalSearchInput.focus();
    });
    els.searchResultsList.appendChild(empty);
    return;
  }

  results.forEach((product) => {
    const finalPrice = getEffectivePrice(product.price);
    const priceLabel = firstPurchase
      ? `${formatRupiah(finalPrice)} (diskon 15% dari ${formatRupiah(product.price)})`
      : formatRupiah(product.price);

    const row = document.createElement('div');
    row.className = 'search-result-item';
    row.innerHTML = `
      <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}">
      <div>
        <h3></h3>
        <p></p>
      </div>
      <div class="search-result-actions">
        <button type="button" class="link-pill-btn">Lihat</button>
        <button type="button" class="add-cart-btn" ${product.stock <= 0 ? 'disabled' : ''}>
          ${product.stock <= 0 ? 'Habis' : 'Pilih Varian'}
        </button>
      </div>
    `;

    row.querySelector('h3').textContent = product.name;
    row.querySelector('p').textContent = `${product.category} • Stok: ${product.stock} • ${priceLabel}`;

    row.querySelector('.link-pill-btn').addEventListener('click', () => {
      closeModal(els.searchOverlay);
      openLaunchWithProduct(product.id);
    });

    row.querySelector('.add-cart-btn').addEventListener('click', () => {
      openVariantPicker(product.id);
    });

    els.searchResultsList.appendChild(row);
  });
}

function openVariantPicker(productId) {
  const product = PRODUCTS.find((p) => Number(p.id) === Number(productId));
  if (!product || product.stock <= 0) return;

  state.activeVariantProductId = product.id;
  state.selectedVariant = product.variants[0];
  state.variantQty = 1;

  els.variantImg.src = product.image;
  els.variantImg.alt = product.alt;
  els.variantCategory.textContent = `Produk ${product.number} • ${product.category} • Stok: ${product.stock}`;
  els.variantProductName.textContent = product.name;
  els.variantPriceBox.innerHTML = buildPriceMarkup(product.price);
  els.variantQtyValue.textContent = '1';

  renderVariantChips(product.variants);
  openModal(els.variantOverlay, els.closeVariantBtn);
}

function renderVariantChips(variants) {
  els.variantOptions.innerHTML = '';
  variants.forEach((variantName) => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'variant-chip';
    chip.setAttribute('role', 'radio');
    const isSelected = state.selectedVariant === variantName;
    chip.setAttribute('aria-checked', String(isSelected));
    if (isSelected) chip.classList.add('is-selected');
    chip.textContent = variantName;

    chip.addEventListener('click', () => {
      state.selectedVariant = variantName;
      renderVariantChips(variants);
    });

    els.variantOptions.appendChild(chip);
  });
}

function openLaunchModal(scrollToCatalog = false) {
  openModal(els.launchOverlay, els.closeLaunchBtn);
  loadProductsFromDB();
  if (scrollToCatalog) {
    setTimeout(() => {
      const target = document.getElementById('catalogTitle');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  } else {
    els.launchScrollBody.scrollTop = 0;
  }
}

function openLaunchWithProduct(productId) {
  state.highlightedId = Number(productId);
  renderCatalog();
  openModal(els.launchOverlay, els.closeLaunchBtn);
  setTimeout(() => {
    const target = document.getElementById(`card-${productId}`);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    setTimeout(() => {
      state.highlightedId = null;
      const current = document.getElementById(`card-${productId}`);
      if (current) current.classList.remove('is-highlighted');
    }, 2400);
  }, 80);
}

function getCartQtyForProduct(productId) {
  return state.cart
    .filter((entry) => Number(entry.id) === Number(productId))
    .reduce((sum, entry) => sum + entry.qty, 0);
}

function addToCart(productId, variantName, qty = 1) {
  const product = PRODUCTS.find((p) => Number(p.id) === Number(productId));
  if (!product) return false;

  if (product.stock <= 0) {
    showToast(`Maaf, stok ${product.name} sedang habis.`);
    return false;
  }

  const chosenVariant = variantName || product.variants[0] || 'Standar';
  const currentTotalProductQty = getCartQtyForProduct(product.id);
  const requestedQty = Math.max(1, Number(qty) || 1);

  if (currentTotalProductQty + requestedQty > product.stock) {
    showToast(`Stok ${product.name} tersisa ${product.stock}. Jumlah pesanan melebihi stok!`);
    return false;
  }

  const cartKey = `${product.id}__${chosenVariant}`;
  const existing = state.cart.find((item) => item.key === cartKey);

  if (existing) {
    existing.qty += requestedQty;
  } else {
    state.cart.push({
      key: cartKey,
      id: product.id,
      variant: chosenVariant,
      qty: requestedQty
    });
  }

  saveCart();
  renderOrderCart();
  showToast(`${product.name} (${chosenVariant}) ditambahkan ke pesanan.`);
  return true;
}

function updateCartQty(cartKey, delta) {
  const item = state.cart.find((entry) => entry.key === cartKey);
  if (!item) return;

  const product = PRODUCTS.find((p) => Number(p.id) === Number(item.id));
  if (delta > 0 && product) {
    const totalForProduct = getCartQtyForProduct(product.id);
    if (totalForProduct + delta > product.stock) {
      showToast(`Maksimal stok ${product.name} adalah ${product.stock}.`);
      return;
    }
  }

  item.qty += delta;
  if (item.qty <= 0) {
    state.cart = state.cart.filter((entry) => entry.key !== cartKey);
  }
  saveCart();
  renderOrderCart();
}

function removeFromCart(cartKey) {
  state.cart = state.cart.filter((entry) => entry.key !== cartKey);
  saveCart();
  renderOrderCart();
}

function populateQuickAddProducts() {
  if (!els.quickAddProductSelect || !els.quickAddVariantSelect) return;

  const prevSelectedId = els.quickAddProductSelect.value;
  els.quickAddProductSelect.innerHTML = '';

  PRODUCTS.forEach((product) => {
    const opt = document.createElement('option');
    opt.value = String(product.id);
    const stockNote = product.stock > 0 ? `Stok: ${product.stock}` : 'Habis';
    opt.textContent = `${product.name} (${formatRupiah(product.price)} • ${stockNote})`;
    opt.disabled = product.stock <= 0;
    els.quickAddProductSelect.appendChild(opt);
  });

  if (prevSelectedId && PRODUCTS.some((p) => String(p.id) === prevSelectedId && p.stock > 0)) {
    els.quickAddProductSelect.value = prevSelectedId;
  } else {
    const firstAvailable = PRODUCTS.find((p) => p.stock > 0);
    if (firstAvailable) {
      els.quickAddProductSelect.value = String(firstAvailable.id);
    }
  }

  populateQuickAddVariants();
}

function populateQuickAddVariants() {
  if (!els.quickAddProductSelect || !els.quickAddVariantSelect) return;
  const selectedId = Number(els.quickAddProductSelect.value);
  const product = PRODUCTS.find((p) => Number(p.id) === selectedId);
  els.quickAddVariantSelect.innerHTML = '';

  if (!product) return;
  product.variants.forEach((variantName) => {
    const opt = document.createElement('option');
    opt.value = variantName;
    opt.textContent = variantName;
    els.quickAddVariantSelect.appendChild(opt);
  });
}

function computeOrderTotals() {
  const firstPurchase = isFirstPurchase();
  let subtotalAmount = 0;

  state.cart.forEach((entry) => {
    const product = PRODUCTS.find((p) => Number(p.id) === Number(entry.id));
    if (!product) return;
    subtotalAmount += product.price * entry.qty;
  });

  const discountAmount = firstPurchase
    ? Math.round(subtotalAmount * FIRST_PURCHASE_DISCOUNT_RATE)
    : 0;
  const totalAmount = Math.max(0, subtotalAmount - discountAmount);

  return {
    firstPurchase,
    subtotalAmount,
    discountAmount,
    totalAmount
  };
}

function renderOrderCart() {
  updateOrderBadges();
  if (!els.cartItems) return;

  els.cartItems.innerHTML = '';

  if (state.cart.length === 0) {
    els.cartFooter.hidden = true;
    const empty = document.createElement('div');
    empty.className = 'empty-state';
    empty.innerHTML = `<p>Belum ada produk dipilih. Tambahkan produk dari menu di atas atau dari katalog.</p>`;
    els.cartItems.appendChild(empty);
    return;
  }

  state.cart.forEach((entry) => {
    const product = PRODUCTS.find((p) => Number(p.id) === Number(entry.id));
    if (!product) return;

    const lineSubtotal = product.price * entry.qty;
    const row = document.createElement('div');
    row.className = 'cart-row';
    row.innerHTML = `
      <img src="${escapeHtml(product.image)}" alt="${escapeHtml(product.alt)}">
      <div>
        <h4></h4>
        <p class="cart-variant"></p>
        <span></span>
      </div>
      <div class="cart-row-actions">
        <div class="qty-controls">
          <button type="button" class="qty-minus" aria-label="Kurangi jumlah">-</button>
          <strong>${entry.qty}</strong>
          <button type="button" class="qty-plus" aria-label="Tambah jumlah">+</button>
        </div>
        <button type="button" class="remove-item-btn" aria-label="Hapus item" title="Hapus produk">&times;</button>
      </div>
    `;

    row.querySelector('h4').textContent = product.name;
    row.querySelector('.cart-variant').textContent = `Varian: ${entry.variant} • @${formatRupiah(product.price)}`;
    row.querySelector('span').textContent = formatRupiah(lineSubtotal);

    row.querySelector('.qty-minus').addEventListener('click', () => updateCartQty(entry.key, -1));
    row.querySelector('.qty-plus').addEventListener('click', () => updateCartQty(entry.key, 1));
    row.querySelector('.remove-item-btn').addEventListener('click', () => removeFromCart(entry.key));

    els.cartItems.appendChild(row);
  });

  const { firstPurchase, subtotalAmount, discountAmount, totalAmount } = computeOrderTotals();

  els.cartSubtotal.textContent = formatRupiah(subtotalAmount);
  els.cartDiscountRow.hidden = !firstPurchase;
  els.cartDiscount.textContent = '-' + formatRupiah(discountAmount);
  els.cartBonusNote.hidden = !firstPurchase;
  els.cartTotal.textContent = formatRupiah(totalAmount);
  els.cartFooter.hidden = false;
}

function openOrderModal(keepSuccessState = false) {
  if (!keepSuccessState) {
    els.orderSuccessBox.hidden = true;
    els.orderFormContainer.hidden = false;
  }
  populateQuickAddProducts();
  renderOrderCart();
  openModal(els.accountOverlay, els.closeAccountBtn);
  loadProductsFromDB();
}

function buildWhatsAppMessage(orderPayload, kodeOrder, totals, orderedItems) {
  const itemLines = orderedItems
    .map((it, idx) => `${idx + 1}. ${it.nama_produk} (${it.varian}) x ${it.jumlah} = ${formatRupiah(it.harga_saat_beli * it.jumlah)}`)
    .join('\n');

  const lines = [
    'Halo Admin *ShiMaeJOY*! Saya ingin konfirmasi pesanan baru:',
    '',
    `*Kode Order:* ${kodeOrder}`,
    `*Nama Pembeli:* ${orderPayload.nama}`,
    `*No. HP / WhatsApp:* ${orderPayload.no_hp}`,
    `*Alamat Pengiriman:* ${orderPayload.alamat_pengiriman}`,
    '',
    '*Daftar Produk:*',
    itemLines,
    '',
    `*Subtotal:* ${formatRupiah(totals.subtotalAmount)}`,
    totals.discountAmount > 0 ? `*Diskon Pembelian Pertama (15%):* -${formatRupiah(totals.discountAmount)}` : null,
    `*Total Harga:* ${formatRupiah(totals.totalAmount)}`,
    `*Metode Pembayaran:* ${orderPayload.metode_pembayaran}`,
    `*Catatan Kartu Ucapan:* ${orderPayload.catatan_kartu_ucapan ? orderPayload.catatan_kartu_ucapan : '-'}`,
    '',
    'Terima kasih!'
  ].filter((line) => line !== null);

  return lines.join('\n');
}

async function handleOrderSubmit(event) {
  event.preventDefault();
  if (state.isSubmittingOrder) return;

  if (state.cart.length === 0) {
    showToast('Pilih minimal 1 produk terlebih dahulu sebelum checkout.');
    return;
  }

  const nama = els.orderNama.value.trim();
  const noHp = els.orderNoHp.value.trim();
  const alamat = els.orderAlamat.value.trim();
  const catatan = els.orderCatatan.value.trim();
  const selectedPayment = els.orderCheckoutForm.querySelector('input[name="metode_pembayaran"]:checked');
  const metode = selectedPayment ? selectedPayment.value : 'Transfer Bank (BCA/BRI/Mandiri)';

  if (!nama || !noHp || !alamat) {
    showToast('Mohon lengkapi Nama Lengkap, Nomor WhatsApp/HP, dan Alamat Pengiriman.');
    if (!nama) els.orderNama.focus();
    else if (!noHp) els.orderNoHp.focus();
    else els.orderAlamat.focus();
    return;
  }

  const totals = computeOrderTotals();
  const orderedItems = state.cart.map((entry) => {
    const product = PRODUCTS.find((p) => Number(p.id) === Number(entry.id));
    return {
      id: Number(entry.id),
      nama_produk: product ? product.name : 'Produk ShiMaeJOY',
      varian: entry.variant,
      jumlah: entry.qty,
      harga_saat_beli: product ? product.price : 0
    };
  });

  const payload = {
    nama,
    no_hp: noHp,
    alamat_pengiriman: alamat,
    catatan_kartu_ucapan: catatan,
    metode_pembayaran: metode,
    subtotal: totals.subtotalAmount,
    diskon: totals.discountAmount,
    total_harga: totals.totalAmount,
    is_first_purchase: totals.firstPurchase,
    items: orderedItems
  };

  state.isSubmittingOrder = true;
  els.submitOrderBtn.disabled = true;
  const originalLabel = els.submitOrderBtn.textContent;
  els.submitOrderBtn.textContent = 'Menyimpan Pesanan...';

  try {
    const response = await fetch('api/save_order.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json();

    if (!response.ok || result.status !== 'success') {
      throw new Error(result.message || 'Gagal menyimpan pesanan ke database.');
    }

    const kodeOrder = result.kode_order || result.order_code;
    const serverTotals = {
      subtotalAmount: Number(result.subtotal ?? totals.subtotalAmount),
      discountAmount: Number(result.diskon ?? totals.discountAmount),
      totalAmount: Number(result.total_harga ?? totals.totalAmount)
    };

    if (totals.firstPurchase) {
      try {
        localStorage.setItem(FIRST_PURCHASE_KEY, 'true');
      } catch {
        // Abaikan jika storage dibatasi
      }
    }

    const waMessage = buildWhatsAppMessage(payload, kodeOrder, serverTotals, orderedItems);
    const waUrl = `https://wa.me/${ADMIN_WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

    els.successOrderCode.textContent = kodeOrder;
    els.openWaLinkBtn.href = waUrl;
    els.orderSuccessSummary.innerHTML = `
      <p><strong>Pembeli:</strong> ${escapeHtml(nama)} (${escapeHtml(noHp)})</p>
      <p><strong>Alamat:</strong> ${escapeHtml(alamat)}</p>
      <p><strong>Metode Pembayaran:</strong> ${escapeHtml(metode)}</p>
      <p><strong>Catatan Kartu Ucapan:</strong> ${escapeHtml(catatan || '-')}</p>
      <ul>
        ${orderedItems.map((it) => `<li>${escapeHtml(it.nama_produk)} (${escapeHtml(it.varian)}) &times; ${it.jumlah} — ${formatRupiah(it.harga_saat_beli * it.jumlah)}</li>`).join('')}
      </ul>
      <p class="summary-total-line"><strong>Total Bayar: ${formatRupiah(serverTotals.totalAmount)}</strong></p>
    `;

    state.cart = [];
    saveCart();
    els.orderCheckoutForm.reset();
    els.orderFormContainer.hidden = true;
    els.orderSuccessBox.hidden = false;

    await loadProductsFromDB();
    showToast(`Pesanan ${kodeOrder} tersimpan! Membuka WhatsApp...`);

    // Arahkan otomatis ke WhatsApp Admin
    window.open(waUrl, '_blank', 'noopener');
  } catch (err) {
    showToast(err.message || 'Terjadi kesalahan saat menyimpan pesanan.');
  } finally {
    state.isSubmittingOrder = false;
    els.submitOrderBtn.disabled = false;
    els.submitOrderBtn.textContent = originalLabel;
  }
}

function openModal(overlay, focusEl) {
  overlay.hidden = false;
  if (overlay === els.searchOverlay) {
    els.openSearchBtn.setAttribute('aria-expanded', 'true');
    renderModalResults();
  }
  if (focusEl) {
    setTimeout(() => focusEl.focus(), 20);
  }
}

function closeModal(overlay) {
  overlay.hidden = true;
  if (overlay === els.searchOverlay) {
    els.openSearchBtn.setAttribute('aria-expanded', 'false');
  }
}

function initSplitTomatoAnimation() {
  const stage = els.splitTomatoStage;
  if (!stage) return;

  stage.addEventListener('click', () => {
    stage.classList.toggle('is-open');
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              stage.classList.add('is-open');
            }, 260);
          } else {
            stage.classList.remove('is-open');
          }
        });
      },
      { threshold: 0.45 }
    );
    observer.observe(stage);
  } else {
    stage.classList.add('is-open');
  }
}

// Event Listeners
els.openLaunchBtn.addEventListener('click', () => openLaunchModal(false));
els.footerShopLink.addEventListener('click', (event) => {
  event.preventDefault();
  openLaunchModal(true);
});
els.closeLaunchBtn.addEventListener('click', () => closeModal(els.launchOverlay));

if (els.openOrderFormFromCatalogBtn) {
  els.openOrderFormFromCatalogBtn.addEventListener('click', () => {
    closeModal(els.launchOverlay);
    openOrderModal(false);
  });
}

// Ikon Tas Belanja -> Buka katalog produk langsung dari DB MySQL
els.cartBtn.addEventListener('click', () => {
  openLaunchModal(true);
});

// Ikon Orang -> Buka Form Pemesanan Lengkap
els.accountBtn.addEventListener('click', () => {
  openOrderModal(false);
});
els.closeAccountBtn.addEventListener('click', () => closeModal(els.accountOverlay));
els.browseFromAccountBtn.addEventListener('click', () => {
  closeModal(els.accountOverlay);
  openLaunchModal(true);
});

if (els.quickAddProductSelect) {
  els.quickAddProductSelect.addEventListener('change', populateQuickAddVariants);
}
if (els.quickAddBtn) {
  els.quickAddBtn.addEventListener('click', () => {
    const productId = Number(els.quickAddProductSelect.value);
    const variant = els.quickAddVariantSelect.value;
    const qty = Math.max(1, Number(els.quickAddQty.value) || 1);
    if (addToCart(productId, variant, qty)) {
      els.quickAddQty.value = '1';
    }
  });
}

if (els.orderCheckoutForm) {
  els.orderCheckoutForm.addEventListener('submit', handleOrderSubmit);
}

if (els.newOrderBtn) {
  els.newOrderBtn.addEventListener('click', () => {
    els.orderSuccessBox.hidden = true;
    els.orderFormContainer.hidden = false;
    renderOrderCart();
  });
}

els.closeVariantBtn.addEventListener('click', () => closeModal(els.variantOverlay));
els.variantQtyMinus.addEventListener('click', () => {
  if (state.variantQty > 1) {
    state.variantQty -= 1;
    els.variantQtyValue.textContent = String(state.variantQty);
  }
});
els.variantQtyPlus.addEventListener('click', () => {
  const product = PRODUCTS.find((p) => Number(p.id) === Number(state.activeVariantProductId));
  const maxStock = product ? product.stock : 99;
  if (state.variantQty < maxStock) {
    state.variantQty += 1;
    els.variantQtyValue.textContent = String(state.variantQty);
  } else {
    showToast(`Stok tersisa hanya ${maxStock}.`);
  }
});

els.confirmAddVariantBtn.addEventListener('click', () => {
  if (addToCart(state.activeVariantProductId, state.selectedVariant, state.variantQty)) {
    closeModal(els.variantOverlay);
  }
});

els.orderNowVariantBtn.addEventListener('click', () => {
  if (addToCart(state.activeVariantProductId, state.selectedVariant, state.variantQty)) {
    closeModal(els.variantOverlay);
    closeModal(els.launchOverlay);
    closeModal(els.searchOverlay);
    openOrderModal(false);
  }
});

els.openSearchBtn.addEventListener('click', () => {
  openModal(els.searchOverlay, els.modalSearchInput);
});

els.closeSearchBtn.addEventListener('click', () => closeModal(els.searchOverlay));

els.modalSearchInput.addEventListener('input', (event) => {
  setSearchQuery(event.target.value);
});

els.modalSearchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  closeModal(els.searchOverlay);
  openLaunchModal(true);
});

els.clearSearchBtn.addEventListener('click', () => {
  setSearchQuery('');
  els.modalSearchInput.focus();
});

document.querySelectorAll('[data-modal-query]').forEach((btn) => {
  btn.addEventListener('click', () => {
    setSearchQuery(btn.dataset.modalQuery || '');
    els.modalSearchInput.focus();
  });
});

els.catalogSearchInput.addEventListener('input', (event) => {
  setSearchQuery(event.target.value);
});

els.catalogSearchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  setSearchQuery(els.catalogSearchInput.value);
});

els.filterChips.addEventListener('click', (event) => {
  const chip = event.target.closest('.chip');
  if (!chip) return;
  setSearchQuery(chip.dataset.query || '');
});

document.querySelectorAll('.footer-info-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const info = CUSTOMER_CARE_INFO[btn.dataset.care];
    if (info) showToast(info);
  });
});

document.querySelectorAll('.social-link').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    showToast(`Temukan kami di ${link.dataset.social}!`);
  });
});

[els.launchOverlay, els.searchOverlay, els.variantOverlay, els.accountOverlay].forEach((overlay) => {
  overlay.addEventListener('click', (event) => {
    if (event.target === overlay) {
      closeModal(overlay);
    }
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    [els.variantOverlay, els.accountOverlay, els.searchOverlay, els.launchOverlay].forEach((overlay) => {
      if (!overlay.hidden) closeModal(overlay);
    });
  }
});

// Init
renderCatalog();
renderOrderCart();
initSplitTomatoAnimation();
loadProductsFromDB();
