import React, { useState } from "react";

interface FeedbackQuestion {
  q: string;
  options: string[];
}

const questions: FeedbackQuestion[] = [
  { q: "How did you know about us?", options: ["Friend", "Social Media", "Advertisement", "Other"] },
  { q: "How was your experience?", options: ["Excellent", "Good", "Average", "Poor"] },
  { q: "Would you visit us again?", options: ["Yes", "Maybe", "No"] },
];

const FeedbackForm: React.FC = () => {
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(""));

  const handleOptionSelect = (option: string) => {
    const updated = [...answers];
    updated[index] = option;
    setAnswers(updated);
  };

  const handleNext = () => {
    if (index < questions.length - 1) {
      setIndex(index + 1);
    } else {
      console.log("Collected Feedback:", answers);
      alert("Thank you for your feedback! ✅ Check console for collected data.");
      setIndex(0);
      setAnswers(Array(questions.length).fill(""));
    }
  };

  return (
    <div
      style={{
        maxWidth: "450px",
        margin: "3rem auto",
        padding: "3rem 2.5rem",
        borderRadius: "25px",
        background: "linear-gradient(145deg, #f5f7ff, #e0ebff)",
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#0d1a36",
        minHeight: "80vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Heading */}
      <h2
        style={{
          textAlign: "center",
          color: "#0056d2",
          fontWeight: 700,
          fontSize: "2rem",
          marginBottom: "2rem",
          letterSpacing: "0.05em",
        }}
      >
        Feedback Form 📝
      </h2>

      {/* Question */}
      <div>
        <p
          style={{
            fontSize: "1.2rem",
            fontWeight: 600,
            marginBottom: "1.2rem",
            color: "#0d1a36",
          }}
        >
          {questions[index].q}
        </p>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          {questions[index].options.map((option) => (
            <button
              key={option}
              onClick={() => handleOptionSelect(option)}
              style={{
                padding: "12px 20px",
                borderRadius: "12px",
                border: answers[index] === option ? "2px solid #0056d2" : "1px solid #ccc",
                background: answers[index] === option ? "#d7e3fc" : "#fff",
                cursor: "pointer",
                fontSize: "1rem",
                color: answers[index] === option ? "#003a9b" : "#333",
                textAlign: "left",
                transition: "all 0.2s ease",
                boxShadow: answers[index] === option ? "0 4px 12px rgba(0, 86, 210, 0.3)" : "0 2px 6px rgba(0,0,0,0.05)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#f0f7ff";
                e.currentTarget.style.borderColor = "#4a90e2";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = answers[index] === option ? "#d7e3fc" : "#fff";
                e.currentTarget.style.borderColor = answers[index] === option ? "#0056d2" : "#ccc";
              }}
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      {/* Next / Submit */}
      <button
        onClick={handleNext}
        disabled={!answers[index]}
        style={{
          marginTop: "2.5rem",
          padding: "15px",
          width: "100%",
          borderRadius: "15px",
          border: "none",
          background: answers[index] ? "linear-gradient(90deg, #0056d2, #3a82ff)" : "#a9c5ff",
          color: "#fff",
          fontSize: "1.15rem",
          fontWeight: 600,
          cursor: answers[index] ? "pointer" : "not-allowed",
          boxShadow: answers[index] ? "0 6px 18px rgba(0, 86, 210, 0.4)" : "none",
          transition: "all 0.3s ease",
        }}
      >
        {index < questions.length - 1 ? "Next" : "Submit"}
      </button>
    </div>
  );
};

export default FeedbackForm;
