import catImage from "../assets/images/cat.svg";

const NOTES = [
  { symbol: "♪", left: "18%", delay: "0s" },
  { symbol: "♫", left: "38%", delay: "0.7s" },
  { symbol: "♬", left: "62%", delay: "0.3s" },
  { symbol: "♩", left: "80%", delay: "1.1s" },
];

/**
 * 춤추는 고양이 무대.
 * @param {boolean} isDancing  애니메이션 재생 여부
 * @param {string}  duration   keyframes 한 사이클 길이 (예: "1.20s")
 */
function DancingCat({ isDancing, duration }) {
  const playState = isDancing ? "running" : "paused";

  return (
    <div className="cat-stage">
      {/* 배경에 떠오르는 음표 (춤출 때만 표시) */}
      {isDancing && (
        <div className="cat-stage__notes" aria-hidden="true">
          {NOTES.map((note) => (
            <span
              key={note.left}
              className="cat-stage__note"
              style={{ left: note.left, animationDelay: note.delay }}
            >
              {note.symbol}
            </span>
          ))}
        </div>
      )}

      <img
        src={catImage}
        alt="춤추는 고양이"
        className={`cat-stage__cat ${isDancing ? "is-dancing" : ""}`}
        style={{ animationDuration: duration, animationPlayState: playState }}
        draggable="false"
      />

      <div
        className={`cat-stage__shadow ${isDancing ? "is-dancing" : ""}`}
        style={{ animationDuration: duration, animationPlayState: playState }}
        aria-hidden="true"
      />
    </div>
  );
}

export default DancingCat;
