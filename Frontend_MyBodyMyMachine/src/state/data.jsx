// Date „de demo” + conținut pentru organe, insigne și itemii din joc.

export const ORGANS = {
  creier: {
    label: "Creierul",
    color: "yellow",
    info: {
      intro:
        "Creierul face parte din sistemul nervos și este organul care controlează toate activitățile corpului. El primește informații, le procesează și trimite comenzi înapoi prin nervi.",
      cards: [
        {
          tone: "yellow",
          title: "🧪 Ce este creierul din punct de vedere biologic?",
          lines: [
            "• Este alcătuit din neuroni, celule speciale care comunică între ele prin semnale electrice și chimice.",
            "• Neuronii formează o rețea uriașă numită rețea neuronală, care permite gândirea, mișcarea și simțurile.",
            "",
            "Creierul este protejat de:",
            "  • craniu - ca o cască tare",
            "  • lichidul cefalorahidian - un lichid care amortizează loviturile",
            "  • meninge - trei straturi protectoare ca niște „pături” subțiri",
          ],
        },
        {
          tone: "red",
          title: "⚡ Cum comunică creierul cu corpul? Prin nervi!",
          lines: [
            "Nervii sunt ca niște „cabluri” foarte mici prin care circulă mesaje electrice.",
            "Aceste mesaje pot călători extrem de repede - de până la 120 m/s, aproape cât viteza unei mașini sport!",
          ],
        },
        {
          tone: "blue",
          title: "🍏 Creierul are nevoie de energie",
          lines: [
            "• Creierul folosește aproximativ 20% din energia corpului, chiar dacă nu este mare.",
            "• Pentru a funcționa bine, are nevoie de:",
            "  • oxigen",
            "  • glucoză (zahăr din alimente)",
            "  • apă",
          ],
        },
        {
          tone: "redWide",
          title: "🧩 Părțile creierului și rolurile lor:",
          lines: [
            "• Cerebrul (cea mai mare parte) - te ajută să gândești, să rezolvi probleme, să îți amintești și să îți controlezi mișcările.",
            "• Cerebelul - te ajută la echilibru și coordonare, astfel încât să poți merge, sări sau alerga fără să cazi.",
            "• Trunchiul cerebral - controlează funcțiile esențiale ca respirația, bătăile inimii și digestia.",
          ],
        },
        {
          tone: "teal",
          title: "🌟 Interesant!",
          lines: [
            "Creierul nu simte durere, pentru că nu are receptori pentru durere.",
            "",
            "Fiecare emisferă a creierului controlează partea opusă a corpului (dreapta controlează stânga și invers).",
          ],
        },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Creierul se află în cutia craniană.", correct: true },
        { text: "Creierul face parte din sistemul nervos.", correct: true },
        { text: "Creierul este conectat direct la stomac.", correct: false },
        { text: "Creierul ajută la gândire și memorie.", correct: true },
        { text: "Creierul stochează grăsimi pentru energie (ca ficatul).", correct: false },
        { text: "Creierul are nevoie de oxigen ca să funcționeze.", correct: true },
      ],
    },
    silhouetteHit: { x: 205, y: 90, w: 120, h: 90 },
  },

  ficat: {
    label: "Ficatul",
    color: "red",
    info: {
      intro:
        "Ficatul este ca un „laborator” al corpului: filtrează sângele, ajută la digestie și depozitează energie.",
      cards: [
        { tone: "yellow", title: "🧪 Ce face ficatul?", lines: ["• Filtrează toxinele din sânge.", "• Produce bilă pentru digestie.", "• Depozitează glicogen (energie)."] },
        { tone: "blue", title: "🍏 Energie", lines: ["• Transformă nutrienții în energie utilizabilă.", "• Ajută corpul să păstreze rezerve."] },
        { tone: "redWide", title: "🧩 Unde este?", lines: ["• În partea dreaptă sus a abdomenului, sub coaste."] },
        { tone: "teal", title: "🌟 Interesant!", lines: ["Ficatul se poate regenera parțial dacă este afectat."] },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Ficatul se află în partea dreaptă sus a abdomenului.", correct: true },
        { text: "Ficatul produce bilă pentru digestie.", correct: true },
        { text: "Ficatul este un organ pereche ca rinichii.", correct: false },
        { text: "Ficatul filtrează toxinele.", correct: true },
        { text: "Ficatul este în cavitatea toracică lângă plămâni.", correct: false },
        { text: "Ficatul poate depozita glicogen.", correct: true },
      ],
    },
    silhouetteHit: { x: 225, y: 210, w: 140, h: 90 },
  },

  inima: {
    label: "Inima",
    color: "blue",
    info: {
      intro: "Inima este „pompa” corpului: împinge sângele prin vase ca să ducă oxigen și nutrienți peste tot.",
      cards: [
        { tone: "red", title: "❤️ Ce face inima?", lines: ["• Pompează sângele.", "• Menține circulația.", "• Bate nonstop toată viața."] },
        { tone: "blue", title: "🩸 Circulație", lines: ["• Trimite sânge către plămâni pentru oxigen.", "• Apoi îl trimite în corp."] },
        { tone: "yellow", title: "📍 Unde e?", lines: ["• În piept, ușor spre stânga."] },
        { tone: "teal", title: "🌟 Interesant!", lines: ["Inima bate de aproximativ 100.000 de ori pe zi (în medie)."] },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Inima pompează sângele în corp.", correct: true },
        { text: "Inima se află în cavitatea toracică.", correct: true },
        { text: "Inima produce bilă.", correct: false },
        { text: "Inima are rol în circulație.", correct: true },
        { text: "Inima este un organ pereche.", correct: false },
        { text: "Inima este protejată de coaste.", correct: true },
      ],
    },
    silhouetteHit: { x: 240, y: 160, w: 90, h: 75 },
  },

  stomac: {
    label: "Stomac",
    color: "blue",
    info: {
      intro: "Stomacul este „mixerul” digestiei: amestecă mâncarea și o pregătește pentru intestin.",
      cards: [
        { tone: "yellow", title: "🍽️ Digestie", lines: ["• Amestecă alimentele.", "• Produce suc gastric.", "• Începe descompunerea proteinelor."] },
        { tone: "red", title: "⚠️ Acid", lines: ["• Acidul ajută la digestie.", "• Mucoasa stomacului îl protejează."] },
        { tone: "blue", title: "📍 Unde e?", lines: ["• În partea stângă sus a abdomenului."] },
        { tone: "teal", title: "🌟 Interesant!", lines: ["Stomacul se poate întinde când mănânci mai mult."] },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Stomacul ajută la digestie.", correct: true },
        { text: "Stomacul se află în partea stângă sus a abdomenului.", correct: true },
        { text: "Stomacul este un organ pereche.", correct: false },
        { text: "Stomacul produce suc gastric.", correct: true },
        { text: "Stomacul filtrează sângele.", correct: false },
        { text: "Stomacul trimite hrana spre intestin.", correct: true },
      ],
    },
    silhouetteHit: { x: 210, y: 235, w: 110, h: 85 },
  },

  plamani: {
    label: "Plămânii",
    color: "teal",
    info: {
      intro: "Plămânii fac schimbul de gaze: iau oxigen din aer și elimină dioxid de carbon.",
      cards: [
        { tone: "blue", title: "🌬️ Respirație", lines: ["• Preiau oxigen.", "• Elimină dioxid de carbon.", "• Lucrează cu diafragma."] },
        { tone: "yellow", title: "📍 Unde sunt?", lines: ["• În cavitatea toracică, de o parte și de alta a inimii."] },
        { tone: "red", title: "⚠️ Protecție", lines: ["• Sunt protejați de coaste.", "• Au pleură (o „membrană” protectoare)."] },
        { tone: "teal", title: "🌟 Interesant!", lines: ["Ai doi plămâni, dar nu sunt identici ca mărime."] },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Plămânii sunt organe pereche.", correct: true },
        { text: "Plămânii ajută la respirație, schimbând oxigen și dioxid de carbon.", correct: true },
        { text: "Plămânii se află în cavitatea toracică, de o parte și de alta a inimii.", correct: true },
        { text: "Plămânii sunt conectați direct la stomac.", correct: false },
        { text: "Plămânii permit organismului să preia oxigen din aer.", correct: true },
        { text: "Plămânii produc hormoni care controlează tensiunea arterială.", correct: false },
        { text: "Plămânii stochează grăsimi pentru energie.", correct: false },
      ],
    },
    silhouetteHit: { x: 200, y: 130, w: 170, h: 120 },
  },

  rinichi: {
    label: "Rinichi",
    color: "teal",
    info: {
      intro: "Rinichii filtrează sângele și produc urină, ajutând corpul să elimine deșeuri și să păstreze echilibrul apei.",
      cards: [
        { tone: "blue", title: "🧼 Filtrare", lines: ["• Curăță sângele.", "• Elimină deșeuri.", "• Reglează apa și sărurile."] },
        { tone: "yellow", title: "📍 Unde sunt?", lines: ["• În spate, în zona lombară, câte unul pe fiecare parte."] },
        { tone: "red", title: "⚠️ Important", lines: ["• Ajută la tensiunea arterială.", "• Mențin echilibrul intern."] },
        { tone: "teal", title: "🌟 Interesant!", lines: ["Ai doi rinichi, dar poți trăi cu unul singur (în multe cazuri)."] },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Rinichii sunt organe pereche.", correct: true },
        { text: "Rinichii filtrează sângele.", correct: true },
        { text: "Rinichii se află în cutia craniană.", correct: false },
        { text: "Rinichii ajută la reglarea apei și sărurilor.", correct: true },
        { text: "Rinichii sunt în zona lombară (spate).", correct: true },
        { text: "Rinichii produc bilă.", correct: false },
      ],
    },
    silhouetteHit: { x: 240, y: 260, w: 130, h: 90 },
  },

  pancreas: {
    label: "Pancreas",
    color: "red",
    info: {
      intro: "Pancreasul ajută la digestie și produce hormoni (de ex. insulină) pentru zahărul din sânge.",
      cards: [
        { tone: "yellow", title: "🍽️ Digestie", lines: ["• Produce enzime digestive.", "• Ajută intestinul subțire."] },
        { tone: "blue", title: "🧪 Hormoni", lines: ["• Produce insulină.", "• Controlează glicemia."] },
        { tone: "redWide", title: "📍 Unde e?", lines: ["• În abdomen, în spatele stomacului."] },
        { tone: "teal", title: "🌟 Interesant!", lines: ["Insulina e foarte importantă ca să intre glucoza în celule."] },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Pancreasul produce insulină.", correct: true },
        { text: "Pancreasul ajută la digestie.", correct: true },
        { text: "Pancreasul este în spatele stomacului.", correct: true },
        { text: "Pancreasul este un organ pereche.", correct: false },
        { text: "Pancreasul este în cavitatea toracică.", correct: false },
        { text: "Pancreasul produce enzime digestive.", correct: true },
      ],
    },
    silhouetteHit: { x: 235, y: 250, w: 150, h: 70 },
  },

  intestine: {
    label: "Intestine",
    color: "yellow",
    info: {
      intro: "Intestinele absorb nutrienții și apa. Intestinul subțire preia majoritatea nutrienților.",
      cards: [
        { tone: "yellow", title: "🥗 Absorbție", lines: ["• Intestinul subțire absoarbe nutrienți.", "• Intestinul gros absoarbe apă."] },
        { tone: "blue", title: "🔁 Traseu", lines: ["• Hrana trece din stomac în intestinul subțire.", "• Apoi în intestinul gros."] },
        { tone: "red", title: "⚠️ Microbi", lines: ["• În intestin trăiesc bacterii bune (microbiom)."] },
        { tone: "teal", title: "🌟 Interesant!", lines: ["Intestinul subțire poate avea câțiva metri lungime!"] },
      ],
    },
    quiz: {
      targetPrompt: "Arată-mi unde îmi sunt:",
      statements: [
        { text: "Intestinul subțire absoarbe nutrienți.", correct: true },
        { text: "Intestinul gros absoarbe apă.", correct: true },
        { text: "Intestinele sunt în abdomen.", correct: true },
        { text: "Intestinele se află în cutia craniană.", correct: false },
        { text: "Intestinele produc bilă.", correct: false },
        { text: "Hrana trece din stomac în intestin.", correct: true },
      ],
    },
    silhouetteHit: { x: 210, y: 290, w: 180, h: 140 },
  },
};

