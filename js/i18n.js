/* Localization for the shipped Vue application. Vietnamese is the source language. */
(function () {
  "use strict";
  var variant = window.portfolioVariant;
  var storageKey = variant ? variant.languageStorageKey : "portfolio-language";
  var initialLanguage = variant ? variant.defaultLanguage : "vi";
  try {
    var saved = localStorage.getItem(storageKey);
    if (saved === "en" || saved === "vi") initialLanguage = saved;
  } catch (_) { /* Language switching also works when storage is unavailable. */ }

  window.installPortfolioLanguage = function (Vue) {
    var state = Vue.observable({ language: initialLanguage });
    var messages = window.portfolioEnglish;
    function translate(value) {
      if (typeof value !== "string") return value;
      var key = value.trim();
      if (variant && Object.prototype.hasOwnProperty.call(variant.messages, key)) {
        return value.replace(key, function () { return variant.messages[key][state.language]; });
      }
      if (state.language === "vi") return value;
      return Object.prototype.hasOwnProperty.call(messages, key)
        ? value.replace(key, function () { return messages[key]; })
        : value;
    }
    function updateDocument() {
      document.documentElement.lang = state.language;
    }
    Vue.prototype.$locale = state;
    Vue.prototype.$translate = translate;
    Vue.prototype.$text = function (value) { return this._v(translate(value)); };
    // These precompiled static trees contain translated text and must render reactively.
    Vue.prototype.$static = function (index) {
      return this.$options.staticRenderFns[index].call(this._renderProxy, null, this);
    };
    Vue.prototype.$setLanguage = function (language) {
      if (language !== "vi" && language !== "en") return;
      state.language = language;
      updateDocument();
      try { localStorage.setItem(storageKey, language); } catch (_) {}
    };
    updateDocument();
  };
})();
