var Punteggio = pc.createScript('punteggio');

Punteggio.prototype.initialize = function() {
    this.punti = 0;
    this.combo = 0;
    this.tempo = 0;

    this.app.on("Punteggi:cambiaPunteggio", this.changeScore, this);
};

Punteggio.prototype.changeScore = function(ciboToccato) {
    // ciboToccato è un boolean che torna true se hai toccato il robot
    if(ciboToccato) {
        // aumenta punteggio e combo
        this.punti += 100;
        this.combo += 1;
        console.log("hai preso il cibo!!");
        if (this.combo % 10 == 0) {
            // ogni 10 cibi presi fa una combo super e prende punti aggiuntivi
            console.log("COMBO DI " + this.combo + ", + 50 punti a grifondoro")
            this.punti += 50;
        }
        console.log("Ora hai: " + this.punti + " punti, e una combo di: " + this.combo);
    } else {
        //cibo non beccato, non aumentare punteggio e azzera la combo
        console.log("la combo è stata interrotta e torna a 0");
        this.combo = 0;
    }
};

Punteggio.prototype.update = function(dt) {

};