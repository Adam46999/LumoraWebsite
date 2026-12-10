
import React from "react";
import {createRoot} from "react-dom/client";
import "./admin.css";

const root=createRoot(
  document.getElementById("root")
);

if(import.meta.env.DEV){
  import("./SimpleAdmin.jsx").then(({default:StoreAdmin})=>{
    root.render(
      <React.StrictMode>
        <StoreAdmin/>
      </React.StrictMode>
    );
  }).catch(()=>{
    root.render(
      <main className="lsa-unavailable">
        تعذر تحميل معاينة الإدارة. حاول تحديث الصفحة.
      </main>
    );
  });
}else{
  root.render(
    <main className="lsa-unavailable">
      هذه المعاينة غير متاحة.
    </main>
  );
}
