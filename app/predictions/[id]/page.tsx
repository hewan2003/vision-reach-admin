import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/requireAdmin";
import { createClient } from "@/lib/supabase/server";
import { formatGroundTruth } from "@/lib/groundTruth";
import { DownloadButtons } from "./DownloadButtons";

interface PredictionDetail {
  id: string;
  scan_type: "dr" | "glaucoma";
  class_index: number;
  label: string;
  confidence: number;
  recommendation: string;
  outcome: string;
  patient_id: string;
  exam_date: string;
  image_path: string;
  created_at: string;
  ground_truth_class_index: number | null;
  ground_truth_submitted_at: string | null;
  profiles: { first_name: string; last_name: string; email: string; phone: string } | null;
}

export default async function PredictionDetailPage({ params }: { params: Promise<{ id: string }> }) {
  await requireAdmin();
  const { id } = await params;
  const supabase = await createClient();

  const { data: prediction } = await supabase
    .from("predictions")
    .select(
      "id, scan_type, class_index, label, confidence, recommendation, outcome, patient_id, exam_date, image_path, created_at, ground_truth_class_index, ground_truth_submitted_at, profiles(first_name, last_name, email, phone)"
    )
    .eq("id", id)
    .single()
    .returns<PredictionDetail>();

  if (!prediction) notFound();

  return (
    <>
      <Link href="/predictions" className="linkButton">
        ← All predictions
      </Link>

      <div className="pageHead">
        <h1>{prediction.patient_id}</h1>
        <p className="lead">
          {prediction.scan_type === "dr" ? "Diabetic Retinopathy" : "Glaucoma"} screening ·{" "}
          {new Date(prediction.created_at).toLocaleString()}
        </p>
      </div>

      <div className="detailGrid">
        <div className="detailCard">
          <h2>Patient</h2>
          <dl>
            <dt>Name</dt>
            <dd>
              {prediction.profiles ? `${prediction.profiles.first_name} ${prediction.profiles.last_name}` : "—"}
            </dd>
            <dt>Email</dt>
            <dd>{prediction.profiles?.email ?? "—"}</dd>
            <dt>Phone</dt>
            <dd>{prediction.profiles?.phone || "—"}</dd>
          </dl>
        </div>

        <div className="detailCard">
          <h2>Result</h2>
          <dl>
            <dt>Prediction</dt>
            <dd>{prediction.label}</dd>
            <dt>Confidence</dt>
            <dd>{(Number(prediction.confidence) * 100).toFixed(2)}%</dd>
            <dt>Outcome</dt>
            <dd>{prediction.outcome}</dd>
            <dt>Recommendation</dt>
            <dd>{prediction.recommendation}</dd>
            <dt>Exam date</dt>
            <dd>{prediction.exam_date}</dd>
            <dt>Ground truth</dt>
            <dd>
              {formatGroundTruth(prediction.scan_type, prediction.ground_truth_class_index)}
              {prediction.ground_truth_submitted_at && (
                <span className="muted"> · {new Date(prediction.ground_truth_submitted_at).toLocaleString()}</span>
              )}
            </dd>
          </dl>
        </div>
      </div>

      <DownloadButtons predictionId={prediction.id} imagePath={prediction.image_path} />
    </>
  );
}
