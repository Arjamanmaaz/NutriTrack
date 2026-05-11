// ── FOOD DATABASE (per 100g) ──
const FOODS = {
    "Apple": { cal: 56, protein: 0.35, carbs: 12.5, fats: 0.55 },
    "Banana": { cal: 105, protein: 1.3, carbs: 24, fats: 0.33 },
    "Mango": { cal: 42, protein: 0.55, carbs: 9, fats: 0.55 },
    "Papaya": { cal: 24, protein: 0.42, carbs: 4.6, fats: 0.16 },
    "Pineapple": { cal: 43, protein: 0.52, carbs: 9.4, fats: 0.16 },
    "Guava": { cal: 32, protein: 1.4, carbs: 5.1, fats: 0.32 },
    "Watermelon": { cal: 30, protein: 0.6, carbs: 8, fats: 0.2 },
    "Orange": { cal: 37, protein: 0.7, carbs: 8, fats: 0.13 },
    "Grapes": { cal: 55, protein: 0.8, carbs: 12.5, fats: 0.3 },
    "Pomegranate": { cal: 55, protein: 1.3, carbs: 11.5, fats: 0.15 },
    "Litchi": { cal: 54, protein: 1.0, carbs: 11.4, fats: 0.26 },
    "Custard Apple": { cal: 99, protein: 1.6, carbs: 20.3, fats: 0.67 },
    "Jackfruit": { cal: 72, protein: 2.7, carbs: 14, fats: 0.15 },
    "Pear": { cal: 38, protein: 0.36, carbs: 8.1, fats: 0.27 },
    "Peach": { cal: 40, protein: 0.86, carbs: 7.8, fats: 0.37 },
    "Plum": { cal: 57, protein: 0.64, carbs: 12.1, fats: 0.4 },
    "Apricot (dried)": { cal: 316, protein: 3.2, carbs: 72.6, fats: 0.7 },
    "Dates (dry)": { cal: 320, protein: 2.5, carbs: 75, fats: 0.35 },
    "Raisins": { cal: 305, protein: 2.6, carbs: 71, fats: 0.34 },
    "Avocado": { cal: 144, protein: 3, carbs: 1.8, fats: 13.8 },
    "Gooseberry (Amla)": { cal: 24, protein: 0.34, carbs: 4.4, fats: 0.16 },
    "Strawberry": { cal: 32, protein: 0.67, carbs: 7.7, fats: 0.3 },
    "Blueberry": { cal: 57, protein: 0.74, carbs: 14.5, fats: 0.33 },
    "Raspberry": { cal: 52, protein: 1.2, carbs: 11.9, fats: 0.65 },
    "Kiwi": { cal: 61, protein: 1.14, carbs: 14.7, fats: 0.5 },
    "Cherry": { cal: 50, protein: 1, carbs: 12, fats: 0.3 },
    "Grilled Chicken": { cal: 165, protein: 31, carbs: 0, fats: 3.6 },
    "Chicken Breast": { cal: 165, protein: 31, carbs: 0, fats: 3.6 },
    "White Rice (cooked)": { cal: 130, protein: 2.7, carbs: 28, fats: 0.3 },
    "Oats": { cal: 389, protein: 16.9, carbs: 66, fats: 6.9 },
    "Eggs": { cal: 155, protein: 13, carbs: 1.1, fats: 11 },
    "Paneer": { cal: 265, protein: 18, carbs: 20, fats: 20.8 },
    "Greek Yogurt": { cal: 59, protein: 10, carbs: 3.6, fats: 0.4 },
    "Sweet Potato": { cal: 86, protein: 1.6, carbs: 20, fats: 0.1 },
    "Almonds": { cal: 579, protein: 21, carbs: 22, fats: 50 },
    "Walnuts": { cal: 654, protein: 15, carbs: 14, fats: 65 },
    "Peanut Butter": { cal: 588, protein: 25, carbs: 20, fats: 50 },
    "Broccoli": { cal: 34, protein: 2.8, carbs: 7, fats: 0.4 },
    "Spinach": { cal: 23, protein: 2.9, carbs: 3.6, fats: 0.4 },
    "Carrots": { cal: 41, protein: 0.9, carbs: 10, fats: 0.2 },
    "Tomato": { cal: 18, protein: 0.9, carbs: 3.9, fats: 0.2 },
    "Cucumber": { cal: 15, protein: 0.7, carbs: 3.6, fats: 0.1 },
    "Lettuce": { cal: 15, protein: 1.4, carbs: 2.9, fats: 0.2 },
    "Mushrooms": { cal: 22, protein: 3.1, carbs: 3.3, fats: 0.3 },
    "Bell Pepper": { cal: 31, protein: 1, carbs: 6, fats: 0.3 },
    "Onion": { cal: 40, protein: 1.1, carbs: 9.3, fats: 0.1 },
    "Garlic": { cal: 149, protein: 6.4, carbs: 33, fats: 0.5 },
    "Ginger": { cal: 80, protein: 1.8, carbs: 18, fats: 0.8 },
    "Lemon": { cal: 29, protein: 1.1, carbs: 9.3, fats: 0.3 },
    "Milk (whole)": { cal: 61, protein: 3.2, carbs: 4.8, fats: 3.3 },
    "Cheese": { cal: 402, protein: 25, carbs: 1.3, fats: 33 },
    "Butter": { cal: 717, protein: 0.9, carbs: 0.1, fats: 81 },
    "Olive Oil": { cal: 884, protein: 0, carbs: 0, fats: 100 },
    "Salmon": { cal: 208, protein: 20, carbs: 0, fats: 13 },
    "Tuna": { cal: 132, protein: 28, carbs: 0, fats: 1.5 },
    "Shrimp": { cal: 85, protein: 20, carbs: 0, fats: 0.5 },
    "Tofu": { cal: 76, protein: 8, carbs: 1.9, fats: 4.8 },
    "Lentils (cooked)": { cal: 116, protein: 9, carbs: 20, fats: 0.4 },
    "Chickpeas (cooked)": { cal: 164, protein: 8.9, carbs: 27, fats: 2.6 },
    "Black Beans (cooked)": { cal: 132, protein: 8.9, carbs: 24, fats: 0.5 },
    "Quinoa (cooked)": { cal: 120, protein: 4.4, carbs: 21, fats: 1.9 },
    "Brown Rice (cooked)": { cal: 111, protein: 2.6, carbs: 23, fats: 0.9 },
    "Bread (whole wheat)": { cal: 265, protein: 13, carbs: 43, fats: 4 },
    "Pasta (cooked)": { cal: 131, protein: 5, carbs: 26, fats: 0.8 },
    "Potato": { cal: 77, protein: 2, carbs: 17, fats: 0.1 },
    "Corn": { cal: 86, protein: 3.2, carbs: 19, fats: 1.2 },
    "Peas": { cal: 81, protein: 5.4, carbs: 14, fats: 0.4 },
};

