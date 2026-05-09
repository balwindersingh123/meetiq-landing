import { RefreshCw, Mail, AlertTriangle } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  accent: string;
}

export function FeatureCard({ icon: Icon, title, description, accent }: FeatureCardProps) {
  return (
    <div className="group relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-8 transition-all duration-300 hover:border-white/[0.12] hover:bg-white/[0.04] hover:-translate-y-1">
      <div
        className={`inline-flex items-center justify-center w-12 h-12 rounded-xl mb-5 transition-transform duration-300 group-hover:scale-110`}
        style={{ backgroundColor: `${accent}15` }}
      >
        <Icon className="w-6 h-6" style={{ color: accent }} />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-white/50 leading-relaxed text-[15px]">{description}</p>
    </div>
  );
}

export const features: Omit<FeatureCardProps, 'icon'> & { icon: LucideIcon }[] = [
  {
    icon: RefreshCw,
    title: 'Auto CRM Sync',
    description:
      'Meeting notes, action items, and deal updates flow straight into your CRM. No manual entry, no dropped balls.',
    accent: '#10b981',
  },
  {
    icon: Mail,
    title: 'AI Follow-up Email',
    description:
      'Personalized follow-up emails drafted seconds after your call ends. Review, tweak, and send in one click.',
    accent: '#3b82f6',
  },
  {
    icon: AlertTriangle,
    title: 'Revenue Risk Alerts',
    description:
      'Get flagged when a deal stalls, a champion goes quiet, or next steps slip. Never lose a deal to silence.',
    accent: '#f59e0b',
  },
];
