import { useNavigate } from "react-router-dom";

export default function SuggestionsInbox() {
  const navigate = useNavigate();

  // sugestii mock
  const suggestions = [
    {
      id: 1,
      from: "Prof. Ionescu",
      text: "Repetă organele digestive și rolul lor.",
      date: "10.01.2026",
    },
    {
      id: 2,
      from: "Prof. Ionescu",
      text: "Încearcă din nou jocul pentru un scor mai bun.",
      date: "09.01.2026",
    },
  ];

  return (
    <div className="page suggestions-inbox">
      <h1>📬 Sugestii primite</h1>

      {suggestions.length === 0 ? (
        <p>Nu ai primit încă sugestii.</p>
      ) : (
        <div className="suggestions-list">
          {suggestions.map((s) => (
            <div key={s.id} className="suggestion-card">
              <div className="suggestion-from">{s.from}</div>
              <div className="suggestion-text">{s.text}</div>
              <div className="suggestion-date">{s.date}</div>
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
