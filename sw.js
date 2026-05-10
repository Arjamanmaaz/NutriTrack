// ─────────────────────────────────────────────────────────────
// NutriTrack Service Worker
// Handles: offline caching + scheduled notifications
// ─────────────────────────────────────────────────────────────

const CACHE_NAME = 'nutritrack-v1';

// Files to cache for offline use
const ASSETS = [
  './index.html',
  './manifest.json',
];

// ── INSTALL: cache all assets ──────────────────────────────
self.addEventListener('install', event => {
  console.log('[SW] Installing...');
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(ASSETS);
    })
  );
  // Activate immediately without waiting for old SW to die
  self.skipWaiting();
});

// ── ACTIVATE: clean up old caches ─────────────────────────
self.addEventListener('activate', event => {
  console.log('[SW] Activating...');
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  // Take control of all open tabs immediately
  self.clients.claim();
});

// ── FETCH: serve from cache, fallback to network ──────────
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(cached => {
      return cached || fetch(event.request);
    })
  );
});

// ── NOTIFICATION CLICK: open/focus the app ────────────────
self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      // If app is already open in a tab, focus it
      for (const client of clientList) {
        if (client.url.includes('index.html') && 'focus' in client) {
          return client.focus();
        }
      }
      // Otherwise open a new tab
      return clients.openWindow('./index.html');
    })
  );
});

// ── MESSAGE: receive commands from the main page ──────────
// The main page sends us messages like:
//   { type: 'SCHEDULE_REMINDER', payload: { delayMs, title, body } }
self.addEventListener('message', event => {
  const { type, payload } = event.data || {};

  if (type === 'SCHEDULE_REMINDER') {
    scheduleNotification(payload.delayMs, payload.title, payload.body, payload.tag);
  }

  if (type === 'SCHEDULE_WATER') {
    // Cancel existing water timers first
    waterTimers.forEach(id => clearTimeout(id));
    waterTimers = [];

    // payload.slots = array of delayMs values (one per reminder slot)
    payload.slots.forEach((delayMs, i) => {
      const id = setTimeout(() => {
        const messages = [
          "Time to hydrate! 💧 Drink a glass of water.",
          "Water check! 💧 Have you had a glass recently?",
          "Hydration reminder 💧 Your body needs water!",
          "Don't forget to drink water 💧 Stay on track!",
          "Mid-day hydration 💧 A glass of water keeps fatigue away.",
          "Afternoon slump? 💧 Water helps more than you think.",
          "Evening hydration 💧 Keep sipping before it gets late!",
        ];
        self.registration.showNotification('Drink Water 💧', {
          body: messages[i % messages.length],
          tag: 'water-' + i,         // different tag per slot so they don't replace each other
          icon: './icons/icon-192.png',
          badge: './icons/icon-192.png',
          vibrate: [100, 50, 100],
          data: { url: './index.html' },
          actions: [
            { action: 'done', title: '✓ Done' },
            { action: 'snooze', title: '⏰ 15 min' },
          ]
        });
      }, delayMs);
      waterTimers.push(id);
    });
  }

  if (type === 'CANCEL_WATER') {
    waterTimers.forEach(id => clearTimeout(id));
    waterTimers = [];
  }

  if (type === 'CANCEL_ALL') {
    pendingTimers.forEach(id => clearTimeout(id));
    pendingTimers = [];
    waterTimers.forEach(id => clearTimeout(id));
    waterTimers = [];
    customTimers.forEach(t => clearTimeout(t.id));
    customTimers = [];
  }

  // payload: { id, delayMs, title, body }
  if (type === 'SCHEDULE_CUSTOM') {
    const timerId = setTimeout(() => {
      self.registration.showNotification(payload.title, {
        body: payload.body,
        tag: 'custom-' + payload.id,
        icon: './icons/icon-192.png',
        badge: './icons/icon-192.png',
        vibrate: [200, 100, 200],
        data: { url: './index.html' },
      });
      // Remove from tracking after it fires
      customTimers = customTimers.filter(t => t.id !== payload.id);
    }, payload.delayMs);
    customTimers.push({ id: payload.id, timerId });
  }

  // payload: { id }
  if (type === 'CANCEL_CUSTOM') {
    const entry = customTimers.find(t => t.id === payload.id);
    if (entry) {
      clearTimeout(entry.timerId);
      customTimers = customTimers.filter(t => t.id !== payload.id);
    }
  }
});

// ── NOTIFICATION SCHEDULER ────────────────────────────────
// We keep track of setTimeout IDs so we can cancel them
let pendingTimers = [];
let waterTimers = [];
let customTimers = [];  // custom one-off reminders

function scheduleNotification(delayMs, title, body, tag = 'nutritrack') {
  const id = setTimeout(() => {
    self.registration.showNotification(title, {
      body,
      tag,                          // same tag = replaces previous notification of that type
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      vibrate: [200, 100, 200],     // vibration pattern on Android
      data: { url: './index.html' },
      actions: [
        { action: 'log', title: '📝 Log meal' },
        { action: 'dismiss', title: 'Dismiss' },
      ]
    });
  }, delayMs);

  pendingTimers.push(id);
}