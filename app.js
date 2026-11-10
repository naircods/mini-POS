/**
 * KASIR MINI CAFE  —  app.js  (v2)
 * POS logic: menu rendering, cart, PPN 10%, kembalian,
 *            localStorage history, rekap harian, ekspor CSV
 */

'use strict';

/* ═══════════════════════════════════════════════════════════
   1. DATA MENU
═══════════════════════════════════════════════════════════ */
const MENU = [
  // ── Coffee ──────────────────────────────────────────────
  { id: 'C01', name: 'Espresso',                emoji: '☕', price: 20000, category: 'coffee' },
  { id: 'C02', name: 'Coffee Latte',            emoji: '🥛', price: 27000, category: 'coffee' },
  { id: 'C03', name: 'Cappuccino',              emoji: '☕', price: 25000, category: 'coffee' },
  { id: 'C04', name: 'Flavour Latte',           emoji: '🍯', price: 30000, category: 'coffee' },
  { id: 'C05', name: 'Pistachio Cream Latte',   emoji: '🥜', price: 35000, category: 'coffee' },
  { id: 'C06', name: 'Buttercream Latte',       emoji: '🧈', price: 33000, category: 'coffee' },
  { id: 'C07', name: 'Black Butter Cream Coffee', emoji: '🖤', price: 33000, category: 'coffee' },
  { id: 'C08', name: 'Lemon Moccacino',         emoji: '🍋', price: 32000, category: 'coffee' },

  // ── Non-Coffee ───────────────────────────────────────────
  { id: 'N01', name: 'Uji Matcha Latte',        emoji: '🍵', price: 30000, category: 'non-coffee' },
  { id: 'N02', name: 'Chocolatte',              emoji: '🍫', price: 28000, category: 'non-coffee' },
  { id: 'N03', name: 'Red Velvet',              emoji: '❤️', price: 28000, category: 'non-coffee' },
  { id: 'N04', name: 'Vanila Regal',            emoji: '🍦', price: 28000, category: 'non-coffee' },
  { id: 'N05', name: 'Taro',                    emoji: '💜', price: 30000, category: 'non-coffee' },
  { id: 'N06', name: 'Lychee Tea',              emoji: '🧃', price: 22000, category: 'non-coffee' },
  { id: 'N07', name: 'Lemon Tea',               emoji: '🍋', price: 18000, category: 'non-coffee' },
  { id: 'N08', name: 'Thai Tea',                emoji: '🧡', price: 22000, category: 'non-coffee' },
  { id: 'N09', name: 'Strawberry Milkshake',    emoji: '🍓', price: 28000, category: 'non-coffee' },
  { id: 'N10', name: 'Cookies Oreo',            emoji: '🍪', price: 30000, category: 'non-coffee' },

  // ── Yakult ───────────────────────────────────────────────
  { id: 'Y01', name: 'Strawberry Yakult',       emoji: '🍓', price: 24000, category: 'yakult' },
  { id: 'Y02', name: 'Mango Yakult',            emoji: '🥭', price: 24000, category: 'yakult' },
  { id: 'Y03', name: 'Lychee Yakult',           emoji: '🧃', price: 24000, category: 'yakult' },

  // ── Manual Brew ──────────────────────────────────────────
  { id: 'M01', name: 'V60',                     emoji: '🫖', price: 28000, category: 'manual' },
  { id: 'M02', name: 'Japanese',                emoji: '🧊', price: 30000, category: 'manual' },
  { id: 'M03', name: 'Vietnam Drip',            emoji: '🫗', price: 24000, category: 'manual' },
  { id: 'M04', name: 'Tubruk',                  emoji: '☕', price: 15000, category: 'manual' },

  // ── Side Dish ────────────────────────────────────────────
  { id: 'S01', name: 'French Fries',            emoji: '🍟', price: 18000, category: 'side-dish' },
  { id: 'S02', name: 'Mix Platter',             emoji: '🍽️', price: 35000, category: 'side-dish' },
  { id: 'S03', name: 'Dimsum',                  emoji: '🥟', price: 25000, category: 'side-dish' },
  { id: 'S04', name: 'Roti Bakar',              emoji: '🍞', price: 15000, category: 'side-dish' },
  { id: 'S05', name: 'Crispy Gyoza',            emoji: '🥠', price: 22000, category: 'side-dish' },

  // ── Food ─────────────────────────────────────────────────
  { id: 'F01', name: 'Nasi Goreng',             emoji: '🍳', price: 32000, category: 'food' },
  { id: 'F02', name: 'Indomie Goreng',          emoji: '🍜', price: 20000, category: 'food' },
  { id: 'F03', name: 'Chicken Katsu',           emoji: '🍗', price: 32000, category: 'food' },
  { id: 'F04', name: 'Cheesy Hambagu Don',      emoji: '🧀', price: 38000, category: 'food' },
];

