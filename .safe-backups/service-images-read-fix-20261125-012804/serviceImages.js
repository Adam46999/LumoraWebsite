import { useEffect, useState } from "react";
import { collection, doc, onSnapshot, runTransaction } from "firebase/firestore";
import { db } from "../../firebase";

const names = new Set(["sofa", "mattress", "carpet", "glass"]);
const imagesRef = collection(db, "lumora_service_images");

export function useServiceImages() {
  const [records, setRecords] = useState({});
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    return onSnapshot(imagesRef, { includeMetadataChanges: true }, snapshot => {
      const result = {};
      snapshot.docs.forEach(item => {
        if (names.has(item.id)) {
          const value = item.data();
          if (typeof value.image === "string" &&
              (value.image === "" ||
               /^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(value.image))) {
            result[item.id] = {
              image: value.image,
              rev: Number.isInteger(value.rev) ? value.rev : 0
            };
          }
        }
      });
      setRecords(result);
      setStatus(snapshot.metadata.fromCache ? "offline" : "ready");
    }, error => {
      setStatus(error.code === "permission-denied" ? "denied" : "error");
    });
  }, []);

  return { records, status };
}

export async function saveServiceImage(serviceId, image, expectedRev) {
  if (!names.has(serviceId)) throw Error("خدمة غير معروفة.");

  if (typeof image !== "string" || image.length > 200000 ||
      (image && !/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(image))) {
    throw Error("صيغة الصورة غير مدعومة.");
  }

  const ref = doc(imagesRef, serviceId);

  await runTransaction(db, async tx => {
    const snapshot = await tx.get(ref);
    const previous = snapshot.exists() ? snapshot.data() : null;
    const revision = previous?.rev || 0;

    if (revision !== expectedRev) {
      throw Error("CONFLICT");
    }

    tx.set(ref, {
      image,
      rev: revision + 1
    });
  });
}