(() => {
  "use strict";

  const CONSENT_COOKIE = "nexora_cookie_preferences";
  const banner = document.getElementById("cookie-banner");
  const backdrop = document.getElementById("cookie-backdrop");
  const analytics = document.getElementById("analytics-consent");
  const marketing = document.getElementById("marketing-consent");

  function readCookie(name) {
    const prefix = encodeURIComponent(name) + "=";
    const entry = document.cookie.split("; ").find(item => item.startsWith(prefix));
    if (!entry) return null;
    try { return JSON.parse(decodeURIComponent(entry.slice(prefix.length))); }
    catch { return null; }
  }

  function savePreferences(preferences) {
    const value = encodeURIComponent(JSON.stringify({
      necessary: true,
      analytics: Boolean(preferences.analytics),
      marketing: Boolean(preferences.marketing),
      savedAt: new Date().toISOString()
    }));
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${value}; Max-Age=15552000; Path=/; SameSite=Lax${secure}`;
  }

  function showBanner() { banner.hidden = false; }
  function hideBanner() { banner.hidden = true; }
  function openSettings() {
    const current = readCookie(CONSENT_COOKIE) || {};
    analytics.checked = Boolean(current.analytics);
    marketing.checked = Boolean(current.marketing);
    backdrop.hidden = false;
    document.getElementById("close-cookie-settings").focus();
  }
  function closeSettings() { backdrop.hidden = true; }

  document.getElementById("banner-accept").addEventListener("click", () => {
    savePreferences({ analytics: false, marketing: false });
    hideBanner();
  });
  document.getElementById("banner-settings").addEventListener("click", openSettings);
  document.getElementById("open-cookie-settings").addEventListener("click", openSettings);
  document.getElementById("close-cookie-settings").addEventListener("click", closeSettings);
  document.getElementById("necessary-only").addEventListener("click", () => {
    savePreferences({ analytics: false, marketing: false });
    closeSettings();
    hideBanner();
  });
  document.getElementById("save-cookie-settings").addEventListener("click", () => {
    savePreferences({ analytics: analytics.checked, marketing: marketing.checked });
    closeSettings();
    hideBanner();
  });
  backdrop.addEventListener("click", event => {
    if (event.target === backdrop) closeSettings();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !backdrop.hidden) closeSettings();
  });

  if (!readCookie(CONSENT_COOKIE)) showBanner();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