const CATEGORY_META = {
  coffee:       { label: '☕ Coffee',       order: 1 },
  'non-coffee': { label: '🧃 Non-Coffee',   order: 2 },
  yakult:       { label: '🥤 Yakult',       order: 3 },
  manual:       { label: '🫖 Manual Brew',  order: 4 },
  'side-dish':  { label: '🍟 Side Dish',    order: 5 },
  food:         { label: '🍛 Food',         order: 6 },
};

const PPN_RATE   = 0.10;   // 10 %
const LS_KEY     = 'kasir_mini_cafe_history';

/* ═══════════════════════════════════════════════════════════
   2. STATE
═══════════════════════════════════════════════════════════ */
let cart           = {};   // { menuId: quantity }
let activeCategory = 'all';

/* ═══════════════════════════════════════════════════════════
   3. DOM REFS
═══════════════════════════════════════════════════════════ */
const menuGrid       = document.getElementById('menu-grid');
const receiptItems   = document.getElementById('receipt-items');
const receiptEmpty   = document.getElementById('receipt-empty');
const subtotalEl     = document.getElementById('subtotal');
const discountAmtEl  = document.getElementById('discount-amount');
const ppnAmountEl    = document.getElementById('ppn-amount');
const grandTotalEl   = document.getElementById('grand-total');
const cashInput      = document.getElementById('cash-input');
const changeDisplay  = document.getElementById('change-display');
const customerName   = document.getElementById('customer-name');
const discountInput  = document.getElementById('discount-input');
const btnCheckout    = document.getElementById('btn-checkout');
const btnReset       = document.getElementById('btn-reset');
const dialog         = document.getElementById('checkout-dialog');
const dialogSummary  = document.getElementById('dialog-summary');
const btnPrint       = document.getElementById('btn-print');
const btnNew         = document.getElementById('btn-new');
const toast          = document.getElementById('toast');
const menuSearch     = document.getElementById('menu-search');
const liveClockEl    = document.getElementById('live-clock');
const printReceipt   = document.getElementById('print-receipt');

// Rekap dialog
const btnOpenRekap    = document.getElementById('btn-open-rekap');
const rekapDialog     = document.getElementById('rekap-dialog');
const btnCloseRekap   = document.getElementById('btn-close-rekap');
const btnExportCsv    = document.getElementById('btn-export-csv');
const btnClearHistory = document.getElementById('btn-clear-history');
const rekapDate       = document.getElementById('rekap-date');
const rekapTotalTrx   = document.getElementById('rekap-total-trx');
const rekapTotalOmzet = document.getElementById('rekap-total-omzet');
const rekapTotalPpn   = document.getElementById('rekap-total-ppn');
const rekapTopItems   = document.getElementById('rekap-top-items');
const rekapHistory    = document.getElementById('rekap-history');

/* ═══════════════════════════════════════════════════════════
   4. LIVE CLOCK
═══════════════════════════════════════════════════════════ */
function updateClock() {
  const now = new Date();
  liveClockEl.textContent = now.toLocaleString('id-ID', {
    weekday: 'short', day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  });
}
updateClock();
setInterval(updateClock, 1000);

/* ═══════════════════════════════════════════════════════════
   5. HELPERS
═══════════════════════════════════════════════════════════ */
function fmt(num) {
  return 'Rp ' + Math.round(num).toLocaleString('id-ID');
}

function showToast(msg, duration = 2000) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

