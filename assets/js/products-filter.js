/**
 * متجر أبو خالد - محرك الفلاتر والترتيب التفاعلي لصفحة المنتجات
 * Interactive Filter, Sort, Server Track & Search for products.html
 */

let currentServerFilter = 'all';
let currentCategoryFilter = 'all';
let currentSort = 'latest';
let currentMinPrice = 0;
let currentMaxPrice = Infinity;
let currentDiscountOnly = false;
let currentSearchTerm = '';

function initProductsPage() {
    // 1. Read URL query parameters
    const params = new URLSearchParams(window.location.search);
    if (params.get('server')) {
        currentServerFilter = params.get('server');
    }
    if (params.get('category')) {
        currentCategoryFilter = params.get('category');
    }
    if (params.get('sort')) {
        currentSort = params.get('sort');
    }
    if (params.get('q')) {
        currentSearchTerm = params.get('q');
    }

    // 2. Highlight active server in track
    updateServerTrackActive();

    // 3. Render and filter products
    filterAndRenderProducts();

    // 4. Bind server items click
    document.querySelectorAll('.horizontal-server-item').forEach(el => {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            const href = this.getAttribute('href') || '';
            const match = href.match(/server=(\d+)/);
            if (match) {
                const sId = match[1];
                currentServerFilter = (currentServerFilter === sId) ? 'all' : sId;
            } else {
                currentServerFilter = 'all';
            }
            updateServerTrackActive();
            filterAndRenderProducts();
        });
    });

    // 5. Setup Sort dropdown clicks
    document.querySelectorAll('.ez-drop-item[data-sort]').forEach(el => {
        el.addEventListener('click', function(e) {
            e.preventDefault();
            currentSort = this.dataset.sort;
            document.querySelectorAll('.ez-drop-item[data-sort]').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            const menu = document.getElementById('sortDropdown');
            if (menu) menu.classList.remove('show');
            filterAndRenderProducts();
        });
    });

    // 6. Setup Filter Modal form submit
    const filterForm = document.getElementById('filterModalForm');
    if (filterForm) {
        filterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const minInp = this.querySelector('input[name="min_price"]');
            const maxInp = this.querySelector('input[name="max_price"]');
            const discInp = this.querySelector('input[name="discount_only"]');

            currentMinPrice = (minInp && minInp.value) ? parseFloat(minInp.value) : 0;
            currentMaxPrice = (maxInp && maxInp.value) ? parseFloat(maxInp.value) : Infinity;
            currentDiscountOnly = discInp ? discInp.checked : false;

            closeFilterModal();
            filterAndRenderProducts();
        });
    }

    // 7. Clear filter button
    const clearBtn = document.querySelector('.ez-filter-clear-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', function(e) {
            e.preventDefault();
            currentMinPrice = 0;
            currentMaxPrice = Infinity;
            currentDiscountOnly = false;
            currentServerFilter = 'all';
            currentCategoryFilter = 'all';
            currentSearchTerm = '';
            if (filterForm) filterForm.reset();
            updateServerTrackActive();
            closeFilterModal();
            filterAndRenderProducts();
        });
    }
}

function updateServerTrackActive() {
    document.querySelectorAll('.horizontal-server-item').forEach(el => {
        const href = el.getAttribute('href') || '';
        const match = href.match(/server=(\d+)/);
        if (match && match[1] === currentServerFilter) {
            el.classList.add('active');
            el.style.transform = 'scale(1.08)';
            el.style.borderColor = '#F59E0B';
        } else {
            el.classList.remove('active');
            el.style.transform = '';
            el.style.borderColor = '';
        }
    });
}

function toggleEzDropdown(id) {
    const el = document.getElementById(id);
    if (!el) return;
    const isShown = el.classList.contains('show');
    document.querySelectorAll('.ez-dropdown-menu').forEach(m => m.classList.remove('show'));
    if (!isShown) el.classList.add('show');
}

function openFilterModal() {
    const m = document.getElementById('filterModal');
    if (m) m.classList.add('show');
}

function closeFilterModal() {
    const m = document.getElementById('filterModal');
    if (m) m.classList.remove('show');
}

