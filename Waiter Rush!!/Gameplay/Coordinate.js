var Coordinate = pc.createScript('coordinate');

// initialize code called once per entity
Coordinate.prototype.initialize = function () {
};

Coordinate.prototype.creaCoordinate = function () {
        // script per generare le coordinate  da un cerchio con raggio dal centro della sala
        this.origine = [-1.145, 4.678];
        this.raggio = 5.75;
        // random tra il centro e il raggio e poi calcolo del grado per prendere la rotazione rispetto all'origine
        this.randomRotazione = Math.random() * 360;
        this.randomRaggio = Math.random() * this.raggio;

        // console.log(this.randomRotazione);
        // random usando una formula in cui X = (sin rotazione * raggio) + origine del centro della sala rispetto al root
        this.randomCoordinateX = (Math.cos(this.randomRotazione) * this.randomRaggio) + this.origine[0];
        this.randomCoordinateZ = (Math.sin(this.randomRotazione) * this.randomRaggio) + this.origine[1];
        
        // se sopra un certa soglia dello z non si vedrà bene dentro la sala quindi lo escludo
        if(this.randomCoordinateZ >= 10) {
            this.randomCoordinateZ -= 1.5;
        }
        // console.log("coordinate: " + this.randomCoordinateX + " ; " + this.randomCoordinateZ);

        // ritorno un array con le coordinate X e Z
        return [this.randomCoordinateX, this.randomCoordinateZ];
    };

// update code called every frame
Coordinate.prototype.update = function (dt) {

};
