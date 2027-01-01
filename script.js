(() => {
  const button = document.querySelector(".menu");
  const nav = document.querySelector("#navlinks");
  if (button && nav) {
    button.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
      nav.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation");
    }));
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        button.setAttribute("aria-expanded", "false");
        button.focus();
      }
    });
  }
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
  // Replace these destinations with your own approved affiliate links.
  const affiliateUrls = {
    "amazon-book": "https://www.amazon.com/",
    "cursor": "https://www.cursor.com/",
    "notion": "https://www.notion.com/",
    "canva": "https://www.canva.com/"
  };
  document.querySelectorAll(".affiliate").forEach(link => {
    const destination = affiliateUrls[link.dataset.link];
    if (destination) {
      link.href = destination;
      link.target = "_blank";
      link.rel = "sponsored nofollow noopener noreferrer";
    }
  });
})();