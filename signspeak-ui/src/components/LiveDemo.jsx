import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

export default function LiveDemo() {
  const navigate = useNavigate();

  const videoRef = useRef(null);
  const canvasRef = useRef(null);

  const [isCameraStarted, setIsCameraStarted] = useState(false);
  const [prediction, setPrediction] = useState("Click Capture");
  const [capturedImage, setCapturedImage] = useState(null);

  const enableCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });

      setIsCameraStarted(true);

      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      }, 100);

    } catch (err) {
      console.error(err);
      alert("Allow camera access");
    }
  };

  const sendFrame = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    setPrediction("Processing...");

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 128;
    canvas.height = 128;

    const size = Math.min(video.videoWidth, video.videoHeight);
    const sx = (video.videoWidth - size) / 2;
    const sy = (video.videoHeight - size) / 2;

    ctx.drawImage(video, sx, sy, size, size, 0, 0, 128, 128);

    setCapturedImage(canvas.toDataURL("image/jpeg"));

    canvas.toBlob(async (blob) => {
      const formData = new FormData();
      formData.append("image", blob);

      try {
        const res = await fetch("http://127.0.0.1:5000/predict", {
          method: "POST",
          body: formData,
        });

        const data = await res.json();

        setPrediction(
          `${data.prediction} (${(data.confidence * 100).toFixed(1)}%)`
        );

      } catch (err) {
        console.error(err);
        setPrediction("Error");
      }
    }, "image/jpeg");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 flex flex-col items-center justify-center p-6">

      {/* Header */}
      <div className="w-full max-w-6xl flex justify-between items-center mb-6">
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-white shadow rounded-lg hover:bg-gray-100"
        >
          ← Back
        </button>

        <h1 className="text-2xl font-bold text-gray-700">
          Sign Language Detection
        </h1>

        <div></div>
      </div>

      {/* Main Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8">

        {/* Camera Section */}
        <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center">

          {!isCameraStarted ? (
            <button
              onClick={enableCamera}
              className="px-6 py-3 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
            >
              🎥 Enable Camera
            </button>
          ) : (
            <video
              ref={videoRef}
              autoPlay
              className="w-full rounded-xl shadow"
            />
          )}

          <canvas ref={canvasRef} style={{ display: "none" }} />

          <button
            onClick={sendFrame}
            disabled={!isCameraStarted}
            className="mt-6 px-6 py-3 bg-green-500 text-white rounded-xl hover:bg-green-600 transition disabled:bg-gray-400"
          >
            📸 Capture & Predict
          </button>

        </div>

        {/* Output Section */}
        <div className="bg-white p-6 rounded-2xl shadow-lg flex flex-col items-center justify-center">

          <h2 className="text-lg font-semibold text-gray-600 mb-4">
            Prediction
          </h2>

          <div className="text-3xl font-bold text-blue-600 mb-4 text-center">
            {prediction}
          </div>

          {capturedImage && (
            <img
              src={capturedImage}
              alt="Captured"
              className="w-40 rounded-xl border shadow"
            />
          )}

        </div>

      </div>

    </div>
  );
}