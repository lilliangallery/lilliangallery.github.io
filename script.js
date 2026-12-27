const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    nav.classList.toggle("is-open", !isOpen);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.getElementById("year").textContent = new Date().getFullYear();

// Artwork catalogue: reveal the remaining works and show details on click.
const viewMore = document.getElementById("view-more");
if (viewMore) {
  viewMore.addEventListener("click", () => {
    const expanded = viewMore.getAttribute("aria-expanded") === "true";
    document.querySelectorAll("[data-more]").forEach((card) => { card.hidden = expanded; });
    viewMore.setAttribute("aria-expanded", String(!expanded));
    viewMore.innerHTML = expanded ? 'View more works <span>↓</span>' : 'Show fewer works <span>↑</span>';
  });
}

const dialog = document.getElementById("artwork-dialog");
if (dialog) {
  const setText = (id, value) => { document.getElementById(id).textContent = value || ""; };
  document.querySelectorAll(".artwork-open").forEach((button) => {
    button.addEventListener("click", () => {
      const d = button.dataset;
      const image = document.getElementById("dialog-image");
      image.src = d.image || button.querySelector("img").src; image.alt = d.title;
      setText("dialog-title", d.title);
      setText("dialog-description", d.description);
      setText("dialog-category", d.category);
      setText("dialog-technique", d.technique);
      setText("dialog-medium", d.medium);
      setText("dialog-dimensions", d.dimensions);
      setText("dialog-year", d.year);
      setText("dialog-availability", d.availability);
      document.getElementById("dialog-price-row").style.display = d.price ? "" : "none";
      setText("dialog-price", d.price);
      dialog.showModal();
    });
  });
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
  document.getElementById("dialog-enquire").addEventListener("click", () => dialog.close());
}
