const STORAGE_KEYS = {
    SETTINGS: "game_topup_settings_v1",
    ORDERS: "game_topup_orders_v1",
    LAST_PLAYER: "game_topup_last_player_v1",
    CATALOG: "game_topup_catalog_v1",
    DEV_UNLOCKED: "game_topup_dev_unlocked_v1"
};

const DEV_PIN = "2026";

const DEFAULT_SETTINGS = {
    darkMode: true,
    accentId: "blue",
    showImages: true,
    showBadges: true,
    cardDensity: "comfortable",
    currency: "ج.م",
    soundAlert: true,
    rememberPlayer: true
};

let settings = loadSettings();
let orders = loadOrders();
let catalog = loadCatalog();
let devUnlocked = sessionStorage.getItem(STORAGE_KEYS.DEV_UNLOCKED) === "1";
let selectedGameFilter = "all";
let searchQuery = "";
let activeSelection = null;
let currentOrderRecord = null;

// عناصر DOM
const gameTabsEl = document.getElementById("gameTabs");
const gamesGridEl = document.getElementById("gamesGrid");
const searchInputEl = document.getElementById("searchInput");
const clearSearchBtnEl = document.getElementById("clearSearchBtn");

const checkoutModalEl = document.getElementById("checkoutModal");
const closeCheckoutBtnEl = document.getElementById("closeCheckoutBtn");
const checkoutStepFormEl = document.getElementById("checkoutStepForm");
const checkoutStepRefEl = document.getElementById("checkoutStepRef");

const checkoutGameImgEl = document.getElementById("checkoutGameImg");
const checkoutGameNameEl = document.getElementById("checkoutGameName");
const checkoutPkgAmountEl = document.getElementById("checkoutPkgAmount");
const checkoutPkgPriceEl = document.getElementById("checkoutPkgPrice");
const playerInputLabelEl = document.getElementById("playerInputLabel");
const playerIdInputEl = document.getElementById("playerIdInput");
const paymentMethodSelectEl = document.getElementById("paymentMethodSelect");
const customerContactInputEl = document.getElementById("customerContactInput");
const generateRefBtnEl = document.getElementById("generateRefBtn");

const generatedRefCodeEl = document.getElementById("generatedRefCode");
const copyRefBtnEl = document.getElementById("copyRefBtn");
const copyFeedbackEl = document.getElementById("copyFeedback");
const recGameNameEl = document.getElementById("recGameName");
const recPkgAmountEl = document.getElementById("recPkgAmount");
const recPriceEl = document.getElementById("recPrice");
const recPlayerIdEl = document.getElementById("recPlayerId");
const recMethodEl = document.getElementById("recMethod");
const recStatusEl = document.getElementById("recStatus");
const backToFormBtnEl = document.getElementById("backToFormBtn");
const confirmPaidDemoBtnEl = document.getElementById("confirmPaidDemoBtn");

const ordersModalEl = document.getElementById("ordersModal");
const openOrdersBtnEl = document.getElementById("openOrdersBtn");
const closeOrdersBtnEl = document.getElementById("closeOrdersBtn");
const ordersListEl = document.getElementById("ordersList");
const ordersCountBadgeEl = document.getElementById("ordersCountBadge");
const clearOrdersBtnEl = document.getElementById("clearOrdersBtn");

const settingsModalEl = document.getElementById("settingsModal");
const openSettingsBtnEl = document.getElementById("openSettingsBtn");
const closeSettingsBtnEl = document.getElementById("closeSettingsBtn");
const darkModeToggleEl = document.getElementById("darkModeToggle");
const colorSwatchesEl = document.getElementById("colorSwatches");
const showImagesToggleEl = document.getElementById("showImagesToggle");
const showBadgesToggleEl = document.getElementById("showBadgesToggle");
const cardDensitySelectEl = document.getElementById("cardDensitySelect");
const currencySelectEl = document.getElementById("currencySelect");
const soundAlertToggleEl = document.getElementById("soundAlertToggle");
const rememberPlayerToggleEl = document.getElementById("rememberPlayerToggle");
const exportDataBtnEl = document.getElementById("exportDataBtn");
const importDataInputEl = document.getElementById("importDataInput");
const resetSettingsBtnEl = document.getElementById("resetSettingsBtn");
const settingsFeedbackEl = document.getElementById("settingsFeedback");