const SUGGESTIONS = {
    protein: [
        { name: "Grilled Chicken", note: "31g protein/100g" },
        { name: "Eggs", note: "13g protein/100g" },
        { name: "Paneer", note: "18g protein/100g" },
        { name: "Greek Yogurt", note: "10g protein/100g" },
        { name: "Tofu", note: "8g protein/100g" },
    ],
    carbs: [
        { name: "Brown Rice", note: "23g carbs/100g" },
        { name: "Banana", note: "23g carbs/100g" },
        { name: "Oats", note: "66g carbs/100g" },
        { name: "Sweet Potato", note: "20g carbs/100g" },
        { name: "Quinoa", note: "21g carbs/100g" },
    ],
    fats: [
        { name: "Almonds", note: "50g fats/100g" },
        { name: "Peanut Butter", note: "50g fats/100g" },
        { name: "Avocado", note: "15g fats/100g" },
        { name: "Walnuts", note: "65g fats/100g" },
        { name: "Olive Oil", note: "100g fats/100g" },
    ],
};

// ── STATE ──
let state = {
    date: today(),
    goal: null,
    meals: [],
    totals: { calories: 0, protein: 0, carbs: 0, fats: 0 },
};

let editingIndex = null;

function today() {
    return new Date().toISOString().slice(0, 10);
}

// ── STORAGE ──
function loadState() {
    try {
        const raw = localStorage.getItem('nutritrack_v2');
        if (!raw) return;
        const saved = JSON.parse(raw);
        if (saved.date !== today()) {
            state.goal = saved.goal;
            state.date = today();
            state.meals = [];
            state.totals = { calories: 0, protein: 0, carbs: 0, fats: 0 };
            saveState();
        } else {
            state = saved;
        }
    } catch (e) { /* corrupted storage — start fresh */ }
}

