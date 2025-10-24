import React, { useState } from "react";
import FaceDetector from "./components/FaceDetector";
import Quiz from "./components/Quiz";
import WelcomeAnimation from "./components/WelcomeAnimation";

const App: React.FC = () => {
  const [faceDetected, setFaceDetected] = useState<boolean>(false);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "2.5rem 1.5rem",
        width:"100vw",
        margin: "3rem auto",
        borderRadius: "18px",
        background: "linear-gradient(135deg, #f9faff 0%, #e3f2fd 100%)",
        boxShadow: "0 16px 40px rgba(0, 119, 255, 0.18)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#0a1f44",
        // minHeight: "85vh",
        userSelect: "none",
        transition: "background-color 0.3s ease",
        height:"100vh",
        overflow:"hidden"
      }}
    >
      {/* Persistent Camera */}
      <div
        style={{
          width: "100vw",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0 5px 12px rgba(0, 86, 210, 0.3)",
          marginBottom: "2.5rem",
          backgroundColor: "#000",
          aspectRatio: "16 / 9",
          opacity:0
        }}
      >
        <FaceDetector onFaceDetected={setFaceDetected} />
      </div>

      {/* Conditional UI */}
      <div
        style={{
          width: "100%",
          padding: "1.5rem",
          borderRadius: "15px",
          backgroundColor: "#ffffffdd",
          boxShadow: faceDetected 
            ? "0 0 15px 5px rgba(0, 119, 255, 0.35)"
            : "0 0 12px 4px rgba(160, 160, 160, 0.4)",
          transition: "box-shadow 0.4s ease",
          position:"absolute",
          zIndex:1000
        }}
      >
        {faceDetected ? <Quiz /> : <WelcomeAnimation />}
      </div>
    </div>
  );
};

export default App;
