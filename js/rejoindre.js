// ===== Module D : validation du formulaire =====
function validerNom(v) {
  return v.length >= 3 ? "" : "Le nom doit contenir au moins 3 caractères.";
}
function validerEmail(v) {
  if (v === "") return "L'e-mail est obligatoire.";
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Adresse e-mail invalide.";
}
function validerTelephone(v) {
  return /^\d{8}$/.test(v) ? "" : "Le téléphone doit contenir exactement 8 chiffres.";
}
function validerAge(v) {
  const n = Number(v);
  return (v !== "" && Number.isInteger(n) && n >= 16 && n <= 60) ? "" : "L'âge doit être un entier entre 16 et 60.";
}
function validerDomaine(v) {
  return v !== "" ? "" : "Choisissez un domaine.";
}
function validerDispo(choisi) {
  return choisi ? "" : "Choisissez une disponibilité.";
}
function validerMotivation(v) {
  return v.length >= 20 ? "" : "La motivation doit contenir au moins 20 caractères.";
}
function validerConditions(coche) {
  return coche ? "" : "Vous devez accepter les conditions.";
}

function afficherErreur(idChamp, message) {
  document.getElementById("erreur-" + idChamp).textContent = message;
  document.getElementById(idChamp).classList.toggle("invalide", message !== "");
}

const formulaire = document.getElementById("form-rejoindre");
const zoneResultat = document.getElementById("message-resultat");

function verifierChamp(id) {
  if (id === "nom") afficherErreur("nom", validerNom(document.getElementById("nom").value.trim()));
  if (id === "email") afficherErreur("email", validerEmail(document.getElementById("email").value.trim()));
  if (id === "telephone") afficherErreur("telephone", validerTelephone(document.getElementById("telephone").value.trim()));
  if (id === "age") afficherErreur("age", validerAge(document.getElementById("age").value.trim()));
  if (id === "domaine") afficherErreur("domaine", validerDomaine(document.getElementById("domaine").value.trim()));
  if (id === "dispo") afficherErreur("dispo", validerDispo(formulaire.querySelector('input[name="dispo"]:checked') !== null));
  if (id === "motivation") afficherErreur("motivation", validerMotivation(document.getElementById("motivation").value.trim()));
  if (id === "conditions") afficherErreur("conditions", validerConditions(document.getElementById("conditions").checked));
}

// Bonus Bo1 : validation en direct pendant la saisie
["nom", "email", "telephone", "age", "motivation"].forEach((id) => {
  document.getElementById(id).addEventListener("input", () => verifierChamp(id));
});
document.getElementById("domaine").addEventListener("change", () => verifierChamp("domaine"));
document.getElementById("conditions").addEventListener("change", () => verifierChamp("conditions"));
document.getElementById("dispo").addEventListener("change", () => verifierChamp("dispo"));

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const telephone = document.getElementById("telephone").value.trim();
  const age = document.getElementById("age").value.trim();
  const domaine = document.getElementById("domaine").value.trim();
  const dispo = formulaire.querySelector('input[name="dispo"]:checked');
  const motivation = document.getElementById("motivation").value.trim();
  const conditions = document.getElementById("conditions").checked;

  const resultats = [
    ["nom", validerNom(nom)],
    ["email", validerEmail(email)],
    ["telephone", validerTelephone(telephone)],
    ["age", validerAge(age)],
    ["domaine", validerDomaine(domaine)],
    ["dispo", validerDispo(dispo !== null)],
    ["motivation", validerMotivation(motivation)],
    ["conditions", validerConditions(conditions)]
  ];

  let toutEstValide = true;
  resultats.forEach(([id, message]) => {
    afficherErreur(id, message);
    if (message !== "") toutEstValide = false;
  });

  if (toutEstValide) {
    formulaire.reset();
    zoneResultat.textContent = `Merci ${nom}, votre demande est enregistrée.`;
    zoneResultat.className = "succes";
  } else {
    zoneResultat.textContent = "Veuillez corriger les erreurs signalées.";
    zoneResultat.className = "erreur";
  }
});

formulaire.addEventListener("reset", () => {
  ["nom", "email", "telephone", "age", "domaine", "dispo", "motivation", "conditions"].forEach((id) => afficherErreur(id, ""));
  zoneResultat.textContent = "";
});
