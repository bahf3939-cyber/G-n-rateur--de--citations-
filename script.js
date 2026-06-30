// ===============================
// Tableau des citations
// ===============================

let citations = [
    {
        texte: "Le succès est la somme de petits efforts répétés.",
        auteur: "Robert Collier"
    },
    {
        texte: "La vie est un défi à relever, un bonheur à mériter.",
        auteur: "Mère Teresa"
    },
    {
        texte: "Le meilleur moyen de prédire l'avenir est de le créer.",
        auteur: "Peter Drucker"
    },
    {
        texte: "L'éducation est l'arme la plus puissante pour changer le monde.",
        auteur: "Nelson Mandela"
    },
    {
        texte: "Croyez en vous et tout devient possible.",
        auteur: "Anonyme"
    }
];

// ===============================
// Sélection des éléments HTML
// ===============================

let citation = document.getElementById("citation");
let auteur = document.getElementById("auteur");
let btnGenerer = document.getElementById("btnGenerer");

// ===============================
// Fonction qui génère une citation
// ===============================

function genererCitation() {

    let index = Math.floor(Math.random() * citations.length);

    citation.textContent = '"' + citations[index].texte + '"';
    auteur.textContent = "- " + citations[index].auteur;

}

// ===============================
// Événement du bouton
// ===============================

btnGenerer.addEventListener("click", genererCitation);

// Afficher une citation au chargement de la page
genererCitation();