// „bază” de insigne (descrieri)
export const BADGE_LIBRARY = {
  progress: [
    { key: "first_level", text: "🏃 Ai parcurs primul nivel! Continuă să explorezi!" },
    { key: "nice_progress", text: "📝 Ai făcut progrese! Bravo pentru efort!" },
    { key: "posts_count", text: "🌿 Fiecare pas contează! Ai câștigat o insignă de progres!" },
  ],
  performance: [
    { key: "exceptional", text: "🏅 Exceptional! Ai obținut scor maxim!" },
    { key: "all_organs", text: "🎯 Ai ghicit toate organele! Meriți această insignă!" },
    { key: "top_performance", text: "💎 Performanță de top! Continuă să strălucești!" },
  ],
  rare: [
    { key: "true_explorer", text: "✨ Ești un adevărat explorator! Insigna rară este a ta!" },
    { key: "special_achievement", text: "🚀 Ai deblocat o realizare specială! Felicitări!" },
    { key: "rare_winner", text: "👑 Insignă rară obținută! Ești campion!" },
  ],
  discovery: [
    { key: "learned_new", text: "🔎 Ai învățat ceva nou! Felicitări!" },
    { key: "curiosity_reward", text: "💡 Curiozitatea ta a fost răsplătită!" },
  ],
  motivation: [
    { key: "awesome", text: "🌟 Ești grozav! Continuă să înveți!" },
    { key: "each_try", text: "🎉 Fiecare încercare te apropie de succes!" },
    { key: "dont_stop", text: "🔥 Nu te opri! Mai multe insigne te așteaptă!" },
    { key: "keep_going", text: "🔥 Nu te opri! Mai multe insigne te așteaptă!" },
  ],
};

