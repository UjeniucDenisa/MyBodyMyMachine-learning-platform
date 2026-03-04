import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function TeacherSuggestions() {
  const navigate = useNavigate();
  const [student, setStudent] = useState("");
  const [message, setMessage] = useState("");

  const students = [
    { id: 1, name: "Andrei Popescu" },
    { id: 2, name: "Maria Ionescu" },
  ];

  function handleSubmit() {
    if (!student || !message) return;

    alert("Sugestie trimisă elevului!");
    setMessage("");
  }

  return (
    <div className="page teacher-suggestions">
      <h1>✍️ Sugestii de învățare</h1>

      <div className="form-card">
        <div className="form-group">
          <label>👨‍🎓 Elev</label>
          <select
            value={student}
            onChange={(e) => setStudent(e.target.value)}
          >
            <option value="">Selectează elev</option>
            {students.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label>💬 Mesaj</label>
          <textarea
            rows="4"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Scrie sugestia pentru elev..."
          />
        </div>

        <button className="send-btn" onClick={handleSubmit}>
          📩 Trimite sugestie
        </button>
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Înapoi
      </button>
    </div>

  );
}
