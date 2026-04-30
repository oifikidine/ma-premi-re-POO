// ============================================
// PARTIE 1 — Classe Television
// ============================================

class Television {

    // propriétés : taille, couleur, poids, fabricant
    constructor(taille, couleur, poids, fabricant) {
        this.taille    = taille;    
        this.couleur   = couleur; 
        this.poids     = poids;
        this.fabricant = fabricant;
    }

    // méthodes : allumer et eteindre
    allumer()  { console.log("La télévision est allumée."); }
    eteindre() { console.log("La télévision est éteinte."); }

    // getters : poids, taille, couleur, fabricant
    getPoids()     { console.log("Le poids est :", this.poids); }
    getTaille()    { console.log("La taille est :", this.taille); }
    getCouleur()   { console.log("La couleur est :", this.couleur); }
    getFabricant() { console.log("Le fabricant est :", this.fabricant); }

    // setters : poids, taille, couleur, fabricant
    setPoids()     { this.poids = "14 kg";      console.log("Poids modifié :", this.poids); }
    setTaille()    { this.taille = "65 pouces";  console.log("Taille modifiée :", this.taille); }
    setCouleur()   { this.couleur = "Gris";      console.log("Couleur modifiée :", this.couleur); }
    setFabricant() { this.fabricant = "LG";      console.log("Fabricant modifié :", this.fabricant); }
}

// ============================================
// PARTIE 2 — Deux instances de Television
// ============================================

// instance 1
const television1 = new Television("55 pouces", "Noir", "12 kg", "Samsung");
television1.allumer();
television1.eteindre();

// instance 2
const television2 = new Television("32 pouces", "Blanc", "6 kg", "Sony");
television2.allumer();
television2.eteindre();


// ============================================
// PARTIE 1 — Classe Ecran (enfant de Television)
// ============================================

class Ecran extends Television {

    // propriétés héritées + propriétés spécifiques : resolution, wifi, nombrePortHDMI, nombrePortUSB, extinctionAutomatique
    constructor(taille, couleur, poids, fabricant, resolution, wifi, nombrePortHDMI, nombrePortUSB) {
        super(taille, couleur, poids, fabricant);

        this.resolution            = resolution;
        this.wifi                  = wifi;
        this.nombrePortHDMI        = nombrePortHDMI;
        this.nombrePortUSB         = nombrePortUSB;
        this.extinctionAutomatique = false;
    }

    // méthodes : parler, reconnaireVoix, reveiller, eteindrAutomatiquement
    parler()                { console.log("L'écran dit : bonjour"); }
    reconnaireVoix()        { console.log("Voix reconnue :"); }
    reveiller()             { console.log("L'écran se réveille."); this.allumer(); }
    eteindrAutomatiquement(){ console.log("Extinction automatique "); }

    // getters : resolution, wifi, nombrePortHDMI, extinctionAutomatique, nombrePortUSB
    getResolution(){ 
        console.log("La résolution est :", this.resolution); 

    }
    getWifi()                  { console.log("WiFi :", this.wifi); }
    getNombrePortHDMI()        { console.log("Ports HDMI :", this.nombrePortHDMI); }
    getExtinctionAutomatique() { console.log("Extinction automatique :", this.extinctionAutomatique); }
    getNombrePortUSB()         { console.log("Ports USB :", this.nombrePortUSB); }

    // setters : resolution, wifi, nombrePortHDMI, extinctionAutomatique, nombrePortUSB
    setResolution(){ 
        this.resolution = "8K";   
        console.log("Résolution modifiée :", this.resolution); 
    }
    setWifi()                  { this.wifi = true;          console.log("WiFi modifié :", this.wifi); }
    setNombrePortHDMI()        { this.nombrePortHDMI = 4;  console.log("Ports HDMI modifiés :", this.nombrePortHDMI); }
    setExtinctionAutomatique() { this.extinctionAutomatique = true; console.log("Extinction modifiée :", this.extinctionAutomatique); }
    setNombrePortUSB()         { this.nombrePortUSB = 3;   console.log("Ports USB modifiés :", this.nombrePortUSB); }
}

// ============================================
// PARTIE 2 — Deux instances de Ecran
// ============================================

// instance 1
const monEcran = new Ecran("65 pouces", "Noir", "18 kg", "LG", "4K UHD", true, 3, 2);
monEcran.parler();
monEcran.reveiller();

// instance 2
const ecran1 = new Ecran("32 pouces", "Blanc", "6 kg", "Samsung", "Full HD", false, 1, 1);
ecran1.parler();
ecran1.reveiller();


