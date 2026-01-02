import "./EmojiSlider.css";

function EmojiSlider({
  questionNumber,
  questionText,
  value,
  onChange,
}) {
  const emojis = ["😡", "😟", "😐", "🙂", "😄"];
  const labels = ["Very Bad", "Bad", "Neutral", "Good", "Very Good"];

  return (
    <div className="emoji-slider-wrapper">
      {/* QUESTION TEXT */}
      <div className="question-text">
        <span className="question-number">
          Q{questionNumber}
        </span>
        {questionText}
      </div>

      {/* EMOJI + SLIDER BOX */}
      <div className="rating-box">
        {/* EMOJIS */}
        <div className="emoji-row">
          {emojis.map((emoji, index) => (
            <span
              key={index}
              className={`emoji ${
                value === index + 1 ? "active" : ""
              }`}
              title={labels[index]}
              onClick={() => onChange(index + 1)}
            >
              {emoji}
            </span>
          ))}
        </div>

        {/* SLIDER */}
        <div className="slider-row">
          <input
            type="range"
            min="1"
            max="5"
            step="1"
            value={value}
            onChange={(e) =>
              onChange(Number(e.target.value))
            }
          />
        </div>
      </div>
      <div className="question-divider"></div>

    </div>
  );
}

export default EmojiSlider;