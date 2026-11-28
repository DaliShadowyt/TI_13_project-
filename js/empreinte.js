// ===== Module C : calculateur d'empreinte =====
const COEF_VOITURE = 0.19;  // kg CO2 par km
const COEF_ELEC = 0.5;      // kg CO2 par kWh
const REDUCTION_TRI = 15;   // kg CO2 retirés si on trie

// km par semaine x 4 semaines = km par mois
function calculerEmpreinte(km, kwh, alimentation, tri = false) {
  const total = km * 4 * COEF_VOITURE + kwh * COEF_ELEC + alimentation - (tri ? REDUCTION_TRI : 0);
  return Math.max(0, total);
}

const champKm = document.getElementById("km");
const champKwh = document.getElementById("kwh");
const champAlim = document.getElementById("alimentation");
const caseTri = document.getElementById("tri");
const zoneErreur = document.getElementById("erreur-empreinte");
const zoneResultat = document.getElementById("resultat");

// Valeur du curseur en direct
champKwh.addEventListener("input", () => {
  document.getElementById("valeur-kwh").textContent = champKwh.value;
});

document.getElementById("form-empreinte").addEventListener("submit", (event) => {
  event.preventDefault();
  const km = Number(champKm.value);
  const kwh = Number(champKwh.value);
  const alimentation = Number(champAlim.value);

  if (champKm.value.trim() === "" || Number.isNaN(km) || km < 0 || km > 2000 ||
      Number.isNaN(kwh) || kwh < 0 || kwh > 500) {
    zoneErreur.textContent = "Valeurs invalides : km entre 0 et 2000, kWh entre 0 et 500.";
    zoneResultat.classList.add("cachee");
    return;
  }
  zoneErreur.textContent = "";
  zoneResultat.classList.remove("cachee");

  const total = calculerEmpreinte(km, kwh, alimentation, caseTri.checked);
  document.getElementById("valeur-resultat").textContent = total.toFixed(1) + " kg CO₂ par mois";

  let categorie, classe, conseil;
  if (total < 150) {
    categorie = "Empreinte faible"; classe = "faible";
    conseil = "Bravo ! Continuez et partagez vos habitudes autour de vous.";
  } else if (total <= 300) {
    categorie = "Empreinte moyenne"; classe = "moyenne";
    conseil = "Essayez le covoiturage ou réduisez les veilles pour descendre encore.";
  } else {
    categorie = "Empreinte élevée"; classe = "elevee";
    conseil = "Priorité : réduire la voiture et la consommation d'électricité.";
  }
  const zoneCategorie = document.getElementById("categorie");
  zoneCategorie.textContent = categorie;
  zoneCategorie.className = classe;
  document.getElementById("conseil").textContent = conseil;
});
