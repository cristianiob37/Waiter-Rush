var BackgroundMusic = pc.createScript('backgroundMusic');
// attributo per musica di background
BackgroundMusic.attributes.add("backgroundMusicaa", {
    type: "entity",
    default: 0,
    title:"background music"
});
// attributo per suono da avviare al gameover
BackgroundMusic.attributes.add("gameoverSound", {
    type: "entity",
    default: 0,
    title:"musica di fine gioco"
});
stop = false;
BackgroundMusic.prototype.initialize = function() {
    // abiita l'audio di background e ascolta l'evento di fine gioco
    this.backgroundMusicaa.enabled = true;
    // ascolta l'evento da Vitebis e quindi si attiva quando this.vite=0  e lancia la funzione this.fineGame
    this.app.on("Vitebis:SuonoGameOver", this.fineGame, this);
    // ascolta evento da HardMode e ogni 1000 punti lancia la funzione this.velMusic
    this.app.on("HardMode:velMusic", this.velMusic, this);
    this.app.on("BottoneMusica:Stop"), this.stopMusic(stop), this;
};

BackgroundMusic.prototype.fineGame = function() {
    // chiudi musica background e attiva musica del gameover
     this.backgroundMusicaa.sound.stop();
     this.gameoverSound.enabled = true;
}
BackgroundMusic.prototype.stopMusic = function(stop) {
    stoppa = !stop
}
BackgroundMusic.prototype.velMusic = function(stoppa) {
    if (stoppa){
    // aumenta pregressivamente il pitch (la velocità) e il volume della musica di background
    this.backgroundMusicaa.sound.pitch = this.backgroundMusicaa.sound.pitch + 0.05
    this.backgroundMusicaa.sound.volume = this.backgroundMusicaa.sound.volume + 0.02
    };
}

// update code called every frame
BackgroundMusic.prototype.update = function(dt) {

};