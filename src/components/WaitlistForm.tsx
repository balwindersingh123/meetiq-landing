import { useState } from 'react';
import { supabase } from '../lib/supabase';
import { ArrowRight, Check, Loader2 } from 'lucide-react';

export function WaitlistForm({ variant = 'hero' }: { variant?: 'hero' | 'footer' }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setStatus('loading');
    setErrorMessage('');

    const { error } = await supabase.from('waitlist').insert({ email: email.trim() });

    if (error) {
      if (error.code === '23505') {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage('Something went wrong. Please try again.');
      }
    } else {
      setStatus('success');
    }

    setEmail('');
  };

  const isHero = variant === 'hero';

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md">
      <div className={`flex ${isHero ? 'flex-col sm:flex-row' : 'flex-row'} gap-3`}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your work email"
          required
          disabled={status === 'loading' || status === 'success'}
          className={`flex-1 px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500/50 transition-all duration-200 disabled:opacity-50 ${
            isHero ? 'text-base' : 'text-sm'
          }`}
        />
        <button
          type="submit"
          disabled={status === 'loading' || status === 'success'}
          className={`px-6 py-3.5 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-70 disabled:cursor-not-allowed ${
            status === 'success'
              ? 'bg-emerald-600 text-white'
              : 'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/25 hover:shadow-emerald-500/40'
          }`}
        >
          {status === 'loading' && <Loader2 className="w-4 h-4 animate-spin" />}
          {status === 'success' && <Check className="w-4 h-4" />}
          {status === 'success'
            ? "You're on the list!"
            : status === 'loading'
            ? 'Joining...'
            : 'Join Waitlist'}
          {status === 'idle' && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>
      {status === 'error' && (
        <p className="mt-2 text-sm text-red-400">{errorMessage}</p>
      )}
      {status === 'success' && (
        <p className="mt-2 text-sm text-emerald-400">We'll notify you when we launch.</p>
      )}
    </form>
  );
}
