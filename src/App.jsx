import { useState } from "react";
import { Printer, Upload, UserRound, Plus, Columns3 } from "lucide-react";

const p = {
  name: "शिल्पा चंद्रकांत खेडगावकर",
  dob: "०९ एप्रिल १९८८", time: "सायंकाळी ५:३५", birthPlace: "नाशिक, महाराष्ट्र",
  height: "५ फूट ३ इंच", blood: "ओ निगेटिव्ह", clan: "वडनेरे",
  education: "बी.ई. (यांत्रिक अभियांत्रिकी)", company: "पॅकर इंडिया लिमिटेड",
  location: "बालेवाडी, पुणे", income: "₹३५ लाख वार्षिक",
  father: "श्री. चंद्रकांत विष्णू खेडगावकर", fatherWork: "सेवानिवृत्त — इंडियन ऑइल",
  mother: "श्रीमती रजनी खेडगावकर", motherWork: "गृहिणी",
  native: "नाशिक", sisters: "३",
  uncle: "श्री. अरुण बाबुराव चौधरी", unclePlace: "कळवा, मुंबई",
  address: "एन ४२, जे. सी. २/१/५, रायगड चौक, पवन नगर, सिडको, नाशिक – ४२२००८",
  contact: "श्री. सुनील बाविस्कर", phone: "+९१ ९८८१५ २९००१",
  preference: "सुशिक्षित, समजूतदार आणि सुसंस्कृत कुटुंबातील अनुरूप वर अपेक्षित."
};
const relatives = [
  ["श्री. संतोष शरद ढोडपकर", "नाशिक"],
  ["श्री. सुनील गणपत बाविस्कर", "पिंपळगाव बसवंत, नाशिक"],
  ["श्री. विशाल राजेंद्र भामरे", "नाशिक"]
];
function Section({ title, children }) {
  return <section className="resume-section"><h2>{title}</h2><div className="section-body">{children}</div></section>;
}
function Row({ label, value }) {
  return <div className="data-row"><span>{label}</span><strong>{value}</strong></div>;
}
export default function App() {
  const [photo, setPhoto] = useState("");
  const [extraRows, setExtraRows] = useState([]);
  const [columns, setColumns] = useState(2);
  const uploadPhoto = (event) => {
    const file = event.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };
  const enableInlineEdit = (event) => {
    if (event.target.closest("button, label, input, img")) return;
    const target = event.target.closest("h1,h2,p,span,strong,small");
    if (!target || target.closest(".toolbar")) return;
    target.contentEditable = "true";
    target.classList.add("editing");
    target.focus();
    const finish = () => {
      target.contentEditable = "false";
      target.classList.remove("editing");
      target.removeEventListener("blur", finish);
      target.removeEventListener("keydown", onKey);
    };
    const onKey = (keyEvent) => {
      if (keyEvent.key === "Enter" && !keyEvent.shiftKey) {
        keyEvent.preventDefault();
        target.blur();
      }
      if (keyEvent.key === "Escape") target.blur();
    };
    target.addEventListener("blur", finish);
    target.addEventListener("keydown", onKey);
  };
  const addRow = () => setExtraRows(rows => [...rows, { id: Date.now(), label: "नवीन माहिती", value: "येथे माहिती लिहा" }]);
  const updateExtra = (id, key, value) => setExtraRows(rows => rows.map(row => row.id === id ? { ...row, [key]: value } : row));
  return <main className="page-shell">
      <div className="toolbar"><span>विवाह परिचयपत्र</span><div className="toolbar-actions"><button className="secondary-action" onClick={addRow}><Plus size={16}/> नवीन ओळ</button><button className="secondary-action" onClick={() => setColumns(c => c === 3 ? 2 : c + 1)}><Columns3 size={16}/> {columns} स्तंभ</button><button onClick={() => window.print()}><Printer size={16}/> प्रिंट करा / PDF जतन करा</button></div></div>
      <p className="edit-hint">मजकूर बदलण्यासाठी त्यावर दोनदा क्लिक करा. नवीन माहिती जोडण्यासाठी वरील बटणे वापरा.</p>
      <article className="biodata" onDoubleClick={enableInlineEdit}>
        <header className="resume-header">
          <div className="heading-copy">
            <p className="document-label">विवाह परिचयपत्र</p>
            <h1>{p.name}</h1>
            <p className="header-subtitle">वैयक्तिक • शैक्षणिक • कौटुंबिक माहिती</p>
          </div>
          <label className="photo-frame" htmlFor="photo-upload">
            {photo ? <img src={photo} alt="अपलोड केलेले छायाचित्र" /> : <><UserRound size={34}/><span>येथे छायाचित्र<br/>जोडा</span><small><Upload size={12}/> फोटो निवडा</small></>}
          </label>
          <input id="photo-upload" className="file-input" type="file" accept="image/*" onChange={uploadPhoto}/>
        </header>
        <Section title="वैयक्तिक माहिती">
          <div className="data-grid" style={{"--grid-columns":columns}}>
            <Row label="जन्मतारीख" value={p.dob}/><Row label="जन्मवेळ" value={p.time}/>
            <Row label="जन्मस्थळ" value={p.birthPlace}/><Row label="उंची" value={p.height}/>
            <Row label="रक्तगट" value={p.blood}/><Row label="गोत्र / कुळ" value={p.clan}/>
            <Row label="मूळ गाव" value={p.native}/>
          </div>
        </Section>
        <Section title="शिक्षण व नोकरीविषयक माहिती">
          <div className="data-grid" style={{"--grid-columns":columns}}>
            <Row label="शिक्षण" value={p.education}/><Row label="कंपनी" value={p.company}/>
            <Row label="नोकरीचे ठिकाण" value={p.location}/><Row label="वार्षिक उत्पन्न" value={p.income}/>
          </div>
        </Section>
        <Section title="कौटुंबिक माहिती">
          <div className="data-grid" style={{"--grid-columns":columns}}>
            <Row label="वडिलांचे नाव" value={p.father}/><Row label="वडिलांचा व्यवसाय" value={p.fatherWork}/>
            <Row label="आईचे नाव" value={p.mother}/><Row label="आईचा व्यवसाय" value={p.motherWork}/>
            <Row label="बहिणी" value={p.sisters}/><Row label="मामा" value={p.uncle}/>
            <Row label="मामांचे राहण्याचे ठिकाण" value={p.unclePlace}/>
          </div>
        </Section>
        <Section title="बहिणींच्या कुटुंबीयांची माहिती">
          <div className="relatives">
            {relatives.map(([name, place]) => <div className="relative-row" key={name}><strong>{name}</strong><span>{place}</span></div>)}
          </div>
        </Section>
        <Section title="पत्ता व संपर्क">
          <div className="data-grid contact-grid" style={{"--grid-columns":columns}}>
            <Row label="निवासी पत्ता" value={p.address}/>
            <Row label="संपर्क व्यक्ती" value={p.contact}/>
            <Row label="संपर्क क्रमांक" value={p.phone}/>
          </div>
        </Section>
        {extraRows.length > 0 && <Section title="अतिरिक्त माहिती">
          <div className="data-grid" style={{"--grid-columns":columns}}>
            {extraRows.map(row => <div className="data-row" key={row.id}><span contentEditable suppressContentEditableWarning onBlur={e => updateExtra(row.id,"label",e.currentTarget.textContent)}>{row.label}</span><strong contentEditable suppressContentEditableWarning onBlur={e => updateExtra(row.id,"value",e.currentTarget.textContent)}>{row.value}</strong></div>)}
          </div>
        </Section>}
        <section className="preference"><h2>अपेक्षित जीवनसाथी</h2><p>{p.preference}</p></section>
        <footer className="resume-footer">शिल्पा चंद्रकांत खेडगावकर <span>•</span> नाशिक, महाराष्ट्र</footer>
      </article>
      <p className="screen-note">छायाचित्र जोडण्यासाठी चौकटीवर क्लिक करा. PDF जतन करताना प्रिंट सेटिंग्जमध्ये “Headers and footers” बंद करा.</p>
    </main>;
}
