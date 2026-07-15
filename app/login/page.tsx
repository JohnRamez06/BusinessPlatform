"use client";

import { useRouter } from "next/navigation";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import AuthForm from "@/components/AuthForm";
import Navbar from "@/components/Navbar";

export default function LoginPage() {
  const router = useRouter();

  async function handleLogin(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email, password);
    router.push("/dashboard");
  }

  return (
    <main className="flex min-h-screen flex-col bg-gradient-to-b from-brand-50 to-white">
      <Navbar />
      <div className="flex flex-1 items-center justify-center px-4 py-12">
        <AuthForm mode="login" onSubmit={handleLogin} />
      </div>
    </main>
  );
}
