var BottonePausa = pc.createScript('bottonePausa');
// attributi per tutti i bottoni e le scritte che devono comparire quando si mette pausa
BottonePausa.attributes.add('bottoneRiprendi', { type: 'entity', title: 'bottone per riprendere' });
BottonePausa.attributes.add('bottoneMusica', { type: 'entity', title: 'bottone per musica' });
BottonePausa.attributes.add('scrittaPausa', { type: 'entity', title: 'testo In Pausa' });
BottonePausa.attributes.add('bottoneRigioca', { type: 'entity', title: 'bottone rigioca' });
BottonePausa.attributes.add('testoPronti', { type: 'entity', title: 'testo pronti inizo gioco' });
BottonePausa.attributes.add('testoVia', { type: 'entity', title: 'testo via inzio gioco' });
BottonePausa.prototype.initialize = function() {
    // clono la posizione per l'effeto di scale con l'hover e metto in ascolto per gli eventi di mouse enter, leave e click
    this.scalaBase = this.entity.getLocalScale().clone();
    this.entity.element.on('mouseenter', this.passaSopra, this);
    this.entity.element.on('mouseleave', this.passaOltre, this);
    this.entity.element.on('click', this.rilasciaTasto, this);
    
};
BottonePausa.prototype.passaSopra = function () {
    // scala se il mouse è sopra il bottone
    this.entity.setLocalScale(1.15, 1.15, 1.15)
};
BottonePausa.prototype.passaOltre = function () {
    // torna alle dimensioni base quando il mouse lascia il bottone
    this.entity.setLocalScale(
        this.scalaBase.x,
        this.scalaBase.y,
        this.scalaBase.z)
};

BottonePausa.prototype.rilasciaTasto = function() {
    // dopo il click, ferma il gioco, attiva i bottoni e le scritte e invia un evento a bottoneReload per abilitare il tasto rigioca
    this.app.timeScale = 0;
    this.scrittaPausa.enabled = true;
    this.bottoneRiprendi.enabled = true;
    this.bottoneMusica.enabled = true;
    this.bottoneRigioca.enabled = true;
    this.testoPronti.enabled = false;
    this.testoVia.enabled = false;
    this.app.fire("BottonePausa:cliccaRigioca", this.avviaRicarica, this);
};
// update code called every frame
BottonePausa.prototype.update = function(dt) {

};