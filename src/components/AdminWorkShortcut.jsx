import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase";
const ADMIN_EMAIL = (String(import.meta.env.VITE_ADMIN_EMAIL || "").trim() || "amir@lumora.example").toLowerCase();
export default function AdminWorkShortcut(){
const [allowed,setAllowed]=useState(false);
useEffect(()=>onAuthStateChanged(auth,user=>setAllowed(Boolean(user?.email && user.email.trim().toLowerCase()===ADMIN_EMAIL))),[]);
if(!allowed)return null;
return <a href="https://lumora-work-cgx1.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="فتح إدارة الشغل" style={{position:"fixed",left:12,bottom:90,zIndex:90,minHeight:44,display:"flex",alignItems:"center",padding:"8px 14px",borderRadius:14,background:"#182038",color:"white",fontWeight:750,boxShadow:"0 6px 20px #0002"}}>إدارة الشغل ↗</a>;
}
