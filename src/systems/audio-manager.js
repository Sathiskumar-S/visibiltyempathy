AFRAME.registerSystem('empathy-audio', {
    schema: {
        hearingLoss: { default: false },
        cutoff: { default: 500 } // Hz
    },

    init: function () {
        this.context = THREE.AudioContext.getContext();
        this.filter = this.context.createBiquadFilter();
        this.filter.type = 'lowpass';
        this.filter.frequency.value = 20000; // Default: no filtering

        // Connect filter to destination
        // Note: A-Frame's listener is usually attached to camera. 
        // We need to inject this filter into the global chain if possible, 
        // or apply it to specific sounds.
        // For global effect, we might need to intercept the listener's input.
        // A simpler way for this prototype is to expose a method that components use to connect their audio.

        // However, THREE.AudioListener has a .setFilter() method? No.
        // simpler: The listener has `getInput()`?

        // Let's just provide a helper to apply filter to all sounds or just the listener's master gain if accessible.
        // THREE.AudioListener has context. We can try to connect its input to our filter, then filter to destination.
        // BUT A-Frame manages the listener.

        // Alternative: Just simple volume ducking or use the filter on individual sounds.
    },

    update: function () {
        if (this.data.hearingLoss) {
            this.filter.frequency.exponentialRampToValueAtTime(this.data.cutoff, this.context.currentTime + 0.5);
        } else {
            this.filter.frequency.exponentialRampToValueAtTime(20000, this.context.currentTime + 0.5);
        }
    }
});
