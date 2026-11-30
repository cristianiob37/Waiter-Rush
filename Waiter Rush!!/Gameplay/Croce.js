var Croce = pc.createScript('croce');
// creiamo attributi material da collegare al piano che creeremo
Croce.attributes.add("croceImmagine", {
    type: "asset",
    assetType: "material"
});
// initialize code called once per entity
Croce.prototype.initialize = function() {
    //semaforo per sapere se il cibo è stato creato
    this.ciboCreato = false;
    // entity che si collega al cibo da tracciare passato dal FoodGenerator.js
    this.ciboDaTracciare = null;
    
    // variabile che si collega all'altezza massima del cibo da tracciare passata dal FoodGenerator.js
    this.altezzaMassimaCibo = 0;

    // instanziamo il piano con il render piano
    this.plane = new pc.Entity('MioPiano');

    this.plane.addComponent('render', {
        type: 'cylinder'
    });
    //colleghiamo il material al render del pianom,  prima controlliamo se sia collegato un materiale
    if (this.croceImmagine) {
        this.plane.render.meshInstances[0].material = this.croceImmagine.resource;
    }
    //aggiungiamo il piano al root come figlio
    this.app.root.addChild(this.plane);

    this.plane.setPosition(0, 1000, 0);
    // mettiamo in ascolto l'evento che permette di scalare la croce in base alla distanza
    this.app.on('Croce:scalamiCroce', this.scalaCroce, this);
};

Croce.prototype.scalaCroce = function(ciboCadente, altezzaMassima){
    // funzione attivata con evento fire che aggiorna le variabili usate nell'update per calcolare la distanza e la scala della croce
    this.ciboDaTracciare = ciboCadente;
    this.altezzaMassimaCibo = altezzaMassima;
    // un boolean per sapere se il cibo è stato creato e quindi attivare l'update per scalare la croce
    this.ciboCreato = true;

    // modifico la posizione del piano in modo che si allinea con il cubo
   this.plane.setPosition(this.ciboDaTracciare.getPosition().x, 0.31,this.ciboDaTracciare.getPosition().z);
};

// update code called every frame
Croce.prototype.update = function(dt) {
    //condizione per capire se lo script FoodGenerator ha passato i parametri per calcolare la scala della croce
    if (this.ciboCreato){
        if (!this.ciboDaTracciare || this.ciboDaTracciare.isDestroyed) {
            this.ciboCreato = false; // Resettiamo la variabile per fermare l'update
            this.plane.setLocalScale(0, 0, 0); // Facciamo sparire la croce
            return;
        }
        // scalo la croce in base alla distanza tra la y del piano e quella del cibo
        var distanzaTraEntita = this.ciboDaTracciare.getPosition().y -this.plane.getPosition().y;
        // normalizzo la distanza fra 0 e 1 invece che in numeri interi normali
        var t = pc.math.clamp(distanzaTraEntita / this.altezzaMassimaCibo, 0, 1);
        // fattore di crescita è 1 - t in modo che quando il cibo è vicino al piano la croce sia più grande e quando è lontano più piccola
        var fattoreCrescita = 1 - t;
        
        // calcola scala finale in modo smooth con il lerp(scalaMinima, scalaMassima, fattoreCrescita -> + grande piu è vicino al terreno)
        var scalaFinale = pc.math.lerp(0.5, 1.5, fattoreCrescita);
        //imposto la scala del piano in base ai calcoli
       this.plane.setLocalScale(scalaFinale, 0.01, scalaFinale);
    }
};