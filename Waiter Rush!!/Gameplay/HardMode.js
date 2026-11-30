var HardMode = pc.createScript('hardMode');

// initialize code called once per entity
HardMode.prototype.initialize = function () {
    this.debuff = 0;
    this.app.on("Punteggio:UpTheMode", this.aumentaDifficolta, this);

    this.app.on("Vehicle:passaggioRobot", (robotDaPassare) => {
        this.robot = robotDaPassare;
    }, this);

    this.app.on("FoodGenerator:nuovoCibo", (ciboNuovo) => {
            if (ciboNuovo && ciboNuovo.rigidbody) {
                if (ciboNuovo.rigidbody.linearDamping > 0) {
                    ciboNuovo.rigidbody.linearDamping -= this.debuff;
                    ciboNuovo.rigidbody.linearVelocity.y += this.debuff * 2;
                    // console.log(ciboNuovo.rigidbody.linearVelocity.y);
                    ciboNuovo.rigidbody.syncEntityToBody();
                    this.app.fire("HardMode:debuff", this.debuff);
                }
            } else {
                console.log("Impossibile modificare il cibo: non è ancora stato registrato o è null.");
            }
    }, this);
};

HardMode.prototype.aumentaDifficolta = function () {
    this.app.fire("HardMode:addPersona");
    this.app.fire("HardMode:velMusic");
    this.debuff += 0.05;

    // diminuiamo il linear damping del cibo e del robot per farli cadere più velocemente
    // Controlliamo se 'this.robot' esiste PRIMA di toccare il rigidbody
    if (this.robot && this.robot.rigidbody) {
        if (this.robot.rigidbody.linearDamping > 0) {
            this.robot.rigidbody.linearDamping -= 0.05;
            console.log("sto diminuendo il linear damping del robot: " + this.robot.rigidbody.linearDamping);
        }
    } else {
        console.log("Impossibile modificare il robot: non è ancora stato registrato o è null.");
    }
};