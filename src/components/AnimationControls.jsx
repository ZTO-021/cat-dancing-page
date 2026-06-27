/**
 * 애니메이션 제어 UI.
 * - 시작/정지 토글 버튼
 * - 재생 속도 슬라이더
 * 키보드 접근성을 고려해 표준 button / input[range] 사용.
 */
function AnimationControls({ isDancing, onToggle, speed, onSpeedChange }) {
  return (
    <div className="controls" role="group" aria-label="애니메이션 제어">
      <button
        type="button"
        className={`controls__btn ${isDancing ? "is-playing" : ""}`}
        onClick={onToggle}
        aria-pressed={isDancing}
      >
        <span className="controls__icon" aria-hidden="true">
          {isDancing ? "❚❚" : "▶"}
        </span>
        {isDancing ? "정지" : "춤추기"}
      </button>

      <label className="controls__speed">
        <span className="controls__speed-label">
          속도 <strong>{speed.toFixed(1)}×</strong>
        </span>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          aria-label="애니메이션 속도"
        />
      </label>
    </div>
  );
}

export default AnimationControls;