function saveState() {
    try { localStorage.setItem('nutritrack_v2', JSON.stringify(state)); } catch (e) {}
}

// ── INIT ──
function init() {
    loadState();

    document.getElementById('dateBadge').textContent =
        new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });

    const dl = document.getElementById('foodSuggestions');
    Object.keys(FOODS).sort().forEach(name => {
        const opt = document.createElement('option');
        opt.value = name;
        dl.appendChild(opt);
    });

    render();
    updateNotifUI();
    restoreCustomReminders();
}

// ── GOAL ──
function saveGoal() {
    const cal = parseFloat(document.getElementById('goalCal').value);
    const prot = parseFloat(document.getElementById('goalProtein').value) || 0;
    const carb = parseFloat(document.getElementById('goalCarbs').value) || 0;
    const fat = parseFloat(document.getElementById('goalFats').value) || 0;

    if (!cal || cal <= 0) { showToast('Please enter a valid calorie goal'); return; }

    state.goal = { calories: cal, protein: prot, carbs: carb, fats: fat };
    saveState();
    render();
}

function editGoal() {
    if (!state.goal) return;
    document.getElementById('goalCal').value = state.goal.calories;
    document.getElementById('goalProtein').value = state.goal.protein;
    document.getElementById('goalCarbs').value = state.goal.carbs;
    document.getElementById('goalFats').value = state.goal.fats;
    document.getElementById('goal-setup').classList.remove('hidden');
    document.getElementById('dashboard').classList.add('hidden');
}

// ── ADD MEAL ──
function onFoodInput() {
    const name = document.getElementById('foodInput').value.trim();
    const qty = parseFloat(document.getElementById('qtyInput').value) || 100;
    const food = FOODS[name];
    const prev = document.getElementById('foodPreview');
    if (!food) { prev.classList.remove('active'); return; }
    const f = qty / 100;
    document.getElementById('prevCal').textContent = Math.round(food.cal * f);
    document.getElementById('prevProtein').textContent = (food.protein * f).toFixed(1);
    document.getElementById('prevCarbs').textContent = (food.carbs * f).toFixed(1);
    document.getElementById('prevFats').textContent = (food.fats * f).toFixed(1);
    prev.classList.add('active');
}

function addMeal() {
    if (!state.goal) { showToast('Set your daily goal first!'); return; }

    const name = document.getElementById('foodInput').value.trim();
    const qty = parseFloat(document.getElementById('qtyInput').value);

    if (!name) { showToast('Please enter a food name'); return; }
    if (!qty || qty <= 0) { showToast('Please enter a valid quantity'); return; }

    let cal, protein, carbs, fats;
    const food = FOODS[name];

    if (food) {
        const f = qty / 100;
        cal = Math.round(food.cal * f);
        protein = parseFloat((food.protein * f).toFixed(1));
        carbs = parseFloat((food.carbs * f).toFixed(1));
        fats = parseFloat((food.fats * f).toFixed(1));
    } else {
        cal = protein = carbs = fats = 0;
        showToast('"' + name + '" not in DB — macros set to 0');
    }

    state.meals.push({ foodName: name, quantity: qty, calories: cal, protein, carbs, fats });
    recalcTotals();
    saveState();
    render();

    document.getElementById('foodInput').value = '';
    document.getElementById('qtyInput').value = '';
    document.getElementById('foodPreview').classList.remove('active');
    if (food) showToast('Added ' + name + ' (' + qty + 'g)');

    recordMealTime();
    scheduleNotifications();
}

