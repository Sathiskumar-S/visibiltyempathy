export class UIManager {
    constructor() {
        this.createOverlays();
        this.setupListeners();
    }

    createOverlays() {
        const container = document.createElement('div');
        container.id = 'ui-layer';
        container.style.position = 'absolute';
        container.style.top = '0';
        container.style.left = '0';
        container.style.width = '100%';
        container.style.height = '100%';
        container.style.pointerEvents = 'none'; // Let clicks pass through generally
        container.style.zIndex = '100';

        // Consent Modal
        container.innerHTML = `
      <div id="consent-modal" style="pointer-events: auto; background: rgba(0,0,0,0.9); color: white; padding: 20px; max-width: 500px; margin: 100px auto; border-radius: 8px; text-align: center;">
        <h2>WebXR Empathy Experience</h2>
        <p>This experience simulates visual impairments. It may cause disorientation.</p>
        <p><strong>Safety Warning:</strong> Use in a safe, clear space if in VR.</p>
        <button id="start-btn" style="padding: 10px 20px; font-size: 1.2em; cursor: pointer;">I Understand & Start</button>
      </div>

      <div id="debrief-modal" style="display: none; pointer-events: auto; background: rgba(0,0,0,0.9); color: white; padding: 20px; max-width: 500px; margin: 100px auto; border-radius: 8px; text-align: center;">
        <h2>Reflection</h2>
        <p>How did the impairment affect your ability to navigate?</p>
        <button id="restart-btn" style="padding: 10px 20px; font-size: 1.2em; cursor: pointer;">Restart</button>
      </div>
      
      <div id="controls-overlay" style="display: none; position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%); pointer-events: auto; text-align: center; width: 100vw;">
        <div style="margin-bottom: 10px;">
          <select id="scenario-select" style="padding: 8px; font-size: 16px; border-radius: 4px; pointer-events: auto;">
            <option value="/scenes/city-crosswalk.json">Scenario: City Crosswalk</option>
            <option value="/scenes/supermarket.json">Scenario: Supermarket</option>
            <option value="/scenes/classroom.json">Scenario: Classroom</option>
          </select>
        </div>
        <div style="pointer-events: auto;">
          <button id="toggle-vision-btn" style="padding: 8px 16px; margin: 0 5px; cursor: pointer;">Toggle Vision</button>
          <button id="toggle-cane-btn" style="padding: 8px 16px; margin: 0 5px; cursor: pointer;">Use Cane</button>
        </div>
        <div style="margin-top: 5px; color: white; font-size: 14px; text-shadow: 1px 1px 2px black;">
            Voice: "Scan", "Cane" | Keys: Space (Tap), Enter (Scan)
        </div>
      </div>
    `;

        document.body.appendChild(container);
    }

    setupListeners() {
        document.getElementById('start-btn').addEventListener('click', () => {
            document.getElementById('consent-modal').style.display = 'none';
            document.getElementById('controls-overlay').style.display = 'block';

            // Start A-Frame scene (if paused) or Init logic
            const scene = document.querySelector('a-scene');
            if (scene) scene.emit('experience-start');

            // Resume Audio Context if needed
            if (THREE.AudioContext.getContext().state === 'suspended') {
                THREE.AudioContext.getContext().resume();
            }
        });

        document.getElementById('restart-btn').addEventListener('click', () => {
            location.reload();
        });

        // Scenario Switcher
        document.getElementById('scenario-select').addEventListener('change', (e) => {
            const sceneLoader = document.querySelector('[scene-loader]');
            if (sceneLoader) {
                sceneLoader.setAttribute('scene-loader', 'src', e.target.value);
                // Also reset vision or camera position if needed, but scene loader clears content so it should remain clean.
            }
        });

        // 2D Fallback Controls
        document.getElementById('toggle-vision-btn').addEventListener('click', () => {
            const scene = document.querySelector('a-scene');
            const camera = scene.camera.el;
            const current = camera.getAttribute('vision-simulator');
            camera.setAttribute('vision-simulator', 'tunnel', !current.tunnel);
        });

        document.getElementById('toggle-cane-btn').addEventListener('click', () => {
            const scene = document.querySelector('a-scene');
            scene.emit('trigger-cane');
        });
    }

    showDebrief() {
        document.getElementById('debrief-modal').style.display = 'block';
        document.getElementById('controls-overlay').style.display = 'none';
    }
}
