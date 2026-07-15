import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
  orderBy,
} from "firebase/firestore";
import {
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import type { BusinessProfile } from "@/lib/types";

const COLLECTION = "businesses";

export async function getBusinessByUid(
  uid: string
): Promise<BusinessProfile | null> {
  const snap = await getDoc(doc(db, COLLECTION, uid));
  return snap.exists() ? (snap.data() as BusinessProfile) : null;
}

export async function getBusinessByUsername(
  username: string
): Promise<BusinessProfile | null> {
  const q = query(
    collection(db, COLLECTION),
    where("username", "==", username.toLowerCase())
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  return snap.docs[0].data() as BusinessProfile;
}

export async function isUsernameAvailable(
  username: string,
  currentUid: string
): Promise<boolean> {
  const existing = await getBusinessByUsername(username);
  return !existing || existing.uid === currentUid;
}

export async function saveBusiness(profile: BusinessProfile): Promise<void> {
  await setDoc(
    doc(db, COLLECTION, profile.uid),
    { ...profile, username: profile.username.toLowerCase(), updatedAt: Date.now() },
    { merge: true }
  );
}

export async function listAllBusinesses(): Promise<BusinessProfile[]> {
  const q = query(collection(db, COLLECTION), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map((d) => d.data() as BusinessProfile);
}

export async function uploadBusinessImage(
  uid: string,
  file: File,
  kind: "logo" | "cover"
): Promise<string> {
  const path = `businesses/${uid}/${kind}-${Date.now()}-${file.name}`;
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return getDownloadURL(storageRef);
}

export function sanitizeUsername(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}
