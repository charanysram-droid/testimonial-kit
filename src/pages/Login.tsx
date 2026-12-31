import { useState } from 'react';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Login() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus('idle');
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
      },
    });
    setLoading(false);
    if (error) {
      setStatus('error');
      setErrorMsg(error.message);
    } else {
      setStatus('sent');
    }
  };

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        <div className="bg-white border border-[#E2DDD2] rounded-2xl p-8 sm:p-10">
          <h1 className="font-display text-[30px] leading-tight tracking-[-0.01em]">
            {status === 'sent' ? 'Check your inbox' : 'Sign in'}
          </h1>
          <p className="mt-2 text-[15px] text-[#5E5A50]">
            {status === 'sent'
              ? `We sent a magic link to ${email}. Click it and you're in.`
              : 'No password. We email you a link instead.'}
          </p>

          {status === 'error' && (
            <p className="mt-4 text-[14px] text-[#8A3B2A] bg-[#F6E4DE] border border-[#E8C9BE] rounded-lg px-3 py-2.5">
              {errorMsg}
            </p>
          )}

          {status === 'sent' ? (
            <div className="mt-6">
              <button
                onClick={() => setStatus('idle')}
                className="w-full px-5 py-3 rounded-lg border border-[#D8D2C6] font-medium hover:bg-[#F7F4EE] transition-colors"
              >
                Use a different email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="email" className="block text-[14px] font-medium mb-2">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg bg-[#F7F4EE] border border-[#D8D2C6] text-[#14120E] placeholder:text-[#9A9589] focus:outline-none focus:border-[#0F4C46] transition-colors"
                  placeholder="you@yourcompany.com"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full px-5 py-3 rounded-lg bg-[#0F4C46] text-[#F7F4EE] font-medium hover:bg-[#0B3A36] disabled:opacity-60 transition-colors"
              >
                {loading ? 'Sending…' : 'Send magic link'}
              </button>
            </form>
          )}

          <p className="mt-6 text-[13px] text-[#5E5A50]">
            New here?{' '}
            <Link to="/" className="text-[#0F4C46] hover:underline">
              See how it works
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
