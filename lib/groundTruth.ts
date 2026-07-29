const DR_LABELS = ["No DR", "Mild DR", "Moderate DR", "Severe DR", "Proliferative DR"];
const GLAUCOMA_LABELS = ["No Glaucoma", "Glaucoma"];

// Mirrors the mobile app's ClinicianFeedback options -- ground_truth_class_index
// follows the same scale as class_index for that row's scan_type.
export function formatGroundTruth(scanType: "dr" | "glaucoma", groundTruthClassIndex: number | null): string {
  if (groundTruthClassIndex === null || groundTruthClassIndex === undefined) return "—";
  const labels = scanType === "dr" ? DR_LABELS : GLAUCOMA_LABELS;
  return labels[groundTruthClassIndex] ?? String(groundTruthClassIndex);
}
