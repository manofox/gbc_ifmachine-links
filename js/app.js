/* app.js — vanilla, sem trackers, sem cookies, sem coleta de dados.
 * Idioma: ?lang=xx força; depois a escolha salva neste navegador; depois o idioma do
 * navegador; por fim cfg.defaultLang. A preferência fica só neste navegador.
 */
(function () {
  "use strict";

  var cfg = window.LINKS_CONFIG;
  if (!cfg) return;

  var SUPPORTED = {};
  Object.keys(cfg.i18n || {}).forEach(function (k) { SUPPORTED[k] = 1; });
  var DEFAULT_LANG = SUPPORTED[cfg.defaultLang] ? cfg.defaultLang : Object.keys(SUPPORTED)[0];
  var STORE_KEY = "links-lang:" + (cfg.siteBase || location.pathname);

  var ICONS = {
    youtube:
      '<svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.6 3.6 12 3.6 12 3.6s-7.6 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.8.5 9.4.5 9.4.5s7.6 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z"/></svg>',
    tiktok:
      '<svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M19.6 7.4a6.8 6.8 0 0 1-4-1.3v8.2a5.7 5.7 0 1 1-5.7-5.7c.3 0 .6 0 .9.1v2.9a2.8 2.8 0 1 0 2 2.7V2h2.8c.3 1.6 1.3 3.1 2.8 4a6 6 0 0 0 2.9.9v2.8c-.6 0-1.2-.1-1.7-.3z"/></svg>',
    instagram:
      '<svg class="btn__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M12 7.4A4.6 4.6 0 1 0 16.6 12 4.6 4.6 0 0 0 12 7.4zm0 7.6A3 3 0 1 1 15 12a3 3 0 0 1-3 3zm5.8-8.8a1.1 1.1 0 1 1-1.1-1.1 1.1 1.1 0 0 1 1.1 1.1zM12 4.4c1.6 0 1.8 0 2.4.1a3.8 3.8 0 0 1 2.3 1.3 3.8 3.8 0 0 1 1.3 2.3c0 .6.1.8.1 2.4s0 1.8-.1 2.4a3.8 3.8 0 0 1-1.3 2.3 3.8 3.8 0 0 1-2.3 1.3c-.6.1-.8.1-2.4.1s-1.8 0-2.4-.1a3.8 3.8 0 0 1-2.3-1.3 3.8 3.8 0 0 1-1.3-2.3C6 13.3 6 13.1 6 11.5s0-1.8.1-2.4A3.8 3.8 0 0 1 7.4 6.8 3.8 3.8 0 0 1 9.7 5.5C10.3 5.4 10.5 5.4 12 5.4m0-1.8c-1.6 0-1.8 0-2.5.1A5.6 5.6 0 0 0 5.9 4 5.6 5.6 0 0 0 4 7.6C3.9 8.3 3.9 8.5 3.9 12s0 3.7.1 4.4A5.6 5.6 0 0 0 5.9 20a5.6 5.6 0 0 0 3.6 1.9c.7.1.9.1 2.5.1s1.8 0 2.5-.1A5.6 5.6 0 0 0 18.1 20a5.6 5.6 0 0 0 1.9-3.6c.1-.7.1-.9.1-2.5s0-1.8-.1-2.5A5.6 5.6 0 0 0 18.1 4a5.6 5.6 0 0 0-3.6-1.9C13.8 2 13.6 2 12 2z"/></svg>'
  };

  function detectLang() {
    var params = new URLSearchParams(window.location.search);
    var q = (params.get("lang") || "").toLowerCase().slice(0, 2);
    if (SUPPORTED[q]) return q;
    try {
      var stored = localStorage.getItem(STORE_KEY);
      if (stored && SUPPORTED[stored]) return stored;
    } catch (e) { /* localStorage pode estar bloqueado */ }
    var nav = (navigator.language || navigator.userLanguage || "").toLowerCase().slice(0, 2);
    if (SUPPORTED[nav]) return nav;
    return DEFAULT_LANG;
  }

  var lang = detectLang();

  function t(key) {
    var pack = cfg.i18n[lang] || cfg.i18n[DEFAULT_LANG];
    return pack[key] || cfg.i18n[DEFAULT_LANG][key] || key;
  }

  function pick(obj) {
    if (!obj) return "";
    return obj[lang] || obj[DEFAULT_LANG] || "";
  }

  function setMeta(name, value) {
    var el = document.querySelector('meta[name="' + name + '"], meta[property="' + name + '"]');
    if (el) el.setAttribute("content", value);
  }

  function renderButtons(container) {
    if (!container) return;
    var ch = cfg.channel || {};
    var links = ch.links || {};
    var html = "";
    ["youtube", "tiktok", "instagram"].forEach(function (platform) {
      var url = (links[platform] || "").trim();
      if (!url) return; // sem URL = sem botão
      var handle = ((ch.handles && ch.handles[platform]) || "").trim();
      html +=
        '<a class="btn btn--' + platform + '" href="' + encodeURI(url) + '" rel="noopener noreferrer" target="_blank">' +
        '<span class="btn__icon-wrap">' + (ICONS[platform] || "") + "</span>" +
        '<span class="btn__text"><span class="btn__name">' + t(platform) + "</span>" +
        (handle ? '<span class="btn__handle">' + handle + "</span>" : "") +
        "</span></a>";
    });
    container.innerHTML = html;
  }

  function apply() {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.documentElement.setAttribute("data-lang", lang);
    document.title = t("pageTitle");
    setMeta("description", t("pageDesc"));
    setMeta("og:title", t("pageTitle"));
    setMeta("og:description", t("pageDesc"));
    setMeta("twitter:title", t("pageTitle"));
    setMeta("twitter:description", t("pageDesc"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });
    document.querySelectorAll("[data-name]").forEach(function (el) {
      el.textContent = pick(cfg.channel.name);
    });
    document.querySelectorAll("[data-bio]").forEach(function (el) {
      el.textContent = pick(cfg.channel.bio);
    });
    document.querySelectorAll(".lang__btn").forEach(function (btn) {
      var on = btn.getAttribute("data-lang") === lang;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
      btn.classList.toggle("is-active", on);
    });

    renderButtons(document.querySelector("[data-links]"));
  }

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var next = btn.getAttribute("data-lang");
      if (!SUPPORTED[next] || next === lang) return;
      lang = next;
      try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url);
      apply();
    });
  });

  apply();
})();
