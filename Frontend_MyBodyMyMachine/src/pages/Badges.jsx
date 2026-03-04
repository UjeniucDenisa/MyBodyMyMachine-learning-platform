import { useNavigate } from "react-router-dom";

export default function Badges() {
  const navigate = useNavigate();

  // date mock (mai târziu vin din backend)
  const badges = {
    progress: [
      "Ai parcurs primul nivel",
      "Ai completat 3 jocuri",
    ],
    performance: [
      "Scor peste 80%",
    ],
    rare: [
      "Toate organele corect din prima",
    ],
    discovery: [
      "Ai explorat toate organele",
    ],
    motivation: [
      "Ai revenit 3 zile la rând",
    ],
  };

  function renderCategory(title, items) {
    return (
      <div className="badge-category">
        <h2>{title}</h2>

        {items.length === 0 ? (
          <p className="empty-text">Nu ai obținut încă insigne în această categorie.</p>
        ) : (
          <div className="badge-list">
            {items.map((badge, index) => (
              <div key={index} className="badge-card">
                🏅 {badge}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="page badges-page">
      <h1>🏅 Insignele mele</h1>

      <p>
        Aici poți vedea insignele obținute în urma activităților tale.
      </p>

      {renderCategory("Insigne de progres", badges.progress)}
      {renderCategory("Insigne de performanță", badges.performance)}
      {renderCategory("Insigne rare", badges.rare)}
      {renderCategory("Insigne de descoperire", badges.discovery)}
      {renderCategory("Insigne de motivare", badges.motivation)}

      <button className="back-btn" onClick={() => navigate(-1)}>
        ⬅ Înapoi
      </button>
    </div>
  );
}
