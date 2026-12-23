// Chạy khi mất mạng: có mạng thì lấy bản mới nhất, không có mạng thì lấy bản đã lưu trong máy.
// Danh sách tệp ở danh-sach-tep.json, sinh lại bằng: python3 cong-cu/danh-sach-tep.py
const KHO = 'cay-quanh-em-1';
// Tranh lớn và hình 3D không tải sẵn cho nhẹ máy: xem tới đâu lưu tới đó, muốn đủ thì bấm Tải hết ở Cài đặt
const NANG = /^(tranh\/(cay|canh|doan|kham-pha|mon)\/|thu-vien\/|js\/khong-gian\/)/;
const luu = async (kho, tep) => { try { const r = await fetch(tep, { cache: 'no-cache' }); if (r.ok) await kho.put(tep, r); } catch { /* lần sau lưu tiếp */ } };

self.addEventListener('install', e => e.waitUntil((async () => {
  const kho = await caches.open(KHO), ds = (await (await fetch('danh-sach-tep.json', { cache: 'no-cache' })).json()).filter(t => !NANG.test(t));
  for (let i = 0; i < ds.length; i += 12) await Promise.all(ds.slice(i, i + 12).map(t => luu(kho, t)));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('cay-quanh-em-') && k !== KHO) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith((async () => {
    const kho = await caches.open(KHO);
    try {
      const r = await fetch(e.request);
      if (r.status === 200) kho.put(e.request, r.clone());
      return r;
    } catch (loi) {
      const co = await kho.match(e.request, { ignoreSearch: true }) ?? (e.request.mode === 'navigate' && await kho.match('./'));
      if (co) return co;
      throw loi;
    }
  })());
});