/* ═══════════════════════════════════════════════════════════
   6. RENDER MENU GRID
═══════════════════════════════════════════════════════════ */
function renderMenuGrid(filter = '', category = 'all') {
  menuGrid.innerHTML = '';

  const query  = filter.trim().toLowerCase();
  const groups = {};

  MENU.forEach(item => {
    const matchCat  = category === 'all' || item.category === category;
    const matchName = !query || item.name.toLowerCase().includes(query);
    if (!matchCat || !matchName) return;

    if (!groups[item.category]) groups[item.category] = [];
    groups[item.category].push(item);
  });

  const sortedCats = Object.keys(groups).sort(
    (a, b) => (CATEGORY_META[a]?.order ?? 99) - (CATEGORY_META[b]?.order ?? 99)
  );

  if (sortedCats.length === 0) {
    menuGrid.innerHTML = '<div class="no-results">🔍 Menu tidak ditemukan</div>';
    return;
  }

  sortedCats.forEach(cat => {
    if (category === 'all') {
      const lbl = document.createElement('div');
      lbl.className = 'category-label';
      lbl.textContent = CATEGORY_META[cat]?.label ?? cat;
      menuGrid.appendChild(lbl);
    }

    groups[cat].forEach(item => {
      const card = document.createElement('button');
      card.className = 'menu-card';
      card.dataset.id = item.id;
      card.dataset.category = item.category;
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `${item.name} – ${fmt(item.price)}`);
      card.innerHTML = `
        <span class="menu-emoji">${item.emoji}</span>
        <span class="menu-name">${item.name}</span>
        <span class="menu-price">${fmt(item.price)}</span>
      `;
      card.addEventListener('click', () => addToCart(item.id));
      menuGrid.appendChild(card);
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   7. CART OPERATIONS
═══════════════════════════════════════════════════════════ */
function addToCart(id) {
  cart[id] = (cart[id] || 0) + 1;
  renderReceipt();
  updateTotals();

  const item = MENU.find(m => m.id === id);
  showToast(`${item.emoji} ${item.name} ditambahkan`);
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  renderReceipt();
  updateTotals();
}

/* ═══════════════════════════════════════════════════════════
   8. RENDER RECEIPT
═══════════════════════════════════════════════════════════ */
function renderReceipt() {
  receiptItems.innerHTML = '';

  const ids = Object.keys(cart);

  if (ids.length === 0) {
    receiptItems.appendChild(receiptEmpty);
    btnCheckout.disabled = true;
    return;
  }

  btnCheckout.disabled = false;

  ids.forEach(id => {
    const item = MENU.find(m => m.id === id);
    const qty  = cart[id];

    const row = document.createElement('div');
    row.className = 'receipt-row';
    row.innerHTML = `
      <span class="row-name" title="${item.name}">${item.name}</span>
      <span class="row-price">${fmt(item.price * qty)}</span>
      <div class="qty-controls">
        <button class="qty-btn minus" data-id="${id}" data-delta="-1" aria-label="Kurangi ${item.name}">−</button>
        <span class="qty-count">${qty}</span>
        <button class="qty-btn plus"  data-id="${id}" data-delta="1"  aria-label="Tambah ${item.name}">+</button>
      </div>
    `;
    receiptItems.appendChild(row);
  });

  receiptItems.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      const { id, delta } = e.currentTarget.dataset;
      changeQty(id, Number(delta));
    });
  });
}

/* ═══════════════════════════════════════════════════════════
   9. TOTALS — WITH PPN 10%
   Flow: subtotal → diskon → after_disc → PPN 10% → grand total
═══════════════════════════════════════════════════════════ */
function calcSubtotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const item = MENU.find(m => m.id === id);
    return sum + (item ? item.price * qty : 0);
  }, 0);
}

/**
 * Returns all computed values so both updateTotals()
 * and callers like buildDialogSummary() use the same logic.
 */
function computeTotals() {
  const sub     = calcSubtotal();
  const disc    = Math.min(100, Math.max(0, Number(discountInput.value) || 0));
  const discAmt = Math.round(sub * disc / 100);
  const afterDisc = sub - discAmt;
  const ppn     = Math.round(afterDisc * PPN_RATE);
  const grand   = afterDisc + ppn;
  return { sub, disc, discAmt, afterDisc, ppn, grand };
}

