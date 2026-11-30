var Vehicle = pc.createScript('vehicle');

Vehicle.attributes.add('speed', { type: 'number', default: 10 });
Vehicle.attributes.add('accelerazione', { type: 'number', default: 20 }); // aggiuno io
Vehicle.attributes.add('turnSpeed', { type: 'number', default: 0.1 });
Vehicle.attributes.add('minTurnVelocity', { type: 'number', default: 0.5 });
Vehicle.attributes.add('maxTurnVelocity', { type: 'number', default: 1.0 });
Vehicle.attributes.add('baseEntity', { type: 'entity' });

Vehicle.prototype.initialize = function () {
    // Inizializziamo le variabili per la rotazione
    this.currentTurnSpeed = 0;
    this.nuovaRotazione = 0;
    this.angle = 0;
    // semaforo per evitare che il robot ruoti mentre l'ostacolo lo fa ruotare
    this.semaforoRotazione = false;

    // Inizializziamo l'oggetto globale per evitare errori se il joystick non è ancora pronto
    if (!this.app.joystick) {
        this.app.joystick = { x: 0, y: 0, active: false };
    }
    // passo il robot allo script della HardMode.js
    this.app.fire("Vehicle:passaggioRobot", this.entity);
};

Vehicle.prototype.update = function (dt) {
    if(this.app.timeScale == 1){
        // Usiamo .clone() per sicurezza, così forwardVector resta puro (lunghezza 1)
        var forwardVector = this.baseEntity.forward.clone();
        // vettore verso destra per simulare il movimento nell'altro asse
        var rightVector = this.baseEntity.right.clone();
        var turnVelocity = this.maxTurnVelocity;

        // vettore totale per il movimento poi utilizzato per la somma dei due prima forward e right
        var totalVector = new pc.Vec3(0, 0, 0);
        var moveDirection = 0; // 1 per avanti, -1 per dietro, 0 se fermo o entrambi premuti
        var currentTurnDirection = 0;
        // angolo attuale rispetto all'asse Y
        var actualYAngle = Math.trunc(this.baseEntity.getLocalRotation().getAxisAngle(new pc.Vec3(0, 1, 0)) % 360);

        // WASD E FRECCETTE MOVIMENTO
        if ((this.app.keyboard.isPressed(pc.KEY_W) || this.app.keyboard.isPressed(pc.KEY_UP)) && !this.semaforoRotazione) {
            moveDirection += 1;
        }

        if ((this.app.keyboard.isPressed(pc.KEY_S) || this.app.keyboard.isPressed(pc.KEY_DOWN)) && !this.semaforoRotazione) {
            moveDirection -= 1;
        }
        if ((this.app.keyboard.isPressed(pc.KEY_A) || this.app.keyboard.isPressed(pc.KEY_LEFT)) && !this.semaforoRotazione) {
            currentTurnDirection = this.turnSpeed * turnVelocity;
        }
        if ((this.app.keyboard.isPressed(pc.KEY_D) || this.app.keyboard.isPressed(pc.KEY_RIGHT)) && !this.semaforoRotazione) {
            currentTurnDirection = -this.turnSpeed * turnVelocity;
        }

        // movimento con joystick
        if (this.app.joystick && this.app.joystick.active && !this.semaforoRotazione) {
            // NippleJS dà la Y positiva verso l'alto (avanti)
            forwardVector = new pc.Vec3(0, 0, -1).scale(this.app.joystick.y);
            rightVector = new pc.Vec3(1, 0, 0).scale(this.app.joystick.x);
            totalVector.add2(forwardVector, rightVector);
            // ruotare il robot in base alla direzione del joystick sull'asse Y per simulare la rotazione
            this.nuovaRotazione = Math.trunc(Math.atan2(-this.app.joystick.x, this.app.joystick.y) * pc.math.RAD_TO_DEG);
        }

        // movimento robot
        if (moveDirection !== 0 || (this.app.joystick && this.app.joystick.active) && !this.semaforoRotazione) {
            // Nota: ora moveDirection con il joystick è un decimale (es. 0.5), 
            // quindi la forza applicata sarà proporzionale a quanto spingi il joystick!
            if (this.app.joystick && this.app.joystick.active) {
                // applico una forza proporzionale alla direzione del joystick, così il robot si muove in quella direzione
                this.entity.rigidbody.applyForce(totalVector.scale(this.speed));
            } else {
                // applico una forza proporzionale alla direzione della tastiera, così il robot si muove in quella direzione
                var force = forwardVector.scale(moveDirection * this.speed);
                this.entity.rigidbody.applyForce(force);
            }
        }

        if (this.app.joystick && this.app.joystick.active && !this.semaforoRotazione) {
            // se stiamo usando il joystick, la rotazione è gestita direttamente dalla direzione del joystick


            // console.log("Actual Y Angle:", actualYAngle);
            // console.log("angolo in cui andare:", this.nuovaRotazione);

            // // console.log(actualYAngle == this.nuovaRotazione)
            if (!(actualYAngle == this.nuovaRotazione)) {
                // console.log("angolo lerp attuale:", this.angle);
                this.angle = pc.math.lerpAngle(this.angle, this.nuovaRotazione, 0.4) % 360;
                // ruotare il robot in base alla direzione del joystick
                this.baseEntity.setLocalEulerAngles(0, this.angle, 0);
            }
        } else {
            // Se stiamo usando la tastiera, applichiamo la rotazione come prima
            // rotazione robot
            this.currentTurnSpeed = pc.math.lerp(this.currentTurnSpeed, currentTurnDirection, 0.1);
            // ruoto nell'asse locale Y del robot in base alla velocità di rotazione calcolata da currentTurnDirection
            this.baseEntity.rotateLocal(0, this.currentTurnSpeed, 0);
        }
    }
};