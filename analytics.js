/*
 * Cookieless visitor statistics with GoatCounter (https://www.goatcounter.com).
 * No cookies, no localStorage, no personal profiles. See datenschutz.html, section 3.
 * Included on every page via <script src="/analytics.js" defer></script>.
 * GoatCounter skips localhost, so local previews are not counted.
 */
(function () {
  var GC_ENDPOINT = "https://theuerkauf.goatcounter.com/count"; // GoatCounter site code

  // Page views: load GoatCounter's counter script.
  var s = document.createElement("script");
  s.async = true;
  s.src = "https://gc.zgo.at/count.js";
  s.setAttribute("data-goatcounter", GC_ENDPOINT);
  document.head.appendChild(s);

  // Events: PDF downloads, email links and outbound links.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (!a || !window.goatcounter || !window.goatcounter.count) return;
    var href = a.getAttribute("href") || "";
    var path, title;
    if (/^mailto:/i.test(href)) {
      path = "mailto" + location.pathname;
      title = "Email link on " + location.pathname;
    } else if (/^https?:$/.test(a.protocol) && /\.pdf$/i.test(a.pathname)) {
      path = "download" + a.pathname;
      title = "PDF " + a.pathname.split("/").pop();
    } else if (/^https?:$/.test(a.protocol) && a.host !== location.host) {
      path = "out/" + a.host;
      title = "Outbound: " + a.host;
    } else {
      return;
    }
    window.goatcounter.count({ path: path, title: title, event: true });
  });
})();