function recalcTotals() {
    state.totals = state.meals.reduce((acc, m) => {
        acc.calories += m.calories;
        acc.protein += m.protein;
        acc.carbs += m.carbs;
        acc.fats += m.fats;
        return acc;
    }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
}

// ── DELETE / EDIT ──
function deleteMeal(i) {
    state.meals.splice(i, 1);
    recalcTotals();
    saveState();
    render();
    showToast('Meal removed');
}

function openEdit(i) {
    editingIndex = i;
    const m = state.meals[i];
    document.getElementById('editFoodName').value = m.foodName;
    document.getElementById('editQty').value = m.quantity;
    document.getElementById('editModal').classList.remove('hidden');
}

function saveEdit() {
    const qty = parseFloat(document.getElementById('editQty').value);
    if (!qty || qty <= 0) { showToast('Invalid quantity'); return; }
    const m = state.meals[editingIndex];
    const food = FOODS[m.foodName];
    m.quantity = qty;
    if (food) {
        const f = qty / 100;
        m.calories = Math.round(food.cal * f);
        m.protein = parseFloat((food.protein * f).toFixed(1));
        m.carbs = parseFloat((food.carbs * f).toFixed(1));
        m.fats = parseFloat((food.fats * f).toFixed(1));
    }
    recalcTotals();
    saveState();
    render();
    closeModal();
    showToast('Meal updated');
}

function closeModal() {
    document.getElementById('editModal').classList.add('hidden');
    editingIndex = null;
}

// ── RESET ──
function confirmReset() { document.getElementById('resetModal').classList.remove('hidden'); }

function closeResetModal() { document.getElementById('resetModal').classList.add('hidden'); }

function resetDay() {
    state.meals = [];
    state.totals = { calories: 0, protein: 0, carbs: 0, fats: 0 };
    saveState();
    render();
    closeResetModal();
    showToast('Fresh start — day reset!');
}

// ── RENDER ──
function render() {
    if (!state.goal) {
        document.getElementById('goal-setup').classList.remove('hidden');
        document.getElementById('dashboard').classList.add('hidden');
    } else {
        document.getElementById('goal-setup').classList.add('hidden');
        document.getElementById('dashboard').classList.remove('hidden');
        renderDashboard();
    }
    renderMeals();
}

function renderDashboard() {
    const g = state.goal;
    const t = state.totals;

    const calLeft = g.calories - t.calories;
    const calPct = g.calories > 0 ? Math.min((t.calories / g.calories) * 100, 100) : 0;

    document.getElementById('calConsumed').textContent = Math.round(t.calories);
    document.getElementById('calGoalText').textContent = g.calories;
    document.getElementById('calProgress').style.width = calPct + '%';

    const badge = document.getElementById('calBadge');
    const bar = document.getElementById('calProgress');

    if (calLeft < 0) {
        badge.textContent = Math.abs(Math.round(calLeft)) + ' kcal over';
        badge.className = 'cal-remaining-badge over';
        bar.className = 'progress-fill over';
    } else {
        badge.textContent = Math.round(calLeft) + ' kcal left';
        badge.className = 'cal-remaining-badge under';
        bar.className = 'progress-fill';
    }

    renderMacro('protein', t.protein, g.protein);
    renderMacro('carbs', t.carbs, g.carbs);
    renderMacro('fats', t.fats, g.fats);

    document.getElementById('legendProtein').textContent = t.protein.toFixed(1) + 'g';
    document.getElementById('legendCarbs').textContent = t.carbs.toFixed(1) + 'g';
    document.getElementById('legendFats').textContent = t.fats.toFixed(1) + 'g';

    drawChart(t.protein, t.carbs, t.fats);
    renderSuggestions(t, g);
}

function renderMacro(name, consumed, goal) {
    const pct = goal > 0 ? Math.min((consumed / goal) * 100, 100) : 0;
    document.getElementById(name + 'Consumed').innerHTML =
        Math.round(consumed) + '<span style="font-size:14px">g</span>';
    document.getElementById(name + 'GoalText').textContent = goal;
    document.getElementById(name + 'Progress').style.width = pct + '%';
}

function renderMeals() {
    const list = document.getElementById('meals-list');
    if (!state.meals.length) {
        list.innerHTML = `<div class="empty-state"><span class="empty-icon">🥗</span>No meals logged yet. Add your first meal above!</div>`;
        return;
    }
    list.innerHTML = state.meals.map((m, i) => `
    <div class="meal-item">
      <div>
        <div class="meal-name">${m.foodName} <span style="color:var(--muted);font-weight:400;font-size:12px">${m.quantity}g</span></div>
        <div class="meal-macros">
          <span class="m-cal">⚡ ${m.calories} kcal</span>
          <span class="m-p">P: ${m.protein}g</span>
          <span class="m-c">C: ${m.carbs}g</span>
          <span class="m-f">F: ${m.fats}g</span>
        </div>
      </div>
      <div class="meal-actions">
        <button class="btn btn-edit" onclick="openEdit(${i})">Edit</button>
        <button class="btn btn-danger" onclick="deleteMeal(${i})">✕</button>
      </div>
    </div>`).join('');
}

function renderSuggestions(t, g) {
    const el = document.getElementById('suggestionList');

    if (!state.meals.length) {
        el.innerHTML = '<div style="color:var(--muted);font-size:12px;margin-top:12px;">Log meals to get personalized food suggestions.</div>';
        return;
    }

    const gaps = [];
    if (g.protein > 0 && t.protein < g.protein * 0.7) gaps.push('protein');
    if (g.carbs > 0 && t.carbs < g.carbs * 0.7) gaps.push('carbs');
    if (g.fats > 0 && t.fats < g.fats * 0.7) gaps.push('fats');

    if (!gaps.length) {
        el.innerHTML = '<div style="color:var(--accent);font-size:12px;margin-top:12px;">✓ Great job! You\'re on track with all your macros.</div>';
        return;
    }

    const colors = { protein: 'var(--protein-c)', carbs: 'var(--carbs-c)', fats: 'var(--fats-c)' };
    let html = '';
    gaps.forEach(macro => {
        const rem = Math.round(g[macro] - t[macro]);
        html += `<div style="font-size:10px;color:${colors[macro]};letter-spacing:1px;text-transform:uppercase;margin:8px 0 4px">${macro} — ${rem}g remaining</div>`;
        SUGGESTIONS[macro].slice(0, 2).forEach(s => {
            html += `<div class="suggest-item" onclick="quickAdd('${s.name}')"><span>${s.name}</span><span class="suggest-macro">${s.note}</span></div>`;
        });
    });
    el.innerHTML = html;
}

function quickAdd(name) {
    document.getElementById('foodInput').value = name;
    document.getElementById('qtyInput').value = 100;
    onFoodInput();
    document.getElementById('add-meal-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── PIE CHART ──
function drawChart(protein, carbs, fats) {
    const canvas = document.getElementById('macroChart');
    const ctx = canvas.getContext('2d');
    const total = protein + carbs + fats;
    const cx = canvas.width / 2,
        cy = canvas.height / 2;
    const r = 72,
        ir = 46;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (total === 0) {
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fillStyle = '#1e2126';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx, cy, ir, 0, Math.PI * 2);
        ctx.fillStyle = '#16181c';
        ctx.fill();
        ctx.fillStyle = '#6b7280';
        ctx.font = '11px DM Mono, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('No data', cx, cy);
        return;
    }

    const slices = [
        { value: protein, color: '#5af0c8' },
        { value: carbs, color: '#f0b85a' },
        { value: fats, color: '#f05a8a' },
    ];

    let startAngle = -Math.PI / 2;
    const gap = 0.04;

    slices.forEach(s => {
        if (s.value === 0) return;
        const angle = (s.value / total) * Math.PI * 2 - gap;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.arc(cx, cy, r, startAngle, startAngle + angle);
        ctx.closePath();
        ctx.fillStyle = s.color;
        ctx.fill();
        startAngle += angle + gap;
    });

    ctx.beginPath();
    ctx.arc(cx, cy, ir, 0, Math.PI * 2);
    ctx.fillStyle = '#16181c';
    ctx.fill();

    ctx.fillStyle = '#f0f0ee';
    ctx.font = 'bold 13px Syne, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(Math.round(total) + 'g', cx, cy);
}

// ── TOAST ──
let toastTimer;

function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}

// ── SERVICE WORKER REGISTRATION ──
let swRegistration = null;

async function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) {
        console.warn('Service Workers not supported in this browser');
        return;
    }

    try {
        swRegistration = await navigator.serviceWorker.register('./sw.js', {
            scope: './'
        });
        console.log('[App] SW registered:', swRegistration.scope);
    } catch (err) {
        console.error('[App] SW registration failed:', err);
    }
}

