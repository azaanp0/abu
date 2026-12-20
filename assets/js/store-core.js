/**
 * متجر أبو خالد - المحرك البرمجي الأساسي
 * Store Core Engine: Theme, Navigation, Cart System, Instant Search & WhatsApp Checkout
 * Contact: +966547189721
 */

const ABU_FAHAD_CONFIG = {
    storeName: "أبو خالد",
    storePhone: "+966547189721",
    storePhoneRaw: "966547189721",
    currency: "ر.س",
    storageCartKey: "abu_fahad_cart_v1",
    storageThemeKey: "ezz_store_theme"
};

// All 30 products catalog
window.ABU_FAHAD_PRODUCTS = [
  {
    "id": "alfa-1y-android",
    "name": "اشتراك ALFA IPTV — سنة كاملة (أندرويد)",
    "server": "اشتراك الفا",
    "serverId": "7",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 190.0,
    "oldPrice": null,
    "image": "storage/servers/logos/TNx0mfvFvmdMx2YcczZ4rgOYdxkplq9KBKaNPrCn.jpg",
    "url": "product/alfa-iptv-1-year-android-43ff9b2dc5.html"
  },
  {
    "id": "alfa-3m-android",
    "name": "اشتراك الفا ثلاثة شهور",
    "server": "اشتراك الفا",
    "serverId": "7",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "3 أشهر",
    "price": 75.0,
    "oldPrice": null,
    "image": "storage/products/SWUo6pCV1TH40rvewM2LGGb12Kj3TaT9aNwJ9qfN.png",
    "url": "product/alfa-iptv-3-months-android-f3a91d6859.html"
  },
  {
    "id": "alfa-3m-ios",
    "name": "اشتراك ALFA IPTV — 3 أشهر (آيفون وآبل)",
    "server": "اشتراك الفا",
    "serverId": "7",
    "category": "أجهزة آبل(الايفون)",
    "categoryId": "2",
    "duration": "3 أشهر",
    "price": 75.0,
    "oldPrice": null,
    "image": "storage/servers/logos/TNx0mfvFvmdMx2YcczZ4rgOYdxkplq9KBKaNPrCn.jpg",
    "url": "product/alfa-iptv-3-months-ios-apple-59d1508c91.html"
  },
  {
    "id": "alfa-6m-android",
    "name": "اشتراك ALFA IPTV — 6 أشهر (أندرويد)",
    "server": "اشتراك الفا",
    "serverId": "7",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "6 أشهر",
    "price": 120.0,
    "oldPrice": null,
    "image": "storage/servers/logos/TNx0mfvFvmdMx2YcczZ4rgOYdxkplq9KBKaNPrCn.jpg",
    "url": "product/alfa-iptv-6-months-android-b4b4c6db1c.html"
  },
  {
    "id": "alfa-6m-ios",
    "name": "اشتراك ALFA IPTV — 6 أشهر (آيفون وآبل)",
    "server": "اشتراك الفا",
    "serverId": "7",
    "category": "أجهزة آبل(الايفون)",
    "categoryId": "2",
    "duration": "6 أشهر",
    "price": 120.0,
    "oldPrice": null,
    "image": "storage/servers/logos/TNx0mfvFvmdMx2YcczZ4rgOYdxkplq9KBKaNPrCn.jpg",
    "url": "product/alfa-iptv-6-months-ios-apple-c0900d58b3.html"
  },
  {
    "id": "falcon-1y-android",
    "name": "اشتراك فالكون سنة كامل",
    "server": "اشتراك فالكون",
    "serverId": "2",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 250.0,
    "oldPrice": null,
    "image": "storage/products/8f3jwFudlKKeyfLyfs7uNn7CcK4x60t5yeEw5nI9.jpg",
    "url": "product/ashtrak-falcon-iptv-12-androyd-gsac9a.html"
  },
  {
    "id": "falcon-1y-2dev",
    "name": "اشتراك فالكون سنة - جهازين",
    "server": "اشتراك فالكون",
    "serverId": "2",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 450.0,
    "oldPrice": 600.0,
    "image": "storage/products/RiRRX8MhHiC9Ct2NeuSjAToTrZuz2UyrlsNJQRcw.jpg",
    "url": "product/ashtrak-falcon-iptv-12-ayfon-oabl-0ozozm.html"
  },
  {
    "id": "falcon-3m-android",
    "name": "اشتراك فالكون 3 أشهور",
    "server": "اشتراك فالكون",
    "serverId": "2",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "3 أشهر",
    "price": 130.0,
    "oldPrice": null,
    "image": "storage/products/1LkVwvv85Frg3J1ydu01BcfN1FADzQ466nhpmbVf.jpg",
    "url": "product/ashtrak-falcon-iptv-3-androyd-x8kaql.html"
  },
  {
    "id": "falcon-1m",
    "name": "اشتراك فالكون شهر",
    "server": "اشتراك فالكون",
    "serverId": "2",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "شهر واحد",
    "price": 70.0,
    "oldPrice": 85.0,
    "image": "storage/products/G8iSEvIJSqDlmtHZi91DsAp9LxbuqaFNclJ9hgLi.jpg",
    "url": "product/ashtrak-falcon-iptv-3-ayfon-oabl-op1yd5.html"
  },
  {
    "id": "falcon-6m-android",
    "name": "اشتراك فالكون 6 أشهور",
    "server": "اشتراك فالكون",
    "serverId": "2",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "6 أشهر",
    "price": 180.0,
    "oldPrice": 200.0,
    "image": "storage/products/m20hnMfDw23Z6jXVSuqfJm5FgxDYVUTZBFTduCNM.jpg",
    "url": "product/ashtrak-falcon-iptv-6-androyd-by7gh7.html"
  },
  {
    "id": "hulk-3m-android",
    "name": "اشتراك هولك 3 شهور",
    "server": "اشتراك هولك",
    "serverId": "1",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "3 أشهر",
    "price": 100.0,
    "oldPrice": 130.0,
    "image": "storage/products/nIZqfyvyNW1hSpFNJuNTB3uFp7SKew6A92Qlhojj.jpg",
    "url": "product/ashtrak-hulk-iptv-3-ashhr-androyd-6a8a29232404d.html"
  },
  {
    "id": "hulk-6m-android",
    "name": "اشتراك هولك 6 شهور",
    "server": "اشتراك هولك",
    "serverId": "1",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "6 أشهر",
    "price": 150.0,
    "oldPrice": 180.0,
    "image": "storage/products/HRq4B8yVS9sj9ak7kCYDzKK05iLVvkXLR2YuBBcM.jpg",
    "url": "product/ashtrak-hulk-iptv-6-ashhr-androyd-6a8a29232629d.html"
  },
  {
    "id": "hulk-1y-android",
    "name": "اشتراك هولك - سنة",
    "server": "اشتراك هولك",
    "serverId": "1",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 250.0,
    "oldPrice": 290.0,
    "image": "storage/products/EKXiRo8W89A64TywNjGv7oL2omg2dgTlsCllysyJ.jpg",
    "url": "product/ashtrak-hulk-iptv-sn-kaml-androyd-6a8a292327d9f.html"
  },
  {
    "id": "hulk-1y-2dev",
    "name": "اشتراك هولك سنة -جهازين",
    "server": "اشتراك هولك",
    "serverId": "1",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 450.0,
    "oldPrice": 660.0,
    "image": "storage/products/rCQRD7u5E5ufM6DsYMrPMAFScDb7BHRPY5OLJpqP.jpg",
    "url": "product/ashtrak-hulk-iptv-sn-kaml-ayfon-oabl-6a8a29232d45f.html"
  },
  {
    "id": "neo-3m-android",
    "name": "اشتراك نيو 3 اشهور",
    "server": "اشتراك نيو",
    "serverId": "4",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "3 أشهر",
    "price": 99.0,
    "oldPrice": null,
    "image": "storage/products/e91EvkT31oxhz9u34OzCAgxotpkRxYiTzlhDwJ3L.png",
    "url": "product/neo-iptv-3-months-android-f4e0db97c3fc5.html"
  },
  {
    "id": "neo-6m-android",
    "name": "اشتراك نيو 6 اشهور",
    "server": "اشتراك نيو",
    "serverId": "4",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "6 أشهر",
    "price": 149.0,
    "oldPrice": null,
    "image": "storage/products/3aoxQ2HctQKBd7lZMlzcuu2wQdPmVoGTj3MhxfOv.png",
    "url": "product/neo-iptv-6-months-android-a4102823efe80.html"
  },
  {
    "id": "neo-1y-android",
    "name": "اشتراك نيو سنة - كامل",
    "server": "اشتراك نيو",
    "serverId": "4",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 250.0,
    "oldPrice": 280.0,
    "image": "storage/products/k83vJw90mjT9TjCmFpz1wPbSZKS9clSwl2WcsG8K.png",
    "url": "product/neo-iptv-full-year-android-33deccea67d9d.html"
  },
  {
    "id": "neo-1m",
    "name": "اشتراك نيو شهر",
    "server": "اشتراك نيو",
    "serverId": "4",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "شهر واحد",
    "price": 50.0,
    "oldPrice": null,
    "image": "storage/products/lcQvddq40fK7FY0hJ2VPCe42gDfNWo06K0YKE8Io.png",
    "url": "product/neo-iptv-full-year-smart-tv-pc-84cf77eef7fd5.html"
  },
  {
    "id": "vulture-1y-android",
    "name": "اشتراك فولتشر — سنة كاملة",
    "server": "اشتراك فولتشر",
    "serverId": "5",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 150.0,
    "oldPrice": 170.0,
    "image": "storage/products/dYLC5mV8w6TshPyLanxId2LQ2Dw1qg1pl5T2xj1U.png",
    "url": "product/vulture-tv-iptv-1-year-android-807a68c08a.html"
  },
  {
    "id": "vulture-1m",
    "name": "اشتراك فولتشر شهر",
    "server": "اشتراك فولتشر",
    "serverId": "5",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "شهر واحد",
    "price": 35.0,
    "oldPrice": null,
    "image": "storage/products/yrKMFTxbEgkNSx6a78KDMrnXpQx8nrpRbhNOEn6G.png",
    "url": "product/vulture-tv-iptv-1-year-smart-tv-pc-6eb5b64bf6.html"
  },
  {
    "id": "vulture-3m-android",
    "name": "اشتراك فولتشر 3 اشهر",
    "server": "اشتراك فولتشر",
    "serverId": "5",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "3 أشهر",
    "price": 75.0,
    "oldPrice": null,
    "image": "storage/products/WeJpLnMmsuB5qlHnPhmWgjIA9Ou62dA97legBiPl.png",
    "url": "product/vulture-tv-iptv-3-months-android-a2d7587848.html"
  },
  {
    "id": "vulture-6m-android",
    "name": "اشتراك فولتشر 6 اشهر",
    "server": "اشتراك فولتشر",
    "serverId": "5",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "6 أشهر",
    "price": 100.0,
    "oldPrice": 120.0,
    "image": "storage/products/CYSS6T3p4UXuI8rz4VxRb4keIvwApX4X4piyzyeh.png",
    "url": "product/vulture-tv-iptv-6-months-android-324709168d.html"
  },
  {
    "id": "yalla-1y-android",
    "name": "اشتراك يلاشوت — سنة كاملة",
    "server": "اشتراك يلاشوت",
    "serverId": "6",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 100.0,
    "oldPrice": null,
    "image": "storage/products/UWj6W3QjcsrI5f4fAXJu8UeZ45EyzVQ8l5t7duCw.png",
    "url": "product/yalla-shoot-iptv-1-year-android-3574ad5fdc.html"
  },
  {
    "id": "yalla-1m",
    "name": "اشتراك يلاشوت شهر",
    "server": "اشتراك يلاشوت",
    "serverId": "6",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "شهر واحد",
    "price": 35.0,
    "oldPrice": null,
    "image": "storage/products/rcPx9M8ydkjMtaiSg0lgktyh1GevipQiQRMT3eMR.jpg",
    "url": "product/yalla-shoot-iptv-3-months-android-803fffb179.html"
  },
  {
    "id": "yalla-3m-android",
    "name": "اشتراك يلاشوت 3 شهور",
    "server": "اشتراك يلاشوت",
    "serverId": "6",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "3 أشهر",
    "price": 75.0,
    "oldPrice": null,
    "image": "storage/products/G87AjYQr7UfHwu2BkICJ4PTrC8at67Y6gaCd38Hs.jpg",
    "url": "product/yalla-shoot-iptv-3-months-smart-tv-pc-a79f7fc8f5.html"
  },
  {
    "id": "yalla-6m-android",
    "name": "اشتراك يلاشوت 6 شهور",
    "server": "اشتراك يلاشوت",
    "serverId": "6",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "6 أشهر",
    "price": 75.0,
    "oldPrice": null,
    "image": "storage/products/GQOZyLhPhbK9Z2Cji38ZfW8xVq36qOC0nExGXn2y.jpg",
    "url": "product/yalla-shoot-iptv-6-months-android-5ffd648df3.html"
  },
  {
    "id": "strong-1m",
    "name": "اشتراك استرونج الذهبي شهر",
    "server": "اشتراك استرونج الذهبي",
    "serverId": "8",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "شهر واحد",
    "price": 70.0,
    "oldPrice": null,
    "image": "assets/images/strong.jpg",
    "url": "product/strong-gold-iptv-1-month.html"
  },
  {
    "id": "strong-3m",
    "name": "اشتراك استرونج الذهبي 3 شهور",
    "server": "اشتراك استرونج الذهبي",
    "serverId": "8",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "3 أشهر",
    "price": 110.0,
    "oldPrice": null,
    "image": "assets/images/strong.jpg",
    "url": "product/strong-gold-iptv-3-months.html"
  },
  {
    "id": "strong-6m",
    "name": "اشتراك استرونج الذهبي 6 شهور",
    "server": "اشتراك استرونج الذهبي",
    "serverId": "8",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "6 أشهر",
    "price": 200.0,
    "oldPrice": null,
    "image": "assets/images/strong.jpg",
    "url": "product/strong-gold-iptv-6-months.html"
  },
  {
    "id": "strong-1y",
    "name": "اشتراك استرونج الذهبي سنة كاملة",
    "server": "اشتراك استرونج الذهبي",
    "serverId": "8",
    "category": "اجهزة الاندرويد",
    "categoryId": "1",
    "duration": "سنة كاملة",
    "price": 350.0,
    "oldPrice": null,
    "image": "assets/images/strong.jpg",
    "url": "product/strong-gold-iptv-1-year.html"
  }
];