const openDevBtnEl = document.getElementById("openDevBtn");
const devModalEl = document.getElementById("devModal");
const closeDevBtnEl = document.getElementById("closeDevBtn");
const devLockBoxEl = document.getElementById("devLockBox");
const devToolsBoxEl = document.getElementById("devToolsBox");
const devPinInputEl = document.getElementById("devPinInput");
const unlockDevBtnEl = document.getElementById("unlockDevBtn");
const devAuthMsgEl = document.getElementById("devAuthMsg");

const newGameNameEl = document.getElementById("newGameName");
const newGameCurrencyEl = document.getElementById("newGameCurrency");
const newGameInputLabelEl = document.getElementById("newGameInputLabel");
const newGameBadgeEl = document.getElementById("newGameBadge");
const newGameImageEl = document.getElementById("newGameImage");
const addGameBtnEl = document.getElementById("addGameBtn");

const devGameSelectEl = document.getElementById("devGameSelect");
const newPkgAmountEl = document.getElementById("newPkgAmount");
const newPkgPriceEl = document.getElementById("newPkgPrice");
const addPkgBtnEl = document.getElementById("addPkgBtn");
const devPackagesManagerEl = document.getElementById("devPackagesManager");
const resetCatalogBtnEl = document.getElementById("resetCatalogBtn");
const devFeedbackEl = document.getElementById("devFeedback");

function cloneDefaultCatalog() {
    return JSON.parse(JSON.stringify(typeof GAMES_DATA !== "undefined" ? GAMES_DATA : []));
}

function loadCatalog() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.CATALOG));
        if (Array.isArray(saved) && saved.length > 0) return saved;
    } catch {}
    return cloneDefaultCatalog();
}

function saveCatalog() {
    localStorage.setItem(STORAGE_KEYS.CATALOG, JSON.stringify(catalog));
}

function loadSettings() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.SETTINGS));
        return { ...DEFAULT_SETTINGS, ...(saved || {}) };
    } catch {
        return { ...DEFAULT_SETTINGS };
    }
}

function saveSettings() {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

function loadOrders() {
    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

function saveOrders() {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    updateOrdersBadge();
}

function updateOrdersBadge() {
    ordersCountBadgeEl.textContent = orders.length;
}

function formatPrice(price) {
    return `${price} ${settings.currency}`;
}

function applySettingsToUI() {
    document.documentElement.setAttribute("data-theme", settings.darkMode ? "dark" : "light");
    document.body.classList.toggle("compact-cards", settings.cardDensity === "compact");

    const colorObj = THEME_COLORS.find(c => c.id === settings.accentId) || THEME_COLORS[0];
    document.documentElement.style.setProperty("--accent", colorObj.accent);
    document.documentElement.style.setProperty("--accent-soft", colorObj.soft);

    darkModeToggleEl.checked = settings.darkMode;
    showImagesToggleEl.checked = settings.showImages;
    showBadgesToggleEl.checked = settings.showBadges;
    cardDensitySelectEl.value = settings.cardDensity;
    currencySelectEl.value = settings.currency;
    soundAlertToggleEl.checked = settings.soundAlert;
    rememberPlayerToggleEl.checked = settings.rememberPlayer;

    renderColorSwatches();
    renderGamesGrid();
}

function renderColorSwatches() {
    colorSwatchesEl.innerHTML = "";
    THEME_COLORS.forEach(color => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `swatch-btn ${settings.accentId === color.id ? "active" : ""}`;
        btn.style.backgroundColor = color.accent;
        btn.title = color.name;
        btn.addEventListener("click", () => {
            settings.accentId = color.id;
            saveSettings();
            applySettingsToUI();
        });
        colorSwatchesEl.appendChild(btn);
    });
}

function renderTabs() {
    const tabs = [{ id: "all", name: "الكل" }, ...catalog.map(g => ({ id: g.id, name: g.name }))];
    gameTabsEl.innerHTML = "";
    tabs.forEach(tab => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `tab-btn ${selectedGameFilter === tab.id ? "active" : ""}`;
        btn.textContent = tab.name;
        btn.addEventListener("click", () => {
            selectedGameFilter = tab.id;
            renderTabs();
            renderGamesGrid();
        });
        gameTabsEl.appendChild(btn);
    });
}

