// utilizzo la libreria tween per rendere dinamica la ui
var UI = pc.createScript('uI');
// dichiaro le variabili per il cambio colore delle scritte UI di punteggio e combo
var color = new pc.Color(0, 0, 0);
var colorP = new pc.Color(0, 0, 0);
var colorBonus = new pc.Color(1, 0.55, 0, 1)
var colorPunti = new pc.Color(0, 0.6, 1, 1)
// attributi per specificare cosa deve comparire nella UI al lancio del gioco
UI.attributes.add('uiCombo', { type: 'entity', title: 'text element per la combo' });
UI.attributes.add('uiPunti', { type: 'entity', title: 'text element per il punteggio' });
UI.attributes.add('bottoneRigioca', { type: 'entity', title: 'bottone per rigiocare' });
UI.attributes.add('testoPronti', { type: 'entity', title: 'testo pronti prima del via' });
UI.attributes.add('testoVia', { type: 'entity', title: 'testo per il via' });
UI.attributes.add('bottonePausa', { type: 'entity', title: 'tastoPausa' });
UI.attributes.add('robot', { type: 'entity', title: 'robot' });


UI.prototype.initialize = function () {
    // ascolta gli eventi per attivare le funzioni degli effetti su combo di 5, punteggio ogni 1000 punti e per attivare il tasto per rigiocare
    this.app.on('Punteggiobis:anima', this.bonusCombo, this);
    this.app.on('Punteggiobis:animapunti', this.puntiEffetto, this);
    this.app.on("Vitebis:rigioca", this.tastoRigioca, this);
    // ascolta gli eventi per attivare le funzioni per gli effetti visivi quando il cibo viene preso
    this.app.on("Punteggiobis:vfxCiboPreso", this.vfxCiboPreso, this);
    this.app.on("Punteggiobis:vfxDinamitePresa", this.vfxDinamitePresa, this);

    
    // uso tween per generare la transizione da sinistra al centro della scritta pronti
    this.testoPronti.setLocalPosition(-1000, 0, 0);
    this.testoPronti.enabled = true;
    this.testoPronti
        .tween(this.testoPronti.getLocalPosition())
        .to(new pc.Vec3(0, 0, 0), 0.8, pc.QuarticOut)
        .start()
        // ascolta l'evento per capire quando la transizione verso il centro è terminata
        .on('complete', () => {
            this.app.once('update', () => {
                // metto un timeout per lasciare ferma la scritta pronti al centro per un secondo
                setTimeout(() => {
                    // terminato il secondo, avvio la transizione verso destra dal centro
                    this.testoPronti
                        .tween(this.testoPronti.getLocalPosition())
                        .to(new pc.Vec3(1000, 0, 0), 0.8, pc.QuarticIn)
                        .start()
                        .on('complete', () => {
                            this.testoPronti.enabled = false;
                            });
                }, 1000);

            });

        });
    // inserisco l'intera transizione dentro ad un timeout per far comparire la scritta via solo dopo che la transizione della scritta pronti è terminata
    setTimeout(() => {
        this.testoVia.setLocalPosition(-1000, 0, 0);
        // una volta spostata la scritta, la abilito per mostrarla a schermo
        this.testoVia.enabled = true;
        // uso tween per generare la transizione da sinistra al centro della scritta via
        this.testoVia
            .tween(this.testoVia.getLocalPosition())
            .to(new pc.Vec3(0, 0, 0), 0.8, pc.QuarticOut)
            .start()
            // ascolta l'evento per capire quando la transizione verso il centro è terminata
            .on('complete', () => {
                this.app.once('update', () => {
                    // metto un timeout per lasciare ferma la scritta via al centro per un secondo
                    setTimeout(() => {
                        // terminato il secondo, avvio la transizione verso destra dal centro
                        this.testoVia
                            .tween(this.testoVia.getLocalPosition())
                            .to(new pc.Vec3(1000, 0, 0), 0.8, pc.QuarticIn)
                            .start()
                            .on('complete', () => {
                            this.testoVia.enabled = false;
                            });
                    }, 1000);

                });

            });
    
    },2500);   
};  


// uso tween per cambiare scala e colore della scritta delle combo dopo aver preso 5 cibi di fila
UI.prototype.bonusCombo = function () {
    var startColor = this.uiCombo.element.color.clone();
    this.uiCombo
        .tween(this.uiCombo.getLocalScale())
        .to(new pc.Vec3(1.15, 1.15, 1.15), 0.15, pc.SineOut)
        .repeat(2)
        .yoyo(true)
        .start();

    this.uiCombo
        .tween(color)
        .to(colorBonus, 0.5, pc.SineOut)
        .repeat(3)
        .yoyo(true)
        .onUpdate( () => {
            this.uiCombo.element.color = color;
        })
        // inserisco questa condizione per riportare la scritta al colore base
        .onComplete(() => {
            this.uiCombo.element.color = startColor;
        })
        .start();
};
// uso tween per cambiare scala e colore della scritta del punteggio dopo ogni 1000 punti presi
UI.prototype.puntiEffetto = function () {
    var startColorPunti = this.uiPunti.element.color.clone();
    this.uiPunti
        .tween(this.uiPunti.getLocalScale())
        .to(new pc.Vec3(1.15, 1.15, 1.15), 0.15, pc.SineOut)
        .repeat(2)
        .yoyo(true)
        .start();

    this.uiPunti
        .tween(colorP)
        .to(colorPunti, 0.5, pc.SineOut)
        .repeat(3)
        .yoyo(true)
        .onUpdate( () => {
            this.uiPunti.element.color = colorP;
        })
        // inserisco questa condizione per riportare la scritta al colore base
        .onComplete(() => {
            this.uiPunti.element.color = startColorPunti;
        })
        .start();
};
//  uso tween per cambiare scala del robot quando entra in collsione con il cibo
UI.prototype.vfxCiboPreso = function (){
    this.robot
        .tween(this.robot.getLocalScale())
        .to(new pc.Vec3(1.15, 1.15, 1.15), 0.15, pc.SineOut)
        .repeat(2)
        .yoyo(true)
        .start();
        
}
//  uso tween per cambiare scala del robot quando entra in collsione con la dinamite
UI.prototype.vfxDinamitePresa = function(){
    this.robot
        .tween(this.robot.getLocalScale())
        .to(new pc.Vec3(0.75, 0.75, 0.75), 0.15, pc.SineOut)
        .repeat(2)
        .yoyo(true)
        .start();
}
// abilita il tasto rigioca quando il gioco termina e this.vite=0 e disabilita il bottone di pausa per evitare bug
UI.prototype.tastoRigioca = function () {
    this.bottoneRigioca.enabled = true;
    this.app.fire("UI:cliccaRigioca");
    this.bottonePausa.enabled = false
};
// update code called every frame
UI.prototype.update = function (dt) {

};