// ── NOTIFICATIONS ──
function getNotifSettings() {
    const raw = localStorage.getItem('nutritrack_notif');
    return raw ? JSON.parse(raw) : {
        mealReminder: false,
        mealReminderHrs: 4,
        goalAlert: false,
        dailySummary: false,
        dailySummaryTime: '21:00',
        water: false,
        waterIntervalHrs: 2,
        waterStart: '08:00',
        waterEnd: '22:00',
        waterSlots: [],
    };
}

function saveNotifSettings() {
    const settings = {
        mealReminder: document.getElementById('toggleMealReminder').checked,
        mealReminderHrs: parseInt(document.getElementById('mealReminderHrs').value) || 4,
        goalAlert: document.getElementById('toggleGoalAlert').checked,
        dailySummary: document.getElementById('toggleDailySummary').checked,
        dailySummaryTime: document.getElementById('dailySummaryTime').value,
        water: document.getElementById('toggleWater').checked,
        waterIntervalHrs: parseFloat(document.getElementById('waterIntervalHrs').value) || 2,
        waterStart: document.getElementById('waterStart').value,
        waterEnd: document.getElementById('waterEnd').value,
        waterSlots: generateWaterSchedule({
            waterStart: document.getElementById('waterStart').value,
            waterEnd: document.getElementById('waterEnd').value,
            waterIntervalHrs: parseFloat(document.getElementById('waterIntervalHrs').value) || 2
        }),
    };
    localStorage.setItem('nutritrack_notif', JSON.stringify(settings));

    document.getElementById('mealReminderHrsWrap').style.display =
        settings.mealReminder ? 'flex' : 'none';
    document.getElementById('dailySummaryTimeWrap').style.display =
        settings.dailySummary ? 'flex' : 'none';
    document.getElementById('waterOptionsWrap').style.display =
        settings.water ? 'flex' : 'none';

    if (settings.water) updateWaterPreview(settings);

    scheduleNotifications();
    scheduleWaterReminders();
}

