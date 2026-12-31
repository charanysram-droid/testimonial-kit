import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';

export default function Collect() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', role: '', company: '', text: '' });
  const [video, setVideo] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    let videoUrl: string | null = null;
    if (video) {
      const ext = video.name.split('.').pop() ?? 'mp4';
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('testimonial-videos')
        .upload(path, video, { cacheControl: '3600', upsert: false });
      if (upErr) {
        setError(upErr.message);
        setLoading(false);
        return;
      }
      const { data } = supabase.storage.from('testimonial-videos').getPublicUrl(path);
      videoUrl = data.publicUrl;
    }

    const { data: space } = await supabase
      .from('spaces')
      .select('id')
      .eq('slug', slug)
      .single();

    if (!space) {
      setError('This link is not valid.');
      setLoading(false);
      return;
    }

    const { error: insErr } = await supabase.from('testimonials').insert({
      space_id: space.id,
      name: form.name,
      role: form.role || null,
      company: form.company || null,
      text: form.text,
      video_url: videoUrl,
      approved: false,
    });

    setLoading(false);
    if (insErr) setError(insErr.message);
    else setDone(true);
  };

  if (done) {
    return (
      <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white border border-[#E2DDD2] rounded-2xl p-10 text-center">
          <div className="mx-auto w-12 h-12 rounded-full bg-[#E4EEEB] flex items-center justify-center">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0F4C46" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          </div>
          <h1 className="mt-5 font-display text-[28px] leading-tight">Thank you.</h1>
          <p className="mt-2 text-[15px] text-[#5E5A50]">
            Your testimonial is in. We’ll approve it and it may appear on the site.
          </p>
          <button
            onClick={() => navigate('/')}
            className="mt-6 px-5 py-2.5 rounded-lg border border-[#D8D2C6] font-medium hover:bg-[#F7F4EE] transition-colors"
          >
            Back to home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-4 py-14">
      <div className="w-full max-w-md">
        <div className="bg-white border border-[#E2DDD2] rounded-2xl p-8 sm:p-10">
          <h1 className="font-display text-[30px] leading-tight tracking-[-0.01em]">
            Share your experience
          </h1>
          <p className="mt-2 text-[15px] text-[#5E5A50]">
            A few words about working together. Video optional.
          </p>

          {error && (
            <p className="mt-4 text-[14px] text-[#8A3B2A] bg-[#F6E4DE] border border-[#E8C9BE] rounded-lg px-3 py-2.5">
              {error}
            </p>
          )}

          <form onSubmit={submit} className="mt-6 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-[14px] font-medium mb-2">
                  Your name
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#F7F4EE] border border-[#D8D2C6] text-[#14120E] placeholder:text-[#9A9589] focus:outline-none focus:border-[#0F4C46] transition-colors"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="company" className="block text-[14px] font-medium mb-2">
                  Company
                </label>
                <input
                  id="company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg bg-[#F7F4EE] border border-[#D8D2C6] text-[#14120E] placeholder:text-[#9A9589] focus:outline-none focus:border-[#0F4C46] transition-colors"
                  placeholder="Acme Inc"
                />
              </div>
            </div>

            <div>
              <label htmlFor="role" className="block text-[14px] font-medium mb-2">
                Role
              </label>
              <input
                id="role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-[#F7F4EE] border border-[#D8D2C6] text-[#14120E] placeholder:text-[#9A9589] focus:outline-none focus:border-[#0F4C46] transition-colors"
                placeholder="Founder"
              />
            </div>

            <div>
              <label htmlFor="text" className="block text-[14px] font-medium mb-2">
                Your testimonial
              </label>
              <textarea
                id="text"
                required
                rows={4}
                value={form.text}
                onChange={(e) => setForm({ ...form, text: e.target.value })}
                className="w-full px-4 py-3 rounded-lg bg-[#F7F4EE] border border-[#D8D2C6] text-[#14120E] placeholder:text-[#9A9589] focus:outline-none focus:border-[#0F4C46] transition-colors resize-none"
                placeholder="What did you like most?"
              />
            </div>

            <div>
              <label className="block text-[14px] font-medium mb-2">Video (optional)</label>
              <label className="flex items-center justify-center gap-2 w-full px-4 py-6 rounded-lg border border-dashed border-[#D8D2C6] cursor-pointer hover:bg-[#F7F4EE] transition-colors">
                <input
                  type="file"
                  accept="video/*"
                  onChange={(e) => setVideo(e.target.files?.[0] ?? null)}
                  className="sr-only"
                />
                <span className="text-[14px] text-[#5E5A50]">
                  {video ? `${video.name} (${Math.round(video.size / 1024)} KB)` : 'Upload a video'}
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full px-5 py-3 rounded-lg bg-[#0F4C46] text-[#F7F4EE] font-medium hover:bg-[#0B3A36] disabled:opacity-60 transition-colors"
            >
              {loading ? 'Submitting…' : 'Submit testimonial'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