function renderGamesGrid() {
    const q = searchQuery.trim().toLowerCase();

    const filteredGames = catalog.filter(game => {
        if (selectedGameFilter !== "all" && game.id !== selectedGameFilter) return false;
        if (!q) return true;
        const matchGame = game.name.toLowerCase().includes(q) || game.currency.toLowerCase().includes(q);
        const matchPkg = game.packages.some(p => p.amount.toLowerCase().includes(q));
        return matchGame || matchPkg;
    });

    if (filteredGames.length === 0) {
        gamesGridEl.innerHTML = `<p style="color:var(--muted)">لا توجد نتائج مطابقة لبحثك.</p>`;
        return;
    }

    gamesGridEl.innerHTML = "";
    filteredGames.forEach(game => {
        const card = document.createElement("article");
        card.className = "game-card";

        const mediaHtml = settings.showImages
            ? `
                <div class="game-media">
                    <img src="${game.image || ""}" alt="${game.name}" onerror="this.style.display='none'; this.nextElementSibling.style.display='grid';">
                    <div class="game-media-fallback" style="display:none;">${game.name}</div>
                    ${settings.showBadges && game.badge ? `<span class="game-badge">${game.badge}</span>` : ""}
                </div>
            `
            : "";

        const packagesHtml = game.packages
            .map(pkg => `
                <button type="button" class="pkg-btn" data-game-id="${game.id}" data-pkg-id="${pkg.id}">
                    <span class="pkg-amount">${pkg.amount}</span>
                    <span class="pkg-price">${formatPrice(pkg.price)}</span>
                </button>
            `)
            .join("");

        card.innerHTML = `
            ${mediaHtml}
            <div class="game-body">
                <div class="game-title-row">
                    <h2>${game.name}</h2>
                    <span class="game-currency">${game.currency}</span>
                </div>
                <div class="packages-list">${packagesHtml}</div>
            </div>
        `;

        card.querySelectorAll(".pkg-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const pkg = game.packages.find(p => p.id === btn.dataset.pkgId);
                if (pkg) openCheckout(game, pkg);
            });
        });

        gamesGridEl.appendChild(card);
    });
}

function openCheckout(game, pkg) {
    activeSelection = { game, pkg };
    currentOrderRecord = null;

    checkoutStepFormEl.classList.remove("hidden");
    checkoutStepRefEl.classList.add("hidden");
    copyFeedbackEl.textContent = "";

    checkoutGameNameEl.textContent = game.name;
    checkoutPkgAmountEl.textContent = pkg.amount;
    checkoutPkgPriceEl.textContent = formatPrice(pkg.price);
    playerInputLabelEl.textContent = game.inputLabel;
    playerIdInputEl.placeholder = game.inputPlaceholder || "";

    if (settings.showImages && game.image) {
        checkoutGameImgEl.src = game.image;
        checkoutGameImgEl.style.display = "block";
    } else {
        checkoutGameImgEl.style.display = "none";
    }

    if (settings.rememberPlayer) {
        try {
            const savedMap = JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_PLAYER) || "{}");
            playerIdInputEl.value = savedMap[game.id] || "";
        } catch {
            playerIdInputEl.value = "";
        }
    } else {
        playerIdInputEl.value = "";
    }

    checkoutModalEl.classList.add("open");
    playerIdInputEl.focus();
}

function closeCheckout() {
    checkoutModalEl.classList.remove("open");
}

function generateReferenceCode() {
    const randomPart = Math.floor(100000 + Math.random() * 900000);
    const timePart = Date.now().toString().slice(-4);
    return `REF-${randomPart}${timePart}`;
}

function playBeepAlert() {
    if (!settings.soundAlert) return;
    try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(740, ctx.currentTime);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.18);
    } catch {}
}

