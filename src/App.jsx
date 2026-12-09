import { useState } from "react";
import { Printer, Upload, UserRound, Plus } from "lucide-react";

const fields = [
  ["वधूचे नाव", "कु. शिल्पा चंद्रकांत खेडगावकर"],
  ["वडिलांचे नाव", "श्री. चंद्रकांत विष्णू खेडगावकर"],
  ["वडिलांचा व्यवसाय", "सेवानिवृत्त — इंडियन ऑइल"],
  ["आईचे नाव", "श्रीमती रजनी खेडगावकर"],
  ["आईचा व्यवसाय", "गृहिणी"],
  ["कुळ", "वडनेरे"],
  ["जन्म तारीख", "०९ एप्रिल १९८८"],
  ["जन्म वेळ", "सायंकाळी ५:३५"],
  ["जन्म ठिकाण", "नाशिक"],
  ["उंची", "५ फूट ३ इंच"],
  ["मामा", "श्री. अरुण बाबुराव चौधरी — कळवा, मुंबई"],
  ["रक्तगट", "ओ निगेटिव्ह (O-ve)"],
  ["शिक्षण", "बी.ई. — यांत्रिक अभियांत्रिकी"],
  ["नोकरी", "पॅकर इंडिया लिमिटेड"],
  ["नोकरीचे ठिकाण", "बालेवाडी, पुणे"],
  ["वार्षिक उत्पन्न", "₹३५ लाख वार्षिक"],
  ["बहिणी", "३"],
  ["बहिणींचे कुटुंबीय", "श्री. संतोष शरद ढोडपकर — नाशिक; श्री. सुनील गणपत बाविस्कर — पिंपळगाव बसवंत; श्री. विशाल राजेंद्र भामरे — नाशिक"],
  ["मूळ गाव", "नाशिक"],
  ["पत्ता", "एन ४२, जे. सी. २/१/५, रायगड चौक, पवन नगर, सिडको, नाशिक – ४२२००८"],
  ["संपर्क", "श्री. सुनील बाविस्कर — +९१ ९८८१५ २९००१"],
  ["अपेक्षा", "उच्चशिक्षित, समजूतदार व अनुरूप वर अपेक्षित."]
];
export default function App() {
  const [photo, setPhoto] = useState("");
  const [extraRows, setExtraRows] = useState([]);
  const uploadPhoto = (event) => {
    const file = event.target.files?.[0];
    if (file) setPhoto(URL.createObjectURL(file));
  };
  const editOnDoubleClick = (event) => {
    if (event.target.closest("button,label,input,img")) return;
    const el = event.target.closest("[data-editable]");
    if (!el) return;
    el.contentEditable = "true";
    el.classList.add("editing");
    el.focus();
    const finish = () => { el.contentEditable = "false"; el.classList.remove("editing"); el.removeEventListener("blur", finish); };
    el.addEventListener("blur", finish);
  };
  const addRow = () => setExtraRows(rows => [...rows, {id:Date.now(),label:"नवीन माहिती",value:"येथे माहिती लिहा"}]);
  return <main className="page-shell">
    <div className="toolbar">
      <span>विवाह परिचयपत्र</span>
      <div className="toolbar-actions">
        <button className="secondary-action" onClick={addRow}><Plus size={16}/> माहिती जोडा</button>
        <button onClick={() => window.print()}><Printer size={16}/> प्रिंट / PDF</button>
      </div>
    </div>
    <p className="edit-hint">कोणताही मजकूर बदलण्यासाठी त्यावर दोनदा क्लिक करा. नवीन ओळ जोडण्यासाठी “माहिती जोडा” निवडा.</p>
    <article className="biodata" onDoubleClick={editOnDoubleClick}>
      <div className="auspicious" data-editable>॥ श्री गणेशाय नमः ॥</div>
      <header className="biodata-header">
        <div className="title-area">
          <h1 data-editable>परिचय पत्र</h1>
          <p data-editable>वधू परिचय</p>
        </div>
        <label className="photo-frame" htmlFor="photo-upload">
          {photo ? <img src={photo} alt="वधूचे छायाचित्र"/> : <><UserRound size={38}/><span>वधूचे छायाचित्र</span><small><Upload size={13}/> फोटो निवडा</small></>}
        </label>
        <input id="photo-upload" className="file-input" type="file" accept="image/*" onChange={uploadPhoto}/>
      </header>
      <div className="details-list">
        {fields.map(([label,value],i) => <div className="detail-row" key={i}>
          <div className="detail-label" data-editable>{label}</div><div className="detail-colon">:-</div><div className="detail-value" data-editable>{value}</div>
        </div>)}
        {extraRows.map(row => <div className="detail-row" key={row.id}>
          <div className="detail-label" data-editable suppressContentEditableWarning>{row.label}</div><div className="detail-colon">:-</div><div className="detail-value" data-editable suppressContentEditableWarning>{row.value}</div>
        </div>)}
      </div>
      <div className="biodata-footer" data-editable>कु. शिल्पा चंद्रकांत खेडगावकर</div>
    </article>
    <p className="screen-note">PDF साठी प्रिंट निवडा आणि ब्राउझरमधील “Headers and footers” पर्याय बंद ठेवा.</p>
  </main>;
}
