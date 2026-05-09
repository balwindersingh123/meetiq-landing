import { Check } from 'lucide-react';

interface PricingCardProps {
  name: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export function PricingCard({ name, price, period, description, features, cta, popular }: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl border p-8 transition-all duration-300 hover:-translate-y-1 flex flex-col ${
        popular
          ? 'border-emerald-500/40 bg-emerald-500/[0.04] shadow-lg shadow-emerald-500/10'
          : 'border-white/[0.06] bg-white/[0.02]'
      }`}
    >
      {popular && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-emerald-500 text-white text-xs font-semibold rounded-full">
          Most Popular
        </div>
      )}
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white mb-1">{name}</h3>
        <p className="text-sm text-white/40">{description}</p>
      </div>
      <div className="mb-6">
        <span className="text-4xl font-bold text-white">{price}</span>
        {period && <span className="text-white/40 ml-1">{period}</span>}
      </div>
      <ul className="space-y-3 mb-8 flex-1">
        {features.map((feature, i) => (
          <li key={i} className="flex items-start gap-3 text-sm text-white/60">
            <Check className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <button
        className={`w-full py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
          popular
            ? 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40'
            : 'bg-white/[0.06] hover:bg-white/[0.1] text-white border border-white/[0.08]'
        }`}
      >
        {cta}
      </button>
    </div>
  );
}

export const pricingPlans: PricingCardProps[] = [
  {
    name: 'Free',
    price: '$0',
    description: 'Try it out',
    features: [
      '5 meetings per month',
      'AI-generated summaries',
      'Basic CRM sync',
      'Community support',
    ],
    cta: 'Join Waitlist',
  },
  {
    name: 'Solo',
    price: '$9',
    period: '/mo',
    description: 'For individual closers',
    features: [
      'Unlimited meetings',
      'AI follow-up emails',
      'Full CRM integration',
      'Revenue risk alerts',
      'Priority support',
    ],
    cta: 'Join Waitlist',
    popular: true,
  },
  {
    name: 'Team',
    price: '$19',
    period: '/mo',
    description: 'For sales teams',
    features: [
      'Everything in Solo',
      'Team analytics dashboard',
      'Manager deal overview',
      'Shared playbooks',
      'SSO & admin controls',
      'Dedicated onboarding',
    ],
    cta: 'Join Waitlist',
  },
];
