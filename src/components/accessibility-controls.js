AFRAME.registerComponent('accessibility-controls', {
    schema: {
        enabled: { default: true }
    },

    init: function () {
        this.onKeyDown = this.onKeyDown.bind(this);
        this.setupVoiceRecognition();

        window.addEventListener('keydown', this.onKeyDown);
    },

    setupVoiceRecognition: function () {
        if (!('webkitSpeechRecognition' in window)) {
            console.warn('Web Speech API not supported.');
            return;
        }

        this.recognition = new webkitSpeechRecognition();
        this.recognition.continuous = true;
        this.recognition.interimResults = false;
        this.recognition.lang = 'en-US';

        this.recognition.onresult = (event) => {
            const last = event.results.length - 1;
            const command = event.results[last][0].transcript.trim().toLowerCase();
            console.log('Voice Command:', command);
            this.handleCommand(command);
        };

        this.recognition.start();
    },

    handleCommand: function (command) {
        if (command.includes('scan') || command.includes('what is this')) {
            this.el.emit('trigger-scan');
        }
        if (command.includes('cane') || command.includes('tap')) {
            this.el.emit('trigger-cane');
        }
    },

    onKeyDown: function (evt) {
        switch (evt.key) {
            case ' ':
                this.el.emit('trigger-cane');
                break;
            case 'Enter':
                this.el.emit('trigger-scan');
                break;
        }
    },

    remove: function () {
        window.removeEventListener('keydown', this.onKeyDown);
        if (this.recognition) {
            this.recognition.stop();
        }
    }
});
