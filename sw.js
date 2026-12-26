// CivilHub service worker — makes the whole app work offline.
// Bump VERSION whenever you change any app file, so phones download the new version.
const VERSION = "civilhub-v68";

// Inside the Android app every file is already in the APK. An offline copy there would keep showing the old
// version after an app update, so this worker only removes the old copy and itself.
const IN_APK = self.location.hostname === "app.civilhub.local";

const APP_FILES = [
  "./",
  "./index.html",
  "./styles.css",
  "./calc.css",
  "./data.js",
  "./data2.js",
  "./data3.js",
  "./data4.js",
  "./fil.js",
  "./data5.js",
  "./data6.js",
  "./grad.js",
  "./data7.js",
  "./data8.js",
  "./quiz3.js",
  "./quiz2.js",
  "./quizgen.js",
  "./worked.js",
  "./worked2.js",
  "./worked3.js",
  "./diagrams2.js",
  "./filw.js",
  "./worked4.js",
  "./gradw.js",
  "./worked5.js",
  "./extras.js",
  "./grades.js",
  "./notes.js",
  "./tqhelp.js",
  "./tq1.js",
  "./tq2.js",
  "./tq3.js",
  "./tq4.js",
  "./tq5.js",
  "./tq6.js",
  "./tq7.js",
  "./tq8.js",
  "./tq9.js",
  "./tq10.js",
  "./tq11.js",
  "./tq12.js",
  "./tq13.js",
  "./tq14.js",
  "./tq15.js",
  "./tq16.js",
  "./tq17.js",
  "./calcs2.js",
  "./ref.js", "./stats.js", "./admin.js", "./shell.js", "./split.js", "./custom.js", "./practice.js", "./lessons-1.js", "./lessons-2.js", "./lessons-3.js", "./lessons-4.js", "./lessons-5.js", "./lessons-6.js", "./lessons-7.js", "./lessons-8.js", "./lessons-9.js", "./lessons-10.js", "./lessons-11.js", "./lessons-12.js", "./lessons.js", "./handouts-data.js", "./handouts.js", "./myqa.js",
  "./calc.js",
  "./app.js",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./vendor/fonts/fonts.css",
  "./vendor/fonts/patrick-hand-latin-400-normal.woff2",
  "./vendor/fonts/roboto-mono-latin-500-normal.woff2",
  "./vendor/fonts/roboto-mono-latin-700-normal.woff2",
  "./vendor/katex/katex.min.css",
  "./vendor/katex/katex.min.js",
  ...[
    "AMS-Regular", "Caligraphic-Bold", "Caligraphic-Regular", "Fraktur-Bold", "Fraktur-Regular",
    "Main-Bold", "Main-BoldItalic", "Main-Italic", "Main-Regular", "Math-BoldItalic", "Math-Italic",
    "SansSerif-Bold", "SansSerif-Italic", "SansSerif-Regular", "Script-Regular",
    "Size1-Regular", "Size2-Regular", "Size3-Regular", "Size4-Regular", "Typewriter-Regular",
  ].map((f) => `./vendor/katex/fonts/KaTeX_${f}.woff2`),
];

// Install: download every app file into the cache.
self.addEventListener("install", (event) => {
  if (IN_APK) { self.skipWaiting(); return; }
  // The new version waits; the app shows an "Update now / Later" popup and sends "skipWaiting" when the user agrees.
  // cache: "reload" skips the browser's HTTP cache so a new version never stores old copies of files.
  // "?v=VERSION" also skips GitHub's CDN cache, so a fresh deploy never mixes old and new files in one version.
  // Each file is stored under its plain address. If any file fails, the install fails and is retried later.
  event.waitUntil(caches.open(VERSION).then((cache) => Promise.all(APP_FILES.map((u) =>
    fetch(new Request(`${u}${u.includes("?") ? "&" : "?"}v=${VERSION}`, { cache: "reload" })).then((res) => {
      if (!res.ok) throw new Error(`${u}: ${res.status}`);
      return cache.put(u, res);
    })))));
});

// Activate: delete caches from older versions.
self.addEventListener("activate", (event) => {
  if (IN_APK) {
    event.waitUntil(caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: "window" }))
      .then((pages) => { pages.forEach((p) => p.navigate(p.url)); }));
    return;
  }
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// The page asks the waiting worker to take over (after the user taps "Update").
self.addEventListener("message", (event) => {
  if (event.data === "skipWaiting") self.skipWaiting();
});

// Fetch: app files come from the cache first (instant + offline).
// Anything else (e.g. links to MIT OCW) goes to the network as usual.
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (IN_APK || req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\.apk$|apk-version\.txt$|web\.zip$|web-version\.json$/.test(url.pathname)) return;

  // Page navigations: serve the cached app shell so it opens offline.
  if (req.mode === "navigate") {
    event.respondWith(
      caches.match("./index.html").then((cached) => cached || fetch(req))
    );
    return;
  }

  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
