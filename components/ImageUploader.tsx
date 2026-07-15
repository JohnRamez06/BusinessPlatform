"use client";

import { useRef, useState, type ChangeEvent } from "react";

interface ImageUploaderProps {
  label: string;
  currentUrl?: string;
  aspect?: "square" | "wide";
  onUpload: (file: File) => Promise<void>;
}

export default function ImageUploader({
  label,
  currentUrl,
  aspect = "square",
  onUpload,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | undefined>(currentUrl);

  async function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setPreview(URL.createObjectURL(file));
    setUploading(true);
    try {
      await onUpload(file);
    } finally {
      setUploading(false);
    }
  }

  const isWide = aspect === "wide";
  const dimensionClass = isWide ? "h-32 w-full rounded-2xl" : "h-24 w-24 rounded-2xl shrink-0";

  return (
    <div>
      <label className="label">{label}</label>
      <div className={isWide ? "space-y-3" : "flex items-center gap-4"}>
        <div
          className={`${dimensionClass} flex items-center justify-center overflow-hidden border border-dashed border-brand-200 bg-brand-50 text-xs text-brand-400`}
        >
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt={label} className="h-full w-full object-cover" />
          ) : (
            "No image"
          )}
        </div>
        <div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={uploading}
            className="btn-secondary"
          >
            {uploading ? "Uploading..." : preview ? "Change" : "Upload"}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleChange}
          />
        </div>
      </div>
    </div>
  );
}
