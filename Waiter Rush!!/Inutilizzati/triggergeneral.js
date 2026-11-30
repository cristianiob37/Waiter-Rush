var Triggergeneral = pc.createScript('triggergeneral');

// initialize code called once per entity
Triggergeneral.prototype.initialize = function () {

    this.entity.collision.on('triggerenter', (entity) => {
        console.log(`${entity.name} has entered trigger volume.`);
    });

};

Triggergeneral.prototype.triggerEnter = function (result) {
    debugger;
}

// update code called every frame
Triggergeneral.prototype.update = function (dt) {

};