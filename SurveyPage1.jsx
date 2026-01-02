import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import EmojiSlider from "../components/EmojiSlider";
import ProgressCard from "../components/ProgressCard";
import "./SurveyPage1.css";

/* ================= QUESTIONS ================= */
const questions = [
  {
    id: 1,
    text: "Ease of submitting application (online or at the Digi Seva Kendra).",
  },
  {
    id: 2,
    text: "How clear was the information given about the documents you need to submit?",
  },
  // future
  // { id: 3, text: "..." },
  // { id: 4, text: "..." },
];

/* 🔥 TOTAL QUESTIONS (FINAL COUNT – backend aligned) */
const TOTAL_QUESTIONS = 4;

export default function SurveyPage1() {
  const navigate = useNavigate();

  /* ================= STATE ================= */
  const [answers, setAnswers] = useState({
    1: 0,
    2: 0,
    // 3: 0,
    // 4: 0,
  });

  /* ================= HANDLER ================= */
  const handleAnswerChange = (questionId, value) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  /* ================= PROGRESS LOGIC ================= */
  const { attemptedQuestions, percentage } = useMemo(() => {
    const attempted = Object.values(answers).filter(v => v > 0).length;

    const percent =
      TOTAL_QUESTIONS === 0
        ? 0
        : Math.round((attempted / TOTAL_QUESTIONS) * 100);

    return {
      attemptedQuestions: attempted,
      percentage: percent,
    };
  }, [answers]);

  /* ================= NEXT ================= */
  const handleNext = () => {
  // Step 1 answers save
  localStorage.setItem(
    "surveyPage1Answers",
    JSON.stringify(answers)
  );

  // Step 2 page 2 pe le jao
  navigate("/survey-page-2");
};

  /* ================= UI ================= */
  return (
    <div className="survey-page-1">
      <div className="survey-container">
        <div className="survey-content">
          {/* LEFT – SURVEY FORM */}
          <div className="survey-form-card">
            {questions.map((q) => (
              <EmojiSlider
                key={q.id}
                questionNumber={q.id}
                questionText={q.text}
                value={answers[q.id]}
                onChange={(value) =>
                  handleAnswerChange(q.id, value)
                }
              />
            ))}

            <button className="next-button" onClick={handleNext}>
              Next
            </button>
          </div>

          {/* RIGHT – PROGRESS */}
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
