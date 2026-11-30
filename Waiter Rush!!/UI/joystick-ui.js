var JoystickUi = pc.createScript('joystickUi');

JoystickUi.prototype.initialize = function() {
    var script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/nipplejs/0.10.1/nipplejs.min.js';
    document.head.appendChild(script);

    // crea lo stile CSS per posizionare il joystick che controlla sia movimento che rotazione del robot
    var style = document.createElement('style');
    style.innerHTML = 
    `
        /* Desktop */
    #joystick {
        position: absolute;
        bottom: 25px;
        left: 45%;
        width: 150px;
        height: 150px;
        z-index: 9999;
        touch-action: none;
        -webkit-user-select: none;
        user-select: none;
    }

    /* Mobile */
    @media (max-width: 768px) {
        #joystick {
            bottom: 25vw;
            left: 38vw;
            width: 25vw;
            height: 25vw;
            min-width: 90px;
            min-height: 90px;
            max-width: 150px;
            max-height: 150px;
        }
    }
    `;
    document.head.appendChild(style);

    // Crea il contenitore HTML per tutti e due i joystick
    this.container = document.createElement('div');
    this.container.id = 'joystick';
    document.body.appendChild(this.container);
    
    // Inizializza l'oggetto globale dei dati
    this.app.joystick = { x: 0, y: 0, active: false };

    // Attiva il joystick appena la libreria è caricata
    script.onload = this.initJoystick.bind(this);

    // Rimuovi il joystick se si cambia scena o si distrugge l'entità
    this.on('destroy', function() {
        if (this.container) this.container.remove();
    }, this);
};

JoystickUi.prototype.initJoystick = function() {
    //creazione dei due joystick e invio eventi con le posizioni in tempo reale
    // joystick movimento
    var manager = nipplejs.create({
        zone: document.getElementById('joystick'),
        mode: 'static',
        position: { left: '50%', top: '50%' },
        color: 'white',
        size: window.innerWidth <= 768 ? 90 : 100,
        threshold: 0.1
    });

    manager.on('move', function (evt, data) {
        if (data.vector) {
            // data.vector restituisce valori compresi tra -1 e 1
            this.app.joystick.x = data.vector.x;
            this.app.joystick.y = data.vector.y;
            this.app.joystick.active = true;
        }
    }.bind(this));

    manager.on('end', function () {
        // Resetta tutto quando l'utente rilascia lo schermo
        this.app.joystick.x = 0;
        this.app.joystick.y = 0;
        this.app.joystick.active = false;
    }.bind(this));
};