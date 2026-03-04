import React from "react";
import StickerBackground from "./StickerBackground.jsx";
import "../styles/frame.css";
import { useApp } from "../state/AppState.jsx";

export default function AppFrame({
  topLeft = "",
  topRight = "",
  children,
  showFooter = true,
  showHelpBar = false,
  rightActions = null,
}) {
  const { session } = useApp();

  return (
    <div className="pageRoot">
      <StickerBackground />
      <div className="pageTopBar">
        <div className="pageTopLeft">
          <span className="miniIcon">✉</span>
          <span className="pageTopLabel">{topLeft}</span>
        </div>
        <div className="pageTopCenter" />
        <div className="pageTopRight">
          {topRight && <span className="pageTopLabel">{topRight}</span>}
          <span className="miniIcon">✖</span>
        </div>
      </div>

      <div className="pageContent">{children}</div>

      {showHelpBar && (
        <div className="helpBar">
          <div className="helpLeft">
            <div className="helpTitle">Ai nevoie de ajutor?</div>
            <div className="helpSub">Vezi tutorialul</div>
          </div>
          <div className="helpRight">
            <button className="helpBtn light">Tutorial</button>
            <button className="helpBtn dark">Ajutor</button>
          </div>
        </div>
      )}

      {rightActions && <div className="pageRightActions">{rightActions}</div>}

      {showFooter && (
        <div className="pageFooterStrip">
          <div>© 2024 Activity Hub. All rights reserved</div>
          <div className="tinyRole">{session?.role === "TEACHER" ? "Cadru didactic" : "Utilizator"}</div>
        </div>
      )}
    </div>
  );
}
