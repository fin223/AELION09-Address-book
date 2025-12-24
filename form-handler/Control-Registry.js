class ControlRegistry {
    constructor() {
        this.controls = {
            'name': {},
            'email': {},
            'phone': {}

        };  // Initialisation de l'objet controls
    }

    // Méthode pour vérifier si un contrôle existe
    exists(ctrlName) {
        return  Object.prototype.hasOwnProperty.call(this.controls, ctrlName) // Vérifie si le contrôle existe
    }

    // Méthode pour obtenir un contrôle
    get(ctrlName) {
        return this.controls[ctrlName];  // Retourne le contrôle spécifié
    }
}