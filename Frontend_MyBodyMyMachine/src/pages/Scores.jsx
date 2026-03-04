import { useNavigate } from "react-router-dom";

export default function Scores() {
  const navigate = useNavigate();

  // scoruri mock (mai târziu vin din backend)
  // scoruri mock (mai târziu vin din backend)
const scores = [
  {
    id: 1,
    value: 22,
    max: 28,
    description: "Joc – Testare organe (complet)",
    date: "10.01.2026",
    time: "14:30",
  },
  {
    id: 2,
    value: 26,
    max: 28,
    description: "Joc – Testare organe (complet)",
    date: "09.01.2026",
    time: "18:10",
  },
  {
    id: 3,
    value: 19,
    max: 28,
    description: "Joc – Testare organe (complet)",
    date: "08.01.2026",
    time: "16:45",
  },
];


  return (
    <div className="page scores-page">
      <h1>📊 Scor / Performanță</h1>

      <p>
        Aici poți vedea rezultatele obținute în urma jocurilor.
      </p>

      <div className="scores-list">
        {scores.map((score) => (
          <div key={score.id} className="score-card">
            <div className="score-value">
              {score.value} / {score.max}
            </div>

            <div className="score-details">
              <div className="score-desc">{score.description}</div>
              <div className="score-date">
                {score.date} – {score.time}
              </div>
            </div>
          </div>
        ))}
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Înapoi
      </button>
    </div>
  );
}
