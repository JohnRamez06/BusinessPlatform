"use client";

import { useRouter } from "next/navigation";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { saveBusiness } from "@/lib/business";
import { emptyProfile } from "@/lib/types";
import { sanitizeUsername } from "@/lib/business";
import AuthForm from "@/components/AuthForm";
import Navbar from "@/components/Navbar";

export default function SignupPage() {
  const router = useRouter();

  async function handleSignup(email: string, password: string) {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const uid = cred.user.uid;
    const defaultUsername = sanitizeUsername(email.split("@")[0]) + "-" + uid.slice(0, 5);
    await saveBusiness(emptyProfile(uid, defaultUsername, email));
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col bg-gradient-to-b from-brand-50 to-white">
      <Navbar />
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <AuthForm mode="signup" onSubmit={handleSignup} />
      </div>
    </main>
  );
}
