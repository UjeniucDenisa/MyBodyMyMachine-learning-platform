import { useParams, useNavigate } from "react-router-dom";



const ORGAN_INFO = {
  brain: {
  name: "Creierul",
  sections: [
    {
      title: "🧠 Ce este creierul?",
      text:
        "Creierul este organul principal al sistemului nervos și centrul de control al întregului corp. El coordonează gândirea, memoria, mișcarea, emoțiile și comportamentul. Fără creier, corpul nu ar putea funcționa.",
    },
    {
      title: "📍 Unde se află și cum este protejat?",
      text:
        "Creierul se află în cutia craniană și este protejat de craniu, care acționează ca o cască. De asemenea, este înconjurat de un lichid numit lichid cefalorahidian, care amortizează loviturile, și de meninge, trei straturi protectoare.",
    },
    {
      title: "⚡ Cum funcționează creierul?",
      text:
        "Creierul primește informații de la organele de simț (ochi, urechi, piele, limbă și nas). Aceste informații sunt transmise prin nervi sub formă de semnale electrice. Creierul le analizează și trimite comenzi înapoi către mușchi și organe.",
    },
    {
      title: "🔬 Din ce este alcătuit?",
      text:
        "Creierul este alcătuit din miliarde de celule nervoase numite neuroni. Aceștia comunică între ei prin semnale electrice și chimice și formează o rețea foarte complexă numită rețea neuronală.",
    },
    {
      title: "🧩 Părțile principale ale creierului",
      text:
        "Creierul este format din mai multe părți importante: cerebrul, cerebelul și trunchiul cerebral. Fiecare are un rol esențial în funcționarea organismului.",
    },
    {
      title: "🧠 Cerebrul",
      text:
        "Cerebrul este cea mai mare parte a creierului. El este responsabil pentru gândire, memorie, atenție, limbaj și luarea deciziilor. Tot cerebrul controlează mișcările voluntare ale corpului.",
    },
    {
      title: "⚖️ Cerebelul",
      text:
        "Cerebelul ajută la menținerea echilibrului și la coordonarea mișcărilor. Datorită cerebelului putem merge, alerga, sări și efectua mișcări precise.",
    },
    {
      title: "❤️ Trunchiul cerebral",
      text:
        "Trunchiul cerebral controlează funcții vitale precum respirația, bătăile inimii, digestia și reflexele. Aceste funcții sunt automate și nu depind de voința noastră.",
    },
    {
      title: "🔄 Emisferele cerebrale",
      text:
        "Creierul este împărțit în două emisfere: stângă și dreaptă. Emisfera stângă controlează partea dreaptă a corpului, iar emisfera dreaptă controlează partea stângă.",
    },
    {
      title: "🍎 De ce are nevoie creierul pentru a funcționa?",
      text:
        "Creierul are nevoie constant de oxigen, glucoză (zahăr din alimente) și apă. Deși nu este foarte mare, el consumă aproximativ 20% din energia totală a corpului.",
    },
    {
      title: "💤 Creierul și somnul",
      text:
        "Somnul este foarte important pentru creier. În timpul somnului, creierul se odihnește, organizează informațiile învățate și se pregătește pentru o nouă zi.",
    },
    {
      title: "✨ Curiozități despre creier",
      text:
        "Creierul nu simte durere, deoarece nu are receptori pentru durere. De asemenea, este unul dintre cele mai complexe organe ale corpului uman.",
    },
  ],
},

heart: {
  name: "Inima",
  sections: [
    {
      title: "❤️ Ce este inima?",
      text:
        "Inima este un organ muscular foarte important, care funcționează ca o pompă. Ea asigură circulația sângelui în tot corpul și permite organelor să primească oxigen și substanțe nutritive.",
    },
    {
      title: "📍 Unde se află inima?",
      text:
        "Inima se află în piept, între cei doi plămâni, ușor spre partea stângă. Este protejată de cutia toracică, formată din coaste și stern.",
    },
    {
      title: "⚙️ Cum funcționează inima?",
      text:
        "Inima se contractă și se relaxează ritmic. Prin aceste mișcări, sângele este pompat din inimă către întregul corp și apoi adus înapoi pentru a fi reîmprospătat cu oxigen.",
    },
    {
      title: "🧩 Părțile inimii",
      text:
        "Inima este împărțită în patru camere: două atrii și două ventricule. Atriile primesc sângele, iar ventriculele îl trimit mai departe în corp.",
    },
    {
      title: "🔄 Circulația sângelui",
      text:
        "Inima trimite sângele către plămâni pentru a primi oxigen și apoi îl pompează către toate organele. Acest proces se numește circulația sângelui.",
    },
    {
      title: "🩸 De ce este sângele important?",
      text:
        "Sângele transportă oxigen, substanțe nutritive și hormoni către celule și ajută la eliminarea dioxidului de carbon și a deșeurilor din organism.",
    },
    {
      title: "📊 Ritmul cardiac",
      text:
        "Inima bate în mod constant, chiar și atunci când dormim. Ritmul cardiac poate crește în timpul efortului fizic sau al emoțiilor puternice.",
    },
    {
      title: "🏃 Inima și mișcarea",
      text:
        "Activitatea fizică ajută la menținerea unei inimi sănătoase. Mișcarea regulată face ca inima să devină mai puternică și mai eficientă.",
    },
    {
      title: "🍎 Cum putem avea grijă de inimă?",
      text:
        "Pentru o inimă sănătoasă este important să mâncăm echilibrat, să facem mișcare, să ne odihnim suficient și să evităm stresul excesiv.",
    },
    {
      title: "✨ Curiozități despre inimă",
      text:
        "Inima bate de aproximativ 70 de ori pe minut la un adult și poate bate de peste 100.000 de ori într-o singură zi.",
    },
  ],
},

  lungs: {
  name: "Plămânii",
  sections: [
    {
      title: "🫁 Ce sunt plămânii?",
      text:
        "Plămânii sunt organe esențiale ale sistemului respirator. Ei permit respirația și asigură schimbul de gaze necesar pentru viață.",
    },
    {
      title: "📍 Unde se află plămânii?",
      text:
        "Plămânii se află în cavitatea toracică, de o parte și de alta a inimii. Sunt protejați de coaste și de mușchii pieptului.",
    },
    {
      title: "🌬️ Cum respirăm?",
      text:
        "Respirația are două etape: inspirația, când aerul intră în plămâni, și expirația, când aerul iese din corp.",
    },
    {
      title: "🔄 Schimbul de gaze",
      text:
        "În plămâni, oxigenul din aer trece în sânge, iar dioxidul de carbon este eliminat. Acest proces este vital pentru funcționarea celulelor.",
    },
    {
      title: "🧩 Structura plămânilor",
      text:
        "Plămânii sunt alcătuiți din milioane de alveole, niște saci foarte mici cu pereți subțiri. Aici are loc schimbul de gaze.",
    },
    {
      title: "❤️ Legătura cu inima",
      text:
        "Inima trimite sângele către plămâni pentru a primi oxigen. Apoi, sângele oxigenat este transportat către toate organele.",
    },
    {
      title: "🏃 Respirația și mișcarea",
      text:
        "În timpul efortului fizic, respirația devine mai rapidă pentru a furniza mai mult oxigen mușchilor.",
    },
    {
      title: "🦠 Cum ne protejăm plămânii?",
      text:
        "Pentru plămâni sănătoși este important să evităm fumatul, aerul poluat și să respirăm aer curat.",
    },
    {
      title: "🍃 Respirația corectă",
      text:
        "Respirația profundă ajută la oxigenarea mai bună a organismului și la relaxarea corpului.",
    },
    {
  title: "🧠 Controlul respirației",
  text:
    "Respirația este controlată de creier, mai exact de trunchiul cerebral. De aceea respirăm automat, chiar și atunci când dormim.",
},
{
  title: "🧪 Oxigenul și energia",
  text:
    "Oxigenul ajută celulele să producă energie. Fără oxigen, organele nu ar putea funcționa corect.",
},
{
  title: "😷 Plămânii și bolile",
  text:
    "Plămânii pot fi afectați de boli precum astmul, pneumonia sau bronșita. De aceea este important să avem grijă de respirația noastră.",
},
{
  title: "🌡️ Aerul rece și plămânii",
  text:
    "Aerul rece este încălzit și umezit în căile respiratorii înainte de a ajunge în plămâni, pentru a proteja alveolele.",
},
{
  title: "👶 Respirația la copii",
  text:
    "Copiii respiră mai repede decât adulții, deoarece organismul lor are nevoie de mai mult oxigen pentru creștere.",
},
{
  title: "✨ Știai că?",
  text:
    "Dacă am întinde toate alveolele din plămâni, suprafața lor ar fi aproximativ cât un teren de tenis.",
},
    {
      title: "✨ Curiozități despre plămâni",
      text:
        "Plămânul drept este puțin mai mare decât plămânul stâng, deoarece inima ocupă mai mult spațiu în partea stângă a pieptului.",
    },
  ],
},


  liver: {
  name: "Ficatul",
  sections: [
    {
      title: "🧪 Ce este ficatul?",
      text:
        "Ficatul este unul dintre cele mai importante organe ale corpului. El are roluri esențiale în digestie, curățarea sângelui și stocarea energiei.",
    },
    {
      title: "📍 Unde se află ficatul?",
      text:
        "Ficatul se află în partea dreaptă a abdomenului, sub coaste. Este protejat de cutia toracică și de mușchii abdominali.",
    },
    {
      title: "🧹 Curățarea sângelui",
      text:
        "Ficatul filtrează sângele și elimină substanțele toxice provenite din alimente, medicamente sau din procesele interne ale organismului.",
    },
    {
      title: "🍽️ Rolul ficatului în digestie",
      text:
        "Ficatul produce bila, un lichid care ajută la digestia grăsimilor. Bila este stocată în vezica biliară și eliberată în intestin subțire.",
    },
    {
      title: "🔋 Stocarea energiei",
      text:
        "Ficatul stochează glucoza sub formă de glicogen. Atunci când organismul are nevoie de energie, ficatul eliberează glucoza în sânge.",
    },
    {
      title: "🧬 Producerea substanțelor importante",
      text:
        "Ficatul produce proteine importante pentru sânge, inclusiv cele care ajută la coagulare și la transportul substanțelor în organism.",
    },
    {
      title: "🩸 Rolul în circulația sângelui",
      text:
        "Ficatul ajută la reglarea cantității de sânge din organism și contribuie la menținerea unei circulații sănătoase.",
    },
    {
      title: "🦠 Ficatul și imunitatea",
      text:
        "Ficatul ajută la apărarea organismului împotriva bacteriilor și virusurilor, contribuind la sistemul imunitar.",
    },
    {
      title: "🍎 Cum putem avea grijă de ficat?",
      text:
        "Pentru un ficat sănătos este important să mâncăm echilibrat, să bem suficientă apă, să evităm consumul excesiv de grăsimi și zahăr.",
    },
    {
      title: "✨ Curiozități despre ficat",
      text:
        "Ficatul este singurul organ care se poate regenera parțial. Chiar dacă o parte este afectată, el se poate reface în timp.",
    },
  ],
},

 stomach: {
  name: "Stomacul",
  sections: [
    {
      title: "🍽️ Ce este stomacul?",
      text:
        "Stomacul este un organ important al sistemului digestiv. El primește alimentele de la esofag și începe procesul de digestie, transformând mâncarea într-o substanță semilichidă numită chim.",
    },
    {
      title: "📍 Localizarea stomacului",
      text:
        "Stomacul se află în partea superioară a abdomenului, sub coastele din stânga. El face legătura între esofag și intestinul subțire.",
    },
    {
      title: "🧩 Forma și structura stomacului",
      text:
        "Stomacul are forma unui sac muscular elastic. Pereții săi sunt formați din mai multe straturi de mușchi care îi permit să se contracte și să se relaxeze.",
    },
    {
      title: "⚙️ Digestia mecanică",
      text:
        "Prin contracțiile sale, stomacul amestecă alimentele și le zdrobește mecanic, facilitând acțiunea sucurilor digestive.",
    },
    {
      title: "🧪 Digestia chimică",
      text:
        "Digestia chimică are loc cu ajutorul sucurilor gastrice, care conțin acid clorhidric și enzime. Acestea descompun proteinele din alimente.",
    },
    {
      title: "🛡️ Protecția pereților stomacului",
      text:
        "Mucoasa stomacului este acoperită de un strat gros de mucus care îl protejează de acțiunea acidului gastric foarte puternic.",
    },
    {
      title: "⏳ Timpul de digestie",
      text:
        "Timpul petrecut de alimente în stomac variază în funcție de tipul de hrană. Alimentele ușoare se digeră mai repede, iar cele grase mai lent.",
    },
    {
      title: "➡️ Golirea stomacului",
      text:
        "Stomacul eliberează treptat chimul în intestinul subțire printr-o deschidere numită pilor, pentru a permite o digestie eficientă.",
    },
    {
      title: "🧠 Legătura cu creierul",
      text:
        "Stomacul comunică permanent cu creierul prin nervi și hormoni, influențând senzația de foame și sațietate.",
    },
    {
      title: "😋 Hormonii stomacului",
      text:
        "Stomacul produce hormoni, precum grelina, care stimulează senzația de foame.",
    },
    {
      title: "🍎 Importanța alimentației",
      text:
        "Alimentația echilibrată ajută stomacul să funcționeze corect. Mâncatul prea rapid sau în exces poate suprasolicita stomacul.",
    },
    {
      title: "😖 Probleme ale stomacului",
      text:
        "Stomacul poate fi afectat de afecțiuni precum gastrita sau ulcerul, care apar adesea din cauza alimentației necorespunzătoare sau a stresului.",
    },
    {
      title: "✨ Curiozități despre stomac",
      text:
        "Stomacul produce un acid suficient de puternic pentru a dizolva metale, dar este protejat de propriul strat de mucus.",
    },
  ],
},


  kidney: {
  name: "Rinichii",
  sections: [
    {
      title: "🚰 Ce sunt rinichii?",
      text:
        "Rinichii sunt organe foarte importante ale sistemului excretor. Ei au rolul de a curăța sângele și de a elimina substanțele nefolositoare din organism.",
    },
    {
      title: "📍 Unde se află rinichii?",
      text:
        "Rinichii se află în partea din spate a abdomenului, de o parte și de alta a coloanei vertebrale. Ei sunt protejați de mușchi și de coastele inferioare.",
    },
    {
      title: "🧹 Filtrarea sângelui",
      text:
        "Rinichii filtrează sângele în mod continuu. Ei elimină deșeurile și substanțele toxice rezultate din activitatea organismului.",
    },
    {
      title: "💧 Formarea urinei",
      text:
        "După filtrare, substanțele inutile sunt transformate în urină. Urina este apoi transportată către vezica urinară.",
    },
    {
      title: "🧩 Structura rinichilor",
      text:
        "Rinichii sunt alcătuiți din milioane de unități mici numite nefroni. Fiecare nefron are rolul de a filtra sângele.",
    },
    {
      title: "⚖️ Echilibrul apei și sărurilor",
      text:
        "Rinichii reglează cantitatea de apă și săruri din corp, menținând un echilibru necesar pentru buna funcționare a organismului.",
    },
    {
      title: "🩸 Rinichii și tensiunea arterială",
      text:
        "Rinichii ajută la reglarea tensiunii arteriale prin controlul cantității de apă din sânge.",
    },
    {
      title: "🧬 Rinichii și hormonii",
      text:
        "Rinichii produc hormoni care ajută la formarea globulelor roșii și la menținerea sănătății oaselor.",
    },
    {
      title: "🚽 Importanța urinării",
      text:
        "Urinarea regulată ajută la eliminarea toxinelor și la menținerea sănătății rinichilor.",
    },
    {
      title: "🍎 Cum putem avea grijă de rinichi?",
      text:
        "Pentru rinichi sănătoși este important să bem suficientă apă, să evităm excesul de sare și să avem o alimentație echilibrată.",
    },
    {
      title: "😖 Afecțiuni ale rinichilor",
      text:
        "Rinichii pot fi afectați de infecții sau pietre la rinichi, care pot provoca dureri și probleme de sănătate.",
    },
    {
      title: "✨ Curiozități despre rinichi",
      text:
        "Rinichii filtrează aproximativ 180 de litri de sânge pe zi, dar doar o mică parte devine urină.",
    },
  ],
},

pancreas: {
  name: "Pancreasul",
  sections: [
    {
      title: "🧬 Ce este pancreasul?",
      text:
        "Pancreasul este un organ important care face parte atât din sistemul digestiv, cât și din sistemul endocrin. El are un rol dublu în funcționarea organismului.",
    },
    {
      title: "📍 Unde se află pancreasul?",
      text:
        "Pancreasul se află în partea superioară a abdomenului, în spatele stomacului. El este conectat la intestinul subțire.",
    },
    {
      title: "⚙️ Rolul pancreasului în digestie",
      text:
        "Pancreasul produce enzime digestive care ajută la descompunerea proteinelor, grăsimilor și carbohidraților din alimente.",
    },
    {
      title: "🧪 Enzimele pancreatice",
      text:
        "Enzimele produse de pancreas sunt eliberate în intestinul subțire, unde continuă procesul de digestie început în stomac.",
    },
    {
      title: "🍬 Reglarea glicemiei",
      text:
        "Pancreasul produce hormoni importanți, precum insulina și glucagonul, care ajută la menținerea nivelului normal de zahăr din sânge.",
    },
    {
      title: "🩸 Insulina",
      text:
        "Insulina ajută celulele să folosească glucoza ca sursă de energie. Fără insulină, glucoza rămâne în sânge.",
    },
    {
      title: "⚖️ Glucagonul",
      text:
        "Glucagonul are rol opus insulinei. El crește nivelul de zahăr din sânge atunci când acesta este prea scăzut.",
    },
    {
      title: "🧠 Legătura cu alte organe",
      text:
        "Pancreasul lucrează împreună cu stomacul, ficatul și intestinele pentru a asigura o digestie corectă.",
    },
    {
      title: "😖 Afecțiuni ale pancreasului",
      text:
        "Pancreasul poate fi afectat de boli precum diabetul sau pancreatita, care pot influența digestia și nivelul glicemiei.",
    },
    {
      title: "🍎 Cum putem avea grijă de pancreas?",
      text:
        "Pentru un pancreas sănătos este important să mâncăm echilibrat, să evităm excesul de zahăr și grăsimi și să facem mișcare.",
    },
    {
      title: "✨ Curiozități despre pancreas",
      text:
        "Pancreasul produce zilnic cantități mari de enzime digestive necesare descompunerii alimentelor.",
    },
  ],
},

 intestines: {
  name: "Intestinele",
  sections: [
    {
      title: "🥦 Ce sunt intestinele?",
      text:
        "Intestinele sunt organe ale sistemului digestiv care au rolul de a continua digestia și de a absorbi substanțele nutritive din alimente.",
    },
    {
      title: "📍 Unde se află intestinele?",
      text:
        "Intestinele se află în abdomen, sub stomac, și sunt dispuse sub forma unor bucle lungi.",
    },
    {
      title: "🧩 Tipuri de intestine",
      text:
        "Există două tipuri principale de intestine: intestinul subțire și intestinul gros. Fiecare are un rol diferit în digestie.",
    },
    {
      title: "➡️ Intestinul subțire",
      text:
        "Intestinul subțire este locul unde are loc cea mai mare parte a digestiei și absorbției nutrienților, precum proteinele, carbohidrații și grăsimile.",
    },
    {
      title: "🧬 Vilozitățile intestinale",
      text:
        "Pereții intestinului subțire sunt acoperiți de vilozități, structuri mici care măresc suprafața de absorbție a nutrienților.",
    },
    {
      title: "♻️ Intestinul gros",
      text:
        "Intestinul gros absoarbe apa și sărurile minerale din resturile alimentare și formează materiile fecale.",
    },
    {
      title: "🦠 Flora intestinală",
      text:
        "Intestinele conțin bacterii benefice care ajută la digestie și la protejarea organismului împotriva bacteriilor dăunătoare.",
    },
    {
      title: "🚽 Eliminarea deșeurilor",
      text:
        "Resturile nefolositoare sunt eliminate din organism sub formă de materii fecale, prin procesul de defecație.",
    },
    {
      title: "⏳ Tranzitul intestinal",
      text:
        "Timpul în care alimentele trec prin intestine se numește tranzit intestinal și este important pentru o digestie sănătoasă.",
    },
    {
      title: "🍎 Cum putem avea intestine sănătoase?",
      text:
        "Pentru intestine sănătoase este important să consumăm fibre, să bem apă suficientă și să avem o alimentație echilibrată.",
    },
    {
      title: "😖 Probleme ale intestinelor",
      text:
        "Intestinele pot fi afectate de probleme precum constipația sau diareea, care apar adesea din cauza alimentației sau a infecțiilor.",
    },
    {
      title: "✨ Curiozități despre intestine",
      text:
        "Dacă ar fi întinse complet, intestinele ar avea o lungime de aproximativ 6–7 metri.",
    },
  ],
},

};


export default function OrganInfo() {
  const { organKey } = useParams();
  const navigate = useNavigate();

  const organ = ORGAN_INFO[organKey];

  if (!organ) {
    return (
      <div className="page">
        <p>Organ necunoscut.</p>
        <button onClick={() => navigate(-1)}>Înapoi</button>
      </div>
    );
  }

    
return (
  <div className="page organ-info">
    <h1>{organ.name}</h1>

    {organ.sections.map((section, index) => (
      <div className="info-box" key={index}>
        <h3>{section.title}</h3>
        <p>{section.text}</p>
      </div>
    ))}

    <button className="back-btn" onClick={() => navigate(-1)}>
      ⬅ Înapoi
    </button>
  </div>
);

}