function filterAndRenderProducts() {
    const grid = document.querySelector('.full-products-grid');
    if (!grid) return;

    let items = (window.ABU_FAHAD_PRODUCTS || []).slice();

    // 1. Filter by server
    if (currentServerFilter !== 'all') {
        items = items.filter(p => p.serverId === currentServerFilter);
    }

    // 2. Filter by category
    if (currentCategoryFilter !== 'all') {
        items = items.filter(p => p.categoryId === currentCategoryFilter);
    }

    // 3. Filter by price
    items = items.filter(p => p.price >= currentMinPrice && p.price <= currentMaxPrice);

    // 4. Filter by discount only
    if (currentDiscountOnly) {
        items = items.filter(p => p.oldPrice !== null && p.oldPrice > p.price);
    }

    // 5. Filter by search
    if (currentSearchTerm) {
        const q = currentSearchTerm.toLowerCase();
        items = items.filter(p => p.name.toLowerCase().includes(q) || p.server.toLowerCase().includes(q));
    }

    // 6. Sort
    if (currentSort === 'price_low') {
        items.sort((a, b) => a.price - b.price);
    } else if (currentSort === 'price_high') {
        items.sort((a, b) => b.price - a.price);
    } else if (currentSort === 'name') {
        items.sort((a, b) => a.name.localeCompare(b.name, 'ar'));
    }

    // Update Result count heading
    const countHeader = document.querySelector('.all-products-title');
    if (countHeader) {
        let serverTitle = '';
        if (currentServerFilter === '1') serverTitle = ' — اشتراك هولك';
        else if (currentServerFilter === '2') serverTitle = ' — اشتراك فالكون';
        else if (currentServerFilter === '4') serverTitle = ' — اشتراك نيو';
        else if (currentServerFilter === '5') serverTitle = ' — اشتراك فولتشر';
        else if (currentServerFilter === '6') serverTitle = ' — اشتراك يلاشوت';
        else if (currentServerFilter === '7') serverTitle = ' — اشتراك الفا';
        else if (currentServerFilter === '8') serverTitle = ' — اشتراك استرونج الذهبي';
        countHeader.textContent = `الاشتراكات المتاحة${serverTitle} (${items.length})`;
    }

    if (items.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align:center; padding:60px 20px; background:var(--bg-card); border-radius:18px; border:1px dashed var(--border);">
                <i class="fas fa-tv" style="font-size:48px; color:#F59E0B; margin-bottom:16px; opacity:0.6;"></i>
                <h3 style="font-size:18px; color:var(--text); margin-bottom:8px;">لا توجد اشتراكات مطابقة للخيارات المحددة</h3>
                <p style="font-size:13.5px; color:var(--text-muted); margin-bottom:20px;">يمكنك إعادة ضبط الفلاتر لتصفح جميع باقات واشتراكات متجر أبو خالد</p>
                <button type="button" onclick="currentServerFilter='all'; currentCategoryFilter='all'; currentMinPrice=0; currentMaxPrice=Infinity; currentDiscountOnly=false; updateServerTrackActive(); filterAndRenderProducts();" class="ez-toolbar-btn">
                    <i class="fas fa-redo"></i> عرض جميع الاشتراكات
                </button>
            </div>
        `;
        return;
    }

    let html = '';
    items.forEach(p => {
        const discountBadge = (p.oldPrice && p.oldPrice > p.price)
            ? `<div class="card-corner-badge">وفر ${Math.round((1 - p.price / p.oldPrice) * 100)}%</div>`
            : '';
        const oldPriceHtml = p.oldPrice 
            ? `<span class="prod-old-price">${p.oldPrice.toFixed(2)} ر.س</span>`
            : '';

        html += `
            <div class="creative-prod-card" onclick="if(!event.target.closest('button, form, a, .downloader-code-pill')) { window.location.href='${p.url}'; }" style="cursor: pointer;">
                <div class="card-3d-glare" aria-hidden="true"></div>
                ${discountBadge}
                <a href="${p.url}" class="creative-prod-thumb" title="${p.name}">
                    <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='assets/images/logo-icon-abu-fahad.svg'">
                    <div class="thumb-device-floating-tag">
                        <span>${p.duration}</span>
                    </div>
                </a>
                <div class="creative-card-body">
                    <div class="card-tags-cloud">
                        <span class="modern-micro-badge"><i class="fas fa-server"></i> ${p.server}</span>
                        <span class="modern-micro-badge"><i class="fas fa-tv"></i> 4K / FHD</span>
                    </div>
                    <h3 class="creative-prod-name">
                        <a href="${p.url}">${p.name}</a>
                    </h3>
                    <div class="creative-price-rating-row">
                        <div class="prod-price-area">
                            ${oldPriceHtml}
                            <span class="prod-current-price">
                                <strong>${p.price.toFixed(2)}</strong> <small>ر.س</small>
                            </span>
                        </div>
                    </div>
                    <div class="creative-card-actions">
                        <button type="button" class="btn-creative-cart" onclick="event.stopPropagation(); addToCart({id:'${p.id}', name:'${p.name}', price:${p.price}, image:'${p.image}', server:'${p.server}', duration:'${p.duration}'});" title="أضف للسلة">
                            <i class="fas fa-cart-plus"></i>
                            <span>أضف للسلة</span>
                        </button>
                        <a href="https://wa.me/966547189721?text=${encodeURIComponent('طلب جديد من متجر أبو خالد 👋\nاسم المنتج: ' + p.name + '\nالسعر: ' + p.price.toFixed(2) + ' ر.س\nأود تأكيد الاشتراك والطلب')}" target="_blank" onclick="event.stopPropagation();" class="btn-creative-wa" title="طلب مباشر واتساب">
                            <i class="fab fa-whatsapp"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
    });

    grid.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', initProductsPage);
