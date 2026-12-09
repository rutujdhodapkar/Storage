import { useEffect, useState } from "react";
import { Printer, Upload, UserRound } from "lucide-react";

const p = {
  name: "Ms. Shilpa Chandrakant Khedgaonkar",
  dob: "09 April 1988", time: "5:35 PM", birthPlace: "Nashik, Maharashtra",
  height: "5 ft 3 in", blood: "O Negative (O-ve)", clan: "Vadnere",
  education: "B.E. Mechanical", company: "PACCAR India Limited",
  location: "Balewadi, Pune", income: "₹35 lakh per annum",
  father: "Mr. Chandrakant Vishnu Khedgaonkar", fatherWork: "Retired — Indian Oil",
  mother: "Mrs. Rajni Khedgoankar", motherWork: "Homemaker",
  native: "Nashik", sisters: "3",
  uncle: "Mr. Arun Baburao Chaudhari", unclePlace: "Kalwa, Mumbai",
  address: "N 42, J. C. 2/1/5, Raigad Chowk, Pawan Nagar, CIDCO, Nashik – 422008",
  contact: "Mr. Sunil Baviskar", phone: "+91 98815 29001",
  preference: "A well-educated, compatible groom from a well-educated family."
};
const relatives = [
  ["Mr. Santosh Sharad Dhodapkar", "Nashik"],
  ["Mr. Sunil Ganpat Baviskar", "Pimpalgaon Baswant, Nashik"],
  ["Mr. Vishal Rajendra Bhamare", "Nashik"]
];
function Section({ title, children }) {
  return <section className="resume-section"><h2>{title}</h2><div className="section-body">{children}</div></section>;
}
function Row({ label, value }) {
  return <div className="data-row"><span>{label}</span><strong>{value}</strong></div>;
}
export default function App() {
  const [photo, setPhoto] = useState("");
  const [showNotice, setShowNotice] = useState(true);
  useEffect(() => {
    const timeout = window.setTimeout(() => setShowNotice(false), 3000);
    return () => window.clearTimeout(timeout);
  }, []);
  const uploadPhoto = (event) => {
    const file = event.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };
  return <>
    {showNotice && <div style={{position:"fixed",inset:0,zIndex:9999,display:"grid",placeItems:"center",padding:20,background:"rgba(12,22,40,.62)"}}>
      <div role="dialog" aria-modal="true" style={{width:"min(420px,100%)",background:"#fff",borderRadius:16,padding:"28px 24px",textAlign:"center",boxShadow:"0 20px 60px rgba(0,0,0,.25)"}}>
        <div style={{fontSize:34,marginBottom:12}}>🔒</div>
        <h2 style={{margin:"0 0 10px",fontSize:21,color:"#172b4d"}}>अजून पेमेंट झालेले नाही!</h2>
        <p style={{margin:"0 0 18px",lineHeight:1.6,color:"#4b5563"}}>बायोडाटा अनलॉक करण्यासाठी कृपया शुल्क भरा.</p>
        <button onClick={() => setShowNotice(false)} style={{border:0,borderRadius:8,padding:"11px 22px",background:"#17365d",color:"#fff",fontWeight:600,cursor:"pointer"}}>ठीक आहे, बायोडाटा पाहा</button>
        <p style={{fontSize:11,color:"#9ca3af",margin:"14px 0 0"}}>ही केवळ गंमत आहे. कोणतेही पेमेंट आवश्यक नाही.</p>
      </div>
    </div>}
    <main className="page-shell">
      <div className="toolbar"><span>MATRIMONIAL BIODATA</span><button onClick={() => window.print()}><Printer size={16}/> Print / Save PDF</button></div>
      <article className="biodata">
        <header className="resume-header">
          <div className="heading-copy">
            <p className="document-label">MATRIMONIAL BIODATA</p>
            <h1>{p.name}</h1>
            <p className="header-subtitle">Personal • Educational • Family Details</p>
          </div>
          <label className="photo-frame" htmlFor="photo-upload">
            {photo ? <img src={photo} alt="Uploaded profile" /> : <><UserRound size={34}/><span>PASTE / UPLOAD<br/>PHOTOGRAPH</span><small><Upload size={12}/> Choose photo</small></>}
          </label>
          <input id="photo-upload" className="file-input" type="file" accept="image/*" onChange={uploadPhoto}/>
        </header>
        <Section title="PERSONAL DETAILS">
          <div className="data-grid">
            <Row label="Date of Birth" value={p.dob}/><Row label="Time of Birth" value={p.time}/>
            <Row label="Place of Birth" value={p.birthPlace}/><Row label="Height" value={p.height}/>
            <Row label="Blood Group" value={p.blood}/><Row label="Clan / Kul" value={p.clan}/>
            <Row label="Native Place" value={p.native}/>
          </div>
        </Section>
        <Section title="EDUCATION & PROFESSIONAL DETAILS">
          <div className="data-grid">
            <Row label="Education" value={p.education}/><Row label="Company" value={p.company}/>
            <Row label="Work Location" value={p.location}/><Row label="Annual Income" value={p.income}/>
          </div>
        </Section>
        <Section title="FAMILY DETAILS">
          <div className="data-grid">
            <Row label="Father's Name" value={p.father}/><Row label="Father's Occupation" value={p.fatherWork}/>
            <Row label="Mother's Name" value={p.mother}/><Row label="Mother's Occupation" value={p.motherWork}/>
            <Row label="Sisters" value={p.sisters}/><Row label="Maternal Uncle" value={p.uncle}/>
            <Row label="Uncle's Residence" value={p.unclePlace}/>
          </div>
        </Section>
        <Section title="DETAILS OF SISTERS' FAMILIES">
          <div className="relatives">
            {relatives.map(([name, place]) => <div className="relative-row" key={name}><strong>{name}</strong><span>{place}</span></div>)}
          </div>
        </Section>
        <Section title="ADDRESS & CONTACT">
          <div className="data-grid contact-grid">
            <Row label="Residential Address" value={p.address}/>
            <Row label="Contact Person" value={p.contact}/>
            <Row label="Contact Number" value={p.phone}/>
          </div>
        </Section>
        <section className="preference"><h2>EXPECTED LIFE PARTNER</h2><p>{p.preference}</p></section>
        <footer className="resume-footer">SHILPA CHANDRAKANT KHEDGAONKAR <span>•</span> NASHIK, MAHARASHTRA</footer>
      </article>
      <p className="screen-note">Upload a photograph using the box above. Use “Print / Save PDF” to create a clean A4 copy.</p>
    </main>
  </>;
}
