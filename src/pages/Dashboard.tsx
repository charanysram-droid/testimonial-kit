import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import CopyEmbed from '../components/CopyEmbed';
import TestimonialCard from '../components/TestimonialCard';

type Space = { id: string; name: string; slug: string };
type Testimonial = {
  id: string;
  space_id: string;
  name: string;
  role: string | null;
  company: string | null;
  text: string;
  video_url: string | null;
  approved: boolean;
  created_at: string;
};

export default function Dashboard() {
  const navigate = useNavigate();
  const [spaces, setSpaces] = useState<Space[]>([]);
  const [pending, setPending] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [paid, setPaid] = useState(false);
  const [notice, setNotice] = useState<{ text: string; kind: 'ok' | 'err' } | null>(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      navigate('/login');
      return;
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('paid')
      .eq('id', user.id)
      .maybeSingle();
    setPaid(!!profile?.paid);

    const { data: spaceList } = await supabase
      .from('spaces')
      .select('id, name, slug')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });
    setSpaces(spaceList ?? []);

    const { data: pendingList } = await supabase
      .from('testimonials')
      .select('*')
      .eq('approved', false)
      .order('created_at', { ascending: true });
    setPending((pendingList as Testimonial[]) ?? []);
    setLoading(false);
  };

  const createSpace = async () => {
    const name = window.prompt('Space name (e.g. "Homepage testimonials")');
    if (!name) return;
    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) return;
    if (!paid && spaces.length >= 1) {
      setNotice({ text: 'Free tier includes 1 space. Upgrade to add more.', kind: 'err' });
      return;
    }
    const slug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '') + '-' + Math.random().toString(36).slice(2, 6);
    const { error } = await supabase.from('spaces').insert({ user_id: user.id, name, slug });
    if (error) setNotice({ text: error.message, kind: 'err' });
    else {
      setNotice({ text: 'Space created.', kind: 'ok' });
      load();
    }
  };

  const approve = async (id: string) => {
    const { error } = await supabase.from('testimonials').update({ approved: true }).eq('id', id);
    if (error) setNotice({ text: error.message, kind: 'err' });
    else load();
  };

  const deleteTestimonial = async (id: string) => {
    if (!window.confirm('Delete this testimonial?')) return;
    const { error } = await supabase.from('testimonials').delete().eq('id', id);
    if (error) setNotice({ text: error.message, kind: 'err' });
    else load();
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-[#5E5A50]">Loading…</div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-[32px] leading-tight tracking-[-0.01em]">Dashboard</h1>
          <p className="mt-1 text-[15px] text-[#5E5A50]">Manage your testimonial spaces.</p>
        </div>
        <button
          onClick={createSpace}
          className="px-5 py-2.5 rounded-lg bg-[#0F4C46] text-[#F7F4EE] font-medium hover:bg-[#0B3A36] transition-colors"
        >
          New space
        </button>
      </div>

      {notice && (
        <p
          className={`mt-4 text-[14px] rounded-lg px-3 py-2.5 border ${
            notice.kind === 'ok'
              ? 'bg-[#E4EEEB] border-[#BFD3CE] text-[#0B3A36]'
              : 'bg-[#F6E4DE] border-[#E8C9BE] text-[#8A3B2A]'
          }`}
        >
          {notice.text}
        </p>
      )}

      {!paid && (
        <div className="mt-8 border border-[#D8D2C6] rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-5 justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl leading-tight">Upgrade to lifetime — $29 once</h2>
            <p className="mt-2 text-[15px] text-[#5E5A50]">
              Unlimited spaces and testimonials, and no “Powered by” badge. Free tier covers
              one space and five testimonials.
            </p>
          </div>
          <button className="px-5 py-3 rounded-lg bg-[#0F4C46] text-[#F7F4EE] font-medium hover:bg-[#0B3A36] transition-colors shrink-0">
            Buy lifetime
          </button>
        </div>
      )}

      <section className="mt-10">
        <h2 className="font-medium text-[18px]">Spaces</h2>
        {spaces.length === 0 ? (
          <div className="mt-4 border border-dashed border-[#D8D2C6] rounded-2xl p-10 text-center">
            <p className="text-[15px] text-[#14120E]">No spaces yet.</p>
            <p className="mt-1 text-[14px] text-[#5E5A50]">
              Create a space to start collecting testimonials.
            </p>
          </div>
        ) : (
          <ul className="mt-4 space-y-4">
            {spaces.map((s) => (
              <li key={s.id} className="border border-[#E2DDD2] rounded-2xl p-6">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-[17px]">{s.name}</p>
                    <p className="mt-1 text-[14px] text-[#5E5A50]">
                      Link: /collect/{s.slug}
                    </p>
                  </div>
                  <Link
                    to={`/wall/${s.slug}`}
                    className="px-4 py-2 rounded-lg border border-[#D8D2C6] text-[14px] font-medium hover:bg-white transition-colors"
                  >
                    Preview wall
                  </Link>
                </div>
                <div className="mt-5">
                  <CopyEmbed spaceSlug={s.slug} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-12">
        <h2 className="font-medium text-[18px]">Pending approval</h2>
        {pending.length === 0 ? (
          <p className="mt-2 text-[15px] text-[#5E5A50]">Nothing waiting.</p>
        ) : (
          <ul className="mt-4 grid sm:grid-cols-2 gap-4">
            {pending.map((t) => (
              <li key={t.id} className="border border-[#E2DDD2] rounded-2xl p-6 bg-white">
                <TestimonialCard testimonial={t} showApproved={false} />
                <div className="mt-5 flex gap-2">
                  <button
                    onClick={() => approve(t.id)}
                    className="px-4 py-2 rounded-lg bg-[#0F4C46] text-[#F7F4EE] text-[14px] font-medium hover:bg-[#0B3A36] transition-colors"
                  >
                    Approve
                  </button>
                  <button
                    onClick={() => deleteTestimonial(t.id)}
                    className="px-4 py-2 rounded-lg border border-[#E2DDD2] text-[14px] font-medium hover:bg-[#F7F4EE] transition-colors"
                  >
                    Delete
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
