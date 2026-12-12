// TP3 · Partie A : la page de connexion
// Votre code ici
// Etape 1 : Recuperer les elements HTML

const formulaire = document.querySelector("#formulaire");
const username = document.querySelector("#username");
const password = document.querySelector("#password");
const erreurPassword = document.querySelector("#erreur-password");
const bouton = document.querySelector("#bouton");
const message = document.querySelector("#message");

const MOT_DE_PASSE = "javascript2026";

const longueurValide = password => password.length >= 8;


// Etape 2 : Valider le mot de passe en direct

password.addEventListener("input", () => {
    if (!longueurValide(password.value)) {
        erreurPassword.textContent =
            "Le mot de passe doit contenir au moins 8 caractères.";
    } else {
        erreurPassword.textContent = "";
    }
});


// Etape 3 : Verifier la saisie

function verifierSaisie(username, password) {
    if (username.trim() === "" || password.trim() === "") {
        throw new Error("Veuillez remplir tous les champs.");
    }

    if (!longueurValide(password)) {
        throw new Error(
            "Le mot de passe doit contenir au moins 8 caractères."
        );
    }
}


// Etape 4 : Simuler le serveur avec une Promise

function verifierConnexion(username, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (password === MOT_DE_PASSE) {
                resolve(username);
            } else {
                reject(new Error(
                    "Nom d'utilisateur ou mot de passe incorrect."
                ));
            }
        }, 1500);
    });
}


// Etape 5 : Connexion avec async / await

formulaire.addEventListener("submit", async (e) => {
    e.preventDefault();

    message.textContent = "";

    try {
        verifierSaisie(username.value, password.value);

        bouton.disabled = true;
        bouton.textContent = "Connexion…";

        await verifierConnexion(
            username.value,
            password.value
        );

        window.location.href =
            `todo.html?username=${encodeURIComponent(username.value.trim())}`;

    } catch (erreur) {
        message.textContent = erreur.message;

    } finally {
        bouton.disabled = false;
        bouton.textContent = "Se connecter";
    }
});