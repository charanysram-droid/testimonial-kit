import { useState } from 'react';
import { Play, Check } from 'lucide-react';

export type TestimonialItem = {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  text: string;
  video_url: string | null;
  approved?: boolean;
  created_at?: string;
};

export default function TestimonialCard({
  testimonial,
  index = 0,
  showApproved = true,
}: {
  testimonial: TestimonialItem;
  index?: number;
  showApproved?: boolean;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <figure
      className="bg-white border border-[#E2DDD2] rounded-2xl p-6 sm:p-7 h-full flex flex-col"
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-[#0F4C46] text-[#F7F4EE] flex items-center justify-center font-semibold text-sm shrink-0">
          {testimonial.name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <figcaption className="font-medium text-[15px] leading-tight">{testimonial.name}</figcaption>
          <p className="text-[13px] text-[#5E5A50] leading-tight mt-0.5">
            {[testimonial.role, testimonial.company].filter(Boolean).join(' ·')}
          </p>
        </div>
        {showApproved && testimonial.approved !== false && (
          <span className="ml-auto inline-flex items-center gap-1 text-[11px] font-medium text-[#0F4C46] bg-[#E4EEEB] px-2 py-1 rounded-full shrink-0">
            <Check className="w-3 h-3" /> Verified
          </span>
        )}
      </div>

      <blockquote className="text-[15.5px] leading-relaxed text-[#14120E] flex-1">
        “{testimonial.text}”
      </blockquote>

      {testimonial.video_url ? (
        <div className="mt-5">
          {playing ? (
            <video
              src={testimonial.video_url}
              controls
              autoPlay
              className="w-full aspect-video rounded-xl bg-black"
            />
          ) : (
            <button
              onClick={() => setPlaying(true)}
              className="w-full group relative aspect-video rounded-xl bg-[#0F4C46] overflow-hidden text-left"
              aria-label={`Play testimonial from ${testimonial.name}`}
            >
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-12 h-12 rounded-full bg-[#F7F4EE]/95 text-[#0F4C46] flex items-center justify-center shadow-lg transition-transform group-hover:scale-105">
                  <Play className="w-5 h-5 ml-0.5" fill="currentColor" />
                </span>
              </span>
              <span className="absolute bottom-3 left-3 text-[12px] text-[#F7F4EE]/90">
                Watch 1:12
              </span>
            </button>
          )}
        </div>
      ) : null}

      {testimonial.created_at ? (
        <footer className="mt-5 text-[12px] text-[#5E5A50]">
          {new Date(testimonial.created_at).toLocaleDateString(undefined, {
            month: 'long',
            day: 'numeric',
            year: 'numeric',
          })}
        </footer>
      ) : null}
    </figure>
  );
}
