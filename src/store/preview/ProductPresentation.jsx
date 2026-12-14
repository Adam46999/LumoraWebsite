import React,{useState} from "react";

import {
  ImageOff,ChevronDown,AlertTriangle
} from "lucide-react";

import {
  getProductImages,
  getProductInformation,
  localizedPresentationText
} from "./productPresentation.js";

const copy={
  ar:{
    noImage:"صورة المنتج غير متوفرة",
    benefits:"مميزات المنتج",
    suitableFor:"مناسب لـ",
    unsuitableFor:"غير مناسب لـ",
    usage:"طريقة الاستخدام",
    safety:"تنبيهات الاستخدام",
    faq:"أسئلة شائعة",
    image:"صورة"
  },
  he:{
    noImage:"תמונת המוצר אינה זמינה",
    benefits:"יתרונות המוצר",
    suitableFor:"מתאים ל",
    unsuitableFor:"לא מתאים ל",
    usage:"הוראות שימוש",
    safety:"אזהרות שימוש",
    faq:"שאלות נפוצות",
    image:"תמונה"
  },
  en:{
    noImage:"Product image unavailable",
    benefits:"Product benefits",
    suitableFor:"Suitable for",
    unsuitableFor:"Not suitable for",
    usage:"How to use",
    safety:"Safety information",
    faq:"Frequently asked questions",
    image:"Image"
  }
};

function ProductImage({
  image,product,lang,
  priority=false
}){
  const [failed,setFailed]=useState(false);
  const t=copy[lang]||copy.ar;

  const alt=
    localizedPresentationText(image?.alt,lang)||
    localizedPresentationText(product?.name,lang);

  if(!image||failed){
    return (
      <div
        className="lp-real-image-placeholder"
        role="img"
        aria-label={t.noImage}
      >
        <ImageOff size={25} aria-hidden="true"/>
      </div>
    );
  }

  return (
    <img
      className="lp-real-product-image"
      src={image.url}
      alt={alt}
      loading={priority?"eager":"lazy"}
      decoding="async"
      referrerPolicy="no-referrer"
      draggable={false}
      onError={()=>setFailed(true)}
    />
  );
}

export function ProductMedia({
  product,lang,
  gallery=false,
  priority=false
}){
  const images=getProductImages(product);
  const [selected,setSelected]=useState(null);
  const t=copy[lang]||copy.ar;

  const image=images.find(
    item=>item.id===selected
  )||images[0]||null;

  return (
    <div className={
      "lp-real-media"+
      (gallery?" lp-real-media-gallery":"")
    }>
      <div className="lp-real-image-stage">
        <ProductImage
          key={image?.url||"missing"}
          image={image}
          product={product}
          lang={lang}
          priority={priority}
        />
      </div>

      {gallery&&images.length>1&&(
        <div
          className="lp-real-media-thumbnails"
          role="group"
          aria-label={t.image}
        >
          {images.map((item,index)=>(
            <button
              key={item.id}
              type="button"
              aria-label={
                t.image+" "+(index+1)+
                " / "+images.length
              }
              aria-pressed={
                image?.id===item.id
              }
              onClick={()=>setSelected(item.id)}
            >
              <ProductImage
                key={item.url}
                image={item}
                product={product}
                lang={lang}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function ProductInformation({product,lang,mode="all"}){
  const t=copy[lang]||copy.ar;

  const fullInformation=getProductInformation(product,lang);

  const important=section=>
    section.key==="safety"||
    section.key==="unsuitableFor";

  const information={
    brand:mode==="safety"?"":fullInformation.brand,
    description:mode==="safety"?"":fullInformation.description,
    sections:fullInformation.sections.filter(section=>
      mode==="safety"?important(section):
      mode==="secondary"?!important(section):true
    )
  };

  if(
    !information.brand&&
    !information.description&&
    !information.sections.length
  )return null;

  return (
    <div className="lp-commercial-information">
      {information.brand&&(
        <small className="lp-commercial-brand">
          {information.brand}
        </small>
      )}

      {information.description&&(
        <p className="lp-commercial-description">
          {information.description}
        </p>
      )}

      {information.sections.map(section=>{
        const important=
          section.key==="safety"||
          section.key==="unsuitableFor";

        return (
          <details
            key={section.key}
            className={
              "lp-commercial-section"+
              (important
                ?" lp-commercial-important":"")
            }
            open={important?true:undefined}
          >
            <summary>
              {important&&(
                <AlertTriangle
                  size={17}
                  aria-hidden="true"
                />
              )}

              <strong>{t[section.key]}</strong>

              <ChevronDown
                size={18}
                aria-hidden="true"
              />
            </summary>

            <div className="lp-commercial-section-body">
              {section.type==="text"&&(
                <p>{section.value}</p>
              )}

              {section.type==="list"&&(
                <ul>
                  {section.value.map(
                    (value,index)=>(
                      <li key={index}>{value}</li>
                    )
                  )}
                </ul>
              )}

              {section.type==="faq"&&
                section.value.map(
                  (item,index)=>(
                    <div
                      key={index}
                      className="lp-commercial-faq"
                    >
                      <strong>
                        {item.question}
                      </strong>
                      <p>{item.answer}</p>
                    </div>
                  )
                )
              }
            </div>
          </details>
        );
      })}
    </div>
  );
}
