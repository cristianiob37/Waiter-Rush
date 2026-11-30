var Punteggiobis = pc.createScript('punteggiobis');
Punteggiobis.attributes.add('testoPunteggio', {
    type: 'entity',
    description: 'Entità Text per i Punti'
});

Punteggiobis.attributes.add('testoCombo', {
    type: 'entity',
    description: 'Entità Text per la Combo'
});

Punteggiobis.prototype.initialize = function () {
    // dichiaro le variabili utili a tenere conto di punteggio e combo
    this.punti = 0;
    this.combo = 0;
    // ascolta l'evento per il cambio punteggio e lancia la funzione per aggiornarlo
    this.app.on("Punteggi:cambiaPunteggio", this.changeScore, this);
    this.aggiornaGrafica();
};

Punteggiobis.prototype.changeScore = function (ciboToccato) {
    // ciboToccato è un boolean che torna true se hai toccato il robot
    if (ciboToccato) {
        this.app.fire("Punteggiobis:vfxCiboPreso");
        // variabile per il cambio difficolta
        var cambioDifficolta = this.punti % 1000;
        // aumenta punteggio e combo
        this.punti += 100;
        cambioDifficolta += 100;
        this.combo += 1;

        if (this.combo % 5 == 0) {
            // ogni 5 cibi presi fa una combo super e prende punti aggiuntivi
            this.app.fire('Punteggiobis:anima');
            this.punti += 500;
            cambioDifficolta += 500;
        }
        if (cambioDifficolta >= 1000) {
            this.app.fire("Punteggio:UpTheMode");
        }
        // console.log("Ora hai: " + this.punti + " punti, e una combo di: " + this.combo);
    } else {
        //cibo non beccato, non aumentare punteggio e azzera la combo
        this.combo = 0;
    }
    this.aggiornaGrafica();
};
Punteggiobis.prototype.aggiornaGrafica = function () {
    // Controlla e aggiorna il testo dei Punti
    if (this.testoPunteggio && this.testoPunteggio.element) {
        this.testoPunteggio.element.text = "Punti: " + this.punti;
    }

    // Controlla e aggiorna il testo della Combo
    if (this.testoCombo && this.testoCombo.element) {
        // Se la combo è 0, viene nascosta la scritta
        if (this.combo > 0) {
            this.testoCombo.element.text = "Combo: x" + this.combo;
        } else {
            this.testoCombo.element.text = "";
        }

    }
    if (this.punti % 1000 == 0 && this.punti > 0) {
        // fire per la ui dinamica dei punti
        this.app.fire('Punteggiobis:animapunti');
    }
};
Punteggiobis.prototype.update = function (dt) {

};