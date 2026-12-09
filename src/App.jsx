import { useEffect, useRef, useState } from "react";
import { Printer, Upload, UserRound, Plus, Minus, RotateCcw, Move, Columns3, Trash2, GripVertical } from "lucide-react";

const initialFields = [
["मुलीचे नाव","कु. शिल्पा चंद्रकांत खेडगावकर"],
["वडिलांचे नाव","श्री. चंद्रकांत विष्णू खेडगावकर"],
["वडिलांचा व्यवसाय","निवृत्त (Indian Oil)"],
["मूळ गाव","नाशिक"],
["आईचे नाव","Mrs. Rajni Khedgoankar"],
["आईचा व्यवसाय","Homemaker"],
["कुळ","वडनेरे"],
["जन्मतारीख","०९ एप्रिल १९८८"],
["जन्मवेळ","दुपारी ५ वाजून ३५ मिनिटे"],
["जन्मस्थळ","नाशिक"],
["उंची","५ फूट ३ इंच"],
["रक्तगट","O Negative (O-ve)"],
["शैक्षणिक पात्रता","B.E. Mechanical"],
["नोकरी","PACCAR India Limited, बालेवाडी, पुणे"],
["वार्षिक उत्पन्न","₹३५ लाख"],
["बहिणी","तीन"],
["जावई १","श्री. संतोष शरद धोडपकर (नाशिक)"],
["जावई २","श्री. सुनील गणपत बाविस्कर (पिंपळगाव बसवंत, नाशिक)"],
["जावई ३","श्री. विशाल राजेंद्र भामरे (नाशिक)"],
["मामा","श्री. अरुण बाबूराव चौधरी, कळवा, मुंबई"],
["वडिलांचा पत्ता","एन ४२, जे. सी. २/१/५, रायगड चौक, पवन नगर, सिडको, नाशिक – ४२२००८."],
["संपर्क व्यक्ती","श्री. सुनील बाविस्कर"],
["संपर्क क्रमांक","+91 98815 29001"],
["अपेक्षा","उच्चशिक्षित, अनुरूप व सुशिक्षित कुटुंबातील वर."]
].map((r,i)=>({id:"row-"+i,label:r[0],value:r[1],colon:true,column:i<12?0:1,line:true}));

