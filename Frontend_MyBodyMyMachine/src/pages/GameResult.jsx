import { useLocation, useNavigate } from "react-router-dom";

export default function GameResult() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state) {
    navigate("/game");
    return null;
  }

  const { result, results, index, isLast } = state;
  const { organName, checked, facts } = result;

  // calculăm dacă per total a fost bine
  const totalCorrect = facts.filter((fact, idx) => {
    const wasChecked = checked.includes(idx);
    return wasChecked === fact.correct;
  }).length;

  const allCorrect = totalCorrect === facts.length;

  return (
    <div className="page game-result">
      <h1>{allCorrect ? "🎉 Bravo!" : "❌ Mai încearcă!"}</h1>

      <p>
        Rezultate pentru organul: <strong>{organName}</strong>
      </p>

      <div className="facts-box">
        {facts.map((fact, idx) => {
          const wasChecked = checked.includes(idx);

          let status = "neutral";
          let icon = "➖";

          if (wasChecked && fact.correct) {
            status = "ok";
            icon = "✔️";
          }

          if (wasChecked && !fact.correct) {
            status = "bad";
            icon = "❌";
          }

          return (
            <div key={idx} className={`fact-result ${status}`}>
              {icon} {fact.text}
            </div>
          );
        })}
      </div>


      <button
        className="submit-btn"
        onClick={() => {
          if (isLast) {
            navigate("/game/final", { state: { results } });
          } else {
            navigate("/game/play", {
              state: {
                nextIndex: index + 1,
                results,
              },
            });
          }
        }}
      >
        {isLast ? "Final joc" : "Următorul organ →"}
      </button>

      <button className="back-btn" onClick={() => navigate("/user")}>
        ⬅ Înapoi la meniu
      </button>
    </div>
  );
}

