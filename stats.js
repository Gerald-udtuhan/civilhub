// CivilHub — anonymous visit counter (GoatCounter, no cookies, no personal data).
// Sends one tiny request per page view to the owner's GoatCounter dashboard.
// Off until GC_CODE is set. Skipped offline, on localhost, and when Do Not Track is on.

(function () {
  const GC_CODE = "geveloper"; // GoatCounter site code, e.g. "civilhub" for civilhub.goatcounter.com
  if (!GC_CODE) return;
  const host = location.hostname;
  if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".localhost") || location.protocol === "file:") return;
  if (navigator.doNotTrack === "1" || window.doNotTrack === "1") return;

  const standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  let last = "";

  function outsideReferrer() {
    try { return document.referrer && new URL(document.referrer).host !== location.host ? document.referrer : ""; }
    catch (e) { return ""; }
  }

  function send() {
    if (!navigator.onLine) return;
    // "#subject/transpo" -> "/subject/transpo"; "#gquiz/transpo~11" -> "/gquiz/transpo"
    const parts = location.hash.slice(1).split("?")[0].split("/").slice(0, 2)
      .map((s) => s.split("~")[0].replace(/[^\w-]/g, "")).filter(Boolean);
    const path = "/" + (parts.join("/") || "home");
    if (path === last || path === "/admin") return;
    last = path;
    const q = new URLSearchParams({
      p: path,
      t: document.title,
      r: standalone ? "installed-app" : outsideReferrer(),
      s: screen.width + "," + screen.height + "," + (window.devicePixelRatio || 1),
      rnd: Math.random().toString(36).slice(2),
    });
    const img = new Image();
    img.referrerPolicy = "no-referrer-when-downgrade";
    img.src = "https://" + GC_CODE + ".goatcounter.com/count?" + q;
  }

  send();
  window.addEventListener("hashchange", send);
})();
