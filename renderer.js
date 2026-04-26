const videoElement = document.getElementById('webcam');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');
const gestureText = document.getElementById('gesture');
const toggleBtn = document.getElementById('toggleBtn');
const statusHUD = document.getElementById('statusHUD');
const statusTxt = document.getElementById('statusTxt');

let isTracking = true;
let lastVolume = -1;

function onResults(results) {
  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);
  
  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    if (statusHUD) statusHUD.classList.add('active');
    if (statusTxt) statusTxt.innerText = 'HAND TRACKED';

    const landmarks = results.multiHandLandmarks[0];
    
    // Draw landmarks with Matrix Elite style
    drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {color: '#003B00', lineWidth: 4});
    drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, {color: '#00FF41', lineWidth: 1.5});
    drawLandmarks(canvasCtx, landmarks, {color: '#FFFFFF', lineWidth: 2, radius: 4});

    // Volume Control Logic (Thumb tip to Index tip distance)
    const thumbTip = landmarks[4];
    const indexTip = landmarks[8];
    const distance = Math.hypot(indexTip.x - thumbTip.x, indexTip.y - thumbTip.y);

    // Map distance (0.05 to 0.25) to Volume (0 to 100)
    let volume = Math.round((distance - 0.05) / (0.25 - 0.05) * 100);
    volume = Math.max(0, Math.min(100, volume));

    // Update UI
    gestureText.innerText = `${volume}%`;
    const distanceFill = document.getElementById('distanceFill');
    if (distanceFill) distanceFill.style.width = `${volume}%`;

    // Send to main process if changed
    if (volume !== lastVolume) {
      window.electronAPI.setVolume(volume);
      lastVolume = volume;
    }

  } else {
    if (statusHUD) statusHUD.classList.remove('active');
    if (statusTxt) statusTxt.innerText = 'SCANNING';
    gestureText.innerText = 'IDLE';
    const distanceFill = document.getElementById('distanceFill');
    if (distanceFill) distanceFill.style.width = '0%';
  }
  canvasCtx.restore();
}

const hands = new Hands({
  locateFile: (file) => {
    return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
  }
});

hands.setOptions({
  maxNumHands: 1,
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.7
});

hands.onResults(onResults);

const camera = new Camera(videoElement, {
  onFrame: async () => {
    await hands.send({image: videoElement});
  },
  width: 640,
  height: 480
});

camera.start().then(() => {
    if (statusTxt) statusTxt.innerText = 'SCANNING';
});

function resizeCanvas() {
    canvasElement.width = videoElement.clientWidth;
    canvasElement.height = videoElement.clientHeight;
}

window.addEventListener('resize', resizeCanvas);
videoElement.addEventListener('loadedmetadata', resizeCanvas);

toggleBtn.addEventListener('click', () => {
  isTracking = !isTracking;
  toggleBtn.innerText = isTracking ? 'Terminate' : 'Initialize';
});