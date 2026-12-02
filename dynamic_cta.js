/**
 * Dynamic Result-Driven CTA Engine (R&D Upgrade — 2026 CRO Standard)
 * Automatically personalizes inline Gumroad CTAs with the exact live numbers calculated by the user.
 */
(function () {
  "use strict";
  const RULES = [{"slot": "planner", "id": "planFreeDate", "tpl": "Lock in your {val} debt-free date with 1 tracker", "sub": "Free $0 Lite available · Zero monthly subscriptions — Automated Debt Snowball, Avalanche &amp; Credit Utilization Sheet.", "btn": "Get Debt Payoff OS ($0 / $19) &rarr;", "url": "https://897833387907.gumroad.com/l/us-debt-snowball-avalanche-credit-os-2026?utm_source=web&utm_medium=debtfree&utm_campaign=sp04-cta-planner"}, {"slot": "transfer", "id": "trWinnerName", "tpl": "Execute '{val}' & track every monthly payoff", "sub": "Free $0 Lite available · Zero monthly subscriptions — Track 0% promo deadlines &amp; monthly card payoffs.", "btn": "Get Debt Payoff OS ($0 / $19) &rarr;", "url": "https://897833387907.gumroad.com/l/us-debt-snowball-avalanche-credit-os-2026?utm_source=web&utm_medium=debtfree&utm_campaign=sp04-cta-transfer"}, {"slot": "card", "id": "ccMonthsOut", "tpl": "Crush this {val} payoff timeline faster in Sheets", "sub": "Free $0 Lite available · Zero monthly subscriptions — Save $14 with Money + 1099 Bundle.", "btn": "Get Bundle ($29 · Save $14) &rarr;", "url": "https://897833387907.gumroad.com/l/us-money-1099-tax-bundle-2026?utm_source=web&utm_medium=debtfree&utm_campaign=sp04-cta-card"}];

  function syncRule(rule) {
    const src = document.getElementById(rule.id);
    const box = document.querySelector('[data-result-cta="' + rule.slot + '"]');
    if (!src || !box) return;
    const raw = (src.textContent || "").trim();
    if (!raw) return;
    const headline = rule.tpl.replace("{val}", raw);
    if (box.dataset.lastDynamicHeadline === headline) return;
    box.dataset.lastDynamicHeadline = headline;
    box.innerHTML =
      '<div class="result-cta-copy">' +
        '<strong>' + headline + '</strong>' +
        '<span style="display:block;font-size:0.8rem;color:var(--text-secondary);margin-top:0.15rem;">' + rule.sub + '</span>' +
      '</div>' +
      '<div class="result-cta-action" style="flex-shrink:0;">' +
        '<a class="btn btn-primary btn-sm" href="' + rule.url + '" target="_blank" rel="noopener noreferrer">' + rule.btn + '</a>' +
      '</div>';
  }

  function syncAll() {
    RULES.forEach(syncRule);
  }

  function boot() {
    syncAll();
    const obs = new MutationObserver(syncAll);
    RULES.forEach(function (r) {
      const el = document.getElementById(r.id);
      if (el) obs.observe(el, { childList: true, characterData: true, subtree: true });
    });
    document.addEventListener("input", function () { setTimeout(syncAll, 20); });
    document.addEventListener("change", function () { setTimeout(syncAll, 20); });
    document.addEventListener("click", function () { setTimeout(syncAll, 40); });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { setTimeout(boot, 50); });
  } else {
    setTimeout(boot, 50);
  }
})();
