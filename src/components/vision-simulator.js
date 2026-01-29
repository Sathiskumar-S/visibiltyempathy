import fragmentShader from '../shaders/vision-impairment.frag?raw';
import vertexShader from '../shaders/vision-impairment.vert?raw';

AFRAME.registerComponent('vision-simulator', {
    schema: {
        blur: { type: 'number', default: 0.0 },
        darkness: { type: 'number', default: 0.0 },
        tunnel: { type: 'boolean', default: false },
        tunnelRadius: { type: 'number', default: 0.4 }
    },

    init: function () {
        this.createEffectMesh();
    },

    createEffectMesh: function () {
        const material = new THREE.ShaderMaterial({
            uniforms: {
                tDiffuse: { value: null }, // If we were doing real post-processing, otherwise we fake it with transparency or layout
                blurAmount: { value: this.data.blur },
                darknessModule: { value: this.data.darkness },
                isTunnel: { value: this.data.tunnel },
                tunnelRadius: { value: this.data.tunnelRadius }
            },
            vertexShader: vertexShader,
            fragmentShader: fragmentShader,
            transparent: true,
            depthTest: false,
            depthWrite: false
        });

        // Create a squad to cover the view
        // Positioned slightly in front of the camera (0.1m)
        const geometry = new THREE.PlaneGeometry(0.2, 0.2);
        this.mesh = new THREE.Mesh(geometry, material);
        this.mesh.position.z = -0.1;

        // Attach to camera
        this.el.sceneEl.camera.add(this.mesh);

        // Note: For true "blur" of the world, we'd need a render target. 
        // For this prototype, we might settle for a specialized overlay or simplified blur 
        // if full post-processing is too heavy for mobile VR. 
        // The shader assumes tDiffuse from a texture, but here we are just an overlay.
        // To make it work as an overlay, we might remove tDiffuse usage or capture the scene.
        // For simplicity in this step, we will use it as an overlay that darkens/masks (Tunnel/Darkness).
        // Blur is harder without RenderTargets. We will focus on Tunnel/Darkness for the overlay method.
    },

    update: function () {
        if (!this.mesh) return;
        const uniforms = this.mesh.material.uniforms;
        uniforms.blurAmount.value = this.data.blur;
        uniforms.darknessModule.value = this.data.darkness;
        uniforms.isTunnel.value = this.data.tunnel;
        uniforms.tunnelRadius.value = this.data.tunnelRadius;
    }
});
