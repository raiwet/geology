// Turns itself off. For an hour on 2026-12-25 the Saskatchewan tool lived at this address, with an offline worker here.
// This removes that worker from any browser that has it. The list of places has none on purpose: it would take over the
// places inside it. Safe to delete after January 2027.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => event.waitUntil(self.registration.unregister()));