async function requestNotifPermission() {
    const result = await Notification.requestPermission();
    updateNotifUI();
    if (result === 'granted') {
        showToast('Notifications enabled!');
        scheduleNotifications();
    } else {
        showToast('Notifications blocked. Enable in browser settings.');
    }
}

function updateNotifUI() {
    if (!('Notification' in window)) {
        document.getElementById('notifPermStatus').textContent =
            'Notifications not supported in this browser.';
        document.getElementById('notifControls').style.opacity = '0.4';
        document.getElementById('notifControls').style.pointerEvents = 'none';
        return;
    }

    const perm = Notification.permission;
    const statusEl = document.getElementById('notifPermStatus');
    const requestBtn = document.getElementById('notifRequestBtn');

    if (perm === 'granted') {
        statusEl.textContent = '✓ Notifications are enabled';
        statusEl.style.color = 'var(--accent)';
        requestBtn.style.display = 'none';
        document.getElementById('notifControls').style.opacity = '1';
        document.getElementById('notifControls').style.pointerEvents = 'auto';
    } else if (perm === 'denied') {
        statusEl.textContent = '✕ Blocked — go to browser Settings → Site Settings → Notifications to allow';
        statusEl.style.color = 'var(--accent3)';
        requestBtn.style.display = 'none';
        document.getElementById('notifControls').style.opacity = '0.4';
        document.getElementById('notifControls').style.pointerEvents = 'none';
    } else {
        statusEl.textContent = 'Permission not granted yet. Click below to enable.';
        statusEl.style.color = 'var(--muted)';
        requestBtn.style.display = 'inline-block';
        document.getElementById('notifControls').style.opacity = '0.4';
        document.getElementById('notifControls').style.pointerEvents = 'none';
    }
}

function generateWaterSchedule(settings) {
    const [startH, startM] = settings.waterStart.split(':').map(Number);
    const [endH, endM] = settings.waterEnd.split(':').map(Number);
    const intervalMs = settings.waterIntervalHrs * 60 * 60 * 1000;

    const startDate = new Date();
    startDate.setHours(startH, startM, 0, 0);
    const endDate = new Date();
    endDate.setHours(endH, endM, 0, 0);

    const slots = [];
    let cursor = new Date(startDate);
    while (cursor <= endDate) {
        const hh = String(cursor.getHours()).padStart(2, '0');
        const mm = String(cursor.getMinutes()).padStart(2, '0');
        slots.push(`${hh}:${mm}`);
        cursor = new Date(cursor.getTime() + intervalMs);
    }
    return slots;
}

function scheduleWaterReminders() {
    if (!swRegistration || Notification.permission !== 'granted') return;
    const sw = swRegistration.active;
    if (!sw) return;

    const s = getNotifSettings();
    if (!s.water || !s.waterSlots || !s.waterSlots.length) {
        sw.postMessage({ type: 'CANCEL_WATER' });
        return;
    }

    const now = Date.now();
    const futureDelays = [];

    s.waterSlots.forEach(timeStr => {
        const [hh, mm] = timeStr.split(':').map(Number);
        const fireAt = new Date();
        fireAt.setHours(hh, mm, 0, 0);
        const delayMs = fireAt - now;
        if (delayMs > 0) futureDelays.push(delayMs);
    });

    sw.postMessage({
        type: 'SCHEDULE_WATER',
        payload: { slots: futureDelays }
    });
}

