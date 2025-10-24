import * as blazeface from "@tensorflow-models/blazeface";
import "@tensorflow/tfjs";
import React, { useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";

interface FaceDetectorProps {
  onFaceDetected: (detected: boolean) => void;
}

const FaceDetector: React.FC<FaceDetectorProps> = ({ onFaceDetected }) => {
  const webcamRef = useRef<Webcam | null>(null);
  const modelRef = useRef<blazeface.BlazeFaceModel | null>(null);
  const detectionInterval = useRef<number | null>(null);

  const [faceDetected, setFaceDetected] = useState(false);

  useEffect(() => {
    const loadModel = async () => {
      try {
        modelRef.current = await blazeface.load();
        console.log("✅ BlazeFace model loaded");
        startDetection();
      } catch (err) {
        console.error("Failed to load BlazeFace model:", err);
      }
    };
    loadModel();

    return () => stopDetection();
  }, []);

  const startDetection = () => {
    detectionInterval.current = window.setInterval(async () => {
      const video = webcamRef.current?.video;
      if (modelRef.current && video && video.readyState === 4) {
        const predictions = await modelRef.current.estimateFaces(video, false);
        const detected = predictions.length > 0;
        setFaceDetected(detected);
        onFaceDetected(detected);
      }
    }, 500);
  };

  const stopDetection = () => {
    if (detectionInterval.current) {
      clearInterval(detectionInterval.current);
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        background: "#f7f8fc",
        borderRadius: "20px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
        width: "100vw",
        margin: "2rem auto",
        transition: "all 0.3s ease-in-out",
      }}
    >
      {/* Hidden webcam */}
      <Webcam
        ref={webcamRef}
        mirrored
        style={{
          width: 0,
          height: 0,
          opacity: 0,
          position: "absolute",
        }}
        videoConstraints={{
          facingMode: "user",
        }}
      />

      {/* Status Indicator */}
      <div
        style={{
          background: faceDetected ? "#4ade80" : "#f87171",
          color: "#fff",
          padding: "0.5rem 1rem",
          borderRadius: 12,
          fontSize: 16,
          fontWeight: 600,
          boxShadow: "0 2px 10px rgba(0,0,0,0.2)",
          transition: "all 0.3s ease",
        }}
      >
        {faceDetected ? "Face Detected" : "No Face"}
      </div>
    </div>
  );
};

export default FaceDetector;
