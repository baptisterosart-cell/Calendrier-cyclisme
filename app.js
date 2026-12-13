let filtre = "tous";
let categorie = "toutes";
let avenirSeulement = true;

const liste = document.getElementById("liste");
const fiche = document.getElementById("fiche");
const ficheCorps = document.getElementById("fiche-corps");

function formatDate(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}

function periode(c) {
  return c.debut === c.fin
    ? formatDate(c.debut)
    : formatDate(c.debut) + " > " + formatDate(c.fin);
}

function nomCategorie(c) {
  if (c.categorie === "WT") return "WorldTour";
  if (c.categorie === "CX") return "Cyclo-cross";
  return "ProSeries";
}

function afficher() {
  const aujourdhui = new Date().toISOString().slice(0, 10);
  const courses = COURSES
    .filter(c => filtre === "tous" || c.type === filtre)
    .filter(c => categorie === "toutes" || c.categorie === categorie)
    .filter(c => !avenirSeulement || c.fin >= aujourdhui)
    .sort((a, b) => a.debut.localeCompare(b.debut));

  liste.innerHTML = "";
  if (courses.length === 0) {
    liste.innerHTML = "<p class='carte'>Aucune course à afficher.</p>";
    return;
  }
  courses.forEach(c => {
    const div = document.createElement("div");
    div.className = "carte " + c.type + (c.vanAert ? " dore" : "");
    div.innerHTML =
      "<div class='date'>" + periode(c) + "</div>" +
      "<div class='nom'>" + c.nom + "</div>" +
      "<div class='meta'>" + c.pays + " · " + (c.type === "hommes" ? "Hommes" : "Femmes") +
      " · " + nomCategorie(c) + "</div>";
    div.onclick = () => ouvrirFiche(c);
    liste.appendChild(div);
  });
}

function ouvrirFiche(c) {
  const html =
    "<h2>" + c.nom + "</h2>" +
    "<div class='meta'>" + periode(c) + " · " + c.pays + " · " + nomCategorie(c) + "</div>" +
    "<h3>Coureurs engagés</h3>" +
    (c.vanAert ? "<p class='meta'>Wout van Aert est engagé sur cette course.</p>" : "") +
    "<p class='meta'>" + (c.categorie === "CX"
      ? "Coureur de Visma | Lease a Bike engagé sur cette course."
      : "La liste officielle des partants montre toutes les équipes, dont Visma | Lease a Bike.") + "</p>" +
    "<a class='lien' href='" + c.partants + "' target='_blank'>" + (c.categorie === "CX" ? "Voir le coureur" : "Voir tous les partants") + "</a> " +
    "<a class='lien' href='" + c.live + "' target='_blank'>Suivre la course</a>";
  ficheCorps.innerHTML = html;
  fiche.classList.remove("cache");
}

document.getElementById("fermer").onclick = () => fiche.classList.add("cache");

document.querySelectorAll("#filtres button").forEach(b => {
  b.onclick = () => {
    document.querySelectorAll("#filtres button").forEach(x => x.classList.remove("actif"));
    b.classList.add("actif");
    filtre = b.dataset.f;
    afficher();
  };
});

document.getElementById("cat").onchange = e => {
  categorie = e.target.value;
  afficher();
};

document.getElementById("avenir").onchange = e => {
  avenirSeulement = e.target.checked;
  afficher();
};

afficher();