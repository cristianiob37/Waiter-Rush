var Camera = pc.createScript('camera');

Camera.attributes.add('vehicleEntity', { type : 'entity' });
Camera.prototype.initialize = function() {

};

Camera.prototype.update = function(dt) {
    var position = this.vehicleEntity.getPosition();

    this.entity.lookAt(position);
};