function updateTotals() {
  const { sub, disc, discAmt, ppn, grand } = computeTotals();

  subtotalEl.textContent    = fmt(sub);
  discountAmtEl.textContent = `- ${fmt(discAmt)}`;
  ppnAmountEl.textContent   = `+ ${fmt(ppn)}`;
  grandTotalEl.textContent  = fmt(grand);

  updateChange(grand);
}

function updateChange(grand) {
  const cash   = Number(cashInput.value) || 0;
  const change = cash - grand;

  if (cash === 0) {
    changeDisplay.textContent = fmt(0);
    changeDisplay.classList.remove('negative');
    return;
  }

  if (change < 0) {
    changeDisplay.textContent = `- ${fmt(Math.abs(change))} (kurang)`;
    changeDisplay.classList.add('negative');
  } else {
    changeDisplay.textContent = fmt(change);
    changeDisplay.classList.remove('negative');
  }
}

/* ═══════════════════════════════════════════════════════════
   10. RESET
═══════════════════════════════════════════════════════════ */
function resetAll() {
  cart = {};
  customerName.value  = '';
  cashInput.value     = '';
  discountInput.value = '0';
  renderReceipt();
  updateTotals();
  renderMenuGrid('', activeCategory);
}

/* ═══════════════════════════════════════════════════════════
   11. LOCALSTORAGE — HISTORY
═══════════════════════════════════════════════════════════ */
function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY)) || [];
  } catch {
    return [];
  }
}

function saveTransaction(txn) {
  const history = loadHistory();
  history.push(txn);
  localStorage.setItem(LS_KEY, JSON.stringify(history));
}

function clearHistory() {
  localStorage.removeItem(LS_KEY);
}

/**
 * Build a transaction object from current cart state.
 * Called right before resetting the cart.
 */
function buildTransaction() {
  const { sub, disc, discAmt, ppn, grand } = computeTotals();
  const cash   = Number(cashInput.value) || 0;
  const change = cash - grand;

  const items = Object.entries(cart).map(([id, qty]) => {
    const item = MENU.find(m => m.id === id);
    return {
      id,
      name:     item.name,
      emoji:    item.emoji,
      category: item.category,
      price:    item.price,
      qty,
      lineTotal: item.price * qty,
    };
  });

  return {
    id:         `TRX-${Date.now()}`,
    timestamp:  new Date().toISOString(),
    customer:   customerName.value.trim() || '—',
    items,
    subtotal:   sub,
    discount:   disc,
    discountAmt: discAmt,
    ppn,
    grand,
    cash,
    change:     Math.max(0, change),
  };
}

/* ═══════════════════════════════════════════════════════════
   12. CHECKOUT DIALOG
═══════════════════════════════════════════════════════════ */
function buildDialogSummary() {
  const { sub, disc, discAmt, ppn, grand } = computeTotals();
  const cash   = Number(cashInput.value) || 0;
  const change = cash - grand;
  const name   = customerName.value.trim() || '—';
  const time   = new Date().toLocaleString('id-ID', {
    hour: '2-digit', minute: '2-digit',
    day: '2-digit', month: 'short', year: 'numeric',
  });

  let rows = '';
  Object.entries(cart).forEach(([id, qty]) => {
    const item = MENU.find(m => m.id === id);
    rows += `<div><strong>${qty}× ${item.name}</strong><span style="float:right">${fmt(item.price * qty)}</span></div>`;
  });

  dialogSummary.innerHTML = `
    <div style="margin-bottom:6px"><strong>Nama/Meja:</strong> ${name}</div>
    <div style="margin-bottom:6px"><strong>Waktu:</strong> ${time}</div>
    <hr style="border-color:#2e3250;margin:6px 0"/>
    ${rows}
    <hr style="border-color:#2e3250;margin:6px 0"/>
    <div>Subtotal: <span style="float:right">${fmt(sub)}</span></div>
    ${disc ? `<div>Diskon ${disc}%: <span style="float:right">- ${fmt(discAmt)}</span></div>` : ''}
    <div>PPN 10%: <span style="float:right;color:#e5c07b">+ ${fmt(ppn)}</span></div>
    <div style="font-size:1rem;margin-top:4px"><strong>Total: <span style="float:right;color:#56b87e">${fmt(grand)}</span></strong></div>
    ${cash ? `
    <hr style="border-color:#2e3250;margin:6px 0"/>
    <div>Bayar: <span style="float:right">${fmt(cash)}</span></div>
    <div>Kembalian: <span style="float:right;color:${change >= 0 ? '#56b87e' : '#e06c75'}">
      ${change >= 0 ? fmt(change) : '- ' + fmt(Math.abs(change)) + ' (kurang)'}
    </span></div>` : ''}
  `;
}

