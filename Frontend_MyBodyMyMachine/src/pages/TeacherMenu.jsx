import React from "react";
import { useNavigate } from "react-router-dom";
import AppFrame from "../components/AppFrame.jsx";
import "../styles/menu.css";
import { useApp } from "../state/AppState.jsx";

function BigCard({ tone, title, sub, onClick }) {
  return (
    <button className={`bigCard ${tone}`} onClick={onClick}>
      <div className="bigCardIconBox">✉</div>
      <div className="bigCardTitle">{title}</div>
      {sub && <div className="bigCardSub">{sub}</div>}
    </button>
  );
}

export default function TeacherMenu() {
  const nav = useNavigate();
  const { logout } = useApp();

  return (
    <AppFrame
      topLeft="Cadru didactiv"
      topRight="Bine ai revenit!"
      showHelpBar
      rightActions={
        <>
          <button className="actionBtn" onClick={() => alert("Setări (demo)")}>
            Setări <span className="gear">⚙</span>
          </button>
          <button className="actionBtn" onClick={() => { logout(); nav("/login"); }}>
            Deconectare
          </button>
        </>
      }
    >
      <div className="menuWrap">
        <div className="menuHeader">
          <div className="menuH1">Oare cum se descurcă elevii?</div>
        </div>

        <div className="cardsGrid teacher3">
          <BigCard
            tone="toneRed"
            title="Vizualizare scor/performanță elevi"
            sub="Progresul pe care l-au făcut"
            onClick={() => nav("/teacher/pick-student?mode=scores")}
          />
          <BigCard
            tone="toneYellow"
            title="Sugestii de învățare pentru elevi"
            sub=""
            onClick={() => nav("/teacher/suggestions")}
          />
          <BigCard
            tone="toneTeal"
            title="Vizualizare insigne elevi"
            sub="Ce insigne au câștigat elevii"
            onClick={() => nav("/teacher/pick-student?mode=badges")}
          />
        </div>

        <div className="recentWrap">
          <div className="recentHead">
            <div className="recentH">Activități recente</div>
            <div className="recentViewAll">View All</div>
          </div>
          <div className="recentGrid">
            <div className="recentCard">
              <div className="recentIcon">✉</div>
              <div className="recentText">
                <div className="recentTitle">Vizualizare</div>
                <div className="recentSub">cu 2 ore în urmă</div>
              </div>
            </div>

            <div className="recentCard">
              <div className="recentIcon">✉</div>
              <div className="recentText">
                <div className="recentTitle">Vizualizare insigne elevi</div>
                <div className="recentSub">la ora 3:00 PM</div>
              </div>
            </div>

            <div className="recentCard">
              <div className="recentIcon">✉</div>
              <div className="recentText">
                <div className="recentTitle">Sugestii pentru elevi</div>
                <div className="recentSub">5 lecții de parcurs azi</div>
              </div>
              <div className="recentProgress">
                <div className="bar">
                  <div className="fill" style={{ width: "72%" }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
