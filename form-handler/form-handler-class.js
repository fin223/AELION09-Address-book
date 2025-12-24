class FormHandler {
    constructor(formId, controlRegistry) {
        this.form = document.getElementById(formId);  // Identifiant du formulaire
        this.registry = controlRegistry;  // Instance de ControlRegistry

        if (!this.form) {
            throw new Error(`Form with id "$(formId)" not found.`)
        }

        this.#init()
    }

    #onSubmit(event){

    }

    #init(){
        this.form.addEventListener('submit', this.#onSubmit.bind(this))
    }

    // Méthode pour initialiser le formulaire


}