function buildPrintReceipt() {
  const { sub, disc, discAmt, ppn, grand } = computeTotals();
  const cash   = Number(cashInput.value) || 0;
  const change = cash - grand;
  const name   = customerName.value.trim() || '—';
  const time   = new Date().toLocaleString('id-ID', {
    hour: '2-digit', minute: '2-digit',
    day: '2-digit', month: 'short', year: 'numeric',
  });

  let rows = '';
  Object.entries(cart).forEach(([id, qty]) => {
    const item = MENU.find(m => m.id === id);
    rows += `<div class="p-row"><span>${qty}× ${item.name}</span><span>${fmt(item.price * qty)}</span></div>`;
  });

  printReceipt.innerHTML = `
    <h3>☕ KASIR MINI CAFE</h3>
    <p class="p-sub">Point of Sales System</p>
    <hr class="p-sep"/>
    <div class="p-row"><span>Nama/Meja</span><span>${name}</span></div>
    <div class="p-row"><span>Waktu</span><span>${time}</span></div>
    <hr class="p-sep"/>
    ${rows}
    <hr class="p-sep"/>
    <div class="p-row"><span>Subtotal</span><span>${fmt(sub)}</span></div>
    ${disc ? `<div class="p-row"><span>Diskon ${disc}%</span><span>- ${fmt(discAmt)}</span></div>` : ''}
    <div class="p-row"><span>PPN 10%</span><span>+ ${fmt(ppn)}</span></div>
    <div class="p-row total"><strong><span>TOTAL</span><span>${fmt(grand)}</span></strong></div>
    <hr class="p-sep"/>
    ${cash ? `
    <div class="p-row"><span>Bayar</span><span>${fmt(cash)}</span></div>
    <div class="p-row bold"><span>Kembalian</span><span>${fmt(Math.max(0, change))}</span></div>` : ''}
    <hr class="p-sep"/>
    <p class="p-footer">Terima kasih telah berkunjung! 😊<br/>Selamat menikmati</p>
  `;
}

/* ═══════════════════════════════════════════════════════════
   13. REKAP PENJUALAN
═══════════════════════════════════════════════════════════ */
function renderRekap() {
  const history = loadHistory();

  // Header date
  rekapDate.textContent = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', day: '2-digit', month: 'long', year: 'numeric',
  });

  if (history.length === 0) {
    rekapTotalTrx.textContent   = '0';
    rekapTotalOmzet.textContent = fmt(0);
    rekapTotalPpn.textContent   = fmt(0);
    rekapTopItems.innerHTML     = '<p class="rekap-empty">Belum ada transaksi hari ini.</p>';
    rekapHistory.innerHTML      = '<p class="rekap-empty">Belum ada riwayat.</p>';
    return;
  }

  // ── Summary cards ──────────────────────────────────────
  const totalOmzet = history.reduce((s, t) => s + t.grand, 0);
  const totalPpn   = history.reduce((s, t) => s + t.ppn,   0);

  rekapTotalTrx.textContent   = history.length;
  rekapTotalOmzet.textContent = fmt(totalOmzet);
  rekapTotalPpn.textContent   = fmt(totalPpn);

  // ── Top items ──────────────────────────────────────────
  const itemAgg = {};
  history.forEach(txn => {
    txn.items.forEach(it => {
      if (!itemAgg[it.id]) {
        itemAgg[it.id] = { name: it.name, emoji: it.emoji, qty: 0, revenue: 0 };
      }
      itemAgg[it.id].qty     += it.qty;
      itemAgg[it.id].revenue += it.lineTotal;
    });
  });

  const topItems = Object.values(itemAgg)
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 5);

  rekapTopItems.innerHTML = topItems.map((it, i) => `
    <div class="top-item-row">
      <span class="top-rank">#${i + 1}</span>
      <span class="top-emoji">${it.emoji}</span>
      <span class="top-name">${it.name}</span>
      <span class="top-qty">${it.qty} pcs</span>
      <span class="top-rev">${fmt(it.revenue)}</span>
    </div>
  `).join('');

  // ── History list ───────────────────────────────────────
  rekapHistory.innerHTML = [...history].reverse().map(txn => {
    const time = new Date(txn.timestamp).toLocaleString('id-ID', {
      hour: '2-digit', minute: '2-digit',
      day: '2-digit', month: 'short',
    });
    const itemsSummary = txn.items.map(it => `${it.qty}× ${it.name}`).join(', ');

    return `
      <div class="history-row">
        <div class="history-row-top">
          <span class="history-id">${txn.id}</span>
          <span class="history-time">${time}</span>
          <strong class="history-total">${fmt(txn.grand)}</strong>
        </div>
        <div class="history-customer">👤 ${txn.customer}</div>
        <div class="history-items">${itemsSummary}</div>
      </div>
    `;
  }).join('');
}

