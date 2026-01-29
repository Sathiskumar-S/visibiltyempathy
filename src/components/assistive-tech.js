AFRAME.registerComponent('white-cane', {
    schema: {
        length: { default: 1.5 }
    },

    init: function () {
        // Stick geometry
        const el = this.el;
        const geometry = new THREE.CylinderGeometry(0.01, 0.01, this.data.length);
        const material = new THREE.MeshBasicMaterial({ color: 'white' });
        const mesh = new THREE.Mesh(geometry, material);
        mesh.rotation.x = Math.PI / 2;
        mesh.position.z = -this.data.length / 2;
        el.setObject3D('mesh', mesh);

        // Raycaster for physics/collision
        el.setAttribute('raycaster', {
            objects: '.collidable',
            far: this.data.length,
            direction: { x: 0, y: 0, z: -1 },
            showLine: false
        });

        this.onIntersection = this.onIntersection.bind(this);
        el.addEventListener('raycaster-intersection', this.onIntersection);

        // Listen for trigger events from controls
        el.sceneEl.addEventListener('trigger-cane', () => {
            this.tap();
        });
    },

    onIntersection: function (evt) {
        const detail = evt.detail.els[0];
        if (detail) {
            // Haptic feedback if available
            const session = this.el.sceneEl.xr.getSession();
            if (session && session.inputSources && session.inputSources.length > 0) {
                // Placeholder: find correct input source and pulse
                // session.inputSources[0].gamepad.hapticActuators[0].pulse(1.0, 100);
            }
            console.log('Cane touch:', detail.id);
        }
    },

    tap: function () {
        // Trigger echolocation pulse
        this.el.emit('echolocation-ping', { position: this.el.object3D.position });
        // Play sound
        const audio = new Audio('data:audio/wav;base64,UklGRjIAAABXQVZFZm10IBIAAAABAAEAQB8AAEAfAAABAAgAAABmYWN0BAAAAAAAAABkYXRhAAAAAA==');
        // audio.play().catch(e => {}); 
        console.log('Cane tap');
    }
});

AFRAME.registerComponent('echolocation', {
    init: function () {
        this.el.sceneEl.addEventListener('echolocation-ping', (evt) => {
            this.createRipple(evt.detail.position);
        });
    },

    createRipple: function (pos) {
        const ripple = document.createElement('a-ring');
        ripple.setAttribute('position', pos);
        ripple.setAttribute('rotation', '-90 0 0');
        ripple.setAttribute('radius-inner', '0.1');
        ripple.setAttribute('radius-outer', '0.15');
        ripple.setAttribute('color', 'cyan');
        ripple.setAttribute('opacity', '0.8');
        ripple.setAttribute('animation', {
            property: 'radius-inner', to: '5', dur: 2000, easing: 'easeOutQuad'
        });
        ripple.setAttribute('animation__outer', {
            property: 'radius-outer', to: '5.1', dur: 2000, easing: 'easeOutQuad'
        });
        ripple.setAttribute('animation__fade', {
            property: 'opacity', to: '0', dur: 2000, easing: 'easeOutQuad'
        });

        this.el.sceneEl.appendChild(ripple);
        setTimeout(() => {
            if (ripple.parentNode) ripple.parentNode.removeChild(ripple);
        }, 2000);
    }
});
