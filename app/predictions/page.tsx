import Link from "next/link";
import { requireAdmin } from "@/lib/supabase/requireAdmin";
import { createClient } from "@/lib/supabase/server";
import { formatGroundTruth } from "@/lib/groundTruth";

interface PredictionRow {
  id: string;
  scan_type: "dr" | "glaucoma";
  class_index: number;
  label: string;
  confidence: number;
  outcome: string;
  patient_id: string;
  exam_date: string;
  created_at: string;
  ground_truth_class_index: number | null;
  profiles: { first_name: string; last_name: string; email: string } | null;
}

function isPositive(row: PredictionRow) {
  return row.scan_type === "dr" ? row.class_index > 0 : row.class_index === 1;
}

export default async function PredictionsPage() {
  await requireAdmin();
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("predictions")
    .select(
      "id, scan_type, class_index, label, confidence, outcome, patient_id, exam_date, created_at, ground_truth_class_index, profiles(first_name, last_name, email)"
    )
    .order("created_at", { ascending: false })
    .returns<PredictionRow[]>();

  return (
    <>
      <div className="pageHead">
        <h1>Predictions</h1>
        <p className="lead">All retinal scan predictions across every user.</p>
      </div>

      {error && <p className="authError">{error.message}</p>}

      {!error && (!data || data.length === 0) && <p className="lead">No predictions yet.</p>}

      {!error && data && data.length > 0 && (
        <div className="tableWrap">
          <table>
            <thead>
              <tr>
                <th>Patient</th>
                <th>User</th>
                <th>Scan type</th>
                <th>Outcome</th>
                <th>Confidence</th>
                <th>Ground truth</th>
                <th>Date</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {data.map((row) => (
                <tr key={row.id}>
                  <td>{row.patient_id}</td>
                  <td>
                    {row.profiles ? `${row.profiles.first_name} ${row.profiles.last_name}` : "—"}
                    <div className="muted">{row.profiles?.email}</div>
                  </td>
                  <td>{row.scan_type === "dr" ? "Diabetic Retinopathy" : "Glaucoma"}</td>
                  <td>
                    <span className={isPositive(row) ? "badge badgeWarn" : "badge badgeOk"}>{row.label}</span>
                  </td>
                  <td>{(Number(row.confidence) * 100).toFixed(1)}%</td>
                  <td>{formatGroundTruth(row.scan_type, row.ground_truth_class_index)}</td>
                  <td>{new Date(row.created_at).toLocaleString()}</td>
                  <td>
                    <Link href={`/predictions/${row.id}`} className="linkButton">
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
