"use client";

import { useState } from "react";
import { createClient } from "@/lib/supabase/client";

const SCAN_IMAGES_BUCKET = "scan-images";
const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

export function DownloadButtons({ predictionId, imagePath }: { predictionId: string; imagePath: string }) {
  const [busy, setBusy] = useState<"image" | "report" | null>(null);
  const [error, setError] = useState<string | null>(null);

  const downloadImage = async () => {
    setBusy("image");
    setError(null);
    try {
      const supabase = createClient();
      // Short-lived signed URL under the admin's own session -- allowed by
      // the scan_images_select_admin storage policy. Never a public URL.
      const { data, error: signError } = await supabase.storage
        .from(SCAN_IMAGES_BUCKET)
        .createSignedUrl(imagePath, 60);
      if (signError || !data) throw new Error(signError?.message ?? "Could not create signed URL");
      window.location.href = data.signedUrl;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Download failed");
    } finally {
      setBusy(null);
    }
  };

  const downloadReport = async () => {
    setBusy("report");
    setError(null);
    try {
      const supabase = createClient();
      const {
        data: { session },
      } = await supabase.auth.getSession();
      if (!session) throw new Error("Not signed in");

      const res = await fetch(`${API_BASE_URL}/predictions/${predictionId}/report`, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      if (!res.ok) throw new Error(`Server returned ${res.status}`);
      const { report_base64 } = await res.json();

      const link = document.createElement("a");
      link.href = `data:application/pdf;base64,${report_base64}`;
      link.download = `VisionReach_Report_${predictionId}.pdf`;
      link.click();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Download failed");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="downloadRow">
      <button onClick={downloadImage} disabled={busy !== null}>
        {busy === "image" ? "Preparing…" : "Download original image"}
      </button>
      <button onClick={downloadReport} disabled={busy !== null}>
        {busy === "report" ? "Preparing…" : "Download report (PDF)"}
      </button>
      {error && <p className="authError">{error}</p>}
    </div>
  );
}
