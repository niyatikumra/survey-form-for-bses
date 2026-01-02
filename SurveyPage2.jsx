import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import ProgressCard from "../components/ProgressCard";
import "./SurveyPage2.css";

const TOTAL_QUESTIONS = 4;

function SurveyPage2() {
  const navigate = useNavigate();

  // Page 2 answers (Q3, Q4)
  const [answers, setAnswers] = useState({
    3: null,
    4: null,
  });

  // 🔹 Read Page 1 answers safely
  const page1Answers =
    JSON.parse(localStorage.getItem("surveyPage1Answers")) || {};

  // Handle Yes / No
  const handleSelect = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleNext = () => {
    localStorage.setItem(
      "surveyProgress",
      JSON.stringify({
        attemptedQuestions,
        percentage,
      })
    );
    navigate("/survey-page-3");
  };

  // 🔹 REAL progress calculation
  const { attemptedQuestions, percentage } = useMemo(() => {
    const page1Attempted = Object.values(page1Answers).filter(
      (v) => v > 0
    ).length;

    const page2Attempted = Object.values(answers).filter(
      (v) => v !== null
    ).length;

    const totalAttempted = page1Attempted + page2Attempted;

    return {
      attemptedQuestions: totalAttempted,
      percentage: Math.round(
        (totalAttempted / TOTAL_QUESTIONS) * 100
      ),
    };
  }, [answers, page1Answers]);

  return (
    <div className="survey-page-2">
      <div className="survey-container">
        <div className="survey-content">

          {/* LEFT CARD */}
          <div className="survey-form-card">

            {/* Q3 */}
            <div className="yn-question">
              <p className="question-text">
                <span>Q3 -</span> Time-to-time intimation of application status.
              </p>

              <div className="yn-options">
                <button
                  className={`yn-btn ${answers[3] === "Yes" ? "active" : ""}`}
                  onClick={() => handleSelect(3, "Yes")}
                >
                  <span className="yn-icon">✓</span>
                  Yes
                </button>

                <button
                  className={`yn-btn ${answers[3] === "No" ? "active" : ""}`}
                  onClick={() => handleSelect(3, "No")}
                >
                  <span className="yn-icon">✕</span>
                  No
                </button>
              </div>
            </div>

            <hr/>

            {/* Q4 */}
            <div className="yn-question">
              <p className="question-text">
                <span>Q4 -</span> After completion of all commercial/technical
                formalities, was the application processed within 7 working days?
              </p>

              <div className="yn-options">
                <button
                  className={`yn-btn ${answers[4] === "Yes" ? "active" : ""}`}
                  onClick={() => handleSelect(4, "Yes")}
                >
                  <span className="yn-icon">✓</span>
                  Yes
                </button>

                <button
                  className={`yn-btn ${answers[4] === "No" ? "active" : ""}`}
                  onClick={() => handleSelect(4, "No")}
                >
                  <span className="yn-icon">✕</span>
                  No
                </button>
              </div>
            </div>
            <hr/>
            

            {/* ACTION BUTTONS */}
            <div className="form-actions">
              <button
                className="back-btn"
                onClick={() => navigate("/")}
              >
                Back
              </button>

              <button
                className="next-btn"
                onClick={handleNext}
              >
                Next
              </button>
            </div>

          </div>

          {/* RIGHT CARD */}
          <div className="progress-card-wrapper">
            <ProgressCard
              totalQuestions={TOTAL_QUESTIONS}
              attemptedQuestions={attemptedQuestions}
              percentage={percentage}
            />
          </div>

        </div>
      </div>
    </div>
  );
}

export default SurveyPage2;
