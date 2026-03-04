import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

// imagini
import bodyBrain from "../assets/body_brain.png";
import bodyPlamani from "../assets/body_plamani.png";
import bodyInima from "../assets/body_inima.png";
import bodyLiver from "../assets/body_liver.png";
import bodyStomac from "../assets/body_stomac.png";
import bodyRinichi from "../assets/body_rinichi.png";
import bodyPancreas from "../assets/body_pancreas.png";

const BODY_IMAGES = {
  brain: bodyBrain,
  lungs: bodyPlamani,
  heart: bodyInima,
  liver: bodyLiver,
  stomach: bodyStomac,
  kidney: bodyRinichi,
  pancreas: bodyPancreas,
};

const ORGANS = [
  { key: "brain", name: "Creier" },
  { key: "lungs", name: "Plămâni" },
  { key: "heart", name: "Inimă" },
  { key: "liver", name: "Ficat" },
  { key: "stomach", name: "Stomac" },
  { key: "kidney", name: "Rinichi" },
  { key: "pancreas", name: "Pancreas" },
];

const ORGAN_FACTS = {
  brain: [
    { text: " face parte din sistemul nervos.", correct: true },
    { text: " controlează gândirea și mișcarea.", correct: true },
    { text: " este protejat de craniu.", correct: true },
    { text: " ajută direct la respirație.", correct: false },
  ],
  lungs: [
    { text: " sunt organe pereche.", correct: true },
    { text: " se află în cavitatea toracică.", correct: true },
    { text: " sunt conectați direct la stomac.", correct: false },
    { text: " permit schimbul de oxigen.", correct: true },
  ],
  heart: [
    { text: " pompează sângele în corp.", correct: true },
    { text: " este un mușchi.", correct: true },
    { text: " ajută la digestie.", correct: false },
    { text: " funcționează continuu.", correct: true },
  ],
  liver: [
    { text: " curăță sângele.", correct: true },
    { text: " ajută la digestie.", correct: true },
    { text: " este un organ pereche.", correct: false },
    { text: " stochează energie.", correct: true },
  ],
  stomach: [
    { text: " descompune alimentele.", correct: true },
    { text: " produce sucuri gastrice.", correct: true },
    { text: " este conectat direct cu rinichii.", correct: false },
    { text: " trimite mâncarea în intestine.", correct: true },
  ],
  kidney: [
    { text: " filtrează sângele.", correct: true },
    { text: " produc urină.", correct: true },
    { text: " sunt un singur organ.", correct: false },
    { text: " mențin echilibrul apei.", correct: true },
  ],
  pancreas: [
    { text: " produce insulină.", correct: true },
    { text: " ajută la digestie.", correct: true },
    { text: " este deasupra plămânilor.", correct: false },
    { text: " reglează glicemia.", correct: true },
  ],
};

export default function GamePlay() {
  const navigate = useNavigate();
  const location = useLocation();

  const previousResults = location.state?.results ?? [];

  const [currentIndex, setCurrentIndex] = useState(
    location.state?.nextIndex ?? 0
  );
  const [selectedOrgan, setSelectedOrgan] = useState(null);
  const [checked, setChecked] = useState([]);

  const currentOrgan = ORGANS[currentIndex];
  const facts = ORGAN_FACTS[currentOrgan.key];

  // reset la schimbarea organului
  useEffect(() => {
    setSelectedOrgan(null);
    setChecked([]);
  }, [currentIndex]);

  function handleSubmit() {
    const currentResult = {
      organKey: currentOrgan.key,
      organName: currentOrgan.name,
      facts,
      checked,
    };

    navigate("/game/result", {
      state: {
        result: currentResult,
        results: [...previousResults, currentResult],
        index: currentIndex,
        isLast: currentIndex === ORGANS.length - 1,
      },
    });
  }

  return (
    <div className="page game-play">
      <h1>🎯 Selectează organul corect</h1>
      <p>Indică organul colorat în imagine.</p>

      <div className="game-layout">
        <div className="game-left">
          <div className="speech-box">
            Arată-mi cum se numește organul colorat:
          </div>
          <div className="body-silhouette">
            <img src={BODY_IMAGES[currentOrgan.key]} alt="Organ evidențiat" />
          </div>
        </div>

        <div className="game-right">
          <div className="speech-box">Bifează informațiile corecte:</div>

          <div className="facts-box">
            {facts.map((fact, idx) => (
              <label key={idx}>
                <input
                  type="checkbox"
                  checked={checked.includes(idx)}
                  onChange={() =>
                    setChecked(prev =>
                      prev.includes(idx)
                        ? prev.filter(i => i !== idx)
                        : [...prev, idx]
                    )
                  }
                />
                {fact.text}
              </label>
            ))}
          </div>

          <button className="submit-btn" onClick={handleSubmit}>
            Trimite
          </button>
        </div>
      </div>

      <div className="organ-options">
        {ORGANS.map(org => (
          <button
            key={org.key}
            className={
              selectedOrgan === org.key ? "organ-btn selected" : "organ-btn"
            }
            onClick={() => setSelectedOrgan(org.key)}
          >
            {org.name}
          </button>
        ))}
      </div>
    </div>
  );
}
