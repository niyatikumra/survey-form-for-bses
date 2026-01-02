import './ProgressCard.css';

function ProgressCard({ totalQuestions, attemptedQuestions, percentage }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;

  // Percentage purely based on attempted / total
  const progressPercent =
    totalQuestions === 0 ? 0 : (attemptedQuestions / totalQuestions) * 100;

  const strokeDashoffset =
    circumference - (progressPercent / 100) * circumference;

  return (
    <div className="progress-card">
      {/* Top blue line */}
      

      {/* Header */}
      <div className="progress-header">
        <h3>
          Total Questions - {attemptedQuestions}/{totalQuestions}
        </h3>
      </div>

      {/* Circular Progress */}
      <div className="progress-circle-container">
        <svg width="200" height="200">
          {/* Background Circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#e0e0e0"
            strokeWidth="12"
          />

          {/* Progress Circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#1e5bff"
            strokeWidth="12"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-dashoffset 0.4s ease' }}
          />

          {/* Percentage Text */}
          <text
            x="100"
            y="100"
            textAnchor="middle"
            dy="0.3em"
            fontSize="28"
            fontWeight="600"
            fill="#222"
          >
            {Math.round(progressPercent)}%
          </text>
        </svg>
      </div>

      {/* Footer */}
      <div className="progress-footer">
        <div className="average-text">Average</div>
        <div className="marks-text">Each Question: 30 Marks</div>
      </div>
    </div>
  );
}

export default ProgressCard;
