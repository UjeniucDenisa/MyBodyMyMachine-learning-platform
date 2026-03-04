import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";
import StickerBackground from "../components/StickerBackground.jsx";
import { AppLogo } from "../components/svgIcons.jsx";
import { useApp } from "../state/AppState.jsx";

export default function Register() {
  const nav = useNavigate();
  const { register } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [err, setErr] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    setErr("");
    const res = register({ username, password, role });
    if (!res.ok) return setErr(res.message);
    nav("/login");
  }

  return (
    <div className="loginRoot">
      <StickerBackground variant="login" />

      <header className="landingTop">
        <div className="landingBrand">
          <AppLogo size={52} />
        </div>
        <nav className="landingNav">
          <a href="#features">Features</a>
          <a href="#support">Support</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main className="loginMain">
        <div className="loginCard">
          <div className="loginCardHead">
            <div className="avatarCircle">📝</div>
            <div className="loginTitle">Creează-ți contul</div>
            <div className="loginSub">Completează datele de mai jos</div>
          </div>

          <form className="loginCardBody" onSubmit={onSubmit}>
            <label className="fieldLabel">Username</label>
            <div className="fieldRow">
              <span className="fieldIcon">✉</span>
              <input value={username} onChange={(e) => setUsername(e.target.value)} />
            </div>

            <label className="fieldLabel">Parolă</label>
            <div className="fieldRow">
              <span className="fieldIcon">🔒</span>
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
            </div>

            <div className="roleRow">
              <span className="roleLabel">Cont pentru:</span>
              <label className="chk">
                <input type="radio" name="role" checked={role === "STUDENT"} onChange={() => setRole("STUDENT")} />
                <span>Utilizator (elev)</span>
              </label>
              <label className="chk">
                <input type="radio" name="role" checked={role === "TEACHER"} onChange={() => setRole("TEACHER")} />
                <span>Profesor</span>
              </label>
            </div>

            <button className="loginBtn" type="submit">Creează cont</button>

            {err && <div className="errorBox">{err}</div>}

            <div className="loginRowBottom">
              <span>Ai deja cont?</span>
              <Link className="linkBtn" to="/login">Autentifică-te</Link>
            </div>
          </form>
        </div>
      </main>

      <footer className="landingFooter">
        <div className="footerCopy">© 2024 CompanyName. All rights reserved.</div>
      </footer>
    </div>
  );
}