generateRefBtnEl.addEventListener("click", () => {
    if (!activeSelection) return;
    const playerId = playerIdInputEl.value.trim();
    if (!playerId) {
        playerIdInputEl.focus();
        playerIdInputEl.style.borderColor = "var(--danger)";
        return;
    }
    playerIdInputEl.style.borderColor = "";

    const { game, pkg } = activeSelection;
    if (settings.rememberPlayer) {
        try {
            const savedMap = JSON.parse(localStorage.getItem(STORAGE_KEYS.LAST_PLAYER) || "{}");
            savedMap[game.id] = playerId;
            localStorage.setItem(STORAGE_KEYS.LAST_PLAYER, JSON.stringify(savedMap));
        } catch {}
    }

    const refCode = generateReferenceCode();
    const record = {
        refCode,
        gameName: game.name,
        pkgAmount: pkg.amount,
        price: pkg.price,
        currency: settings.currency,
        playerId,
        method: paymentMethodSelectEl.value,
        contact: customerContactInputEl.value.trim(),
        status: "pending",
        createdAt: new Date().toLocaleString("ar-EG")
    };

    currentOrderRecord = record;
    orders.unshift(record);
    saveOrders();

    generatedRefCodeEl.textContent = refCode;
    recGameNameEl.textContent = record.gameName;
    recPkgAmountEl.textContent = record.pkgAmount;
    recPriceEl.textContent = `${record.price} ${record.currency}`;
    recPlayerIdEl.textContent = record.playerId;
    recMethodEl.textContent = record.method;
    recStatusEl.textContent = "بانتظار الدفع (شحن تلقائي بعد التأكيد)";
    recStatusEl.className = "status-pending";

    checkoutStepFormEl.classList.add("hidden");
    checkoutStepRefEl.classList.remove("hidden");
    playBeepAlert();
});

backToFormBtnEl.addEventListener("click", () => {
    checkoutStepRefEl.classList.add("hidden");
    checkoutStepFormEl.classList.remove("hidden");
});

confirmPaidDemoBtnEl.addEventListener("click", () => {
    if (!currentOrderRecord) return;
    currentOrderRecord.status = "paid";
    const found = orders.find(o => o.refCode === currentOrderRecord.refCode);
    if (found) found.status = "paid";
    saveOrders();
    recStatusEl.textContent = "تم تسجيل الدفع — جارٍ الشحن التلقائي";
    recStatusEl.className = "status-paid";
});

copyRefBtnEl.addEventListener("click", async () => {
    const code = generatedRefCodeEl.textContent.trim();
    try {
        await navigator.clipboard.writeText(code);
        copyFeedbackEl.textContent = "تم نسخ الرقم المرجعي بنجاح.";
    } catch {
        copyFeedbackEl.textContent = `الرقم المرجعي: ${code}`;
    }
});

closeCheckoutBtnEl.addEventListener("click", closeCheckout);
checkoutModalEl.addEventListener("click", e => {
    if (e.target === checkoutModalEl) closeCheckout();
});

function renderOrdersList() {
    if (orders.length === 0) {
        ordersListEl.innerHTML = `<p style="color:var(--muted)">لا توجد طلبات مسجلة حتى الآن.</p>`;
        return;
    }
    ordersListEl.innerHTML = orders
        .map(o => `
            <div class="order-item">
                <div class="order-item-top">
                    <span>${o.refCode}</span>
                    <span class="${o.status === "paid" ? "status-paid" : "status-pending"}">
                        ${o.status === "paid" ? "تم الدفع / شحن" : "بانتظار الدفع"}
                    </span>
                </div>
                <div>${o.gameName} — ${o.pkgAmount} (${o.price} ${o.currency})</div>
                <div style="color:var(--muted);font-size:12px;">الحساب: ${o.playerId} | ${o.createdAt}</div>
            </div>
        `)
        .join("");
}

openOrdersBtnEl.addEventListener("click", () => {
    renderOrdersList();
    ordersModalEl.classList.add("open");
});

closeOrdersBtnEl.addEventListener("click", () => ordersModalEl.classList.remove("open"));
ordersModalEl.addEventListener("click", e => {
    if (e.target === ordersModalEl) ordersModalEl.classList.remove("open");
});

clearOrdersBtnEl.addEventListener("click", () => {
    orders = [];
    saveOrders();
    renderOrdersList();
});

openSettingsBtnEl.addEventListener("click", () => {
    settingsFeedbackEl.textContent = "";
    settingsModalEl.classList.add("open");
});

closeSettingsBtnEl.addEventListener("click", () => settingsModalEl.classList.remove("open"));
settingsModalEl.addEventListener("click", e => {
    if (e.target === settingsModalEl) settingsModalEl.classList.remove("open");
});