/* ── 1. THEME INITIALIZATION & SWITCHER ── */
(function() {
    const savedTheme = localStorage.getItem(ABU_FAHAD_CONFIG.storageThemeKey) || 'official-white';
    document.documentElement.setAttribute('data-theme', savedTheme);
})();

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(ABU_FAHAD_CONFIG.storageThemeKey, theme);
    document.querySelectorAll('.theme-option').forEach(el => {
        const isActive = el.dataset.theme === theme;
        el.classList.toggle('active', isActive);
        const icon = el.querySelector('.theme-check-icon');
        if (icon) icon.style.display = isActive ? 'inline-block' : 'none';
    });
}

function openThemeModal() {
    const m = document.getElementById('themeModal');
    if (m) m.classList.add('show');
}

function closeThemeModal() {
    const m = document.getElementById('themeModal');
    if (m) m.classList.remove('show');
}

/* ── 2. MOBILE NAVIGATION DRAWER ── */
function openMobileDrawer() {
    const d = document.getElementById('mobileNavDrawer');
    const o = document.getElementById('mobileDrawerOverlay');
    if (d) d.classList.add('open');
    if (o) o.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeMobileDrawer() {
    const d = document.getElementById('mobileNavDrawer');
    const o = document.getElementById('mobileDrawerOverlay');
    if (d) d.classList.remove('open');
    if (o) o.classList.remove('open');
    document.body.style.overflow = '';
}

/* ── 3. LOCAL SHOPPING CART SYSTEM ── */
function getCart() {
    try {
        const c = localStorage.getItem(ABU_FAHAD_CONFIG.storageCartKey);
        return c ? JSON.parse(c) : [];
    } catch(e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem(ABU_FAHAD_CONFIG.storageCartKey, JSON.stringify(cart));
    updateCartBadge();
    renderCartDrawer();
}

function updateCartBadge() {
    const cart = getCart();
    const count = cart.reduce((sum, item) => sum + (item.qty || 1), 0);
    document.querySelectorAll('.nav-cart-badge, .mobile-cart-badge').forEach(badge => {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    });
}

function addToCart(item) {
    const cart = getCart();
    const existingIndex = cart.findIndex(x => x.name === item.name);
    if (existingIndex > -1) {
        cart[existingIndex].qty = (cart[existingIndex].qty || 1) + 1;
    } else {
        cart.push({
            id: item.id || 'item_' + Date.now(),
            name: item.name,
            price: parseFloat(item.price),
            image: item.image || 'images/logo-icon-abu-fahad.svg',
            server: item.server || '',
            category: item.category || '',
            duration: item.duration || '',
            qty: 1
        });
    }
    saveCart(cart);
    showToast(`تمت إضافة "${item.name}" إلى السلة بنجاح ✨`);
    openCartDrawer();
}

function updateCartQty(index, delta) {
    const cart = getCart();
    if (!cart[index]) return;
    cart[index].qty = (cart[index].qty || 1) + delta;
    if (cart[index].qty <= 0) {
        cart.splice(index, 1);
    }
    saveCart(cart);
}

function removeFromCart(index) {
    const cart = getCart();
    if (!cart[index]) return;
    const name = cart[index].name;
    cart.splice(index, 1);
    saveCart(cart);
    showToast(`تم حذف "${name}" من السلة`);
}

function clearCart() {
    saveCart([]);
    showToast('تم إفراغ السلة');
}

function renderCartDrawer() {
    const container = document.getElementById('cartDrawerItems');
    const totalEl = document.getElementById('cartDrawerTotal');
    const emptyState = document.getElementById('cartDrawerEmpty');
    const footerSec = document.getElementById('cartDrawerFooter');
    if (!container) return;

    const cart = getCart();
    if (cart.length === 0) {
        container.innerHTML = '';
        if (emptyState) emptyState.style.display = 'flex';
        if (footerSec) footerSec.style.display = 'none';
        if (totalEl) totalEl.textContent = '0.00 ر.س';
        return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (footerSec) footerSec.style.display = 'block';

    let total = 0;
    let html = '';

    cart.forEach((item, idx) => {
        const itemTotal = (item.price * (item.qty || 1));
        total += itemTotal;
        const imgPath = item.image.startsWith('../') ? item.image.replace('../', '') : item.image;
        html += `
            <div class="cart-item-row" style="display:flex; align-items:center; gap:12px; padding:12px; border-bottom:1px solid var(--border); background:rgba(255,255,255,0.02); border-radius:10px; margin-bottom:8px;">
                <img src="${imgPath}" alt="${item.name}" style="width:54px; height:54px; border-radius:10px; object-fit:cover; border:1px solid var(--border);">
                <div style="flex:1; min-width:0; text-align:right;">
                    <div style="font-weight:700; font-size:13.5px; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${item.name}</div>
                    <div style="font-size:12px; color:var(--text-muted); margin:2px 0;">${item.duration || item.server || ''}</div>
                    <div style="font-weight:800; font-size:14px; color:#F59E0B;">${item.price.toFixed(2)} ر.س</div>
                </div>
                <div style="display:flex; align-items:center; gap:6px;">
                    <button type="button" onclick="updateCartQty(${idx}, -1)" style="width:26px; height:26px; border-radius:6px; border:1px solid var(--border); background:var(--bg-card); cursor:pointer; color:var(--text); font-weight:bold;">-</button>
                    <span style="font-weight:700; font-size:13px; min-width:18px; text-align:center;">${item.qty || 1}</span>
                    <button type="button" onclick="updateCartQty(${idx}, 1)" style="width:26px; height:26px; border-radius:6px; border:1px solid var(--border); background:var(--bg-card); cursor:pointer; color:var(--text); font-weight:bold;">+</button>
                </div>
                <button type="button" onclick="removeFromCart(${idx})" title="حذف" style="background:none; border:none; color:#EF4444; cursor:pointer; padding:4px 8px; font-size:14px;">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;
    });

    container.innerHTML = html;
    if (totalEl) totalEl.textContent = total.toFixed(2) + ' ر.س';
}

function openCartDrawer() {
    renderCartDrawer();
    const d = document.getElementById('cartDrawer');
    const o = document.getElementById('cartDrawerOverlay');
    if (d) d.classList.add('open');
    if (o) o.classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeCartDrawer() {
    const d = document.getElementById('cartDrawer');
    const o = document.getElementById('cartDrawerOverlay');
    if (d) d.classList.remove('open');
    if (o) o.classList.remove('open');
    document.body.style.overflow = '';
}

function checkoutWhatsApp() {
    const cart = getCart();
    if (cart.length === 0) {
        showToast('سلة المشتريات فارغة');
        return;
    }

    let total = 0;
    let msg = `طلب جديد من متجر أبو خالد 🛒👋\n---------------------------\n`;
    cart.forEach((item, idx) => {
        const itemTotal = item.price * (item.qty || 1);
        total += itemTotal;
        msg += `${idx + 1}. ${item.name}\n   الكمية: ${item.qty || 1} | السعر: ${itemTotal.toFixed(2)} ر.س\n`;
        if (item.duration) msg += `   المدة: ${item.duration}\n`;
        if (item.server) msg += `   السيرفر: ${item.server}\n`;
    });
    msg += `---------------------------\nإجمالي الطلب: ${total.toFixed(2)} ر.س\n\nأود إتمام الطلب وتأكيد التفعيل عبر الواتساب شكراً لكم 🙏`;

    const url = `https://wa.me/${ABU_FAHAD_CONFIG.storePhoneRaw}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
}

// Add to cart form handler for product details page
function ajaxAddToCart(form, btn) {
    const titleEl = document.querySelector('.prod-main-title') || document.querySelector('h1');
    const title = titleEl ? titleEl.textContent.trim() : 'اشتراك IPTV';
    const priceValEl = document.querySelector('.prod-center-price-val span') || document.querySelector('.price');
    const price = priceValEl ? parseFloat(priceValEl.textContent.replace(/[^0-9.]/g, '')) : 100;
    const imgEl = document.querySelector('.prod-gallery img');
    const img = imgEl ? imgEl.getAttribute('src') : 'images/logo-icon-abu-fahad.svg';

    addToCart({
        name: title,
        price: isNaN(price) ? 100 : price,
        image: img,
        duration: '',
        server: ''
    });
}

/* ── 4. INSTANT SEARCH MODAL ── */
function toggleNavSearch() {
    const modal = document.getElementById('instantSearchModal');
    if (!modal) return;
    const isOpen = modal.classList.contains('show');
    if (isOpen) {
        closeNavSearch();
    } else {
        openNavSearch();
    }
}

function openNavSearch() {
    const modal = document.getElementById('instantSearchModal');
    if (!modal) return;
    modal.classList.add('show');
    const inp = document.getElementById('instantSearchInput');
    if (inp) {
        inp.value = '';
        setTimeout(() => inp.focus(), 80);
    }
    runInstantSearch('');
}

function closeNavSearch() {
    const modal = document.getElementById('instantSearchModal');
    if (modal) modal.classList.remove('show');
}

function runInstantSearch(query) {
    const q = (query || '').trim().toLowerCase();
    const container = document.getElementById('instantSearchResults');
    if (!container) return;

    const list = window.ABU_FAHAD_PRODUCTS || [];
    const filtered = q === '' 
        ? list.slice(0, 8) 
        : list.filter(p => {
            return p.name.toLowerCase().includes(q) ||
                   p.server.toLowerCase().includes(q) ||
                   p.category.toLowerCase().includes(q) ||
                   p.duration.toLowerCase().includes(q);
        });

    if (filtered.length === 0) {
        container.innerHTML = `
            <div style="text-align:center; padding:30px 10px; color:var(--text-muted);">
                <i class="fas fa-search" style="font-size:32px; margin-bottom:12px; opacity:0.4;"></i>
                <p>لا توجد نتائج مطابقة لبحثك عن "${query}"</p>
            </div>
        `;
        return;
    }

    let html = '';
    filtered.forEach(p => {
        const isProductSubfolder = window.location.pathname.includes('/product/');
        const itemUrl = isProductSubfolder ? '../' + p.url : p.url;
        const itemImg = isProductSubfolder ? '../' + p.image : p.image;
        html += `
            <a href="${itemUrl}" class="search-result-row" style="display:flex; align-items:center; gap:14px; padding:10px 12px; border-radius:10px; text-decoration:none; color:inherit; border-bottom:1px solid rgba(255,255,255,0.05); transition:background 0.2s ease;">
                <img src="${itemImg}" alt="${p.name}" style="width:48px; height:48px; border-radius:8px; object-fit:cover; border:1px solid var(--border);">
                <div style="flex:1; min-width:0; text-align:right;">
                    <div style="font-weight:700; font-size:14px; color:var(--text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</div>
                    <div style="display:flex; gap:8px; font-size:12px; color:var(--text-muted); margin-top:3px;">
                        <span><i class="fas fa-server"></i> ${p.server}</span>
                        <span>•</span>
                        <span><i class="fas fa-clock"></i> ${p.duration}</span>
                    </div>
                </div>
                <div style="font-weight:900; font-size:14px; color:#F59E0B; white-space:nowrap;">
                    ${p.price.toFixed(2)} ر.س
                </div>
            </a>
        `;
    });

    container.innerHTML = html;
}

/* ── 5. TOAST NOTIFICATIONS ── */
function showToast(msg) {
    let toast = document.getElementById('storeToast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'storeToast';
        toast.style.cssText = "position:fixed; bottom:25px; left:50%; transform:translateX(-50%) translateY(100px); background:#0E1726; color:#FFFFFF; border:1.5px solid #F59E0B; padding:12px 24px; border-radius:50px; font-family:'Readex Pro', 'Cairo', sans-serif; font-size:13.5px; font-weight:700; box-shadow:0 12px 30px rgba(0,0,0,0.4); z-index:9999999; transition:all 0.3s ease; opacity:0; pointer-events:none; display:flex; align-items:center; gap:10px; direction:rtl;";
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle" style="color:#10B981; font-size:16px;"></i> <span>${msg}</span>`;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(100px)';
    }, 3200);
}

/* ── 6. FAQ TOGGLE ── */
function toggleFaq(btn) {
    const item = btn.closest('.faq-item');
    if (!item) return;
    const wasActive = item.classList.contains('active');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
    if (!wasActive) {
        item.classList.add('active');
    }
}

/* ── 7. DOM CONTENT LOADED INITIALIZATIONS ── */
document.addEventListener('DOMContentLoaded', function() {
    // Update cart badge from localStorage
    updateCartBadge();

    // Init AOS if available
    if (typeof AOS !== 'undefined') {
        AOS.init({ once: true, duration: 650, offset: 50 });
    }

    // Bind instant search keyup
    const searchInp = document.getElementById('instantSearchInput');
    if (searchInp) {
        searchInp.addEventListener('input', function(e) {
            runInstantSearch(e.target.value);
        });
    }

    // Bind Esc key to close modals
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCartDrawer();
            closeMobileDrawer();
            closeNavSearch();
            closeThemeModal();
        }
    });
});
