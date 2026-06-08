# 🤟 SignSpeak AI

### Real-Time Sign Language Recognition with OLED Display and Audio Output

SignSpeak AI is an AI-powered sign language recognition system that translates hand gestures into text, displays the detected character on an OLED screen using ESP32, and announces the detected character through a Bluetooth speaker.

The system uses a deep learning model trained on sign language gestures and provides an intuitive communication interface for individuals with speech and hearing impairments.

---

## Features

- Real-time sign language recognition
- Deep Learning based gesture classification
- Live webcam integration
- OLED display output using ESP32
- Audio output through Bluetooth speaker
- User-friendly web interface
- Offline prediction capability
- Recognition of alphabets (A-Z) and digits (0-9)
- Cross-device accessibility through Wi-Fi

---

## System Architecture

```text
User Hand Gesture
        │
        ▼
 Webcam Capture (React Frontend)
        │
        ▼
 Flask Backend (Python)
        │
        ▼
 Deep Learning Model
        │
 ┌──────┴─────────┐
 ▼                ▼
OLED Display    Audio Output
 (ESP32)      (Bluetooth Speaker)
```

---

##  Technology Stack

### Frontend
- React.js
- JavaScript
- HTML5
- CSS / Tailwind CSS

### Backend
- Flask
- OpenCV
- NumPy
- Requests

### Machine Learning
- TensorFlow
- Keras
- MobileNetV2

### Hardware
- ESP32
- OLED Display (128x64)
- Bluetooth Speaker

---

## Project Structure

```text
sign_lang/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── App.js
│   ├── package.json
│   └── package-lock.json
│
├── backend/
│   ├── app.py
│   ├── utils.py
│   ├── model/
│   │   └── sign_model.h5
│   └── requirements.txt
│
└── README.md
```

---

##  Problem Statement

Communication between speech-impaired individuals and the general public remains challenging because most people are not familiar with sign language.

This project aims to bridge that communication gap by automatically recognizing sign language gestures and converting them into visual and audio outputs in real time.

---

##  Solution

SignSpeak AI captures hand gestures using a webcam, processes the image through a trained deep learning model, predicts the corresponding sign, and then:

- Displays the result on the web application.
- Sends the result to an ESP32-connected OLED display.
- Announces the detected character through a Bluetooth speaker.

This creates a complete end-to-end communication system.

---

##  Dataset

The model is trained on a custom dataset containing:

### Classes

```text
A-Z (26 Alphabets)
0-9 (10 Digits)
```

### Total Classes

```text
36 Classes
```

### Image Size

```text
128 × 128 pixels
```

---

##  Model Architecture

The recognition system uses Transfer Learning with MobileNetV2.

### Architecture

```text
Input Layer (128x128x3)
        ↓
Rescaling Layer
        ↓
MobileNetV2 Backbone
        ↓
Global Average Pooling
        ↓
Dense Layer (256)
        ↓
Batch Normalization
        ↓
ReLU Activation
        ↓
Dropout
        ↓
Dense Layer (128)
        ↓
ReLU Activation
        ↓
Dropout
        ↓
Dense Layer (36 Classes)
        ↓
Softmax Output
```

---

##  Installation Guide

### 1. Clone Repository

```bash
git clone https://github.com/your-username/signspeak-ai.git
cd signspeak-ai
```

---

### 2. Backend Setup

```bash
cd backend

pip install -r requirements.txt

python app.py
```

Backend runs on:

```text
http://localhost:5000
```

---

### 3. Frontend Setup

```bash
cd frontend

npm install

npm start
```

Frontend runs on:

```text
http://localhost:3000
```

---

##  ESP32 OLED Setup

### Hardware Connections

| OLED Pin | ESP32 Pin |
|-----------|-----------|
| VCC | 3V3 |
| GND | GND |
| SDA | GPIO 21 |
| SCL | GPIO 22 |

The ESP32 receives prediction results from the Flask backend via HTTP requests and displays them on the OLED screen.

---

##  Audio Output

The detected character is converted into speech using Text-to-Speech (TTS).

Supported outputs include:

```text
A
B
C
...
Z

0
1
2
...
9
```

The audio is played through a Bluetooth speaker connected to the system.

---

##  Running on Mobile Devices

To access the application from a phone:

Run Flask using:

```python
app.run(host="0.0.0.0", port=5000)
```

Find your laptop IP address:

```bash
ipconfig
```

Then open:

```text
http://<your-ip-address>:3000
```

Example:

```text
http://192.168.1.25:3000
```

Make sure both devices are connected to the same Wi-Fi network.

---

##  Workflow

1. User opens the web application.
2. Webcam captures the hand gesture.
3. Image is sent to the Flask backend.
4. Deep learning model predicts the sign.
5. Prediction is displayed on the website.
6. Prediction is sent to ESP32.
7. OLED displays the detected character.
8. Bluetooth speaker announces the detected character.

---

##  Future Enhancements

- Continuous real-time gesture recognition
- Automatic word formation
- Sentence generation
- Multi-language support
- Mobile application deployment
- Edge AI deployment on embedded devices
- Speech-to-sign reverse translation
- Cloud-based analytics dashboard

---

##  Academic Relevance

This project combines concepts from:

- Machine Learning
- Deep Learning
- Computer Vision
- Internet of Things (IoT)
- Human Computer Interaction
- Embedded Systems

---

##  Support

If you found this project useful, please consider giving it a ⭐ on GitHub.

Your support helps improve and maintain the project.
