from flask import Flask, request, jsonify
from flask_cors import CORS
import numpy as np
import cv2
from utils import predict_sign
import requests
import os
import threading

app = Flask(__name__)
CORS(app)

# 🔊 SPEECH FUNCTION (FIXED FOR MULTIPLE CALLS)
def speak(text):
    try:
        # 🔥 Kill previous PowerShell speech (prevents stuck issue)
        os.system("taskkill /f /im powershell.exe >nul 2>&1")

        # 🔥 Start fresh speech
        os.system(
            f'powershell -Command "Add-Type -AssemblyName System.Speech; '
            f'$speak = New-Object System.Speech.Synthesis.SpeechSynthesizer; '
            f'$speak.Speak(\'{text}\')"'
        )
    except Exception as e:
        print("Speech Error:", e)

# 🔥 Run speech in background (non-blocking)
def speak_async(text):
    threading.Thread(target=speak, args=(text,), daemon=True).start()

@app.route("/")
def home():
    return "Backend running"

@app.route("/predict", methods=["POST"])
def predict():
    try:
        file = request.files["image"]

        file_bytes = np.frombuffer(file.read(), np.uint8)
        img = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)

        label, confidence = predict_sign(img)

        print("Prediction:", label, confidence)

        # 🔊 SPEAK EVERY CLICK (threshold = 0.1)
        if confidence > 0.1:
            speak_async(label)

        # 📺 SEND TO ESP32 OLED
        try:
            requests.post(
                "http://10.203.172.102/display",
                data=label,
                timeout=1
            )
        except:
            print("ESP32 not reachable")

        return jsonify({
            "prediction": label,
            "confidence": confidence
        })

    except Exception as e:
        print("Error:", e)
        return jsonify({"prediction": "Error"}), 500

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)