function updateWaterPreview(settings) {
    const el = document.getElementById('waterSlotsPreview');
    const slots = settings.waterSlots || [];

    if (!slots.length) {
        el.textContent = 'No schedule saved yet.';
        return;
    }

    const now = new Date();
    const formatted = slots.map(timeStr => {
        const [hh, mm] = timeStr.split(':').map(Number);
        const t = new Date();
        t.setHours(hh, mm, 0, 0);
        const isPast = t < now;
        const label = t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        return isPast ?
            `<span style="color:var(--muted);text-decoration:line-through">${label}</span>` :
            `<span style="color:var(--accent2)">${label}</span>`;
    });

    el.innerHTML = '⏰ Today\'s schedule: ' + formatted.join(' · ');
}

function openNotifPanel() {
    const s = getNotifSettings();
    document.getElementById('toggleMealReminder').checked = s.mealReminder;
    document.getElementById('mealReminderHrs').value = s.mealReminderHrs;
    document.getElementById('toggleGoalAlert').checked = s.goalAlert;
    document.getElementById('toggleDailySummary').checked = s.dailySummary;
    document.getElementById('dailySummaryTime').value = s.dailySummaryTime;
    document.getElementById('toggleWater').checked = s.water;
    document.getElementById('waterIntervalHrs').value = s.waterIntervalHrs;
    document.getElementById('waterStart').value = s.waterStart;
    document.getElementById('waterEnd').value = s.waterEnd;

    document.getElementById('mealReminderHrsWrap').style.display =
        s.mealReminder ? 'flex' : 'none';
    document.getElementById('dailySummaryTimeWrap').style.display =
        s.dailySummary ? 'flex' : 'none';
    document.getElementById('waterOptionsWrap').style.display =
        s.water ? 'flex' : 'none';

    if (s.water) updateWaterPreview(s);
    renderCustomReminderList();

    updateNotifUI();
    document.getElementById('notifModal').classList.remove('hidden');
}

function closeNotifModal() {
    document.getElementById('notifModal').classList.add('hidden');
}

// ── CUSTOM REMINDERS ──
function getCustomReminders() {
    const raw = localStorage.getItem('nutritrack_custom_reminders');
    return raw ? JSON.parse(raw) : [];
}

function saveCustomReminders(list) {
    localStorage.setItem('nutritrack_custom_reminders', JSON.stringify(list));
}

function addCustomReminder() {
    if (Notification.permission !== 'granted') {
        showToast('Enable notifications first');
        return;
    }

    const title = document.getElementById('customTitle').value.trim();
    const time = document.getElementById('customTime').value;
    const body = document.getElementById('customBody').value.trim();

    if (!title) { showToast('Please enter a reminder title'); return; }
    if (!time) { showToast('Please pick a time'); return; }

    const [hh, mm] = time.split(':').map(Number);
    const fireAt = new Date();
    fireAt.setHours(hh, mm, 0, 0);
    if (fireAt <= new Date()) { showToast('Pick a future time'); return; }

    const reminder = {
        id: Date.now().toString(),
        title,
        body: body || title,
        time,
    };

    const list = getCustomReminders();
    list.push(reminder);
    saveCustomReminders(list);

    scheduleCustomReminder(reminder);
    renderCustomReminderList();

    document.getElementById('customTitle').value = '';
    document.getElementById('customTime').value = '';
    document.getElementById('customBody').value = '';

    showToast('Reminder set for ' + fireAt.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }));
}

function scheduleCustomReminder(reminder) {
    if (!swRegistration || Notification.permission !== 'granted') return;
    const sw = swRegistration.active;
    if (!sw) return;

    const [hh, mm] = reminder.time.split(':').map(Number);
    const fireAt = new Date();
    fireAt.setHours(hh, mm, 0, 0);
    const delayMs = fireAt - Date.now();
    if (delayMs <= 0) return;

    sw.postMessage({
        type: 'SCHEDULE_CUSTOM',
        payload: { id: reminder.id, delayMs, title: reminder.title, body: reminder.body }
    });
}

