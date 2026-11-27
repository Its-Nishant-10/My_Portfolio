/* HTML Section Partial Loader — Fetches all [data-include] files, then boots UI & Stats */
"use strict";

(async function loadSections() {
  const placeholders = Array.from(document.querySelectorAll("[data-include]"));

  try {
    await Promise.all(
      placeholders.map(async (el) => {
        const path = el.getAttribute("data-include");
        const res = await fetch(path);
        if (!res.ok) throw new Error(`Failed to load ${path} (${res.status})`);
        const html = await res.text();
        const tpl = document.createElement("template");
        tpl.innerHTML = html.trim();
        el.replaceWith(tpl.content);
      }),
    );

    window.initPortfolioUI?.();
    window.initPortfolioStats?.();
  } catch (err) {
    console.error(err);
    const reason = encodeURIComponent(
      location.protocol === "file:"
        ? "Section partials require a local HTTP server (e.g. VS Code Live Server or npx serve)."
        : err.message || "Failed to load portfolio sections.",
    );
    window.location.href = `sections/error.html?code=503&reason=${reason}`;
  }
})();
