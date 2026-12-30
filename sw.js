self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(self.clients.claim());
});

// アプリ終了中・バックグラウンド時にサーバーからPushが届いたら通知を表示
self.addEventListener('push', (event) => {
  if (!event.data) return;

  let payload = {};
  try {
    payload = event.data.json();
  } catch (_) {
    payload = { title: '予定の開始時間です', body: event.data.text() };
  }

  const title = payload.title || '予定の開始時間です';
  const options = {
    body: payload.body || '',
    icon: 'https://i.ibb.co/CpDTXXcM/icon-192.webp',
    badge: 'https://i.ibb.co/CpDTXXcM/icon-192.webp',
    tag: payload.tag || 'calendar-reminder',
    renotify: true,
    data: {
      url: payload.url || './'
    }
  };

  event.waitUntil(self.registration.showNotification(title, options));
});

// 通知タップ時にカレンダー画面へフォーカスまたは新規起動
self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const targetUrl = event.notification.data?.url || './';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes(self.location.origin) && 'focus' in client) {
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
