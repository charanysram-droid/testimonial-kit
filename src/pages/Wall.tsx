import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import TestimonialCard, { type TestimonialItem } from '../components/TestimonialCard';

export default function Wall() {
  const { slug } = useParams<{ slug: string }>();
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!slug) return;
    (async () => {
      setLoading(true);
      const { data: space } = await supabase
        .from('spaces')
        .select('id')
        .eq('slug', slug)
        .single();
      if (!space) {
        setError('This space does not exist.');
        setLoading(false);
        return;
      }
      const { data, error: err } = await supabase
        .from('testimonials')
        .select('*')
        .eq('space_id', space.id)
        .eq('approved', true)
        .order('created_at', { ascending: false });
      if (err) setError(err.message);
      else setItems((data as TestimonialItem[]) ?? []);
      setLoading(false);
    })();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center text-[#5E5A50]">Loading…</div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center px-4 text-[#5E5A50]">
        {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-14">
      <div className="mb-10">
        <h1 className="font-display text-[36px] sm:text-[44px] leading-[1.08] tracking-[-0.01em] text-balance">
          What our customers say
        </h1>
        <p className="mt-3 text-[16px] text-[#5E5A50] max-w-[52ch]">
          Real words from the people who use the product.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="border border-dashed border-[#D8D2C6] rounded-2xl p-12 text-center">
          <p className="text-[16px] text-[#14120E]">No testimonials yet.</p>
          <p className="mt-1 text-[14px] text-[#5E5A50]">
            Share the collect link to start gathering them.
          </p>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {items.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} index={0} />
          ))}
        </div>
      )}

      <div className="mt-14 pt-8 border-t border-[#E2DDD2] text-[13px] text-[#5E5A50]">
        Powered by TestimonialKit
      </div>
    </div>
  );
}