/* ═══════════════════════════════════════════════════════════
   14. EKSPOR CSV
═══════════════════════════════════════════════════════════ */
function exportCsv() {
  const history = loadHistory();

  if (history.length === 0) {
    showToast('⚠️ Tidak ada data untuk diekspor');
    return;
  }

  // ── Sheet 1: Per-transaksi ─────────────────────────────
  const trxHeaders = [
    'ID Transaksi', 'Waktu', 'Nama/Meja',
    'Subtotal', 'Diskon (%)', 'Potongan',
    'PPN 10%', 'Grand Total', 'Bayar', 'Kembalian',
  ];

  const trxRows = history.map(t => [
    t.id,
    new Date(t.timestamp).toLocaleString('id-ID'),
    t.customer,
    t.subtotal,
    t.discount,
    t.discountAmt,
    t.ppn,
    t.grand,
    t.cash || 0,
    t.change || 0,
  ]);

  // ── Sheet 2: Per-item detail ───────────────────────────
  const itemHeaders = [
    'ID Transaksi', 'Waktu', 'Nama/Meja',
    'ID Menu', 'Nama Menu', 'Kategori', 'Harga Satuan', 'Qty', 'Subtotal Item',
  ];

  const itemRows = [];
  history.forEach(t => {
    const time = new Date(t.timestamp).toLocaleString('id-ID');
    t.items.forEach(it => {
      itemRows.push([
        t.id, time, t.customer,
        it.id, it.name, it.category, it.price, it.qty, it.lineTotal,
      ]);
    });
  });

  // ── Build CSV text ─────────────────────────────────────
  function toCsv(headers, rows) {
    const escape = v => {
      const s = String(v ?? '');
      return s.includes(',') || s.includes('"') || s.includes('\n')
        ? `"${s.replace(/"/g, '""')}"`
        : s;
    };
    return [headers, ...rows].map(r => r.map(escape).join(',')).join('\r\n');
  }

  // Combine into one file with two sections separated by blank lines
  const dateStr = new Date().toLocaleDateString('id-ID').replace(/\//g, '-');
  const csv = [
    `REKAP PENJUALAN KASIR MINI CAFE`,
    `Tanggal Export: ${new Date().toLocaleString('id-ID')}`,
    `Total Transaksi: ${history.length}`,
    `Total Omzet: ${history.reduce((s, t) => s + t.grand, 0)}`,
    `Total PPN: ${history.reduce((s, t) => s + t.ppn, 0)}`,
    '',
    '=== DATA TRANSAKSI ===',
    toCsv(trxHeaders, trxRows),
    '',
    '=== DETAIL ITEM ===',
    toCsv(itemHeaders, itemRows),
  ].join('\r\n');

  // Add BOM for Excel UTF-8 recognition
  const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement('a');
  a.href     = url;
  a.download = `rekap-penjualan-${dateStr}.csv`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  showToast('📥 File CSV berhasil diunduh!');
}

/* ═══════════════════════════════════════════════════════════
   15. EVENT LISTENERS
═══════════════════════════════════════════════════════════ */

// Category tabs
document.querySelectorAll('.tab-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderMenuGrid(menuSearch.value, activeCategory);
  });
});

// Search
menuSearch.addEventListener('input', () => {
  renderMenuGrid(menuSearch.value, activeCategory);
});

