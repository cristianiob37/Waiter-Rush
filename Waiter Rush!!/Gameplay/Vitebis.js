var Vitebis = pc.createScript('vitebis');

// attributi per entità ui dei cuori
Vitebis.attributes.add('cuore1', { type: 'entity', description: 'Entità del primo cuore' });
Vitebis.attributes.add('cuore2', { type: 'entity', description: 'Entità del secondo cuore' });
Vitebis.attributes.add('cuore3', { type: 'entity', description: 'Entità del terzo cuore' });

// attributi per le immagini dei cuori da alternare quando le vite calano
Vitebis.attributes.add('cuorePieno', { type: 'asset', assetType: 'texture', description: 'Texture Cuore Pieno' });
Vitebis.attributes.add('cuoreMezzo', { type: 'asset', assetType: 'texture', description: 'Texture Mezzo Cuore' });
Vitebis.attributes.add('cuoreVuoto', { type: 'asset', assetType: 'texture', description: 'Texture Cuore Vuoto' });
// attributo per il gameover
Vitebis.attributes.add('testoGameOver', { type: 'entity', description: 'Entità Text che appare al Game Over' });
// attributo per filigrana quando perdi vita
Vitebis.attributes.add('filigranaVite', { type: 'entity', description: 'filigrana per perdita vite' });
Vitebis.attributes.add('filigranaGameover', { type: 'entity', description: 'filigrana per gameover' });

Vitebis.prototype.initialize = function() {
    this.viteperse = false
    // tengo a 6 così è piu facile gestire l'array dei cuori o simile
    this.vite = 6;
    this.arrayCuori = [this.cuore1, this.cuore2, this.cuore3];

    this.app.on("Vite:dinamite", this.dinamiteToccata, this);
    this.app.on("Vite:ciboNonPreso", this.ciboMancato, this);
    this.aggiornaCuoriUI();
};

Vitebis.prototype.dinamiteToccata = function() {
    // beccato una dinamite, -1 alle vite e se sono a 0 si interrompe il gioco
    // console.log("Hai preso una dinamite e perdi una vita intera");
    this.app.fire("Punteggiobis:vfxDinamitePresa");
    this.vite -= 2;
    this.viteperse = true
    this.aggiornaCuoriUI();
    if(this.vite <= 0){
        // console.log("GAME OVER!!");
        this.mostraGameOver();
        this.app.timeScale = 0;
        this.app.fire("Vitebis:SuonoGameOver");
        this.app.fire("Vitebis:rigioca");
        // interrompo la partitta perchè ha perso
    } else {
        this.filigranaVite.enabled = true;
        setTimeout(() => {  this.filigranaVite.enabled = false; }, 1000);
    }
}

Vitebis.prototype.ciboMancato = function() {
    // cibo mancato, -0.5 alle vite e se sono a 0 si interrompe il gioco
    // console.log("non hai preso cibo quindi perdi mezza vita");
    this.vite -= 1;
    this.viteperse = true
    this.aggiornaCuoriUI();
    if(this.vite <= 0){
        // console.log("GAME OVER!!");
        // se le vite sono finite, lancia la funzione per il gameover
        this.mostraGameOver();
        this.app.timeScale = 0;
        // interrompo la partita perchè ha perso e comunico l'evento per far partire il suono del gameover e far apparire il tasto rigioca mediante le proprie funzioni
        this.app.fire("Vitebis:SuonoGameOver");
        this.app.fire("Vitebis:rigioca");
    } else {
        this.filigranaVite.enabled = true;
        setTimeout(() => {  this.filigranaVite.enabled = false; }, 1000);
    }
}
// attivo il gameover 
Vitebis.prototype.mostraGameOver = function() {
    this.testoGameOver.enabled = true;
    this.filigranaGameover.enabled = true;
    
};

Vitebis.prototype.aggiornaCuoriUI = function() {
    // Ciclo for che ripete le funzioni interne per un numero di volte pari alla lunghezza dell'array dei cuori
    for (var i = 0; i < this.arrayCuori.length; i++) {
        var cuoreEntita = this.arrayCuori[i];
        // controllo se l'entità esiste per maggior sicurezza
        if (cuoreEntita && cuoreEntita.element) {
            // se this.vite è pari a 2,4 o 6, il cuore deve essere pieno
            if (this.vite >= (i * 2 + 2)) {
                cuoreEntita.element.texture = this.cuorePieno.resource;
            }
            // se this.vite è pari a 1,3 o 5, il cuore deve essere mezzo
            else if (this.vite === (i * 2 + 1)) {
                cuoreEntita.element.texture = this.cuoreMezzo.resource;
            } 
            // se this.vite è pari a 0, il cuore deve essere vuoto
            else {
                cuoreEntita.element.texture = this.cuoreVuoto.resource;
            }
            // console.log(cuoreEntita.getLocalEulerAngles().z)
            // se le vite sono perse, faccio partire l'animazione di scalatura del cuore per far capire che è stato perso
            if (this.viteperse) {
                cuoreEntita
                    .tween(cuoreEntita.getLocalScale())
                    .to(new pc.Vec3(1.1, 1.1, 1.1), 1.0, pc.SineOut)
                    .repeat(2)
                    .yoyo(true)
                    .start();
                
            }
        }
    }
    this.viteperse = false
}

// update code called every frame
Vitebis.prototype.update = function(dt) {
};