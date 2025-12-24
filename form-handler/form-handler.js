const exists = (ctrlName) => {
    return Object.prototype.hasOwnProperty.call(controls, ctrlName)
}

// Récupérer l'instance du formulaire
const form = document.getElementById('simple-form')
const formFields = form.querySelectorAll('[form-control]') // Champs dans le formulaire

// Définir un objet qui contient les champs qui doivent être traités
const controls = {
    'name': {},
    'email': {},
    'phone': {}
}

fetch('db.json', {  // Remplace 'saveData.php' par le chemin vers ton script backend
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(controls)
})

// Récupère les champs du formulaire et vérifie s'ils existent dans l'objet controls
formFields.forEach((field) => {
    const name = field.getAttribute('form-control')
    if (!exists(name)) {
        console.warn(`Le champ "${name}" n'existe pas dans l'objet controls.`)
        field.style.border = "1px solid red"
    }
})

// Vérifier que tous les champs requis sont présents dans le formulaire
const nonPresentControls = []
for (control in controls) { // Boucle sur les clés de l'objet controls
    const field = form.querySelector(`[form-control="${control}"]`)
    if (!field) {
        nonPresentControls.push(control)
    }
}

if (nonPresentControls.length > 0) {
    console.error(`Les champs suivants sont manquants dans le formulaire : ${nonPresentControls.join(', ')}`)
}

// Ajouter un écouteur d'événement pour la soumission du formulaire
form.addEventListener('submit', (event) => {
    // Empêcher le comportement par défaut de soumission du formulaire
    event.preventDefault()
    console.log('Formulaire soumis... A nous de jouer !')

    // Parcourir les champs et récupérer les valeurs saisies

    const datas = {}
    for (control in controls) { // Boucle sur les clés de l'objet controls
        const field = form.querySelector(`[form-control="${control}"]`)
        const value = field.value
        datas[control] = value
    }
    // Transmets un objet JSON à l'API (via fetch par exemple)
    console.log('Envoi des données à l\'API...', JSON.stringify(datas))
})

















// const datas = {}
// const fields = form.querySelectorAll(name, email);
// let JsonSave = JSON.stringify(datas);
// fields.forEach((field) => {
//     const name = field.getAttribute(name, email)
//     const value = field.value
//     datas[name, email] = value
// })


// let Elements = new Element([JsonSave], { type: 'application/json' } );

// link.href = URL.createObjectURL(Elements);
// link.download = 'donnees.json';

// console.log('Envoi des données à \'API...:', JSON.stringify(datas));
// const name = document.getElementById("name").value;
// const email = document.getElementById("email").value;
// const datas = { Name: name, Email: email }
// let JsonSave = JSON.stringify(datas);
// console.log('Envoi des données à l\'API...', JsonSave);