function deleteCustomReminder(id) {
    if (swRegistration && swRegistration.active) {
        swRegistration.active.postMessage({ type: 'CANCEL_CUSTOM', payload: { id } });
    }
    const list = getCustomReminders().filter(r => r.id !== id);
    saveCustomReminders(list);
    renderCustomReminderList();
    showToast('Reminder removed');
}

function renderCustomReminderList() {
    const el = document.getElementById('customReminderList');
    const list = getCustomReminders();

    const now = new Date();
    const current = list.filter(r => {
        const [hh, mm] = r.time.split(':').map(Number);
        const t = new Date();
        t.setHours(hh, mm, 0, 0);
        return t > now;
    });
    if (current.length !== list.length) saveCustomReminders(current);

    if (!current.length) {
        el.innerHTML = '<div style="font-size:11px;color:var(--muted)">No custom reminders set.</div>';
        return;
    }

    el.innerHTML = current.map(r => {
        const [hh, mm] = r.time.split(':').map(Number);
        const t = new Date();
        t.setHours(hh, mm, 0, 0);
        const label = t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
        return `
      <div style="display:flex;justify-content:space-between;align-items:center;
                  background:var(--bg);border:1px solid var(--border);
                  border-radius:var(--radius-sm);padding:8px 12px;font-size:12px">
        <div>
          <span style="color:var(--text)">${r.title}</span>
          <span style="color:var(--muted);margin-left:8px">@ ${label}</span>
        </div>
        <button class="btn btn-danger" onclick="deleteCustomReminder('${r.id}')">✕</button>
      </div>`;
    }).join('');
}

function restoreCustomReminders() {
    getCustomReminders().forEach(scheduleCustomReminder);
}

function scheduleNotifications() {
    if (!swRegistration || Notification.permission !== 'granted') return;

    const sw = swRegistration.active;
    if (!sw) return;

    sw.postMessage({ type: 'CANCEL_ALL' });

    const s = getNotifSettings();
    const now = new Date();

    if (s.mealReminder) {
        const lastMealTime = parseInt(localStorage.getItem('nutritrack_lastMealTime') || '0');
        const msSinceLastMeal = Date.now() - lastMealTime;
        const reminderMs = s.mealReminderHrs * 60 * 60 * 1000;
        const delayMs = Math.max(0, reminderMs - msSinceLastMeal);

        sw.postMessage({
            type: 'SCHEDULE_REMINDER',
            payload: {
                delayMs,
                tag: 'meal-reminder',
                title: "Time to eat! 🍽️",
                body: `You haven't logged a meal in ${s.mealReminderHrs} hours. Keep tracking!`,
            }
        });
    }

    if (s.goalAlert && state.goal) {
        const remaining = state.goal.calories - state.totals.calories;
        if (remaining > 0 && remaining <= 200) {
            sw.postMessage({
                type: 'SCHEDULE_REMINDER',
                payload: {
                    delayMs: 5000,
                    tag: 'goal-alert',
                    title: "Almost at your goal! 🎯",
                    body: `Only ${Math.round(remaining)} kcal left. Choose your next meal wisely.`,
                }
            });
        }
    }

    if (s.dailySummary && state.goal) {
        const [hh, mm] = s.dailySummaryTime.split(':').map(Number);
        const fireAt = new Date();
        fireAt.setHours(hh, mm, 0, 0);

        if (fireAt > now) {
            const delayMs = fireAt - now;
            const consumed = Math.round(state.totals.calories);
            const goal = state.goal.calories;
            const pct = Math.round((consumed / goal) * 100);

            sw.postMessage({
                type: 'SCHEDULE_REMINDER',
                payload: {
                    delayMs,
                    tag: 'daily-summary',
                    title: `Daily Summary 📊`,
                    body: `${consumed} / ${goal} kcal consumed (${pct}%). ${pct >= 80 ? 'Great job today!' : 'Room for more — log remaining meals!'}`,
                }
            });
        }
    }
}

function recordMealTime() {
    localStorage.setItem('nutritrack_lastMealTime', Date.now().toString());
}

async function initPWA() {
    await registerServiceWorker();
    setTimeout(() => {
        scheduleNotifications();
        scheduleWaterReminders();
        restoreCustomReminders();
    }, 1500);
}

init();
initPWA();