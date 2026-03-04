import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../styles/login.css";
import StickerBackground from "../components/StickerBackground.jsx";
import { AppLogo } from "../components/svgIcons.jsx";
import { useApp } from "../state/AppState.jsx";

export default function Login() {
  const nav = useNavigate();
  const { login } = useApp();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("STUDENT");
  const [remember, setRemember] = useState(true);
  const [err, setErr] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    setErr("");
    const res = login({ username, password, role });
    if (!res.ok) return setErr(res.message);

    nav(role === "TEACHER" ? "/teacher" : "/user");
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
            <div className="avatarCircle">👤</div>
            <div className="loginTitle">Salut, tânăr cercetător! O aventură te așteaptă înainte!</div>
            <div className="loginSub">Autentifică-te în contul tău</div>
          </div>

          <form className="loginCardBody" onSubmit={onSubmit}>
            <label className="fieldLabel">Username</label>
            <div className="fieldRow">
              <span className="fieldIcon">✉</span>
              <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="" />
            </div>

            <label className="fieldLabel">Parolă</label>
            <div className="fieldRow">
              <span className="fieldIcon">🔒</span>
              <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" />
              <span className="fieldIcon right">👁</span>
            </div>

            <div className="roleRow">
              <span className="roleLabel">Continuă ca:</span>
              <label className="chk">
                <input type="radio" name="role" checked={role === "STUDENT"} onChange={() => setRole("STUDENT")} />
                <span>Utilizator</span>
              </label>
              <label className="chk">
                <input type="radio" name="role" checked={role === "TEACHER"} onChange={() => setRole("TEACHER")} />
                <span>Profesor</span>
              </label>
            </div>

            <button className="loginBtn" type="submit">Autentificare</button>

            <div className="loginRowSmall">
              <label className="chk small">
                <input type="checkbox" checked={remember} onChange={() => setRemember((v) => !v)} />
                <span>Ține-mă minte</span>
              </label>
              <button type="button" className="linkBtn" onClick={() => alert("Demo: folosește elev/1234 sau prof/1234")}>
                Ai uitat parola?
              </button>
            </div>

            {err && <div className="errorBox">{err}</div>}

            <div className="loginRowBottom">
              <span>Nu ai un cont?</span>
              <Link className="linkBtn" to="/register">Înregistrează-te</Link>
            </div>
          </form>
        </div>
      </main>

      <footer className="landingFooter">
        <div className="footerCols">
          <div>
            <div className="footerHead">Produs</div>
            <div className="footerItem">Functionalități</div>
            <div className="footerItem">Prețuri</div>
            <div className="footerItem">Securitate</div>
          </div>
          <div>
            <div className="footerHead">Companie</div>
            <div className="footerItem">Despre</div>
            <div className="footerItem">Blog</div>
            <div className="footerItem">Cariere</div>
          </div>
          <div>
            <div className="footerHead">Resurse</div>
            <div className="footerItem">Documentație</div>
            <div className="footerItem">Referință API</div>
            <div className="footerItem">Status</div>
          </div>
          <div>
            <div className="footerHead">Legalități</div>
            <div className="footerItem">Confidențialitate</div>
            <div className="footerItem">Termeni</div>
            <div className="footerItem">Licență</div>
          </div>
        </div>

        <div className="footerLogoBig">
          <div className="footerLogoBox">
            <AppLogo size={76} />
          </div>
        </div>

        <div className="footerCopy">© 2024 CompanyName. All rights reserved.</div>
      </footer>
    </div>
  );
}
