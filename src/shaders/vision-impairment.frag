varying vec2 vUv;
uniform float blurAmount;
uniform float darknessModule;
uniform float tunnelRadius;
uniform bool isTunnel;

// Simple pseudo-random noise
float rand(vec2 co){
    return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
}

void main() {
  vec4 color = vec4(0.0, 0.0, 0.0, 0.0);

  // 1. Darkness / Cataract Haze (Overlay with dark color)
  // If darknessModule is 1.0, we want full black.
  // We use alpha to darken the scene behind.
  if (darknessModule > 0.0) {
    color.a = max(color.a, darknessModule);
  }

  // 2. Tunnel Vision
  if (isTunnel) {
    float dist = distance(vUv, vec2(0.5, 0.5));
    float smoothEdge = 0.05;
    // 0 inside tunnel, 1 outside
    float tunnelFactor = smoothstep(tunnelRadius, tunnelRadius + smoothEdge, dist);
    // When outside tunnel (factor 1), alpha becomes 1 (black)
    color.a = max(color.a, tunnelFactor);
  }

  // 3. Blur Approximation (Overlay)
  // Real blur requires render target. As a fallback, we can add some noise/grain
  // or just rely on the darkness/tunnel for now.
  // We can try to simulate "dazzle" or "glare" with additive white if needed, 
  // but for "vision loss" usually black/dark is safer.
  
  // Set final color to black (simulating loss of sight)
  color.rgb = vec3(0.0);
  
  gl_FragColor = color;
}
