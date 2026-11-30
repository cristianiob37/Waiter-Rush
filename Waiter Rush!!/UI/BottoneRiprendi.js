var BottoneRiprendi = pc.createScript('bottoneRiprendi');
// attributi per tutti i bottoni e le scritte che devono scomparire dopo che il gioco riprende
BottoneRiprendi.attributes.add('bottoneMusica', { type: 'entity', title: 'bottone per musica' });
BottoneRiprendi.attributes.add('scrittaPausa', { type: 'entity', title: 'testo In Pausa' });
BottoneRiprendi.attributes.add('tastoRigioca', { type: 'entity', title: 'bottoneRigioca' });
BottoneRiprendi.attributes.add('testoPronti', { type: 'entity', title: 'testo pronti inizo gioco' });
BottoneRiprendi.attributes.add('testoVia', { type: 'entity', title: 'testo via inzio gioco' });
BottoneRiprendi.prototype.initialize = function() {
    // clono la posizione per l'effeto di scale con l'hover e metto in ascolto per gli eventi di mouse enter e leave
    this.scalaBase = this.entity.getLocalScale().clone();
    this.entity.element.on('mouseenter', this.passaSopra, this);
    this.entity.element.on('mouseleave', this.passaOltre, this);
    this.entity.element.on('click', this.rilasciaTasto, this);
};
BottoneRiprendi.prototype.passaSopra = function () {
    // scala se il mouse è sopra il bottone
    this.entity.setLocalScale(1.15, 1.15, 1.15)
};
BottoneRiprendi.prototype.passaOltre = function () {
    // torna alle dimensioni base quando il mouse lascia il bottone
    this.entity.setLocalScale(
        this.scalaBase.x,
        this.scalaBase.y,
        this.scalaBase.z)
};

BottoneRiprendi.prototype.rilasciaTasto = function(event) {
    // fa ripartire il gioco e nasconde gli altri bottoni attivati da BottonePausa
    this.entity.enabled = false
    this.scrittaPausa.enabled = false;
    this.bottoneMusica.enabled = false;
    this.tastoRigioca.enabled = false;
    this.testoPronti.enabled = true;
    this.testoVia.enabled = true;
    this.app.timeScale = 1;
};
// update code called every frame
BottoneRiprendi.prototype.update = function(dt) {};