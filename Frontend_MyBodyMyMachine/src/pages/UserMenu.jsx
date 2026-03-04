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

function RecentCard({ title, sub, progress }) {
  return (
    <div className="recentCard">
      <div className="recentIcon">✉</div>
      <div className="recentText">
        <div className="recentTitle">{title}</div>
        <div className="recentSub">{sub}</div>
      </div>
      {typeof progress === "number" && (
        <div className="recentProgress">
          <div className="bar">
            <div className="fill" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}
    </div>
  );
}

export default function UserMenu() {
  const nav = useNavigate();
  const { logout } = useApp();

  return (
    <AppFrame
      topLeft="Utilizator"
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
          <div className="menuH1">Ce ți-ar plăcea să faci astăzi?</div>
          <div className="menuH2">Alege o activitate pentru a începe.</div>
        </div>

        <div className="cardsGrid">
          <BigCard
            tone="toneRed"
            title="Vizualizare scor/performanță"
            sub="Vezi progresul pe care l-ai făcut"
            onClick={() => nav("/scores")}
          />
          <BigCard
            tone="toneYellow"
            title="Parcurgere mediu de învățare"
            sub="Învață ceva nou"
            onClick={() => nav("/learn")}
          />
          <BigCard
            tone="toneBlue"
            title="Testare cunoștințe prin joc"
            sub="Joacă-te cu folos!"
            onClick={() => nav("/game")}
          />
          <BigCard
            tone="toneTeal"
            title="Vizualizare insigne"
            sub="Vezi ce insigne ai câștigat"
            onClick={() => nav("/badges")}
          />
        </div>

        <div className="recentWrap">
          <div className="recentHead">
            <div className="recentH">Activități recente</div>
            <div className="recentViewAll">View All</div>
          </div>
          <div className="recentGrid">
            <RecentCard title="Vizualizare" sub="cu 2 ore în urmă" />
            <RecentCard title="Vizualizare insigne" sub="la ora 3:00 PM" />
            <RecentCard title="Parcurgere mediu de învățare" sub="5 lecții parcurse azi" progress={72} />
          </div>
        </div>
      </div>
    </AppFrame>
  );
}
