(() => {
  const body = document.body;
  const nav = document.querySelector(".navbar");
  const menu = document.querySelector(".menu-toggle");

  function setLanguage(language) {
    const useTi = language === "ti";
    body.classList.toggle("tigrinya", useTi);
    document.documentElement.lang = useTi ? "ti" : "en";
    document.querySelectorAll("[data-language]").forEach(button => {
      button.classList.toggle("selected", button.dataset.language === language);
      button.setAttribute("aria-pressed", button.dataset.language === language ? "true" : "false");
    });
    try { localStorage.setItem("tigray-language", language); } catch (error) {}
  }

  document.querySelectorAll("[data-language]").forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.language));
  });

  if (menu && nav) {
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", String(open));
      menu.textContent = open ? "×" : "☰";
    });
  }

  const active = body.dataset.page;
  document.querySelectorAll(".navbar a").forEach(link => {
    if (link.dataset.page === active) link.classList.add("active");
  });

  let saved = "en";
  try { saved = localStorage.getItem("tigray-language") || "en"; } catch (error) {}
  setLanguage(saved);
})();
