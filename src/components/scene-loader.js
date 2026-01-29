AFRAME.registerComponent('scene-loader', {
    schema: {
        src: { type: 'string' }
    },

    update: function () {
        if (!this.data.src) return;

        fetch(this.data.src)
            .then(response => response.json())
            .then(data => this.buildScene(data))
            .catch(err => console.error('Error loading scene:', err));
    },

    buildScene: function (data) {
        const el = this.el;

        // Clear existing children (optional, or just append)
        el.innerHTML = '';

        // Create Environment (Sky, Floor)
        if (data.environment) {
            // Simple default environment
            const sky = document.createElement('a-sky');
            sky.setAttribute('color', data.environment.skyColor || '#87CEEB');
            el.appendChild(sky);

            const floor = document.createElement('a-plane');
            floor.setAttribute('rotation', '-90 0 0');
            floor.setAttribute('width', '100');
            floor.setAttribute('height', '100');
            floor.setAttribute('color', data.environment.floorColor || '#7BC8A4');
            el.appendChild(floor);
        }

        // Create Objects
        data.objects.forEach(objData => {
            const entity = document.createElement('a-entity');

            // Basic transforms
            if (objData.position) entity.setAttribute('position', objData.position);
            if (objData.rotation) entity.setAttribute('rotation', objData.rotation);
            if (objData.scale) entity.setAttribute('scale', objData.scale);

            // Geometry/Material
            if (objData.geometry) entity.setAttribute('geometry', objData.geometry);
            if (objData.material) entity.setAttribute('material', objData.material);

            // Custom Components
            if (objData.components) {
                Object.keys(objData.components).forEach(comp => {
                    entity.setAttribute(comp, objData.components[comp]);
                });
            }

            // Semantic ID for accessibility
            if (objData.id) entity.setAttribute('id', objData.id);

            // Add class for raycasting if interactive
            if (objData.interactive) {
                entity.classList.add('collidable');
            }

            el.appendChild(entity);
        });

        // Setup Lighting
        const light = document.createElement('a-entity');
        light.setAttribute('light', { type: 'ambient', color: '#BBB' });
        el.appendChild(light);

        const dirLight = document.createElement('a-entity');
        dirLight.setAttribute('light', { type: 'directional', intensity: 0.6 });
        dirLight.setAttribute('position', '-0.5 1 1');
        el.appendChild(dirLight);

        console.log(`Scene ${data.id} loaded.`);
    }
});
