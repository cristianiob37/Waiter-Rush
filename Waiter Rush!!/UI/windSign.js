var WindSign = pc.createScript('windSign');

WindSign.attributes.add('maxAngle', { type: 'number', default: 15, title: 'Angolo Max (Gradi)' });
WindSign.attributes.add('windSpeed', { type: 'number', default: 2.0, title: 'Velocità Vento' });
WindSign.attributes.add('turbulence', { type: 'number', default: 0.5, title: 'Turbolenza (0-1)' });

WindSign.prototype.initialize = function() {
    // clono la rotazione iniziale dell'entità
    this.initialRotation = this.entity.getLocalRotation().clone();
    this.time = Math.random() * 100;
};
WindSign.prototype.update = function(dt) {
    // uso tempo e velocità del vento per calcolare lo spostamento
    this.time += dt * this.windSpeed;

    // calcolo del movimento di base usando il seno e il coseno
    var baseWave = Math.sin(this.time);
    var noiseWave = Math.sin(this.time * 2.5) * Math.cos(this.time * 0.6);
    var finalMovement = (baseWave * (1 - this.turbulence)) + (noiseWave * this.turbulence);

    // assegno il movimento principale all'asse Z per l'oscillazione avanti/indietro
     var targetAngleZ = finalMovement * this.maxAngle; 
    // assegno un movimento minore all'asse X per una torsione leggera e realistica
    var targetAngleX = Math.cos(this.time * 0.5) * (this.maxAngle * 0.15); 

    this.entity.setLocalRotation(this.initialRotation);
    
    // applico gli angoli corretti così da farlo ruotare simulando l'effetto del vento
    this.entity.rotateLocal(targetAngleX, 0,targetAngleZ );
};