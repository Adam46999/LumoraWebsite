const fs = require("node:fs");
const jsxPath = "src/components/admin/WorkCalendar.jsx";
const cssPath = "src/components/admin/WorkCalendar.css";
let code = fs.readFileSync(jsxPath,"utf8");
let css = fs.readFileSync(cssPath,"utf8");

const marker = "lumora-draggable-fab-toast-v1";
if (code.includes(marker) || css.includes(marker))
  throw Error("Feature already installed.");

function once(oldText,newText,name) {
  const i=code.indexOf(oldText);
  if(i<0) throw Error("Missing anchor: "+name);
  if(code.indexOf(oldText,i+oldText.length)>=0)
    throw Error("Duplicate anchor: "+name);
  code=code.slice(0,i)+newText+code.slice(i+oldText.length);
}

const stateAnchor='  const Surface=embedded ? "section" : "dialog";';
once(stateAnchor,stateAnchor+`
  // lumora-draggable-fab-toast-v1
  const fabMove=useRef(null);
  const fabIgnoreClick=useRef(false);
  const [fabPosition,setFabPosition]=useState(()=>{
    try {
      const saved=JSON.parse(localStorage.getItem("lumora-calendar-fab-v1"));
      return Number.isFinite(saved?.x)&&Number.isFinite(saved?.y)
        ? saved : null;
    } catch { return null; }
  });

  const clampFab=(x,y)=>({
    x:Math.max(10,Math.min(x,window.innerWidth-74)),
    y:Math.max(85,Math.min(y,window.innerHeight-154))
  });

  useEffect(()=>{
    if(!fabPosition) return;
    const resize=()=>setFabPosition(p=>{
      if(!p) return p;
      const n=clampFab(p.x,p.y);
      return p.x===n.x&&p.y===n.y ? p : n;
    });
    window.addEventListener("resize",resize);
    resize();
    return ()=>window.removeEventListener("resize",resize);
  },[]);

  function fabPointerDown(e) {
    if(e.button!==0 || actionMenuOpen ||
       !e.target.closest('[aria-haspopup="true"]')) return;
    const button=e.target.closest('[aria-haspopup="true"]');
    const rect=button.getBoundingClientRect();
    fabMove.current={
      pointerId:e.pointerId,
      startX:e.clientX,startY:e.clientY,
      x:rect.left,y:rect.top,
      moved:false
    };
    fabIgnoreClick.current=false;
    try {e.currentTarget.setPointerCapture(e.pointerId);} catch {}
  }
  function fabPointerMove(e) {
    const s=fabMove.current;
    if(!s || s.pointerId!==e.pointerId) return;
    const dx=e.clientX-s.startX,dy=e.clientY-s.startY;
    if(!s.moved && Math.hypot(dx,dy)<9) return;
    s.moved=true;
    fabIgnoreClick.current=true;
    setFabPosition(clampFab(s.x+dx,s.y+dy));
  }
  function fabPointerEnd(e) {
    const s=fabMove.current;
    if(!s || s.pointerId!==e.pointerId) return;
    fabMove.current=null;
    if(!s.moved) return;
    const pos=clampFab(
      s.x+e.clientX-s.startX,
      s.y+e.clientY-s.startY
    );
    setFabPosition(pos);
    try {localStorage.setItem("lumora-calendar-fab-v1",
      JSON.stringify(pos));} catch {}
    setActionMenuOpen(false);
  }
`,'drag handlers and state');

const menuAnchor=`className="wc-unified-action-menu"
      dir="rtl">`;
once(menuAnchor,`className="wc-unified-action-menu"
      dir="rtl"
      data-draggable-position={Boolean(fabPosition)}
      style={fabPosition ? {
        "--fab-x":clampFab(fabPosition.x,fabPosition.y).x+"px",
        "--fab-y":clampFab(fabPosition.x,fabPosition.y).y+"px"
      } : undefined}
      onPointerDown={fabPointerDown}
      onPointerMove={fabPointerMove}
      onPointerUp={fabPointerEnd}
      onPointerCancel={()=>{fabMove.current=null;}}
      onClickCapture={e=>{
        if(fabIgnoreClick.current){
          fabIgnoreClick.current=false;
          e.preventDefault();
          e.stopPropagation();
        }
      }}>`,'floating menu');

