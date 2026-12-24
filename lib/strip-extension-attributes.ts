/**
 * Dev-only inline script (runs in <head> before React hydrates).
 *
 * Some browser extensions (VPN / antivirus "safe browsing" add-ons) stamp
 * attributes such as `bis_skin_checked`, `bis_register` and `__processed_*`
 * onto every element while the page is parsing. React then sees HTML that
 * differs from what the server rendered and logs a hydration-mismatch error.
 *
 * This removes those attributes as soon as they appear, so the DOM matches the
 * server HTML again. It stops watching shortly after the page has loaded
 * (hydration is done by then) and has a safety cap in case an extension keeps
 * re-adding them.
 */
export const STRIP_EXTENSION_ATTRIBUTES_SCRIPT = `(function () {
  var PATTERN = /^(bis_[a-z_]+|__processed_[\\w-]+__)$/;
  var budget = 100000;
  var observer;
  function clean(el) {
    if (!el || el.nodeType !== 1 || !el.attributes) return;
    for (var i = el.attributes.length - 1; i >= 0; i--) {
      var name = el.attributes[i].name;
      if (PATTERN.test(name)) {
        el.removeAttribute(name);
        if (--budget <= 0 && observer) observer.disconnect();
      }
    }
  }
  function sweep(root) {
    clean(root);
    if (root && root.querySelectorAll) {
      var all = root.querySelectorAll("*");
      for (var i = 0; i < all.length; i++) clean(all[i]);
    }
  }
  observer = new MutationObserver(function (mutations) {
    for (var i = 0; i < mutations.length; i++) {
      var m = mutations[i];
      if (m.type === "attributes") clean(m.target);
      else for (var j = 0; j < m.addedNodes.length; j++) sweep(m.addedNodes[j]);
    }
  });
  observer.observe(document.documentElement, { subtree: true, childList: true, attributes: true });
  sweep(document.documentElement);
  window.addEventListener("load", function () {
    setTimeout(function () { observer.disconnect(); }, 5000);
  });
})();`;