export const DEFAULT_BADGES = {}; // completat la seed

export function seedDemoData() {
  const student1 = { id: crypto.randomUUID(), username: "elev", password: "1234", role: "STUDENT" };
  const student2 = { id: crypto.randomUUID(), username: "maria", password: "1234", role: "STUDENT" };
  const teacher = { id: crypto.randomUUID(), username: "prof", password: "1234", role: "TEACHER" };

  const users = [student1, student2, teacher];

  const badges = {};
  for (const u of users) {
    badges[u.id] = { progress: [], performance: [], rare: [], discovery: [], motivation: [] };
  }

  const scores = [
    { id: crypto.randomUUID(), userId: student1.id, score: 70, details: "Joc - Testare organe", createdAt: new Date(Date.now() - 2 * 3600_000).toISOString() },
    { id: crypto.randomUUID(), userId: student1.id, score: 52, details: "Joc - Testare organe", createdAt: new Date(Date.now() - 24 * 3600_000).toISOString() },
    { id: crypto.randomUUID(), userId: student2.id, score: 60, details: "Joc - Testare organe", createdAt: new Date(Date.now() - 5 * 3600_000).toISOString() },
  ];

  const suggestions = [
    {
      id: crypto.randomUUID(),
      fromTeacherId: teacher.id,
      toStudentId: student1.id,
      organKey: "plamani",
      text: "Repetă rolul plămânilor și schimbul de gaze (oxigen / CO2).",
      createdAt: new Date(Date.now() - 3 * 3600_000).toISOString(),
    },
  ];

  return { users, badges, scores, suggestions };
}