darkModeToggleEl.addEventListener("change", () => {
    settings.darkMode = darkModeToggleEl.checked;
    saveSettings();
    applySettingsToUI();
});

showImagesToggleEl.addEventListener("change", () => {
    settings.showImages = showImagesToggleEl.checked;
    saveSettings();
    renderGamesGrid();
});

showBadgesToggleEl.addEventListener("change", () => {
    settings.showBadges = showBadgesToggleEl.checked;
    saveSettings();
    renderGamesGrid();
});

cardDensitySelectEl.addEventListener("change", () => {
    settings.cardDensity = cardDensitySelectEl.value;
    saveSettings();
    applySettingsToUI();
});

currencySelectEl.addEventListener("change", () => {
    settings.currency = currencySelectEl.value;
    saveSettings();
    renderGamesGrid();
});

soundAlertToggleEl.addEventListener("change", () => {
    settings.soundAlert = soundAlertToggleEl.checked;
    saveSettings();
});

rememberPlayerToggleEl.addEventListener("change", () => {
    settings.rememberPlayer = rememberPlayerToggleEl.checked;
    saveSettings();
});

exportDataBtnEl.addEventListener("click", () => {
    const payload = { settings, orders, catalog, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "game-topup-backup.json";
    a.click();
    URL.revokeObjectURL(url);
    settingsFeedbackEl.textContent = "تم تصدير النسخة الاحتياطية.";
});

importDataInputEl.addEventListener("change", async e => {
    const file = e.target.files[0];
    if (!file) return;
    try {
        const text = await file.text();
        const data = JSON.parse(text);
        if (data.settings) {
            settings = { ...DEFAULT_SETTINGS, ...data.settings };
            saveSettings();
        }
        if (Array.isArray(data.orders)) {
            orders = data.orders;
            saveOrders();
        }
        if (Array.isArray(data.catalog) && data.catalog.length > 0) {
            catalog = data.catalog;
            saveCatalog();
            renderTabs();
        }
        applySettingsToUI();
        renderOrdersList();
        settingsFeedbackEl.textContent = "تم استيراد البيانات بنجاح.";
    } catch {
        settingsFeedbackEl.textContent = "تعذر قراءة ملف النسخة الاحتياطية.";
    }
    e.target.value = "";
});

resetSettingsBtnEl.addEventListener("click", () => {
    settings = { ...DEFAULT_SETTINGS };
    saveSettings();
    applySettingsToUI();
    settingsFeedbackEl.textContent = "تمت إعادة ضبط الإعدادات للوضع الافتراضي.";
});

function syncDevVisibility() {
    devLockBoxEl.classList.toggle("hidden", devUnlocked);
    devToolsBoxEl.classList.toggle("hidden", !devUnlocked);
    if (devUnlocked) {
        populateDevGameSelect();
        renderDevPackagesManager();
    }
}

function populateDevGameSelect() {
    const prev = devGameSelectEl.value;
    devGameSelectEl.innerHTML = catalog
        .map(g => `<option value="${g.id}">${g.name} (${g.currency})</option>`)
        .join("");
    if (prev && catalog.some(g => g.id === prev)) {
        devGameSelectEl.value = prev;
    }
}

function renderDevPackagesManager() {
    const game = catalog.find(g => g.id === devGameSelectEl.value) || catalog[0];
    if (!game) {
        devPackagesManagerEl.innerHTML = `<p style="color:var(--muted)">لا توجد ألعاب.</p>`;
        return;
    }

    devPackagesManagerEl.innerHTML = game.packages
        .map(pkg => `
            <div class="dev-pkg-item">
                <span><strong>${pkg.amount}</strong></span>
                <div class="dev-pkg-controls">
                    <input type="number" class="dev-price-input" id="price-${game.id}-${pkg.id}" value="${pkg.price}" min="1" step="any">
                    <button type="button" class="mini-save-btn" onclick="updatePkgPrice('${game.id}', '${pkg.id}')">حفظ</button>
                    <button type="button" class="mini-del-btn" onclick="deletePkg('${game.id}', '${pkg.id}')">حذف</button>
                </div>
            </div>
        `)
        .join("");
}

window.updatePkgPrice = function(gameId, pkgId) {
    const input = document.getElementById(`price-${gameId}-${pkgId}`);
    const newPrice = parseFloat(input.value);
    if (isNaN(newPrice) || newPrice <= 0) return;

    const game = catalog.find(g => g.id === gameId);
    const pkg = game && game.packages.find(p => p.id === pkgId);
    if (!pkg) return;

    pkg.price = newPrice;
    saveCatalog();
    renderGamesGrid();
    devFeedbackEl.textContent = `تم تحديث سعر ${pkg.amount} إلى ${formatPrice(newPrice)}.`;
};

window.deletePkg = function(gameId, pkgId) {
    const game = catalog.find(g => g.id === gameId);
    if (!game) return;
    game.packages = game.packages.filter(p => p.id !== pkgId);
    saveCatalog();
    renderGamesGrid();
    renderDevPackagesManager();
    devFeedbackEl.textContent = "تم حذف الباقة.";
};

openDevBtnEl.addEventListener("click", () => {
    devAuthMsgEl.textContent = "";
    devFeedbackEl.textContent = "";
    syncDevVisibility();
    devModalEl.classList.add("open");
});

closeDevBtnEl.addEventListener("click", () => devModalEl.classList.remove("open"));
devModalEl.addEventListener("click", e => {
    if (e.target === devModalEl) devModalEl.classList.remove("open");
});

unlockDevBtnEl.addEventListener("click", () => {
    if (devPinInputEl.value.trim() === DEV_PIN) {
        devUnlocked = true;
        sessionStorage.setItem(STORAGE_KEYS.DEV_UNLOCKED, "1");
        devPinInputEl.value = "";
        devAuthMsgEl.textContent = "";
        syncDevVisibility();
    } else {
        devAuthMsgEl.textContent = "رمز الدخول غير صحيح.";
    }
});

addGameBtnEl.addEventListener("click", () => {
    const name = newGameNameEl.value.trim();
    const currency = newGameCurrencyEl.value.trim() || "Coins";
    const inputLabel = newGameInputLabelEl.value.trim() || "Player ID";
    const badge = newGameBadgeEl.value.trim();
    const image = newGameImageEl.value.trim();

    if (!name) return;

    const id = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now().toString().slice(-4)}`;
    catalog.push({
        id,
        name,
        currency,
        inputLabel,
        inputPlaceholder: "أدخل بيانات الحساب",
        image,
        badge,
        packages: []
    });

    saveCatalog();
    renderTabs();
    renderGamesGrid();
    populateDevGameSelect();
    devGameSelectEl.value = id;
    renderDevPackagesManager();

    newGameNameEl.value = "";
    newGameCurrencyEl.value = "";
    newGameInputLabelEl.value = "";
    newGameBadgeEl.value = "";
    newGameImageEl.value = "";
    devFeedbackEl.textContent = `تمت إضافة لعبة ${name} — أضف لها باقات الآن من القسم التالي.`;
});

addPkgBtnEl.addEventListener("click", () => {
    const game = catalog.find(g => g.id === devGameSelectEl.value);
    const amount = newPkgAmountEl.value.trim();
    const price = parseFloat(newPkgPriceEl.value);

    if (!game || !amount || isNaN(price) || price <= 0) return;

    game.packages.push({
        id: `${game.id}-${Date.now().toString().slice(-5)}`,
        amount,
        price
    });

    saveCatalog();
    renderGamesGrid();
    renderDevPackagesManager();

    newPkgAmountEl.value = "";
    newPkgPriceEl.value = "";
    devFeedbackEl.textContent = `تمت إضافة باقة ${amount} بسعر ${formatPrice(price)} للعبة ${game.name}.`;
});

devGameSelectEl.addEventListener("change", renderDevPackagesManager);

resetCatalogBtnEl.addEventListener("click", () => {
    catalog = cloneDefaultCatalog();
    saveCatalog();
    selectedGameFilter = "all";
    renderTabs();
    renderGamesGrid();
    populateDevGameSelect();
    renderDevPackagesManager();
    devFeedbackEl.textContent = "تمت استعادة الألعاب والأسعار الأصلية من data.js.";
});

searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    renderGamesGrid();
});

clearSearchBtnEl.addEventListener("click", () => {
    searchInputEl.value = "";
    searchQuery = "";
    renderGamesGrid();
});

// التشغيل الأولي
renderTabs();
applySettingsToUI();
updateOrdersBadge();