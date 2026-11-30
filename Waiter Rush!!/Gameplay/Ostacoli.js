var Ostacoli = pc.createScript('ostacoli');
// prendo i template già fatti del ghiaccio e delle noccioline cosi devo solamente crearle in posizioni casuali
Ostacoli.attributes.add("listaOstacoli", {
    type: 'entity',
    array: true,
    title: 'Lista ostacoli'
});
Ostacoli.attributes.add("suonoCaduta", {
    type: "entity",
    default: 0,
    title: "Suono di caduta dopo ostacolo preso"
});
Ostacoli.attributes.add("presoBagigi", {
    type: "entity",
    default: 0,
    title: "vfx bagigi toccati"
});
Ostacoli.attributes.add("presoGhiaccio", {
    type: "entity",
    default: 0,
    title: "vfx ghiaccio toccato"
});
Ostacoli.prototype.initialize = function () {
    //variabili che servono per far ruotare la baseEntity
    this.spinSpeed = 900;
    this.robotScript = null;
    this.currentTurnSpeed = 0;
    // semaforo per far ruotare la baseEntity
    this.semaforo = false;
    
    // semaforo per far cadere l'ostacolo
    this.semaforoCaduta = false;
    this.time = 0;
    this.startX = []; this.startZ = [];
    // array di posizioni casuali da cui far partire l'ostacolo in caduta
    this.startX = [10, -8, -13.6, 5, 17];
    this.startZ = [-5, 11, 6.8, 18, 5 ];
    this.startY = 2;
    this.randomStart = 0;
    this.defStartX =  0; this.defStartZ =  0;
    // velocità iniziale dell'ostacolo in caduta
    this.vx =  0;
    this.vz =  0;
    this.vy = 9;
    this.cloneOstacoloLancio =  null;
    // this.newOstacoli();
};

Ostacoli.prototype.lancioOstacoli = function(){
    // prendo una posizione casuale fra quelle disponibili e la uso come punto di partenza per l'ostacolo in caduta
    this.randomStart = Math.trunc(Math.random() * this.startX.length);
    this.defStartX = this.startX[this.randomStart];
    this.defStartZ = this.startZ[this.randomStart];

    // console.log("X di partenza caduta: " + this.defStartX)
    // console.log("Z di partenza caduta: " + this.defStartZ)
    this.cloneOstacoloLancio.setLocalPosition(this.defStartX, this.startY, this.defStartZ);
    // calcolo la velocità iniziale dell'ostacolo in caduta in modo che cada nella posizione casuale scelta
    this.vx = (randomX - this.defStartX)/2;
    this.vz = (randomZ - this.defStartZ)/2;
    this.app.root.addChild(this.cloneOstacoloLancio);
    // setto i semafori per far cadere l'ostacolo e farlo interagire con il robot
    this.cloneOstacoloLancio.enabled = true;
    this.semaforoCaduta = true;
};

Ostacoli.prototype.newOstacoli = function () {
    // creo un ostacolo a caso fra i due e poi lo pissiziono in una posizione casuale
    // quando va in contatto oltre al debuff lo cancello e poi ne creo un altro in una posizione casuale
    var coordinateOstacoli = this.entity.script.coordinate.creaCoordinate(); 
    // console.log(this.entity.script.coordinate.creaCoordinate());
    // console.log(coordinateOstacoli);
    randomX = coordinateOstacoli[0];
    randomZ = coordinateOstacoli[1];
    
    // prendo un ostacolo a caso fra quelli disponibili dentro l'array
    var randomIndex = Math.floor(Math.random() * this.listaOstacoli.length);
    var cloneOstacolo = this.listaOstacoli[randomIndex].clone();
    this.cloneOstacoloLancio = this.listaOstacoli[randomIndex].clone();
    this.cloneOstacoloLancio.enabled = true;

    this.app.root.addChild(cloneOstacolo);
    cloneOstacolo.setPosition(randomX, 0.3, randomZ);

    this.lancioOstacoli();

    setTimeout(() => {
        console.log("attivo Ostocalo")
         cloneOstacolo.enabled = true;
         }, 2000);
    // devo passare il nome dell'ostacolo per capire quale debuff applicare
    cloneOstacolo.collision.on("triggerenter", function (result) {
            this.ostacoloCollisione(result, cloneOstacolo);
        }, this
    );
};

