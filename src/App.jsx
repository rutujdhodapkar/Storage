import { useState } from "react";
import { Printer, Upload, UserRound } from "lucide-react";

const p = {
  name: "शिल्पा चंद्रकांत खेडगावकर",
  dob: "०९ एप्रिल १९८८", time: "सायंकाळी ५:३५", birthPlace: "नाशिक, महाराष्ट्र",
  height: "५ फूट ३ इंच", blood: "ओ निगेटिव्ह (O-ve)", clan: "वडनेरे",
  education: "बी.ई. (यांत्रिक अभियांत्रिकी)", company: "पॅकर इंडिया लिमिटेड (PACCAR India Limited)",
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
  const uploadPhoto = (event) => {
    const file = event.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };
  return <main className="page-shell">
      <div className="toolbar"><span>विवाह परिचयपत्र</span><button onClick={() => window.print()}><Printer size={16}/> प्रिंट करा / PDF जतन करा</button></div>
      <article className="biodata">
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
          <div className="data-grid">
            <Row label="जन्मतारीख" value={p.dob}/><Row label="जन्मवेळ" value={p.time}/>
            <Row label="जन्मस्थळ" value={p.birthPlace}/><Row label="उंची" value={p.height}/>
            <Row label="रक्तगट" value={p.blood}/><Row label="गोत्र / कुळ" value={p.clan}/>
            <Row label="मूळ गाव" value={p.native}/>
          </div>
        </Section>
        <Section title="शिक्षण व नोकरीविषयक माहिती">
          <div className="data-grid">
            <Row label="शिक्षण" value={p.education}/><Row label="कंपनी" value={p.company}/>
            <Row label="नोकरीचे ठिकाण" value={p.location}/><Row label="वार्षिक उत्पन्न" value={p.income}/>
          </div>
        </Section>
        <Section title="कौटुंबिक माहिती">
          <div className="data-grid">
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
          <div className="data-grid contact-grid">
            <Row label="निवासी पत्ता" value={p.address}/>
            <Row label="संपर्क व्यक्ती" value={p.contact}/>
            <Row label="संपर्क क्रमांक" value={p.phone}/>
          </div>
        </Section>
        <section className="preference"><h2>अपेक्षित जीवनसाथी</h2><p>{p.preference}</p></section>
        <footer className="resume-footer">शिल्पा चंद्रकांत खेडगावकर <span>•</span> नाशिक, महाराष्ट्र</footer>
      </article>
      <p className="screen-note">वरील चौकटीत छायाचित्र जोडा. A4 आकारातील प्रत तयार करण्यासाठी “प्रिंट करा / PDF जतन करा” निवडा.</p>
    </main>;
}