// Discount — recalculate PPN + total
discountInput.addEventListener('input', updateTotals);

// Cash input
cashInput.addEventListener('input', () => {
  const { grand } = computeTotals();
  updateChange(grand);
});

// Checkout button
btnCheckout.addEventListener('click', () => {
  if (Object.keys(cart).length === 0) return;
  buildDialogSummary();
  dialog.showModal();
});

// Print
btnPrint.addEventListener('click', () => {
  buildPrintReceipt();
  window.print();
});

// New order: save transaction → reset
btnNew.addEventListener('click', () => {
  const txn = buildTransaction();
  saveTransaction(txn);
  dialog.close();
  resetAll();
  showToast('✅ Transaksi tersimpan. Siap melayani berikutnya!');
});

// Close dialog on backdrop click
dialog.addEventListener('click', e => {
  if (e.target === dialog) dialog.close();
});

// Reset button
btnReset.addEventListener('click', () => {
  if (Object.keys(cart).length === 0 && !customerName.value) return;
  if (confirm('Reset semua pesanan?')) {
    resetAll();
    showToast('🗑️ Struk direset');
  }
});

// Open Rekap dialog
btnOpenRekap.addEventListener('click', () => {
  renderRekap();
  rekapDialog.showModal();
});

// Close Rekap dialog
btnCloseRekap.addEventListener('click', () => rekapDialog.close());
rekapDialog.addEventListener('click', e => {
  if (e.target === rekapDialog) rekapDialog.close();
});

// Export CSV
btnExportCsv.addEventListener('click', exportCsv);

// Clear history
btnClearHistory.addEventListener('click', () => {
  if (!confirm('Hapus seluruh riwayat penjualan hari ini?')) return;
  clearHistory();
  renderRekap();
  showToast('🗑️ Riwayat penjualan dihapus');
});

/* ═══════════════════════════════════════════════════════════
   16. QUICK CASH BUTTONS — injected dynamically
═══════════════════════════════════════════════════════════ */
(function injectQuickCash() {
  const denoms = [5000, 10000, 20000, 50000, 100000];
  const wrap = document.createElement('div');
  wrap.className = 'quick-cash';
  wrap.style.cssText = 'display:flex;gap:4px;flex-wrap:wrap;margin-top:4px;';

  denoms.forEach(d => {
    const btn = document.createElement('button');
    btn.textContent = `+${(d / 1000).toFixed(0)}K`;
    btn.title = `Tambah ${fmt(d)}`;
    btn.style.cssText = `
      flex:1;padding:4px 2px;font-size:0.72rem;font-weight:700;
      background:var(--surface-alt);border:1px solid var(--border);
      border-radius:4px;color:var(--text-muted);cursor:pointer;
      transition:background 150ms,border-color 150ms;
    `;
    btn.addEventListener('mouseenter', () => {
      btn.style.borderColor = 'var(--accent)';
      btn.style.color = 'var(--accent-hover)';
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.borderColor = 'var(--border)';
      btn.style.color = 'var(--text-muted)';
    });
    btn.addEventListener('click', () => {
      cashInput.value = (Number(cashInput.value) || 0) + d;
      cashInput.dispatchEvent(new Event('input'));
    });
    wrap.appendChild(btn);
  });

  cashInput.after(wrap);

  // Exact cash button
  const exactBtn = document.createElement('button');
  exactBtn.textContent = '🎯 Uang Pas';
  exactBtn.title = 'Isi uang sesuai total';
  exactBtn.style.cssText = `
    width:100%;margin-top:4px;padding:5px;font-size:0.78rem;font-weight:700;
    background:var(--surface-alt);border:1px solid var(--border);
    border-radius:4px;color:var(--text-muted);cursor:pointer;
    transition:background 150ms,border-color 150ms;
  `;
  exactBtn.addEventListener('click', () => {
    const { grand } = computeTotals();
    cashInput.value = grand;
    cashInput.dispatchEvent(new Event('input'));
    showToast('🎯 Uang pas diset');
  });
  wrap.after(exactBtn);
})();

/* ═══════════════════════════════════════════════════════════
   17. INIT
═══════════════════════════════════════════════════════════ */
renderMenuGrid('', 'all');
renderReceipt();
updateTotals();
