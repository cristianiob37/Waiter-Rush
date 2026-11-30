var VehicleCopy = pc.createScript('vehicleCopy');

VehicleCopy.attributes.add('speed', { type : 'number', default : 10 });
VehicleCopy.attributes.add('accelerazione', { type : 'number', default : 20 }); // aggiuno io
VehicleCopy.attributes.add('turnSpeed', { type : 'number', default : 0.1 });
VehicleCopy.attributes.add('minTurnVelocity', { type : 'number', default : 0.5 });
VehicleCopy.attributes.add('maxTurnVelocity', { type : 'number', default : 1.0 });
VehicleCopy.attributes.add('baseEntity', { type : 'entity' });
VehicleCopy.attributes.add('chaseEntity', { type : 'entity' });
VehicleCopy.attributes.add('wheels', { type : 'entity', array : true });

VehicleCopy.prototype.initialize = function() {
    this.currentTurnSpeed = 0;
};

VehicleCopy.prototype.update = function(dt) {
    // Usiamo .clone() per sicurezza, così forwardVector resta puro (lunghezza 1)
    var forwardVector = this.baseEntity.forward.clone();
    var velocity = this.entity.rigidbody.linearVelocity.length();
    // var turnVelocity = Math.min(velocity, this.maxTurnVelocity); questo blocca la rotazione quando il robot non è in movimento
    var turnVelocity = this.maxTurnVelocity;

    var moveDirection = 0; // 1 per avanti, -1 per dietro, 0 se fermo o entrambi premuti
    var isLeftRight = 0;
    var currentTurnDirection = 0;

    // --- LOGICA MOVIMENTO (W/S e FRECCE) ---
    if (this.app.keyboard.isPressed(pc.KEY_W) || this.app.keyboard.isPressed(pc.KEY_UP)) {
        moveDirection += 1;
    }
    if (this.app.keyboard.isPressed(pc.KEY_S) || this.app.keyboard.isPressed(pc.KEY_DOWN)) {
        moveDirection -= 1;
    }

    // Applichiamo la forza solo se c'è una direzione netta (W e S insieme faranno 0)
    if (moveDirection !== 0) {
        // Scaliamo il clone, non l'originale
        /*if (this.app.keyboard.isPressed(pc.KEY_SHIFT)) {
            var force = forwardVector.scale(moveDirection * this.speed * this.accelerazione);
        } else {
            var force = forwardVector.scale(moveDirection * this.speed);
        }*/
        var force = forwardVector.scale(moveDirection * this.speed);
        this.entity.rigidbody.applyForce(force);
    }

    // --- LOGICA ROTAZIONE (A/D e FRECCE) ---
    if (this.app.keyboard.isPressed(pc.KEY_A) || this.app.keyboard.isPressed(pc.KEY_LEFT)) {
        currentTurnDirection = this.turnSpeed * turnVelocity;
        isLeftRight = 1;
    }
    if (this.app.keyboard.isPressed(pc.KEY_D) || this.app.keyboard.isPressed(pc.KEY_RIGHT)) {
        currentTurnDirection = -this.turnSpeed * turnVelocity;
        isLeftRight = -1;
    }

    // Interpolazione rotazione
    this.currentTurnSpeed = pc.math.lerp(
        this.currentTurnSpeed,
        currentTurnDirection,
        0.1
    );

    this.baseEntity.rotateLocal(0, this.currentTurnSpeed, 0);

    // Effetto inclinazione chaseEntity
    /*if (this.chaseEntity) {
        this.chaseEntity.setLocalEulerAngles(0, 0, this.currentTurnSpeed * 5.0);
    }*/

    // Update wheels
    this.wheels.forEach(function(entity) {
        entity.fire('Vehicle:Velocity', velocity);
        entity.fire('Vehicle:Turn', isLeftRight);
    });
};