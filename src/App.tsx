import { Zap, BarChart3, Shield, ArrowRight } from 'lucide-react';
import { WaitlistForm } from './components/WaitlistForm';
import { FeatureCard, features } from './components/FeatureCard';
import { PricingCard, pricingPlans } from './components/PricingCard';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white antialiased">
      {/* Subtle grid background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(16,185,129,0.08),transparent)]" />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/[0.04] bg-[#0a0a0f]/80 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">MeetIQ</span>
          </div>
          <div className="hidden sm:flex items-center gap-8 text-sm text-white/50">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>
          <a
            href="#waitlist"
            className="text-sm font-medium text-emerald-400 hover:text-emerald-300 transition-colors flex items-center gap-1"
          >
            Join Waitlist <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/[0.06] text-emerald-400 text-sm mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Now accepting early access
          </div>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] mb-6">
            Turn Every Meeting
            <br />
            <span className="text-emerald-400">Into Your Next Deal</span>
          </h1>
          <p className="text-lg sm:text-xl text-white/50 max-w-2xl mx-auto leading-relaxed mb-10">
            AI meeting co-pilot that auto-updates your CRM, drafts follow-up emails, and flags revenue risks. Built for SMB sales teams. 60% cheaper than the competition.
          </p>
          <div id="waitlist" className="flex justify-center mb-6">
            <WaitlistForm variant="hero" />
          </div>
          <p className="text-xs text-white/25">No credit card required. Join 1,200+ sales pros on the waitlist.</p>
        </div>
      </section>

      {/* Social proof bar */}
      <section className="py-12 px-6 border-y border-white/[0.04]">
        <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-x-12 gap-y-4 text-white/20 text-sm">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            <span>60% cost savings</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4" />
            <span>SOC 2 compliant</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4" />
            <span>Setup in 2 minutes</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Stop taking notes. Start closing deals.
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              MeetIQ handles the busywork so you can focus on what moves pipeline.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f) => (
              <FeatureCard key={f.title} {...f} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 border-t border-white/[0.04]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              Simple pricing, serious ROI
            </h2>
            <p className="text-white/40 text-lg max-w-xl mx-auto">
              Start free. Upgrade when you see the results.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 items-start">
            {pricingPlans.map((p) => (
              <PricingCard key={p.name} {...p} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Ready to close more deals?
          </h2>
          <p className="text-white/40 text-lg mb-10">
            Join the waitlist and be first to try MeetIQ when we launch.
          </p>
          <div className="flex justify-center">
            <WaitlistForm variant="footer" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.04] py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/25">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-emerald-500 flex items-center justify-center">
              <Zap className="w-3 h-3 text-white" />
            </div>
            <span className="font-semibold text-white/40">MeetIQ</span>
          </div>
          <p>&copy; {new Date().getFullYear()} MeetIQ. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
