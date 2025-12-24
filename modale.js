// Récupérer les éléments
const addContactBtn = document.getElementById('addContactBtn');
const modal = document.getElementById('contactModal');
const closeBtn = document.querySelector('.close-btn');

// Lorsque l'on clique sur le bouton "+", afficher la modale
addContactBtn.onclick = function() {
    modal.style.display = "block";
}

// Lorsque l'on clique sur le bouton de fermeture de la modale, la fermer
closeBtn.onclick = function() {
    modal.style.display = "none";
}

// Lorsque l'utilisateur clique en dehors de la modale, la fermer aussi
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Gestion du formulaire
const contactForm = document.getElementById('contactForm');
contactForm.onsubmit = function(e) {
    e.preventDefault();
    // Récupérer les données du formulaire
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    // Afficher les données dans la console pour vérification
    console.log('Nom:', name);
    console.log('Email:', email);
    console.log('Téléphone:', phone);

    // Fermer la modale après soumission
    modal.style.display = "none";

    // Optionnel : Ajouter une logique pour enregistrer les données ou les afficher ailleurs
};