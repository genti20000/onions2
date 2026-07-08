import type { Metadata } from "next";
import { ContentPage, ContentSection } from "@/components/content-page";

export const metadata: Metadata = { title: "Fit Guide" };

export default function FitGuidePage() {
  return (
    <ContentPage eyebrow="Fit Guide" title="Three silhouettes." intro="Choose your usual size, then choose the weight and structure that suits your uniform.">
      <ContentSection title="How It Fits">
        <p>The Entry Tee is a clean everyday fit. The Core Tee is our recommended structured silhouette. The Premium Tee carries more weight and considered volume.</p>
        <p>Final garment measurement charts should be published once each tee is sampled.</p>
      </ContentSection>
      <ContentSection title="Tier Guide">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[420px] text-left">
            <thead className="text-xs uppercase tracking-[0.12em] text-ink">
              <tr><th className="pb-4">Tee</th><th className="pb-4">Weight</th><th className="pb-4">Fit</th></tr>
            </thead>
            <tbody>
              {[
                ["Entry Tee", "142 GSM", "Soft refined"],
                ["Core Tee", "186 GSM", "Organic refined"],
                ["Premium Tee", "180 GSM", "Classic heavyweight"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-mist">
                  <td className="py-3 text-ink">{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ContentSection>
    </ContentPage>
  );
}
