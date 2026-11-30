var Vite = pc.createScript('vite');

// initialize code called once per entity
Vite.prototype.initialize = function() {
    // tengo a 6 così è piu facile gestire l'array dei cuori o simile
    this.vite = 6;

    this.app.on("Vite:dinamite", this.dinamiteToccata, this);
    this.app.on("Vite:ciboNonPreso", this.ciboMancato, this);
};

Vite.prototype.dinamiteToccata = function() {
    // beccato una dinamite, -1 alle vite e se sono a 0 si interrompe il gioco
    console.log("Hai preso una dinamite e perdi una vita intera");
    this.vite -= 2;
    if(this.vite <= 0){
        console.log("GAME OVER!!");
        this.app.timeScale = 0;
        // interrompo la partitta perchè ha perso
    } else {
        //diminuisco le vite nell'interfaccia usando l''array di foto dei cuori come UI
        console.log("vite attuali: " + this.vite/2);
    }
}

Vite.prototype.ciboMancato = function() {
    // beccato una dinamite, -1 alle vite e se sono a 0 si interrompe il gioco
    console.log("non hai preso cibo quindi perdi mezza vita");
    this.vite -= 1;
    if(this.vite <= 0){
        console.log("GAME OVER!!");
        this.app.timeScale = 0;
        // interrompo la partitta perchè ha perso
    } else {
        //diminuisco le vite nell'interfaccia usando l''array di foto dei cuori come UI
        console.log("vite attuali: " + this.vite/2);
        
    }
}

// update code called every frame
Vite.prototype.update = function(dt) {

};