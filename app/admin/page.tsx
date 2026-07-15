"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import { listAllBusinesses } from "@/lib/business";
import { isAdminEmail } from "@/lib/admin";
import { profileCompleteness, type BusinessProfile } from "@/lib/types";

function AdminContent() {
  const [businesses, setBusinesses] = useState<BusinessProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    listAllBusinesses()
      .then(setBusinesses)
      .catch(() => setError("Could not load businesses. Check Firestore rules."))
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand-950">Admin panel</h1>
        <p className="text-brand-600">
          {businesses.length} registered business{businesses.length === 1 ? "" : "es"}
        </p>
      </div>

      {loading && <p className="text-brand-500">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-brand-100 bg-brand-50 text-brand-600">
              <tr>
                <th className="px-4 py-3 font-medium">Business</th>
                <th className="px-4 py-3 font-medium">Username</th>
                <th className="px-4 py-3 font-medium">Owner email</th>
                <th className="px-4 py-3 font-medium">Created</th>
                <th className="px-4 py-3 font-medium">Complete</th>
                <th className="px-4 py-3 font-medium">Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100">
              {businesses.map((b) => (
                <tr key={b.uid}>
                  <td className="px-4 py-3 font-medium text-brand-900">
                    {b.businessName || "(unnamed)"}
                  </td>
                  <td className="px-4 py-3 text-brand-600">{b.username}</td>
                  <td className="px-4 py-3 text-brand-600">{b.ownerEmail || "—"}</td>
                  <td className="px-4 py-3 text-brand-600">
                    {new Date(b.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-full bg-brand-100 px-2.5 py-1 text-xs font-medium text-brand-700">
                      {profileCompleteness(b)}%
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      href={`/biz/${b.username}`}
                      target="_blank"
                      className="font-medium text-brand-600 underline"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
              {businesses.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-brand-500">
                    No businesses registered yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

export default function AdminPage() {
  return (
    <ProtectedRoute requireAdmin isAllowed={isAdminEmail}>
      <Navbar />
      <AdminContent />
    </ProtectedRoute>
  );
}