const saveAnchor=`      return "تأجّل موعد "+jobName(old)+" إلى "+
        dateLabel(p.date)+" الساعة "+p.start+".";`;
once(saveAnchor,`      return {
        kind:"postponed",
        name:jobName(old),
        date:p.date,
        time:p.start
      };`,'postpone result');

const noticeAnchor=`    {msg?.kind==="cancelled" ? <div className="wc-cancel-notice">`;
once(noticeAnchor,`    {msg?.kind==="postponed" ? <div className="wc-postponed-notice"
      role="status" aria-live="polite" aria-atomic="true" dir="rtl">
      <span className="wc-postponed-icon" aria-hidden="true">✓</span>
      <div className="wc-postponed-copy">
        <strong>تم تأجيل الموعد بنجاح</strong>
        <span><bdi dir="auto">{msg.name}</bdi></span>
        <small>{dateLabel(msg.date)}
          <span aria-hidden="true"> · </span>
          <bdi dir="ltr">{msg.time}</bdi></small>
      </div>
      <button type="button" aria-label="إغلاق الإشعار"
        onClick={()=>say("")}>×</button>
    </div> : msg?.kind==="cancelled" ? <div className="wc-cancel-notice">`,
  'success notice');

css+=`

/* lumora-draggable-fab-toast-v1 */

/* User-controlled location for existing plus menu */
.wc .wc-unified-action-menu[data-draggable-position="true"] {
  position:fixed !important;
  right:auto !important;
  bottom:auto !important;
  left:var(--fab-x) !important;
  top:var(--fab-y) !important;
  transform:none !important;
  margin:0 !important;
}
.wc .wc-unified-action-menu [aria-haspopup="true"] {
  touch-action:none !important;
  cursor:grab;
  user-select:none;
  -webkit-user-select:none;
}
.wc .wc-unified-action-menu [aria-haspopup="true"]:active {
  cursor:grabbing;
}
.wc .wc-unified-action-menu[data-draggable-position="true"]
  [aria-haspopup="true"]:not([aria-expanded="true"]) {
  opacity:.84;
}
.wc .wc-unified-action-menu [aria-haspopup="true"]:focus-visible {
  opacity:1;
}

/* Appointment postpone confirmation */
.wc .wc-postponed-notice {
  position:relative;
  display:grid;
  grid-template-columns:32px minmax(0,1fr) 36px;
  gap:10px;
  align-items:center;
  margin:12px 0 16px;
  padding:12px;
  border:1px solid #dce7df;
  border-radius:16px;
  background:#f7faf7;
  box-shadow:0 3px 12px rgba(15,23,42,.045);
  color:#182038;
  min-width:0;
}
.wc .wc-postponed-icon {
  display:grid;
  place-items:center;
  width:30px;height:30px;
  border-radius:50%;
  background:#e2f1e5;
  color:#31764b;
  font-size:17px;
  font-weight:800;
}
.wc .wc-postponed-copy {
  display:grid;
  gap:3px;
  min-width:0;
  line-height:1.45;
}
.wc .wc-postponed-copy strong {
  font-size:14px;
  font-weight:800;
}
.wc .wc-postponed-copy>span {
  font-size:13px;
  color:#475569;
  overflow-wrap:anywhere;
}
.wc .wc-postponed-copy small {
  font-size:12px;
  color:#64748b;
  font-variant-numeric:tabular-nums;
}
.wc .wc-postponed-notice>button {
  display:grid;
  place-items:center;
  width:36px;height:40px;
  padding:0;
  border:0;
  background:transparent;
  color:#64748b;
  font-size:22px;
  border-radius:9px;
}
`;

fs.writeFileSync(jsxPath,code,"utf8");
fs.writeFileSync(cssPath,css,"utf8");
console.log("PATCH=APPLIED");