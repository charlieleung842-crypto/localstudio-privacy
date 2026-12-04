(function () {
  var STORAGE_KEY = "localstudio-language";
  var lang = "en";

  try {
    var params = new URLSearchParams(window.location.search);
    var queryLang = params.get("lang");
    if (queryLang === "zh" || queryLang === "zh-CN" || queryLang === "zh-Hans") {
      lang = "zh-CN";
    } else if (queryLang === "en") {
      lang = "en";
    } else {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh-CN" || saved === "en") {
        lang = saved;
      }
    }
  } catch (e) {}

  var button = document.querySelector(".language");
  var titleEl = document.querySelector("title");

  function apply() {
    document.documentElement.lang = lang;
    if (button) {
      button.textContent = lang === "en" ? "中文" : "English";
      button.setAttribute(
        "aria-label",
        lang === "en" ? "切换为中文" : "Switch to English"
      );
    }
    if (titleEl) {
      var nextTitle = titleEl.getAttribute(
        lang === "en" ? "data-title-en" : "data-title-zh"
      );
      if (nextTitle) {
        document.title = nextTitle;
      }
    }
  }

  apply();

  if (button) {
    button.addEventListener("click", function () {
      lang = lang === "en" ? "zh-CN" : "en";
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch (e) {}
      apply();
    });
  }
})();
