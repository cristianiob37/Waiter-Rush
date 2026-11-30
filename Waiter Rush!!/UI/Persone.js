var Persone = pc.createScript('persone');
Persone.attributes.add("listaPersone", {
    type: 'asset',
    assetType: 'template',
    array: true,
    title: 'Lista delle persone'
});

Persone.prototype.initialize = function() {
    this.generati = [];
    this.personaggiGenerati = [];
    // crea un ciclo for che fa ripetere le funzioni al suo interno per un numero di volte pari a metà della lunghezza dell'array
    for (var i = 0; i < (this.listaPersone.length / 2); i++) {
        var randomPersone =  Math.floor(Math.random() * this.listaPersone.length);
        var diverso = false;
        var k = 0;
        // prende randomicamente il template di un personaggio, lo clona e lo abilita e poi lo inserisce nella root come child
        while(diverso == false && k < this.generati.length) {
            if(!(randomPersone == this.generati[k])) {
                if((this.generati[k + 1] == null)) {
                    diverso = true;
                }
                k += 1;
            } else {
                randomPersone =  Math.floor(Math.random() * this.listaPersone.length);
                k = 0;
            }
        }
        this.generati[i] = randomPersone;
        // console.log(randomPersone);
        var abilitaPersona = this.listaPersone[randomPersone];
        var clone = abilitaPersona.resource.instantiate();
        this.entity.addChild(clone);
        this.personaggiGenerati[i] = clone;
    }
    this.app.on("HardMode:addPersona",this.addPersona, this);
};

Persone.prototype.addPersona = function (){
    if (this.generati.length < this.listaPersone.length) {
        var randomPersone =  Math.floor(Math.random() * this.listaPersone.length);
        var diverso = false;
        var k = 0;
        // prende randomicamente il template di un personaggio, lo clona e lo abilita e poi lo inserisce nella root come child
        while(diverso == false && k < this.generati.length) {
            if(!(randomPersone == this.generati[k])) {
                if((this.generati[k + 1] == null)) {
                    diverso = true;
                }
                k += 1;
            } else {
                randomPersone =  Math.floor(Math.random() * this.listaPersone.length);
                k = 0;
            }
        }
        this.generati[this.generati.length] = randomPersone;
        // console.log(randomPersone);
        var abilitaPersona = this.listaPersone[randomPersone];
        var clone = abilitaPersona.resource.instantiate();
        this.entity.addChild(clone);
        this.personaggiGenerati[i] = clone;
    }
    if(this.personaggiGenerati.length < 2) {
        for(var i=0;i<this.personaggiGenerati.length;i++) {
            this.personaggiGenerati[i].anim.speed += 0.1;
        }
    }
};