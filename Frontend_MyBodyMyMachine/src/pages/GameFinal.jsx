import { useLocation, useNavigate } from "react-router-dom";

export default function GameFinal() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const results = state?.results ?? [];

  const totalFacts = results.reduce(
    (sum, r) => sum + r.facts.length,
    0
  );

  const correctFacts = results.reduce((sum, r) => {
    return (
      sum +
      r.facts.filter((fact, idx) => {
        const wasChecked = r.checked.includes(idx);
        return wasChecked === fact.correct;
      }).length
    );
  }, 0);

  return (
    <div className="page game-final">
      <h1>🏆 Joc finalizat!</h1>

      <p>Felicitări! Ai terminat jocul.</p>

      <div className="score-box">
        <p>
          Scorul tău: <strong>{correctFacts} / {totalFacts}</strong>
        </p>
      </div>

      {results.map((res, i) => (
        <div key={i} className="facts-box">
          <h3>{res.organName}</h3>

          {res.facts.map((fact, idx) => {
            const wasChecked = res.checked.includes(idx);
            const isRight = wasChecked === fact.correct;

            return (
              <div
                key={idx}
                className={`fact-result ${isRight ? "ok" : "bad"}`}
              >
                {isRight ? "✔️" : "❌"} {fact.text}
              </div>
            );
          })}
        </div>
      ))}

      <button onClick={() => navigate("/game")}>🔄 Reîncepe jocul</button>
      <button onClick={() => navigate("/scores")}>
        📊 Vizualizare scor / performanță
      </button>
      <button onClick={() => navigate("/user")}>🏠 Înapoi la meniu</button>
    </div>
  );
}
