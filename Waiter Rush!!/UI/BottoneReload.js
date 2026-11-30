var BottoneReload = pc.createScript('bottoneReload');

BottoneReload.prototype.initialize = function() {
    // ascolta l'evento che abilita il bottone a fine game o quando il gioco viene messo in pausa
    this.app.on("UI:cliccaRigioca", this.avviaRicarica, this);
    this.app.on("BottonePausa:cliccaRigioca", this.avviaRicarica, this);
    // clono la posizione per l'effeto di scale con l'hover e metto in ascolto per gli eventi di mouse enter e leave
    this.scalaBase = this.entity.getLocalScale().clone();
    this.entity.element.on('mouseenter', this.passaSopra, this);
    this.entity.element.on('mouseleave', this.passaOltre, this);
};
BottoneReload.prototype.passaSopra = function () {
    // scala se il mouse è sopra il bottone
    this.entity.setLocalScale(1.15, 1.15, 1.15)
};
BottoneReload.prototype.passaOltre = function () {
    // torna alle dimensioni base quando il mouse lascia il bottone
    this.entity.setLocalScale(
        this.scalaBase.x,
        this.scalaBase.y,
        this.scalaBase.z)
};
BottoneReload.prototype.avviaRicarica = function () {
    // ascolta l'evento di clic con il mouse
    this.entity.element.on('click', this.rilasciaTasto, this);
};
BottoneReload.prototype.rilasciaTasto = function() {
    // refresha la pagina per far rigiorare l'utente
    window.location.reload();
};
// update code called every frame
BottoneReload.prototype.update = function(dt) {

};
