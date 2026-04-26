# 🔊 AURA Sound Controller

[![Theme](https://img.shields.io/badge/Theme-Matrix%20Elite-00FF41?style=for-the-badge)](https://github.com/)
[![Protocol](https://img.shields.io/badge/Protocol-Acoustic%20Pinch-blue?style=for-the-badge)](https://github.com/)

AURA Sound is a high-performance, gesture-driven system volume controller. Part of the AURA suite, it allows you to control your system audio with intuitive hand spans using Computer Vision.

---

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| **📏 Variable Control** | Map finger distance directly to volume levels (0-100%). |
| **🟢 Live HUD** | Real-time volume meter integrated into the "Matrix Elite" interface. |
| **⚡ Instant Response** | Uses native macOS `osascript` for zero-lag audio adjustments. |
| **🕶️ Immersive Design** | Same elite unified viewport as the AURA Virtual Mouse. |

---

## 🎮 Gesture Protocol

The sound engine measures the **Euclidean distance** between your thumb and index finger.

- **Increase Volume**: Increase the distance between your thumb and index finger (Open Hand).
- **Decrease Volume**: Decrease the distance between your thumb and index finger (Pinch).
- **Mute**: Pinch fingers completely together.
- **Max Volume**: Fully extend hand width.

---

## 🛠️ Installation & Setup

### 1. Requirements
- **Node.js** (v16+)
- **macOS** (Optimized for Apple native audio control)
- **Webcam**

### 2. Quick Start
```bash
# Enter the sound controller directory
cd Sound_Controll

# Install dependencies (if not already done)
npm install

# Launch the interface
npm start
```

---

## 📂 Project Structure

```text
Sound_Controll/
├── main.js          # Audio Engine (osascript integration)
├── renderer.js      # Distance Mapping & Gesture Logic
├── index.html       # AURA Sound Interface (Volume HUD)
├── preload.js       # Audio API Bridge
└── package.json     # Configuration
```

---

## 🔧 Troubleshooting

- **Audio not changing?** Ensure your app has permission to run system commands. This app is optimized for macOS.
- **Tracking Jitter?** Keep your hand steady and ensure good lighting for the most precise volume increments.

---

<p align="center">
  <b>The future of audio control is in your hands.</b><br>
  <i>Built with ❤️ by AURA Labs</i>
</p>
