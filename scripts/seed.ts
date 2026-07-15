import { config } from "dotenv";
config({ path: ".env.local" });

async function main() {
  const { initializeApp } = await import("firebase/app");
  const { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } = await import(
    "firebase/auth"
  );
  const { getFirestore, doc, setDoc } = await import("firebase/firestore");

  const firebaseConfig = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };

  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) {
    console.error(
      "Missing Firebase config. Copy .env.example to .env.local and fill in your Firebase project keys first."
    );
    process.exit(1);
  }

  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);
  const db = getFirestore(app);

  const demoEmail = process.env.SEED_DEMO_EMAIL || "demo@profilehub.app";
  const demoPassword = process.env.SEED_DEMO_PASSWORD || "profilehub-demo-123";

  let uid: string;
  try {
    const cred = await signInWithEmailAndPassword(auth, demoEmail, demoPassword);
    uid = cred.user.uid;
    console.log(`Signed in as existing demo user (${demoEmail}).`);
  } catch {
    const cred = await createUserWithEmailAndPassword(auth, demoEmail, demoPassword);
    uid = cred.user.uid;
    console.log(`Created demo user (${demoEmail}).`);
  }

  const now = Date.now();

  await setDoc(doc(db, "businesses", uid), {
    uid,
    username: "demo",
    businessName: "Riverside Coffee Co.",
    description:
      "A cozy neighborhood coffee shop serving locally roasted coffee, fresh pastries, and all-day breakfast in the heart of downtown.",
    category: "Restaurant & Food",
    logoUrl: "",
    coverUrl: "",
    services: [
      {
        id: "s1",
        name: "Espresso & Coffee",
        description: "Single-origin espresso, pour-overs, and cold brew.",
        price: "$3 – $6",
      },
      {
        id: "s2",
        name: "Fresh Pastries",
        description: "Baked in-house every morning.",
        price: "$4 – $8",
      },
      {
        id: "s3",
        name: "Catering",
        description: "Coffee and pastry catering for offices and events.",
        price: "Custom quote",
      },
    ],
    contact: {
      phone: "+1 (555) 123-4567",
      email: "hello@riversidecoffeeco.com",
      address: "123 Main Street, Riverside, CA 92501",
    },
    social: {
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      linkedin: "",
      website: "https://example.com",
    },
    ownerEmail: demoEmail,
    createdAt: now,
    updatedAt: now,
  });

  console.log("Demo business seeded! Visit /biz/demo once the dev server is running.");
  process.exit(0);
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
