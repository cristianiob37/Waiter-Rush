var Trigger = pc.createScript('Trigger');

Trigger.prototype.initialize = function () {
    // Ascolta l'evento di collisione
    this.entity.collision.on('triggerenter', () => this.triggerEnter, this);
};

Trigger.prototype.triggerEnter = function (result) {

    console.log(result);
    // Controlliamo se l'oggetto che ci ha colpito è l'auto
    // Puoi controllare il nome dell'entità o se ha un tag specifico
    console.log(result.other.name);
    if (result.other.name === 'Vehicle') {

        console.log("Capsula toccata!");

        // Comando per ricaricare la pagina web immediatamente
        // window.location.reload();


    }
};