Ostacoli.prototype.ostacoloCollisione = function (result, ostacolo) {
    // console.log(result.name);
    // pausa tra la creazione e il trigger perche non si vede l'ostacolo e si attiva subito il trigger
    setTimeout(function () {
        if (result.name === "Robot") {
            // prendo lo script del robot per poterlo far ruotare quando prende la nocciolina
            this.robotScript = result.script.vehicle;
            //trigger con robot
            // console.log("Toccato il ghiaccio");
            // ora faccio correre l'entità di piu usando un push di una forza
            this.suonoCaduta.enabled = true;
            setTimeout(() => { this.suonoCaduta.enabled = false; }, 1000);
            if(ostacolo.tags.has("Ghiaccio")) {
                //trigger con il ghiaccio
                var impulsoDirezionale = result.script.vehicle.baseEntity.forward.clone().scale(1.5 * result.rigidbody.linearVelocity.length());
                this.presoGhiaccio.enabled = true;
                setTimeout(() => {  this.presoGhiaccio.enabled = false; }, 500);
                //moltiplico l'impulso con la velocità lineare cosi se il robot è fermo non si muove e invece se si muove prende l'impulso in modo proporzionale
                result.rigidbody.applyImpulse(impulsoDirezionale);
            } else { 
                // trigger con nocciolina
                this.presoBagigi.enabled = true;
                setTimeout(() => {  this.presoBagigi.enabled = false; }, 1000);
                this.spinTime = 1.0;
                // setto il semaforo per far ruotare la baseEntity
                result.script.vehicle.semaforoRotazione = true;
                this.semaforo = result.script.vehicle.semaforoRotazione;
            }
            // distruggo l'ostacolo e ne creo un altro usando newOsacoli() dopo 5 secondi
            ostacolo.destroy();
            setTimeout(function () {
                console.log("Creo Ostacolo")
                this.newOstacoli();
            }.bind(this), 5000);
        }
    }.bind(this), 100);


};
Ostacoli.prototype.postInitialize = function () {
    setTimeout(() => { this.newOstacoli(); }, 1);
};
Ostacoli.prototype.update = function (dt) {
    // faccio ruotare la baseEntity
    if (this.spinTime > 0 && this.semaforo) {
        this.spinTime -= dt;
        // console.log(dt)
        this.currentTurnSpeed = pc.math.lerp(this.currentTurnSpeed, this.spinSpeed * dt, 0.1);
        this.robotScript.baseEntity.rotateLocal(0, this.currentTurnSpeed, 0);
    } else {
        // se il semaforo è attivo ma il tempo è finito, fermo la rotazione e resetto il semaforo
        if (!(this.robotScript == null)) {
            this.currentTurnSpeed = 0;
            this.robotScript.semaforoRotazione = false;
            this.semaforo = this.robotScript.semaforoRotazione;
        }
    }
    if (this.semaforoCaduta) {
        // console.log("la posizione del bro è:" + this.cloneOstacoloLancio.getPosition().y)
        if (this.cloneOstacoloLancio.getPosition().y > 0.4 && Math.min(this.time, 2) < 2) {
            this.time += dt;
            var t = Math.min(this.time, 2);
            // equazione del moto parabolico per calcolare la posizione dell'ostacolo in caduta
            // console.log(this.startY + this.vy*t-0.5*9.81*t*t)
            var destinazione = new pc.Vec3 (this.defStartX + this.vx*t,this.startY + this.vy*t-0.5*9.81*t*t,this.defStartZ + this.vz*t);
            this.cloneOstacoloLancio.setPosition(destinazione);
        } else {
            // assicura la posizione finale esatta
            this.cloneOstacoloLancio.setPosition(randomX, 0.3, randomZ);
            this.cloneOstacoloLancio.destroy();
            
            this.semaforoCaduta = false;
            this.time = 0;
        }
    }
};