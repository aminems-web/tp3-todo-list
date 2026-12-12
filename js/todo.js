// TP3 · Partie B : la liste de tâches
// Votre code ici
// Recuperer les elements HTML

const bienvenue = document.querySelector("#bienvenue");
const formulaire = document.querySelector("#form-tache");
const nouvelleTache = document.querySelector("#nouvelle-tache");
const message = document.querySelector("#message");
const chargement = document.querySelector("#chargement");
const liste = document.querySelector("#liste");
const compteur = document.querySelector("#compteur");
const boutonsFiltres = document.querySelectorAll(".filtre");


// Etape 6 : Accueillir l'utilisateur

const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (!username) {
    window.location.href = "login.html";
} else {
    bienvenue.textContent = `Bienvenue, ${username} !`;
}


// Etape 7 : Charger les taches avec fetch

let taches = [];
let filtreActuel = "toutes";

async function chargerTaches() {
    try {
        const reponse = await fetch("data/taches.json");

        if (!reponse.ok) {
            throw new Error("Erreur de chargement");
        }

        taches = await reponse.json();

        afficherTaches();

    } catch (erreur) {
        message.textContent =
            "Impossible de charger les tâches.";

        message.classList.add("erreur");

    } finally {
        chargement.hidden = true;
    }
}


// Etape 8 : Afficher les taches

function afficherTaches() {
    liste.innerHTML = "";

    let tachesAffichees = taches;

    if (filtreActuel === "afaire") {
        tachesAffichees = taches.filter(
            tache => !tache.terminee
        );
    }

    if (filtreActuel === "terminees") {
        tachesAffichees = taches.filter(
            tache => tache.terminee
        );
    }

    tachesAffichees.forEach(tache => {

        const li = document.createElement("li");

        const caseACocher = document.createElement("input");

        caseACocher.type = "checkbox";
        caseACocher.checked = tache.terminee;
        caseACocher.dataset.index = taches.indexOf(tache);

        const span = document.createElement("span");
        span.textContent = tache.texte;

        if (tache.terminee) {
            li.classList.add("terminee");
        }

        li.appendChild(caseACocher);
        li.appendChild(span);

        liste.appendChild(li);
    });

    compterTaches();
}


// Etape 9 : Ajouter une tache

let minuterieMessage;

formulaire.addEventListener("submit", e => {
    e.preventDefault();

    const texte = nouvelleTache.value.trim();

    if (texte === "") {
        return;
    }

    clearTimeout(minuterieMessage);

    const existe = taches.find(
        tache => tache.texte.toUpperCase() ===
                 texte.toUpperCase()
    );

    if (existe) {
        message.textContent = "Cette tâche existe déjà.";
        message.classList.add("erreur");
        return;
    }

    taches.push({
        texte: texte,
        terminee: false
    });

    nouvelleTache.value = "";

    afficherTaches();

    message.classList.remove("erreur");
    message.textContent = "Tâche ajoutée ✔";

    minuterieMessage = setTimeout(() => {
        message.textContent = "";
    }, 2000);
});


// Etape 10 : Cocher une tache

liste.addEventListener("change", e => {

    if (e.target.type === "checkbox") {

        const index = Number(e.target.dataset.index);

        taches[index].terminee = e.target.checked;

        afficherTaches();
    }
});


// Etape 11 : Compter les taches terminees

function compterTaches() {

    const nbTerminees = taches.reduce(
        (total, tache) =>
            total + (tache.terminee ? 1 : 0),
        0
    );

    compteur.textContent =
        `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}


// Etape 12 : Filtrer les taches

boutonsFiltres.forEach(bouton => {

    bouton.addEventListener("click", () => {

        filtreActuel = bouton.dataset.filtre;

        boutonsFiltres.forEach(b => {
            b.classList.remove("actif");
        });

        bouton.classList.add("actif");

        afficherTaches();
    });
});


// Lancer le chargement des taches

if (username) {
    chargerTaches();
}