import 'aframe';
import './style.css';

// Import all components
import './components/vision-simulator.js';
import './components/accessibility-controls.js';
import './components/assistive-tech.js';
import './components/scene-loader.js';
import './systems/audio-manager.js';
import { UIManager } from './systems/ui-manager.js';

console.log('WebXR Empathy Experience Initialized');

// Initialize UI (Consent Flow)
window.addEventListener('pure-ui-ready', () => {
    // Custom event if needed, or just run:
    new UIManager();
});

// Since we don't have a specific event, just init:
new UIManager();

// Inject Scene into app
document.querySelector('#app').innerHTML = `
  <a-scene embedded renderer="antialias: true; colorManagement: true;" empathy-audio>
    <a-entity scene-loader="src: /scenes/city-crosswalk.json"></a-entity>
    
    <!-- Player Rig -->
    <a-entity id="rig" position="0 0 0">
      <a-camera position="0 1.6 0" look-controls wasd-controls vision-simulator="tunnel: false; blur: 0" accessibility-controls>
        <a-cursor color="yellow"></a-cursor>
      </a-camera>
      
      <!-- Hand Controllers -->
      <a-entity id="leftHand" laser-controls="hand: left" raycaster="objects: .collidable"></a-entity>
      <a-entity id="rightHand" laser-controls="hand: right" raycaster="objects: .collidable" white-cane></a-entity>
    </a-entity>
    
    <!-- Systems -->
    <a-entity echolocation></a-entity>
  </a-scene>
`;
