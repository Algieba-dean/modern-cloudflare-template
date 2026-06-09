import type { LucideIcon } from "lucide-react";

type FeaturePanelProps = {
  description: string;
  icon: LucideIcon;
  title: string;
};

export function FeaturePanel({
  description,
  icon: Icon,
  title,
}: FeaturePanelProps) {
  return (
    <article className="feature-panel">
      <Icon aria-hidden="true" size={24} strokeWidth={2} />
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </article>
  );
}
