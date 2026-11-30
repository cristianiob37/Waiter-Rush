var Wheel = pc.createScript('wheel');

Wheel.attributes.add('side', { type : 'boolean', default : true });
Wheel.attributes.add('front', { type : 'boolean', default : false });
Wheel.attributes.add('maxTurn', { type : 'number', default : 30 });
Wheel.attributes.add('frameSpeed', { type : 'number', default : 30 });
Wheel.prototype.initialize = function() {
    this.currentVelocity = 0.0;

    this.currentTurnRotation = 0.0;
    this.nextTurnRotation = 0.0;

    this.currentStep = 0;

    this.entity.on('Vehicle:Velocity', this.setVelocity, this);
    this.entity.on('Vehicle:Turn', this.setTurn, this);
};

Wheel.prototype.setVelocity = function(number) {
    this.currentVelocity = number;
};

Wheel.prototype.setTurn = function(number) {
    this.nextTurnRotation = number;
};

Wheel.prototype.update = function(dt) {
    if(this.side){
        this.currentStep+=dt * this.currentVelocity * this.frameSpeed;
    }else{
        this.currentStep-=dt * this.currentVelocity * this.frameSpeed;
    }

    if(this.front){
        this.currentTurnRotation = pc.math.lerpAngle(
            this.currentTurnRotation,
            this.nextTurnRotation,
            0.15
        );
    }

    this.entity.setLocalEulerAngles(
        this.currentStep, this.currentTurnRotation * this.maxTurn, 0.0
    );
};