export default function App(){
 const [photo,setPhoto]=useState("");
 const [rows,setRows]=useState(initialFields);
 const [columns,setColumns]=useState([0,1]);
 const [activeColumn,setActiveColumn]=useState(0);
 const [showLines,setShowLines]=useState(true);
 const [pageColor,setPageColor]=useState("#fffdf8");
 const palettes=[{name:"क्लासिक",value:"#fffdf8"},{name:"आयव्हरी",value:"#f6f0e5"},{name:"उबदार क्रीम",value:"#fff4df"},{name:"सॉफ्ट रोज",value:"#f9eeee"},{name:"सेज",value:"#eef3e9"},{name:"स्काय",value:"#edf3f8"}];
 const [photoBox,setPhotoBox]=useState({x:620,y:24,w:125,h:155,r:18});
 const [scale,setScale]=useState(1);
 const [dragId,setDragId]=useState(null);
 const [showPhotoTools,setShowPhotoTools]=useState(false);
 const canvasWrap=useRef(null),drag=useRef(null);
 // Netlify injects its promotional badge as .nl-wrap. Remove it if present now
 // and watch for late injection after the app has mounted.
 useEffect(()=>{
  const removeNetlifyBadge=()=>document.querySelectorAll(".nl-wrap").forEach(node=>node.remove());
  removeNetlifyBadge();
  const observer=new MutationObserver(removeNetlifyBadge);
  observer.observe(document.documentElement,{childList:true,subtree:true});
  return()=>observer.disconnect();
 },[]);
 useEffect(()=>{const measure=()=>{if(canvasWrap.current)setScale(Math.min(1,(canvasWrap.current.clientWidth-12)/794));};measure();const ro=new ResizeObserver(measure);if(canvasWrap.current)ro.observe(canvasWrap.current);window.addEventListener("resize",measure);return()=>{ro.disconnect();window.removeEventListener("resize",measure);};},[]);
 const uploadPhoto=e=>{const f=e.target.files?.[0];if(f){setPhoto(URL.createObjectURL(f));setShowPhotoTools(true);}};
 const editOnDoubleClick=e=>{if(e.target.closest("button,label,input,img,.photo-frame"))return;const el=e.target.closest("[data-editable]");if(!el)return;el.contentEditable="true";el.classList.add("editing");el.focus();const finish=()=>{el.contentEditable="false";el.classList.remove("editing");el.removeEventListener("blur",finish);};el.addEventListener("blur",finish);};
 const addColumn=()=>{if(columns.length>=3)return;const id=Math.max(...columns)+1;setColumns(v=>[...v,id]);setActiveColumn(id);};
 const removeColumn=()=>{if(columns.length<=1)return;const id=activeColumn;setRows(v=>v.filter(r=>r.column!==id));const next=columns.filter(c=>c!==id);setColumns(next);setActiveColumn(next[0]);};
 const addRow=()=>setRows(v=>[...v,{id:"row-"+Date.now(),label:"नवीन माहिती",value:"येथे माहिती लिहा",colon:true,column:activeColumn}]);
 const toggleColon=id=>setRows(v=>v.map(r=>r.id===id?{...r,colon:!r.colon}:r));
 const toggleLine=id=>setRows(v=>v.map(r=>r.id===id?{...r,line:!(r.line!==false)}:r));
 const startPhotoDrag=e=>{e.preventDefault();drag.current={x:e.clientX,y:e.clientY,ox:photoBox.x,oy:photoBox.y};e.currentTarget.setPointerCapture(e.pointerId);};
 const movePhoto=e=>{if(!drag.current)return;const d=drag.current;setPhotoBox(v=>({...v,x:Math.max(0,Math.min(794-v.w,d.ox+(e.clientX-d.x)/scale)),y:Math.max(0,Math.min(1123-v.h,d.oy+(e.clientY-d.y)/scale))}));};
 const startPhotoResize=(e,corner)=>{e.preventDefault();e.stopPropagation();drag.current={mode:"resize",corner,x:e.clientX,y:e.clientY,box:{...photoBox}};e.currentTarget.setPointerCapture(e.pointerId);};
 const resizePhoto=e=>{const d=drag.current;if(!d||d.mode!=="resize")return;const dx=(e.clientX-d.x)/scale,dy=(e.clientY-d.y)/scale;const ratio=d.box.w/d.box.h;let dw=(d.corner.includes("e")?dx:-dx),dh=(d.corner.includes("s")?dy:-dy);let delta=Math.abs(dw)>Math.abs(dh*ratio)?dw:dh*ratio;let w=Math.max(80,Math.min(340,d.box.w+delta)),h=w/ratio;if(h>380){h=380;w=h*ratio;}let x=d.box.x+(d.corner.includes("w")?d.box.w-w:0),y=d.box.y+(d.corner.includes("n")?d.box.h-h:0);x=Math.max(0,Math.min(794-w,x));y=Math.max(0,Math.min(1123-h,y));setPhotoBox(v=>({...v,x,y,w,h}));};
 const reorder=(targetId,targetColumn)=>{if(!dragId||dragId===targetId)return;setRows(old=>{const a=[...old],from=a.findIndex(x=>x.id===dragId),to=a.findIndex(x=>x.id===targetId);if(from<0)return old;const [item]=a.splice(from,1);item.column=targetColumn;if(to<0){a.push(item);return a;}const insertAt=a.findIndex(x=>x.id===targetId);a.splice(insertAt,0,item);return a;});setDragId(null);};

 const detailTop=132;
 const photoOverlap=Math.max(0,Math.min(photoBox.y+photoBox.h,1123)-Math.max(photoBox.y,detailTop));
 const sideRowCount=photoBox.x>397?Math.min(rows.length,Math.max(0,Math.floor((photoOverlap-8)/44))):Math.min(rows.length,Math.max(0,Math.floor((photoOverlap-8)/44)));
 const sideRows=rows.slice(0,sideRowCount);
 const remainingRows=rows.slice(sideRowCount);
 const sideWidth=photoBox.x>397?Math.max(190,photoBox.x-48-18):Math.max(190,794-photoBox.x-photoBox.w-48-18);
 const sideOnLeft=photoBox.x>397;
 return <main className="page-shell">
  <div className="toolbar"><span>विवाह परिचयपत्र संपादक</span><div className="toolbar-actions">
   <label className="column-select">ओळ कोणत्या स्तंभात? <select value={activeColumn} onChange={e=>setActiveColumn(+e.target.value)}>{columns.map((c,i)=><option key={c} value={c}>स्तंभ {i+1}</option>)}</select></label>
   <button className="secondary-action" onClick={addRow}><Plus size={15}/> निवडलेल्या स्तंभात ओळ जोडा</button>
   <button className="secondary-action" onClick={removeColumn} disabled={columns.length===1}><Minus size={15}/> स्तंभ काढा</button>
   <button className="secondary-action" onClick={addColumn} disabled={columns.length===3}><Columns3 size={15}/> रिकामा स्तंभ जोडा</button>
   <button onClick={()=>window.print()}><Printer size={15}/> PDF / प्रिंट</button>
  </div></div>
  <div className="color-editor"><strong>पानाचा रंग</strong>{palettes.map(p=><button key={p.value} className={pageColor===p.value?"active":""} title={p.name} onClick={()=>setPageColor(p.value)}><i style={{background:p.value}}/>{p.name}</button>)}<label className="custom-color">कस्टम रंग <input type="color" value={pageColor} onChange={e=>setPageColor(e.target.value)}/></label><label className="line-toggle"><input type="checkbox" checked={showLines} onChange={e=>setShowLines(e.target.checked)}/> ओळींच्या विभाजक रेषा दाखवा</label></div>
  <div className="editor-help">फोटो हलवण्यासाठी ड्रॅग करा; कोपऱ्यावरील बिंदू ड्रॅग करून आकार बदला. मजकूर बदलण्यासाठी दोनदा क्लिक करा.</div>
  <div className="photo-editor"><label className="upload-control" htmlFor="photo-upload"><Upload size={15}/> फोटो अपलोड करा</label><input id="photo-upload" className="file-input" type="file" accept="image/*" onChange={uploadPhoto}/>{showPhotoTools&&<div className="photo-controls">
   <label>रुंदी <input type="range" min="80" max="300" value={photoBox.w} onChange={e=>setPhotoBox(v=>({...v,w:+e.target.value,x:Math.min(v.x,794-(+e.target.value))}))}/></label>
   <label>उंची <input type="range" min="90" max="340" value={photoBox.h} onChange={e=>setPhotoBox(v=>({...v,h:+e.target.value,y:Math.min(v.y,1123-(+e.target.value))}))}/></label>
   <label>कोपऱ्यांची वक्रता <input type="range" min="0" max="90" value={photoBox.r} onChange={e=>setPhotoBox(v=>({...v,r:+e.target.value}))}/></label>
   <button className="secondary-action" onClick={()=>setPhotoBox({x:620,y:24,w:125,h:155,r:18})}><RotateCcw size={14}/> रीसेट</button>
  </div>}</div>
  <div className="canvas-viewport" ref={canvasWrap}><div className="canvas-scaler" style={{width:794*scale,height:1123*scale}}>
   <article className="biodata" style={{transform:"scale("+scale+")",backgroundColor:pageColor,"--columns":columns.length}} onDoubleClick={editOnDoubleClick}>
    <div className="auspicious" data-editable>॥ श्री गणेशाय नमः ॥</div><header className="biodata-header"><h1 data-editable>परिचय पत्र</h1></header>
    <div className="photo-frame" style={{left:photoBox.x,top:photoBox.y,width:photoBox.w,height:photoBox.h,borderRadius:photoBox.r,touchAction:"none"}} onPointerDown={startPhotoDrag} onPointerMove={e=>{if(drag.current?.mode==="resize")resizePhoto(e);else movePhoto(e);}} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}>
     {photo?<img src={photo} alt="वधूचे छायाचित्र"/>:<div className="photo-placeholder"><UserRound size={42}/><span>वधूचे छायाचित्र</span><small><Move size={12}/> ड्रॅग करा</small></div>}<span className="photo-move-hint"><Move size={12}/></span>
     {["nw","ne","sw","se"].map(c=><button key={c} type="button" className={"photo-resize-handle "+c} aria-label="फोटोचा आकार बदला" onPointerDown={e=>startPhotoResize(e,c)} onPointerMove={resizePhoto} onPointerUp={()=>drag.current=null} onPointerCancel={()=>drag.current=null}/>)}
    </div>
    <div className="details-flow">
     {sideRows.length>0&&<section className={"photo-side-rows "+(sideOnLeft?"side-left":"side-right")} style={{"--side-width":sideWidth+"px"}}>
      {sideRows.map(row=>(<div className="detail-row" key={row.id} draggable onDragStart={e=>{setDragId(row.id);e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",row.id);}} onDragOver={e=>{e.preventDefault();e.dataTransfer.dropEffect="move";}} onDrop={()=>reorder(row.id,row.column)} onDragEnd={()=>setDragId(null)} style={{opacity:dragId===row.id ? .45 : 1,borderBottom:showLines&&row.line!==false?undefined:"none"}}>
       <span className="row-grip" title="ओळ हलवा"><GripVertical size={14}/></span>
       <div className="detail-label" data-editable>{row.label}</div>
       <div className="detail-colon" data-editable contentEditable suppressContentEditableWarning style={{visibility:row.colon?"visible":"hidden"}}>:-</div>
       <div className="detail-value multiline-edit" data-editable>{row.value}</div>
       <span className="row-actions"><button className="toggle-colon" onClick={()=>toggleColon(row.id)} title=":- दाखवा / लपवा">{row.colon?" :-":" + "}</button><button className="toggle-colon" onClick={()=>toggleLine(row.id)} title="या ओळीची रेषा दाखवा / लपवा">{row.line===false?"रेषा +":"रेषा −"}</button><button className="delete-row" onClick={()=>setRows(v=>v.filter(x=>x.id!==row.id))} title="ओळ काढा"><Trash2 size={12}/></button></span>
      </div>))}
     </section>}
     <div className="details-list" style={{"--columns":columns.length}}>
      {columns.map((col,index)=><section className="detail-column" key={col} data-column={col} style={{"--row-count":Math.max(1,remainingRows.filter(r=>r.column===col).length)}}>
       <div className="column-heading" onDragOver={e=>e.preventDefault()} onDrop={()=>{if(dragId){setRows(old=>{const a=[...old],i=a.findIndex(x=>x.id===dragId);if(i>=0){const [item]=a.splice(i,1);item.column=col;a.push(item);}return a;});setDragId(null);}}}>स्तंभ {index+1} · येथे सोडा</div>
       {remainingRows.filter(r=>r.column===col).map(row=>(<div className="detail-row" key={row.id} draggable onDragStart={e=>{setDragId(row.id);e.dataTransfer.effectAllowed="move";e.dataTransfer.setData("text/plain",row.id);}} onDragOver={e=>{e.preventDefault();e.dataTransfer.dropEffect="move";}} onDrop={()=>reorder(row.id,row.column)} onDragEnd={()=>setDragId(null)} style={{opacity:dragId===row.id ? .45 : 1,borderBottom:showLines&&row.line!==false?undefined:"none"}}>
       <span className="row-grip" title="ओळ हलवा"><GripVertical size={14}/></span>
       <div className="detail-label" data-editable>{row.label}</div>
       <div className="detail-colon" data-editable contentEditable suppressContentEditableWarning style={{visibility:row.colon?"visible":"hidden"}}>:-</div>
       <div className="detail-value multiline-edit" data-editable>{row.value}</div>
       <span className="row-actions"><button className="toggle-colon" onClick={()=>toggleColon(row.id)} title=":- दाखवा / लपवा">{row.colon?" :-":" + "}</button><button className="toggle-colon" onClick={()=>toggleLine(row.id)} title="या ओळीची रेषा दाखवा / लपवा">{row.line===false?"रेषा +":"रेषा −"}</button><button className="delete-row" onClick={()=>setRows(v=>v.filter(x=>x.id!==row.id))} title="ओळ काढा"><Trash2 size={12}/></button></span>
      </div>))}
      </section>)}
     </div>
    </div>
    <div className="biodata-footer" data-editable>कु. शिल्पा चंद्रकांत खेडगावकर</div>
   </article>
  </div></div>
  <p className="screen-note">प्रिंट करताना A4 आकार निवडा. ब्राउझरमधील “Headers and footers” बंद ठेवा.</p>
 </main>;
}
