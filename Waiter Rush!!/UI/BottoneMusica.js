var BottoneMusica = pc.createScript('bottoneMusica');
// attributo per musica di background
BottoneMusica.attributes.add("backgroundMusicaa", {
    type: "entity",
    default: 0,
    title:"background music"
});
// attributo per suoni del cibo caduto
BottoneMusica.attributes.add("ciboSplatB", {type: "entity", title: 'ciboSplatB'});
BottoneMusica.attributes.add("ciboSplatP", {type: "entity", title: 'ciboSplatP'});
BottoneMusica.attributes.add("bicchiereRotto", {type: "entity", title: 'bicchiereRotto'});
// attributo per suono esplosione quando il robot prende la dinamite
BottoneMusica.attributes.add("suonoEsplosione", {
    type: "entity",
    default: 0,
    title: "Suono dell'esplsione quando si collide con il robot"
});
// attributo per suono del cibo raccolto
BottoneMusica.attributes.add("suonoCiboPreso", {
    type: "entity",
    default: 0,
    title: "suono del cibo che viene preso"
});
// attributo per suono di gameover
BottoneMusica.attributes.add("gameoverSound", {
    type: "entity",
    default: 0,
    title:"musica di fine gioco"
});
// attributo per aver preso un ostacolo
BottoneMusica.attributes.add("suonoCaduta", {
    type: "entity",
    default: 0,
    title: "Suono di caduta dopo ostacolo preso"
});
BottoneMusica.prototype.initialize = function() {
    // boolean per verificare lo stato dell'audio
    this.statoAudio = true;
    // clono la posizione per l'effeto di scale con l'hover e metto in ascolto per gli eventi di mouse enter, leave e click
    this.scalaBase = this.entity.getLocalScale().clone();
    this.entity.element.on('mouseenter', this.passaSopra, this);
    this.entity.element.on('mouseleave', this.passaOltre, this);
    this.entity.element.on('click', this.rilasciaTasto, this);
};
BottoneMusica.prototype.passaSopra = function () {
    // scala se il mouse è sopra il bottone
    this.entity.setLocalScale(1.15, 1.15, 1.15)
};
BottoneMusica.prototype.passaOltre = function () {
    // torna alle dimensioni base quando il mouse lascia il bottone
    this.entity.setLocalScale(
        this.scalaBase.x,
        this.scalaBase.y,
        this.scalaBase.z)
};

BottoneMusica.prototype.rilasciaTasto = function() {
    // inverte lo stato dell'audio una volta cliccato il bottone
    this.statoAudio = !this.statoAudio;
    // se stato audio è false, spegne tutti i suoni
    if (!this.statoAudio){
        this.entity.element.textureAsset = "295927254";
        this.backgroundMusicaa.sound.volume = 0;
        this.ciboSplatB.sound.volume = 0;
        this.ciboSplatP.sound.volume = 0;
        this.bicchiereRotto.sound.volume = 0;
        this.suonoEsplosione.sound.volume = 0;
        this.suonoCiboPreso.sound.volume = 0;
        this.gameoverSound.sound.volume = 0;
        this.suonoCaduta.sound.volume = 0;
        this.app.fire("BottoneMusica:Stop");
    }
    // se stato audio è true, riaccende tutti i suoni
     else {
        this.entity.element.textureAsset = "294654135";
        this.backgroundMusicaa.sound.volume = 0.8;
        this.ciboSplatB.sound.volume = 0.67;
        this.ciboSplatP.sound.volume = 0.67;
        this.bicchiereRotto.sound.volume = 0.67;
        this.suonoEsplosione.sound.volume = 0.8;
        this.suonoCiboPreso.sound.volume = 0.67;
        this.gameoverSound.sound.volume = 1;
        this.suonoCaduta.sound.volume = 0.67;

    }
};
// update code called every frame
BottoneMusica.prototype.update = function(dt) {

};