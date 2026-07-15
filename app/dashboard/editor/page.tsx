"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import Navbar from "@/components/Navbar";
import ImageUploader from "@/components/ImageUploader";
import ServicesEditor from "@/components/ServicesEditor";
import {
  getBusinessByUid,
  saveBusiness,
  uploadBusinessImage,
  isUsernameAvailable,
  sanitizeUsername,
} from "@/lib/business";
import { emptyProfile, type BusinessProfile } from "@/lib/types";

const CATEGORIES = [
  "Restaurant & Food",
  "Retail & Shopping",
  "Health & Wellness",
  "Beauty & Personal Care",
  "Professional Services",
  "Home & Trade Services",
  "Fitness",
  "Events & Entertainment",
  "Other",
];

function EditorContent() {
  const { user } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState<BusinessProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [usernameError, setUsernameError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    getBusinessByUid(user.uid).then((p) => {
      setProfile(p ?? emptyProfile(user.uid, user.uid.slice(0, 8), user.email ?? undefined));
      setLoading(false);
    });
  }, [user]);

  if (loading || !profile) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center text-brand-500">
        Loading editor...
      </div>
    );
  }

  function update(patch: Partial<BusinessProfile>) {
    setProfile((prev) => (prev ? { ...prev, ...patch } : prev));
    setSaved(false);
  }

  async function handleSave() {
    if (!profile || !user) return;
    setUsernameError(null);

    const cleanUsername = sanitizeUsername(profile.username);
    if (!cleanUsername) {
      setUsernameError("Please choose a username for your public link.");
      return;
    }
    const available = await isUsernameAvailable(cleanUsername, user.uid);
    if (!available) {
      setUsernameError("That username is already taken. Try another one.");
      return;
    }

    setSaving(true);
    try {
      await saveBusiness({ ...profile, username: cleanUsername });
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } finally {
      setSaving(false);
    }
  }

  async function handleLogoUpload(file: File) {
    if (!user) return;
    const url = await uploadBusinessImage(user.uid, file, "logo");
    update({ logoUrl: url });
  }

  async function handleCoverUpload(file: File) {
    if (!user) return;
    const url = await uploadBusinessImage(user.uid, file, "cover");
    update({ coverUrl: url });
  }

  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-brand-950">Edit your profile</h1>
        <p className="text-brand-600">
          This is what customers will see on your public page.
        </p>
      </div>

      <div className="space-y-6">
        <section className="card space-y-5 p-6">
          <h2 className="section-title">Branding</h2>
          <ImageUploader
            label="Cover image"
            aspect="wide"
            currentUrl={profile.coverUrl}
            onUpload={handleCoverUpload}
          />
          <ImageUploader
            label="Logo"
            aspect="square"
            currentUrl={profile.logoUrl}
            onUpload={handleLogoUpload}
          />
        </section>

        <section className="card space-y-4 p-6">
          <h2 className="section-title">Business details</h2>
          <div>
            <label className="label">Business name</label>
            <input
              className="input"
              value={profile.businessName}
              onChange={(e) => update({ businessName: e.target.value })}
              placeholder="e.g. Riverside Coffee Co."
            />
          </div>
          <div>
            <label className="label">Description</label>
            <textarea
              className="input min-h-24"
              value={profile.description}
              onChange={(e) => update({ description: e.target.value })}
              placeholder="Tell customers what makes your business special."
            />
          </div>
          <div>
            <label className="label">Category</label>
            <select
              className="input"
              value={profile.category}
              onChange={(e) => update({ category: e.target.value })}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Public username</label>
            <div className="flex items-center gap-2">
              <span className="whitespace-nowrap text-sm text-brand-500">
                /biz/
              </span>
              <input
                className="input"
                value={profile.username}
                onChange={(e) => update({ username: e.target.value })}
                placeholder="your-business-name"
              />
            </div>
            {usernameError && (
              <p className="mt-1.5 text-sm text-red-600">{usernameError}</p>
            )}
          </div>
        </section>

        <section className="card space-y-4 p-6">
          <h2 className="section-title">Services</h2>
          <ServicesEditor
            services={profile.services}
            onChange={(services) => update({ services })}
          />
        </section>

        <section className="card space-y-4 p-6">
          <h2 className="section-title">Contact info</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Phone</label>
              <input
                className="input"
                value={profile.contact.phone}
                onChange={(e) =>
                  update({ contact: { ...profile.contact, phone: e.target.value } })
                }
                placeholder="+1 555 123 4567"
              />
            </div>
            <div>
              <label className="label">Email</label>
              <input
                className="input"
                type="email"
                value={profile.contact.email}
                onChange={(e) =>
                  update({ contact: { ...profile.contact, email: e.target.value } })
                }
                placeholder="hello@business.com"
              />
            </div>
          </div>
          <div>
            <label className="label">Address</label>
            <input
              className="input"
              value={profile.contact.address}
              onChange={(e) =>
                update({ contact: { ...profile.contact, address: e.target.value } })
              }
              placeholder="123 Main St, Anytown, USA"
            />
          </div>
        </section>

        <section className="card space-y-4 p-6">
          <h2 className="section-title">Social & website links</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Instagram</label>
              <input
                className="input"
                value={profile.social.instagram}
                onChange={(e) =>
                  update({ social: { ...profile.social, instagram: e.target.value } })
                }
                placeholder="https://instagram.com/yourbusiness"
              />
            </div>
            <div>
              <label className="label">Facebook</label>
              <input
                className="input"
                value={profile.social.facebook}
                onChange={(e) =>
                  update({ social: { ...profile.social, facebook: e.target.value } })
                }
                placeholder="https://facebook.com/yourbusiness"
              />
            </div>
            <div>
              <label className="label">LinkedIn</label>
              <input
                className="input"
                value={profile.social.linkedin}
                onChange={(e) =>
                  update({ social: { ...profile.social, linkedin: e.target.value } })
                }
                placeholder="https://linkedin.com/company/yourbusiness"
              />
            </div>
            <div>
              <label className="label">Website</label>
              <input
                className="input"
                value={profile.social.website}
                onChange={(e) =>
                  update({ social: { ...profile.social, website: e.target.value } })
                }
                placeholder="https://yourbusiness.com"
              />
            </div>
          </div>
        </section>

        <div className="sticky bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-brand-100 bg-white/95 p-4 shadow-softer backdrop-blur">
          <button
            type="button"
            onClick={() => router.push("/dashboard")}
            className="btn-secondary"
          >
            Back to dashboard
          </button>
          <div className="flex items-center gap-3">
            {saved && <span className="text-sm text-teal-600">Saved!</span>}
            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="btn-primary"
            >
              {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function EditorPage() {
  return (
    <ProtectedRoute>
      <Navbar />
      <EditorContent />
    </ProtectedRoute>
  );
}
