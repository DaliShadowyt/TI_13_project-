// ===== Module E : thème sombre + menu mobile (toutes les pages) =====
const btnTheme = document.getElementById("btn-theme");
if (btnTheme) {
  btnTheme.addEventListener("click", () => {
    document.body.classList.toggle("sombre");
  });
}

const btnMenu = document.getElementById("btn-menu");
const menuListe = document.getElementById("menu-liste");
if (btnMenu && menuListe) {
  btnMenu.addEventListener("click", () => {
    const ouvert = menuListe.classList.toggle("ouvert");
    btnMenu.setAttribute("aria-expanded", String(ouvert));
  });
}
