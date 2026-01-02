import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
import ProgressCard from "../components/ProgressCard";
import "./SurveyPage3.css";

const TOTAL_QUESTIONS = 4;

function SurveyPage3() {
  const navigate = useNavigate();

  // 🔥 Page2 se progress uthao
  const progress = JSON.parse(localStorage.getItem("surveyProgress")) || {
    attemptedQuestions: 0,
    percentage: 0,
  };
  const handleSubmit = () => {
  // yahan future me API call aa sakti hai

  navigate("/survey-page-4");   // 👈 THANK YOU PAGE
};


  return (
    <div className="survey-page-3">
      <div className="survey-container">
        <div className="survey-content">

          {/* LEFT CARD */}
          <div className="survey-form-card">
            <p className="question-text">Any Feedback</p>

            <textarea
              className="feedback-box"
              placeholder="Write your feedback here..."
            />

            <div className="form-actions">
              <button
                className="back-btn"
                onClick={() => navigate("/survey-page-2")}
              >
                Back
              </button>

              <button className="next-btn" onClick={handleSubmit}>
  Submit
</button>

            </div>
          </div>

          {/* RIGHT CARD (SAME AS PAGE 2) */}
          <div className="progress-card-wrapper">
            <ProgressCard
              totalQuestions={TOTAL_QUESTIONS}
              attemptedQuestions={progress.attemptedQuestions}
              percentage={progress.percentage}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default SurveyPage3;
