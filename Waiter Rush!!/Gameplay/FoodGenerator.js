var FoodGenerator = pc.createScript('FoodGenerator');

// faccio la stessa cosa con l'altezza da cui il cibo deve cadere
FoodGenerator.attributes.add("altezzaY", {
    type: "number",
    default: 0,
    title: "Altezza da cui il cibo deve cadere"
});

FoodGenerator.attributes.add('robot', {
    type: 'entity'
});
FoodGenerator.attributes.add("fallingObj", {
    type: 'asset',
    assetType: 'template', // specifica che si tratta di un asset di tipo template
    array: true,
    title: 'Lista Cibi/Entità'
});
//suoni 
FoodGenerator.attributes.add("suonoCiboCaduto", {
    type: "entity",
    array: true,
    title: 'Suoni dei cibi che cadono'
});
FoodGenerator.attributes.add("suonoEsplosione", {
    type: "entity",
    default: 0,
    title: "Suono dell'esplsione quando si collide con il robot"
});
FoodGenerator.attributes.add("esplosione", {
    type: "entity",
    default: 0,
    title: "vfx dell'esplosione"
});
FoodGenerator.attributes.add("effettoPreso", {
    type: "entity",
    default: 0,
    title: "vfx del cibo preso"
});
FoodGenerator.attributes.add("ciboFall", {
    type: 'entity',
    array: true,
    title: "vfx del cibo caduto"
});
FoodGenerator.attributes.add("dinamiteFall", {
    type: "entity",
    default: 0,
    title: "vfx dinamite "
});
FoodGenerator.attributes.add("suonoCiboPreso", {
    type: "entity",
    default: 0,
    title: "suono del cibo che viene preso"
});
// inizializzazione del codice
FoodGenerator.prototype.initialize = function () {
    this.velAnim = 2400;
    this.app.on("HardMode:debuff", this.modVel, this);
    // this.app.timeScale = 0;
    this.activeCount = 0; // Contatore entità attualmente in gioco
    this.maxActive = 1; // massime entità che posso esistere allo stesso momento
    for (let i = 0; i < this.maxActive; i++) {
        setTimeout(() => {
            // this.app.timeScale = 1;
            this.spawnFood();
        }, 5000)
    }
};


