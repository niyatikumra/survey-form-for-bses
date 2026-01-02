import { useNavigate } from "react-router-dom";
import { useMemo } from "react";
import ProgressCard from "../components/ProgressCard";
import "./SurveyPage4.css";

const TOTAL_QUESTIONS = 4;

export default function SurveyPage4() {
  const attemptedQuestions = 4;
  const percentage = 100;

  return (
    <div className="survey-page-4">
      <div className="survey-container">
        <div className="survey-content">

          {/* LEFT CARD */}
          <div className="survey-form-card thankyou-card">
            <h2 className="thankyou-text">Thank you</h2>
          </div>

          {/* RIGHT CARD */}
          <div className="progress-card-wrapper">
            
            <ProgressCard
              totalQuestions={TOTAL_QUESTIONS}
              attemptedQuestions={attemptedQuestions}
              percentage={percentage}
            
            />
            <div className="final-message">
              😊 You are Very Satisfied.
            </div>

            
          </div>

        </div>
      </div>
    </div>
  );
}
