import { useNavigate } from "react-router-dom";

export default function GameStart() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1>🕹️ Testare cunoștințe prin joc</h1>

      <button
        className="submit-btn"
        onClick={() => navigate("/game/play")}
      >
        START JOC
      </button>

      <button className="back-btn" onClick={() => navigate("/user")}>
        ⬅ Înapoi
      </button>
    </div>
  );
}