FoodGenerator.prototype.spawnFood = function () {
    // controllo se ci sono già 2 cibi attivi oppure se li
    if (this.activeCount >= this.maxActive || this.fallingObj.length === 0) {
        return
    }
    //si possono inserire entità dentro il mondo e farle spawnare
    //console.log("genero cibo");
    // Sceglie un template a caso dall'array degli attributi

    var randomIndex = Math.floor(Math.random() * this.fallingObj.length);
    var templateAsset = this.fallingObj[randomIndex];
    //console.log(!templateAsset.resource)
    // Controllo se esiste il template e se la sua risorsa è pronta
    if (!templateAsset || !templateAsset.resource) return;

    // crea un clone dell'entità e la aggiunge al mondo
    var cloneAsset = templateAsset.resource.instantiate();
    cloneAsset.rigidbody.teleport(0, 1000, 0);
    // debugger;
    var coordinateCibo = this.entity.script.coordinate.creaCoordinate();
    //creo coordinate con lo script coordinate
    randomX = coordinateCibo[0];
    randomZ = coordinateCibo[1];
    // randomX = 2.567 + Math.random() * this.massimoX - this.massimoX;
    // randomZ = 4.144 + Math.random() * this.massimoZ - this.massimoZ;
    // console.log("coordinate della nuova entità: ");
    // console.log("x: " + randomX);
    // console.log("z: " + randomZ);

    this.activeCount++;

    this.app.root.addChild(cloneAsset);

    // cambio il linear damping cosi cade più lentamente e da più tempo al giocatore di prenderlo ora a 0.4
    cloneAsset.rigidbody.linearDamping = 0.6;
    this.app.fire("FoodGenerator:nuovoCibo", cloneAsset);

    cloneAsset.rigidbody.teleport(randomX, this.altezzaY, randomZ);

    // console.log("Coordinate generate:", coordinateCibo);
    // console.log("Posizione dopo teleport:", cloneAsset.getPosition());

    // mando evento alla croce della sua altezza cosi sa la distanza
    this.app.fire('Croce:scalamiCroce', cloneAsset, this.altezzaY);
    // manco evento con il clone alla hard mode cosi modifica la difficoltà di caduta
    cloneAsset.collision.once("collisionstart",
        function (result) {
            this.worldPos = result.contacts[0];
            this.collisione(result, cloneAsset);
        }, this);
};
FoodGenerator.prototype.modVel = function (debuff){
    // debuff = debuff * 2;
    this.velAnim = 2400 - 2400 * debuff;
}
FoodGenerator.prototype.collisione = function (result, cloneCaduto) {
    // console.log("COLLISIONE", cloneCaduto.name, "con", result.other.name, "tags:", cloneCaduto.tags.list());
    // Preveniamo collisioni multiple istantanee sullo stesso oggetto
    if (cloneCaduto.isDestroyed) return;
    cloneCaduto.isDestroyed = true;
    // console.log(cloneCaduto.tags.list())
    if (result.other.tags.has("Robot")) {
        // trigger con robot
        switch (cloneCaduto.tags.list()[0]) {
            case "birra":
            case "chips":
            case "burger":
                // dopo aver preso il cibo faccio spawnare un effetto visivo e un suono diverso a seconda del cibo preso
                this.cloneEffettoPreso = this.effettoPreso.clone();
                this.app.root.addChild(this.cloneEffettoPreso);
                this.cloneEffettoPreso.lookAt(25.973, 27.805, 20.844);
                this.cloneEffettoPreso.setLocalPosition(this.worldPos.point);
                this.cloneEffettoPreso.enabled = true;
                setTimeout(() => { this.cloneEffettoPreso.enabled = false; }, 800);
                // console.log("ziopotoccato");
                this.suonoCiboPreso.enabled = true;
                setTimeout(() => {
                    this.suonoCiboPreso.enabled = false;
                }, 2000);

                // console.log(this.suonoCiboPreso.enabled)
                break;
            default: ;

        }
        // console.log("Toccato il Robot!");
        // controllo se ha toccato una dinamite o meno

        if (cloneCaduto.tags.has('Dinamite')) {
            // se hai beccato la dinamite, faccio spawnare un effetto di esplosione e un suono e comunico l'evento per far perdere vite al giocatore
            // console.log("hai beccato la dinamite!!")
            this.cloneEsplosione = this.esplosione.clone();
            this.app.root.addChild(this.cloneEsplosione);
            this.cloneEsplosione.lookAt(25.973, 27.805, 20.844);
            this.cloneEsplosione.setLocalPosition(this.worldPos.point);
            this.cloneEsplosione.enabled = true;
            this.suonoEsplosione.enabled = true;
            setTimeout(() => { this.cloneEsplosione.enabled = false; }, 800);
            setTimeout(() => { this.suonoEsplosione.enabled = false; }, 2200);

            this.app.fire("Vite:dinamite");
            this.app.fire('Punteggi:cambiaPunteggio', false)
        } else {
            this.app.fire('Punteggi:cambiaPunteggio', true);
        }

    } else {
        // trigger con pavimento
        switch (cloneCaduto.tags.list()[0]) {
            // se il cibo tocca per terra faccio spawnare un suono e l'effetto visivo a seconda della mesh
            case "birra": this.suonoCiboCaduto[0].enabled = true;
                setTimeout(() => { this.suonoCiboCaduto[0].enabled = false; }, 1500);
                this.cloneBirraFall = this.ciboFall[0].clone();
                this.app.root.addChild(this.cloneBirraFall);
                this.cloneBirraFall.setLocalPosition(this.worldPos.point);
                this.cloneBirraFall.enabled = true;
                setTimeout(() => {  this.cloneBirraFall.destroy() }, this.velAnim);
                break;
                break;
            case "chips": this.suonoCiboCaduto[1].enabled = true;
                setTimeout(() => { this.suonoCiboCaduto[1].enabled = false; }, 1500);
                this.cloneChipsFall = this.ciboFall[1].clone();
                this.app.root.addChild(this.cloneChipsFall);
                this.cloneChipsFall.setLocalPosition(this.worldPos.point.x, this.worldPos.point.y-0.2, this.worldPos.point.z);
                this.cloneChipsFall.enabled = true;
                setTimeout(() => {  this.cloneChipsFall.destroy() }, this.velAnim);
                break;
                break;
            case "burger": this.suonoCiboCaduto[2].enabled = true;
                setTimeout(() => { this.suonoCiboCaduto[2].enabled = false; }, 1500);
                this.cloneBurgerFall = this.ciboFall[2].clone();
                this.app.root.addChild(this.cloneBurgerFall);
                this.cloneBurgerFall.setLocalPosition(this.worldPos.point.x, this.worldPos.point.y+0.5, this.worldPos.point.z );
                this.cloneBurgerFall.enabled = true;
                setTimeout(() => {  this.cloneBurgerFall.destroy()  }, this.velAnim);
                break;

        }
        // console.log("Toccato il pavimento!");
        if (!(cloneCaduto.tags.has("Dinamite"))) {
            // se non prendi il cibo, mando evento che azzera combo e toglie vite
            this.app.fire('Punteggi:cambiaPunteggio', false);

            this.app.fire("Vite:ciboNonPreso");
        } else {
            // se è una dinamite che cade, faccio spawnare un effetto a terra
            this.cloneDinamiteFall = this.dinamiteFall.clone();
                this.app.root.addChild(this.cloneDinamiteFall);
                this.cloneDinamiteFall.setLocalPosition(this.worldPos.point);
                this.cloneDinamiteFall.enabled = true;
                setTimeout(() => {  this.cloneDinamiteFall.destroy() }, this.velAnim);
        }
    }
    cloneCaduto.rigidbody.linearVelocity = pc.Vec3.ZERO;

    cloneCaduto.rigidbody.enabled = false;

    this.activeCount--;
    setTimeout(() => {
        cloneCaduto.destroy();
        this.spawnFood();
    }, 100)

};


// update code called every frame
FoodGenerator.prototype.update = function (dt) {

};  