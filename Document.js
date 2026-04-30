/**
 * Classe Document
 */
class Document {


    // 1. Le constructeur sert uniquement à initialiser les propriétés
    constructor(titre, nombrePage, auteur) {
        this.titre = titre;
        this.nombrePage = nombrePage;
        this.auteur = auteur;
    } // Fin du constructeur

    // 2. Les méthodes se déclarent APRÈS le constructeur
    description() {
        console.log("Le titre du document est :", this.titre);
        console.log("L'auteur est :", this.auteur);
        console.log("Le nombre de pages est :", this.nombrePage);
    }

    // Nouvelle méthode pour l'auteur
    getAuteur() {
        console.log("L'auteur de ce document est :", this.auteur);
    }

    // Nouvelle méthode pour le titre
    getTitre() {
        console.log("Le titre de ce document est :", this.titre);
    }

           // Mes méthodes SETTER

// les méthodes setters servent à modifier une information. Il s'agit des informations qui sont contenues dans les propriétés.
// Exemple : j'utilise un setter pour modifier le titre du document

setTitre(nouveauTitre) {
    console.log("Titre avant modification : ", this.titre);
    this.titre = nouveauTitre;
    console.log("Titre après modification : ", this.titre);
}
  
 // nouvelle méthode pour modifier l'auteur
    setAuteur(nouvelAuteur) {
        
        console.log("Ancien auteur :", this.auteur);
        this.auteur = nouvelAuteur;
        console.log("Nouvel auteur :", this.auteur);
        
    }

}

// Exemple d'utilisation :
const monLivre = new Document("Le Petit Prince", 96, "Antoine de Saint-Exupéry");
monLivre.description();

// On appelle les méthodes spécifiques :
monLivre.getAuteur(); // Affiche : L'auteur de ce document est : Antoine de Saint-Exupéry
monLivre.getTitre();  // Affiche : Le titre de ce document est : Le Petit Prince


/**
 * ================================
 * Extension de la classe Document
 * ================================
 * il s'agit de créer des classes "enfant" issue de la classe "mère"
 * La classe Document est la classe "mere".
 * Pour créer la classe "enfant", j'utilise deux mots-clés : class et extends
 */
class livret extends Document {
    // le constructeur de la classe Livret
    constructor(titre, nombrePage, auteur, maisonEdition) {
        // Propriétés héritées de la classe "mère" à savoirla classe Document. J'utilise la fonction super()pour indiquer les propriétés issues de la classe supérieure
        super(titre, nombrePage, auteur);

        // Propriétés spécifique à la classe Livret (enfant)
        this.maisonEdition = maisonEdition;
    }

 

}

// je fais appelle à monLivre 
monLivre.setTitre("Apprendre HTML 5");

monLivre.setAuteur(" MC Jean Gabin");

