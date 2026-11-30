var TriggerCibo = pc.createScript('triggerCibo');

// initialize code called once per entity
TriggerCibo.prototype.initialize = function() {
    this.entity.collision.on('collisionstart', this.collisione, this);
};

TriggerCibo.prototype.collisione = function (result) {
    console.log(result.other.name);
    if(result.other.name ==='Robot') {
        //trigger con robot
        console.log(true);
        this.entity.destroy();
    } else {
        //trigger con pavimentow
        console.log(false);
    }
    
};


// update code called every frame
TriggerCibo.prototype.update = function(dt) {

};