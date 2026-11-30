var CadutaCibo = pc.createScript("cadutaCibo");

CadutaCibo.attributes.add('robot', {
    type: 'entity',
    name: 'Robot'
})

// initialize code called once per entity
CadutaCibo.prototype.initialize = function () {
    //console.log(11)
    this.entity.collision.on("collisionstart", this.collisione, this);
    this.entity.on("ciboCaduto", this.onCadutaEffettuata, this);
};

CadutaCibo.prototype.collisione = function (result) {
    console.log(result.other.name);
    if (result.other.name === "Robot") {
        //trigger con robot
        console.log(true);
        //this.entity.destroy();
        //this.entity.fire("ciboCaduto");
        this.onCadutaEffettuata();
        console.log("tocco");
    } else {
        //trigger con pavimento
        console.log(false);
    }
};

CadutaCibo.prototype.onCadutaEffettuata = function () {
    console.log("entrato nella funzione");
    randomX = Math.random() * 40 - 20;
    randomZ = Math.random() * 40 - 20;
    console.log("NUOVE COORDINATE: ");
    console.log("x: " + randomX);
    console.log("z: " + randomZ);
    // Sposta l'entità in modo casuale
    this.entity.rigidbody.teleport(randomX, 10, randomZ);

};

// update code called every frame
CadutaCibo.prototype.update = function (dt) {

};