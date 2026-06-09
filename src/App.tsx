import { Cloud, Code2, Gauge, ShieldCheck } from "lucide-react";
import { FeaturePanel } from "./components/FeaturePanel";

const features = [
  {
    icon: Gauge,
    title: "Fast by default",
    description: "pnpm, Vite, and Biome keep local feedback loops short.",
  },
  {
    icon: ShieldCheck,
    title: "Strict contracts",
    description: "TypeScript strict mode and Workers types catch drift early.",
  },
  {
    icon: Cloud,
    title: "Cloudflare native",
    description: "Pages Functions run Hono APIs beside the static frontend.",
  },
  {
    icon: Code2,
    title: "Template ready",
    description: "A small init script renames the project and author metadata.",
  },
];

export function App() {
  return (
    <main className="app-shell">
      <section className="hero" aria-labelledby="page-title">
        <div className="hero-copy">
          <p className="eyebrow">Vite + React + Hono + Cloudflare Pages</p>
          <h1 id="page-title">modern-cloudflare-template</h1>
          <p className="lede">
            A strict, fast frontend template aligned with modern Python tooling:
            one package manager, one formatter-linter, one type checker, one
            deployment target.
          </p>
          <ul className="actions" aria-label="Primary project commands">
            <li>
              <code>pnpm dev</code>
            </li>
            <li>
              <code>pnpm run ci</code>
            </li>
            <li>
              <code>pnpm pages:dev</code>
            </li>
          </ul>
        </div>
      </section>

      <section className="feature-grid" aria-label="Template capabilities">
        {features.map((feature) => (
          <FeaturePanel key={feature.title} {...feature} />
        ))}
      </section>
    </main>
  );
}
