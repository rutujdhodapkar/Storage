import { useEffect, useRef, useState } from "react";
import { Printer, Upload, UserRound, Plus, Minus, RotateCcw, Move, Columns3, Trash2 } from "lucide-react";

const initialFields = [
  ["वधूचे नाव", "कु. शिल्पा चंद्रकांत खेडगावकर"],
  ["वडिलांचे नाव", "श्री. चंद्रकांत विष्णू खेडगावकर"],
  ["", "सेवानिवृत्त — इंडियन ऑइल, नाशिक"],
  ["कुळ", "वडनेरे"], ["जन्म तारीख", "०९ एप्रिल १९८८"], ["जन्म वेळ", "सायंकाळी ५:३५"],
  ["जन्म ठिकाण", "नाशिक"], ["उंची", "५ फूट ३ इंच"],
  ["मामा", "श्री. अरुण बाबुराव चौधरी — कळवा, मुंबई"],
  ["रक्तगट", "ओ निगेटिव्ह"], ["शिक्षण", "बी.ई. — यांत्रिक अभियांत्रिकी"],
  ["नोकरी", "पॅकर इंडिया लिमिटेड"], ["नोकरीचे ठिकाण", "बालेवाडी, पुणे"],
  ["वार्षिक उत्पन्न", "₹३५ लाख वार्षिक"],
  ["वडिलांचा पत्ता", "एन ४२, जे. सी. २/१/५, रायगड चौक, पवन नगर, सिडको, नाशिक – ४२२००८"],
  ["संपर्क", "श्री. सुनील बाविस्कर — +९१ ९८८१५ २९००१"],
  ["अपेक्षा", "उच्चशिक्षित, समजूतदार व अनुरूप वर अपेक्षित."]
].map((r,i)=>({id:"row-"+i,label:r[0],value:r[1],colon:true}));

