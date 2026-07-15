"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import QRCodeCard from "@/components/QRCodeCard";
import { getBusinessByUid } from "@/lib/business";
import { profileCompleteness, type BusinessProfile } from "@/lib/types";

function DashboardContent() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!user) return;
    getBusinessByUid(user.uid).then((p) => {
      setProfile(p);
      setLoading(false);
    });
  }, [user]);

  const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const publicUrl = profile ? `${appUrl}/biz/${profile.username}` : "";
  const completeness = profile ? profileCompleteness(profile) : 0;

  function handleCopy() {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-brand-500">
        Loading your dashboard...
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-brand-950">
          Welcome{profile?.businessName ? `, ${profile.businessName}` : ""}
        </h1>
        <p className="text-brand-600">
          Here&apos;s the status of your ProfileHub business profile.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="section-title">Profile completeness</h2>
            <span className="text-2xl font-bold text-brand-700">
              {completeness}%
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-brand-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-brand-500 to-teal-500 transition-all"
              style={{ width: `${completeness}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-brand-600">
            {completeness < 100
              ? "Fill out more details so customers see a complete, trustworthy profile."
              : "Nice! Your profile is complete."}
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/dashboard/editor" className="btn-primary">
              Edit profile
            </Link>
            {profile?.username && (
              <Link href={`/biz/${profile.username}`} target="_blank" className="btn-secondary">
                View public page
              </Link>
            )}
          </div>

          {profile?.username && (
            <div className="mt-6 rounded-xl border border-brand-100 bg-brand-50 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-brand-500">
                Your public link
              </p>
              <div className="mt-1.5 flex flex-col gap-2 sm:flex-row sm:items-center">
                <code className="flex-1 truncate rounded-lg bg-white px-3 py-2 text-sm text-brand-800 border border-brand-100">
                  {publicUrl}
                </code>
                <button onClick={handleCopy} className="btn-secondary shrink-0">
                  {copied ? "Copied!" : "Copy link"}
                </button>
              </div>
            </div>
          )}
        </div>

        <div>
          {profile?.username && <QRCodeCard url={publicUrl} />}
        </div>
      </div>
    </main>
  );
}

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <Navbar />
      <DashboardContent />
    </ProtectedRoute>
  );
}
