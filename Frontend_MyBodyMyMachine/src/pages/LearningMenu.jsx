import { useNavigate } from "react-router-dom";

const ORGANS = [
  { key: "brain", name: "Creier" },
  { key: "heart", name: "Inimă" },
  { key: "lungs", name: "Plămâni" },
  { key: "liver", name: "Ficat" },
  { key: "stomach", name: "Stomac" },
  { key: "kidney", name: "Rinichi" },
  { key: "pancreas", name: "Pancreas" },
  { key: "intestines", name: "Intestine" },
];
const TEACHER_SUGGESTIONS = [
  {
    id: 1,
    organKey: "brain",
    organName: "Creier",
    text: "Recitește părțile creierului și rolul fiecăreia.",
  },
  {
    id: 2,
    organKey: "lungs",
    organName: "Plămâni",
    text: "Fii atent la diferența dintre inspirație și expirație.",
  },
  {
    id: 3,
    organKey: "heart",
    organName: "Inimă",
    text: "Revezi traseul sângelui prin inimă.",
  },
];

export default function LearningMenu() {
  const navigate = useNavigate();

  return (
    <div className="page learning-menu">
      <h1>📚 Mediu de învățare</h1>

      <p>Alege un organ pentru a învăța mai multe despre el.</p>

      <div className="organ-grid">
        {ORGANS.map((organ) => (
          <button
            key={organ.key}
            className="organ-card"
            onClick={() => navigate(`/learn/${organ.key}`)}
          >
            {organ.name}
          </button>
        ))}
      </div>
      
      {TEACHER_SUGGESTIONS.length > 0 && (
        <div className="suggestions-section">
          <h2>💡 Sugestii de la profesor</h2>

          {TEACHER_SUGGESTIONS.map((s) => (
            <div key={s.id} className="suggestion-card">
              <strong>{s.organName}:</strong>
              <p>{s.text}</p>
            </div>
          ))}
        </div>
      )}

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Înapoi
      </button>
    </div>
  );
}