export default function App() {
  const [photo,setPhoto]=useState("");
  const [rows,setRows]=useState(initialFields);
  const [columns,setColumns]=useState(1);\n  const [pageColor,setPageColor]=useState("#fffdf8");\n  const palettes=[{name:"क्लासिक",value:"#fffdf8"},{name:"आयव्हरी",value:"#f6f0e5"},{name:"उबदार क्रीम",value:"#fff4df"},{name:"सॉफ्ट रोज",value:"#f9eeee"},{name:"सेज",value:"#eef3e9"},{name:"स्काय",value:"#edf3f8"}];
  const [photoBox,setPhotoBox]=useState({x:570,y:112,w:170,h:205,r:24});
  const [scale,setScale]=useState(1);
  const [dragId,setDragId]=useState(null);
  const [showPhotoTools,setShowPhotoTools]=useState(false);
  const canvasWrap=useRef(null);
  const drag=useRef(null);

  useEffect(()=>{
    const measure=()=>{if(canvasWrap.current){const available=canvasWrap.current.clientWidth-12;setScale(Math.min(1,available/794));}};
    measure();const observer=new ResizeObserver(measure);if(canvasWrap.current)observer.observe(canvasWrap.current);
    window.addEventListener("resize",measure);return()=>{observer.disconnect();window.removeEventListener("resize",measure);};
  },[]);

  const uploadPhoto=e=>{const f=e.target.files?.[0];if(f){setPhoto(URL.createObjectURL(f));setShowPhotoTools(true);}};
  const editOnDoubleClick=e=>{
    if(e.target.closest("button,label,input,img,.photo-frame"))return;
    const el=e.target.closest("[data-editable]");if(!el)return;
    el.contentEditable="true";el.classList.add("editing");el.focus();
    const finish=()=>{el.contentEditable="false";el.classList.remove("editing");el.removeEventListener("blur",finish);};
    el.addEventListener("blur",finish);
  };
  const addRow=()=>setRows(v=>[...v,{id:"row-"+Date.now(),label:"नवीन माहिती",value:"येथे माहिती लिहा",colon:true}]);\n  const toggleColon=id=>setRows(v=>v.map(r=>r.id===id?{...r,colon:!r.colon}:r));
  const startPhotoDrag=e=>{if(e.target.closest("button"))return;e.preventDefault();drag.current={x:e.clientX,y:e.clientY,originX:photoBox.x,originY:photoBox.y};e.currentTarget.setPointerCapture(e.pointerId);};
  const movePhoto=e=>{if(!drag.current)return;const d=drag.current;setPhotoBox(v=>({...v,x:Math.max(0,Math.min(794-v.w,d.originX+(e.clientX-d.x)/scale)),y:Math.max(0,Math.min(1123-v.h,d.originY+(e.clientY-d.y)/scale))}));};
  const stopPhoto=()=>{drag.current=null;};
  const reorder=(targetId)=>{if(!dragId||dragId===targetId)return;setRows(old=>{const a=[...old],from=a.findIndex(x=>x.id===dragId),to=a.findIndex(x=>x.id===targetId);if(from<0||to<0)return old;const [item]=a.splice(from,1);a.splice(to,0,item);return a;});setDragId(null);};
  const updateRow=(id,key,value)=>setRows(v=>v.map(r=>r.id===id?{...r,[key]:value}:r));
  const addColumn=()=>setColumns(v=>Math.min(3,v+1));
  const removeColumn=()=>setColumns(v=>Math.max(1,v-1));

  return <main className="page-shell">
    <div className="toolbar">
      <span>विवाह परिचयपत्र संपादक</span>
      <div className="toolbar-actions">
        <button className="secondary-action" onClick={addRow}><Plus size={15}/> ओळ जोडा</button>
        <button className="secondary-action" onClick={removeColumn} disabled={columns===1}><Minus size={15}/></button>
        <button className="secondary-action" onClick={addColumn} disabled={columns===3}><Columns3 size={15}/> स्तंभ {columns}</button>
        <button onClick={()=>window.print()}><Printer size={15}/> PDF / प्रिंट</button>
      </div>
    </div>
    <div className="color-editor"><strong>पानाचा रंग</strong>{palettes.map(p=><button key={p.value} className={pageColor===p.value?"active":""} title={p.name} onClick={()=>setPageColor(p.value)}><i style={{background:p.value}}/>{p.name}</button>)}<label className="custom-color">कस्टम रंग <input type="color" value={pageColor} onChange={e=>setPageColor(e.target.value)}/></label></div>\n    <div className="editor-help">फोटो हलवण्यासाठी त्याला ड्रॅग करा. फोटोचा आकार/कोपरे खाली बदला. ओळी ड्रॅग करून क्रम बदला. मजकूर बदलण्यासाठी दोनदा क्लिक करा.</div>
    <div className="photo-editor">
      <label className="upload-control" htmlFor="photo-upload"><Upload size={15}/> फोटो अपलोड करा</label>
      <input id="photo-upload" className="file-input" type="file" accept="image/*" onChange={uploadPhoto}/>
      {showPhotoTools&&<div className="photo-controls">
        <label>रुंदी <input type="range" min="80" max="300" value={photoBox.w} onChange={e=>setPhotoBox(v=>({...v,w:+e.target.value,x:Math.min(v.x,794-(+e.target.value))}))}/></label>
        <label>उंची <input type="range" min="90" max="340" value={photoBox.h} onChange={e=>setPhotoBox(v=>({...v,h:+e.target.value,y:Math.min(v.y,1123-(+e.target.value))}))}/></label>
        <label>कोपऱ्यांची वक्रता <input type="range" min="0" max="90" value={photoBox.r} onChange={e=>setPhotoBox(v=>({...v,r:+e.target.value}))}/></label>
        <button className="secondary-action" onClick={()=>setPhotoBox({x:570,y:112,w:170,h:205,r:24})}><RotateCcw size={14}/> रीसेट</button>
      </div>}
    </div>
    <div className="canvas-viewport" ref={canvasWrap}>
      <div className="canvas-scaler" style={{width:794*scale,height:1123*scale}}>
        <article className="biodata" style={{transform:"scale("+scale+")",backgroundColor:pageColor}} onDoubleClick={editOnDoubleClick}>
          <div className="auspicious" data-editable>॥ श्री गणेशाय नमः ॥</div>
          <header className="biodata-header"><h1 data-editable>परिचय पत्र</h1></header>
          <div className="photo-frame" style={{left:photoBox.x,top:photoBox.y,width:photoBox.w,height:photoBox.h,borderRadius:photoBox.r, touchAction:"none"}} onPointerDown={startPhotoDrag} onPointerMove={movePhoto} onPointerUp={stopPhoto} onPointerCancel={stopPhoto}>
            {photo?<img src={photo} alt="वधूचे छायाचित्र"/>:<div className="photo-placeholder"><UserRound size={42}/><span>वधूचे छायाचित्र</span><small><Move size={12}/> ड्रॅग करा</small></div>}
            <span className="photo-move-hint"><Move size={12}/></span>
          </div>
          <div className="details-list" style={{"--columns":columns}}>
            {rows.map(row=><div className="detail-row" key={row.id} draggable onDragStart={()=>setDragId(row.id)} onDragOver={e=>e.preventDefault()} onDrop={()=>reorder(row.id)} onDragEnd={()=>setDragId(null)} data-rowid={row.id} style={{opacity:dragId===row.id ? .45 : 1}}>
              <span className="row-grip" title="ओळ हलवा">⠿</span>
              <div className="detail-label" data-editable>{row.label}</div><div className="detail-colon" data-editable contentEditable suppressContentEditableWarning={true} style={{visibility:row.colon?"visible":"hidden"}}>:-</div><div className="detail-value multiline-edit" data-editable>{row.value}</div>
              <span className="row-actions"><button className="toggle-colon" onClick={()=>toggleColon(row.id)} title=":- दाखवा / लपवा">{row.colon?" :-":" + "}</button><button className="delete-row" onClick={()=>setRows(v=>v.filter(x=>x.id!==row.id))} title="ओळ काढा"><Trash2 size={12}/></button></span>
            </div>)}
          </div>
          <div className="biodata-footer" data-editable>कु. शिल्पा चंद्रकांत खेडगावकर</div>
        </article>
      </div>
    </div>
    <p className="screen-note">PDF साठी प्रिंट निवडा आणि ब्राउझरमधील “Headers and footers” पर्याय बंद ठेवा. A4 पान लहान स्क्रीनवरही पूर्ण आकारमानाच्या प्रमाणात दिसेल.</p>
  </main>;
}
