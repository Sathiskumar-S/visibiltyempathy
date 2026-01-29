# Test Plan: WebXR Empathy Experience

## 1. Accessibility Verification
### 1.1 Screen Reader Compatibility (2D Fallback)
- [ ] navigate Consent Modal using Tab key.
- [ ] Verify aria-labels on buttons.
- [ ] Ensure "Debrief" content is readable.

### 1.2 Input Methods
- **Voice:** Test commands "Scan", "What is this" (via Log output).
- **Keyboard:** Test Spacebar (Cane Tap), Enter (Scan).
- **Controller:** Test VR trigger for Cane interaction.

## 2. Usability Scenarios
### 2.1 Scenario: City Crosswalk
- [ ] Load `city-crosswalk.json`.
- [ ] Verify Audio: Traffic noise should be spatial.
- [ ] Verify Impairment: Toggle "Tunnel Vision" -> Screen should darken at edges.
- [ ] Verify Cane: Walk towards "traffic light" -> Haptic/Audio tap feedback.

### 2.2 Scenario: Supermarket
- [ ] Load `supermarket.json`.
- [ ] Verify Interaction: Raycast/Gaze at "cereal-box".

## 3. Performance
- [ ] VR Frame Rate: Maintain >60fps on Quest 2 equivalent.
- [ ] Mobile AR: Verify pass-through fallback (if enabled) or fallback to 2D gyro.

## 4. Safety Checks
- [ ] "Consent" modal MUST appear before any VR entry.
- [ ] "Debrief" modal MUST offer "Restart" or exit.
