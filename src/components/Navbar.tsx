import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Navbar() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    supabase.auth.getSession().then(({ data: { session } }: { data: { session: any } }) => {
      if (alive) setEmail(session?.user?.email ?? null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setEmail(session?.user?.email ?? null);
    });
    return () => {
      alive = false;
      sub?.subscription.unsubscribe();
    };
  }, []);

  return (
    <header className="border-b border-[#E2DDD2] bg-[#F7F4EE]/90 backdrop-blur sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between">
        <NavLink to="/" className="flex items-baseline gap-2">
          <span className="font-display text-xl font-semibold tracking-tight">TestimonialKit</span>
          <span className="hidden sm:inline text-[13px] text-[#5E5A50]">let customers do the selling</span>
        </NavLink>

        <nav className="flex items-center gap-1 sm:gap-2">
          {email ? (
            <>
              <NavLink
                to="/dashboard"
                end
                className={({ isActive }) =>
                  `px-3 py-2 rounded-md text-[14px] transition-colors ${
                    isActive ? 'bg-[#0F4C46] text-[#F7F4EE]' : 'text-[#5E5A50] hover:text-[#14120E]'
                  }`
                }
              >
                Dashboard
              </NavLink>
              <button
                onClick={() => supabase.auth.signOut()}
                className="px-3 py-2 rounded-md text-[14px] text-[#5E5A50] hover:text-[#14120E] transition-colors"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <NavLink
                to="/login"
                className="px-3 py-2 rounded-md text-[14px] text-[#5E5A50] hover:text-[#14120E] transition-colors"
              >
                Sign in
              </NavLink>
              <NavLink
                to="/login"
                className="ml-1 px-4 py-2 rounded-md bg-[#0F4C46] text-[#F7F4EE] text-[14px] font-medium hover:bg-[#0B3A36] transition-colors"
              >
                Start free
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
