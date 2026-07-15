"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

export default function QRCodeCard({ url }: { url: string }) {
  const [dataUrl, setDataUrl] = useState<string>("");

  useEffect(() => {
    if (!url) return;
    QRCode.toDataURL(url, {
      width: 320,
      margin: 1,
      color: { dark: "#132c39", light: "#ffffff" },
    })
      .then(setDataUrl)
      .catch(() => setDataUrl(""));
  }, [url]);

  function handleDownload() {
    if (!dataUrl) return;
    const link = document.createElement("a");
    link.href = dataUrl;
    link.download = "profilehub-qr-code.png";
    link.click();
  }

  return (
    <div className="card flex flex-col items-center gap-4 p-6 text-center">
      <h3 className="section-title">Your QR code</h3>
      <p className="text-sm text-brand-600">
        Print it, share it, or drop it on a table tent for customers to scan.
      </p>
      <div className="rounded-2xl border border-brand-100 bg-white p-3">
        {dataUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={dataUrl} alt="QR code linking to your public profile" width={200} height={200} />
        ) : (
          <div className="flex h-[200px] w-[200px] items-center justify-center text-sm text-brand-400">
            Generating...
          </div>
        )}
      </div>
      <button onClick={handleDownload} disabled={!dataUrl} className="btn-primary w-full">
        Download PNG
      </button>
    </div>
  );
}
