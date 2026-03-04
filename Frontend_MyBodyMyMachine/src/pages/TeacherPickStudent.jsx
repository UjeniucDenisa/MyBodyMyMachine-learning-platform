import { useNavigate, useSearchParams } from "react-router-dom";

export default function TeacherPickStudent() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const mode = params.get("mode"); // scores | badges

  // elevi mock (mai târziu vin din backend)
  const students = [
    { id: 1, name: "Andrei Popescu" },
    { id: 2, name: "Maria Ionescu" },
    { id: 3, name: "Alex Dumitru" },
  ];

  function handleSelect(studentId) {
    if (mode === "scores") {
      navigate("/scores", { state: { studentId } });
    } else if (mode === "badges") {
      navigate("/badges", { state: { studentId } });
    }
  }

  return (
    <div className="page teacher-pick-student">
      <h1>👨‍🏫 Selectează un elev</h1>

      <p>Alege elevul pentru care dorești să vizualizezi informațiile.</p>

      <div className="student-list">
        {students.map((s) => (
          <button
            key={s.id}
            className="student-card"
            onClick={() => handleSelect(s.id)}
          >
            👤 {s.name}
          </button>
        ))}
      </div>

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Înapoi
      </button>
    </div>
  );
}
