// ===== Module B : Mon défi de la semaine =====
const defi = [];
const MAX_GESTES = 6;
const listeDefi = document.getElementById("liste-defi");
const messageDefi = document.getElementById("message-defi");

function afficherMessage(texte, classe) {
  messageDefi.textContent = texte;
  messageDefi.className = classe;
}

// Un seul écouteur sur le catalogue (délégation)
document.getElementById("catalogue").addEventListener("click", (event) => {
  const bouton = event.target.closest("button");
  if (!bouton) return;
  const geste = gestes[Number(bouton.getAttribute("data-indice"))];

  let dejaPresent = false;
  for (const g of defi) {
    if (g.nom === geste.nom) dejaPresent = true;
  }
  if (dejaPresent) {
    afficherMessage("Ce geste est déjà dans votre défi.", "erreur");
    return;
  }
  if (defi.length >= MAX_GESTES) {
    afficherMessage("Maximum 6 gestes dans le défi.", "erreur");
    return;
  }

  defi.push({ nom: geste.nom, economieCO2: geste.economieCO2, realise: false });
  afficherMessage("« " + geste.nom + " » ajouté à votre défi.", "succes");
  afficherDefi();
});

function afficherDefi() {
  listeDefi.innerHTML = "";
  if (defi.length === 0) {
    const vide = document.createElement("li");
    vide.className = "item-vide";
    vide.textContent = "Aucun geste sélectionné pour le moment. Cliquez sur « Relever ce défi » dans le catalogue.";
    listeDefi.appendChild(vide);
    mettreAJourTotaux();
    return;
  }

  defi.forEach((geste, i) => {
    const li = document.createElement("li");
    if (geste.realise) li.classList.add("fait");

    const gauche = document.createElement("div");
    gauche.className = "defi-gauche";

    const caseCoche = document.createElement("input");
    caseCoche.type = "checkbox";
    caseCoche.id = "realise-" + i;
    caseCoche.checked = geste.realise;
    caseCoche.setAttribute("data-indice", i);

    const etiquette = document.createElement("label");
    etiquette.htmlFor = caseCoche.id;
    etiquette.textContent = "Réalisé";

    const nom = document.createElement("span");
    nom.className = "defi-nom";
    nom.textContent = geste.nom + " (" + geste.economieCO2 + " kg CO₂)";

    const retirer = document.createElement("button");
    retirer.type = "button";
    retirer.className = "btn-retirer";
    retirer.textContent = "Retirer";
    retirer.setAttribute("data-indice", i);

    gauche.appendChild(caseCoche);
    gauche.appendChild(etiquette);
    gauche.appendChild(nom);

    li.appendChild(gauche);
    li.appendChild(retirer);
    listeDefi.appendChild(li);
  });
  mettreAJourTotaux();
}

// Délégation sur la liste
listeDefi.addEventListener("change", (event) => {
  if (event.target.type !== "checkbox") return;
  defi[Number(event.target.getAttribute("data-indice"))].realise = event.target.checked;
  afficherDefi();
});

listeDefi.addEventListener("click", (event) => {
  const bouton = event.target.closest("button");
  if (!bouton) return;
  defi.splice(Number(bouton.getAttribute("data-indice")), 1);
  afficherMessage("Geste retiré du défi.", "succes");
  afficherDefi();
});

// Bonus Bo5 : Tout cocher / Tout décocher
const btnToutCocher = document.getElementById("btn-tout-cocher");
if (btnToutCocher) {
  btnToutCocher.addEventListener("click", () => {
    if (defi.length === 0) return;
    const toutEstCoche = defi.every((g) => g.realise);
    defi.forEach((g) => { g.realise = !toutEstCoche; });
    afficherDefi();
  });
}

// Bonus Bo3 : Impression du défi
const btnImprimer = document.getElementById("btn-imprimer");
if (btnImprimer) {
  btnImprimer.addEventListener("click", () => window.print());
}

function calculerProgression(tab) {
  if (tab.length === 0) return 0;
  const faits = tab.filter((g) => g.realise).length;
  return Math.round((faits / tab.length) * 100);
}

function mettreAJourTotaux() {
  const pourcentage = calculerProgression(defi);
  const barre = document.getElementById("barre-progression");
  barre.style.width = pourcentage + "%";
  if (barre.parentElement) {
    barre.parentElement.setAttribute("aria-valuenow", pourcentage);
  }
  document.getElementById("texte-progression").textContent = pourcentage + " % réalisé";

  let total = 0;
  defi.forEach((g) => { if (g.realise) total += g.economieCO2; });
  document.getElementById("total-co2").textContent = "Économie totale : " + total.toFixed(1) + " kg CO₂/mois";

  let niveau;
  if (total < 10) niveau = "Éco-débutant";
  else if (total <= 30) niveau = "Éco-engagé";
  else niveau = "Éco-champion";
  document.getElementById("niveau").textContent = "Niveau : " + niveau;
}

afficherDefi();
