import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: "Proposition 65 Warning",
  description: "California Proposition 65 warning for pottery tools containing lead, cadmium, and silica dust.",
};

export default function Prop65Page() {
  return (
    <div className="bg-cream min-h-screen">
      <div className="bg-ink py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold font-display text-cream">Proposition 65 Warning</h1>
          <p className="text-cream/70 mt-2">Last updated: January 2026</p>
        </div>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-6">
          <div className="bg-sand rounded-2xl p-6 border-l-4 border-clay">
            <h2 className="text-xl font-bold font-display text-ink mb-2">WARNING</h2>
            <p className="text-ink-muted leading-relaxed">
              This product can expose you to chemicals including lead, cadmium, and silica dust,
              which are known to the State of California to cause cancer, birth defects, or other
              reproductive harm. For more information, go to{" "}
              <a
                href="https://www.P65Warnings.ca.gov"
                className="text-clay underline hover:text-clay-dark"
                target="_blank"
                rel="noopener noreferrer"
              >
                www.P65Warnings.ca.gov
              </a>
              .
            </p>
          </div>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">About Proposition 65</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Proposition 65 is a California law that requires businesses to provide warnings to
            California residents about exposures to chemicals that the state has identified as
            causing cancer, birth defects, or other reproductive harm. The law requires that the
            warning be provided before exposure occurs so that consumers can make informed decisions
            about their purchases.
          </p>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">Chemicals of Concern</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            Some pottery tools and related products sold by {siteConfig.name} may contain or be used
            with materials that are on the Proposition 65 chemical list. These include:
          </p>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>
              <strong className="text-ink">Lead:</strong> May be present in ceramic glazes,
              pigments, or solder used in some pottery tools and accessories. Lead is known to the
              State of California to cause cancer, birth defects, and other reproductive harm.
            </li>
            <li>
              <strong className="text-ink">Cadmium:</strong> May be present in certain ceramic
              glazes and pigments. Cadmium is known to the State of California to cause cancer and
              birth defects or other reproductive harm.
            </li>
            <li>
              <strong className="text-ink">Silica Dust (Crystalline Silica):</strong> Silica dust is
              generated when working with clay, and inhalation of fine silica particles can occur
              during sanding, carving, or trimming of dried clay. Silica dust is known to the State
              of California to cause cancer and lung disease.
            </li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">How to Reduce Exposure</h2>
          <ul className="list-disc list-inside text-ink-muted space-y-2 mb-4">
            <li>Work in a well-ventilated area when handling clay, glazes, or dust-generating materials</li>
            <li>Wear a properly fitted NIOSH-approved respirator when sanding, carving, or mixing dry materials</li>
            <li>Wash hands thoroughly after handling pottery materials</li>
            <li>Keep pottery tools and materials away from children and food preparation areas</li>
            <li>Clean work surfaces with wet methods to avoid generating airborne dust</li>
            <li>Do not eat, drink, or smoke while working with pottery materials</li>
          </ul>

          <h2 className="text-2xl font-bold font-display text-ink mt-8 mb-4">For More Information</h2>
          <p className="text-ink-muted leading-relaxed mb-4">
            For more information about Proposition 65, please visit the California Office of
            Environmental Health Hazard Assessment (OEHHA) at{" "}
            <a
              href="https://www.P65Warnings.ca.gov"
              className="text-clay underline hover:text-clay-dark"
              target="_blank"
              rel="noopener noreferrer"
            >
              www.P65Warnings.ca.gov
            </a>
            . If you have specific questions about chemicals in our products, please contact us at{" "}
            {siteConfig.email}.
          </p>
        </div>
      </div>
    </div>
  );
}
