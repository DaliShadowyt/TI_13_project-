// ===== Module A : catalogue dynamique =====
const gestes = [
  {
    nom: "Trier ses déchets",
    domaine: "Déchets",
    difficulte: "Facile",
    economieCO2: 6,
    description: "Séparez le plastique, le papier et le verre dans des bacs dédiés.",
    image: "../images/photo2.jpg"
  },
  {
    nom: "Lampes LED",
    domaine: "Énergie",
    difficulte: "Moyen",
    economieCO2: 8,
    description: "Remplacez les anciennes ampoules par des ampoules LED basse consommation.",
    image: "../images/photo4.jpg"
  },
  {
    nom: "Vélo ou marche",
    domaine: "Transport",
    difficulte: "Engagé",
    economieCO2: 15,
    description: "Laissez la voiture au garage et privilégiez le vélo pour les courts trajets.",
    image: "../images/photo3.jpg"
  },
  {
    nom: "Faire du compost",
    domaine: "Déchets",
    difficulte: "Engagé",
    economieCO2: 10,
    description: "Transformez vos déchets organiques en terreau naturel fertile.",
    image: "../images/photo6.jpg"
  },
  {
    nom: "Éteindre les veilles",
    domaine: "Énergie",
    difficulte: "Facile",
    economieCO2: 4,
    description: "Coupez complètement les multiprises et appareils électriques inutilisés.",
    image: "../images/photo4.jpg"
  },
  {
    nom: "Zéro déchet plastique",
    domaine: "Déchets",
    difficulte: "Moyen",
    economieCO2: 7,
    description: "Évitez les emballages jetables pour limiter l'accumulation des déchets.",
    image: "../images/photo5.jpg"
  },
  {
    nom: "Douche de 5 minutes",
    domaine: "Eau",
    difficulte: "Facile",
    economieCO2: 3,
    description: "Réduisez le temps passé sous la douche pour économiser l'eau et l'énergie.",
    image: "../images/photo7.jpg"
  },
  {
    nom: "Covoiturage quotidien",
    domaine: "Transport",
    difficulte: "Moyen",
    economieCO2: 12,
    description: "Partagez vos trajets domicile-université ou travail avec d'autres passagers.",
    image: "../images/photo8.jpg"
  }
];

function creerCarte(geste, indice) {
  const carte = document.createElement("article");
  carte.className = "carte";

  const img = document.createElement("img");
  img.src = geste.image;
  img.alt = "Illustration : " + geste.nom;

  const contenu = document.createElement("div");
  contenu.className = "carte-contenu";

  const domaineTag = document.createElement("span");
  domaineTag.className = "tag-domaine";
  domaineTag.textContent = geste.domaine;

  const titre = document.createElement("h3");
  titre.textContent = geste.nom;

  const desc = document.createElement("p");
  desc.textContent = geste.description;

  const eco = document.createElement("p");
  eco.className = "economie-co2";
  eco.textContent = "Économie : " + geste.economieCO2 + " kg CO₂/mois";

  const badge = document.createElement("span");
  badge.textContent = geste.difficulte;
  switch (geste.difficulte) {
    case "Facile":
      badge.className = "badge facile";
      break;
    case "Moyen":
      badge.className = "badge moyen";
      break;
    default:
      badge.className = "badge engage";
  }

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.textContent = "Relever ce défi";
  bouton.setAttribute("data-indice", indice);

  contenu.appendChild(domaineTag);
  contenu.appendChild(titre);
  contenu.appendChild(desc);
  contenu.appendChild(eco);
  contenu.appendChild(bouton);

  carte.appendChild(img);
  carte.appendChild(badge);
  carte.appendChild(contenu);
  return carte;
}

const catalogue = document.getElementById("catalogue");
gestes.forEach((geste, i) => catalogue.appendChild(creerCarte(geste, i)));

// ===== Recherche + filtres =====
const champRecherche = document.getElementById("recherche");
const compteur = document.getElementById("compteur");
const messageAucun = document.getElementById("aucun");
let domaineActif = "Tous";

function filtrer() {
  const texte = champRecherche.value.trim().toLowerCase();
  let visibles = 0;
  catalogue.querySelectorAll(".carte").forEach((carte, i) => {
    const okTexte = gestes[i].nom.toLowerCase().includes(texte);
    const okDomaine = domaineActif === "Tous" || gestes[i].domaine === domaineActif;
    const afficher = okTexte && okDomaine;
    carte.classList.toggle("cachee", !afficher);
    if (afficher) visibles++;
  });
  compteur.textContent = visibles + " éco-geste(s) visible(s)";
  messageAucun.classList.toggle("cachee", visibles !== 0);
}

champRecherche.addEventListener("input", filtrer);
document.getElementById("filtres").addEventListener("click", (event) => {
  const bouton = event.target.closest("button");
  if (!bouton) return;
  document.querySelectorAll("#filtres button").forEach((b) => b.classList.remove("actif"));
  bouton.classList.add("actif");
  domaineActif = bouton.dataset.domaine;
  filtrer();
});
filtrer();
