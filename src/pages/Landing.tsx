import { Link } from 'react-router-dom';
import { Play, Check, Mail, ArrowRight, Star, Shield, Sparkles } from 'lucide-react';
import TestimonialCard from '../components/TestimonialCard';

type TestimonialSlide = {
  id: string;
  name: string;
  role: string;
  company: string;
  text: string;
  rating: number;
};

const testimonials: TestimonialSlide[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'Founder',
    company: 'PitchSync',
    text: 'We used to pay $49/mo for a tool nobody used. This replaced it in an afternoon. The reviews on our pricing page finally read like real customer voices.',
    rating: 5,
  },
  {
    id: '2',
    name: 'Marcus Rivera',
    role: 'Consultant',
    company: 'Flowstate',
    text: 'Embedding the wall took 3 minutes. Our conversion rate went up 18% in two weeks. Zero recurring server headaches.',
    rating: 5,
  },
  {
    id: '3',
    name: 'Priya Mehta',
    role: 'Course Creator',
    company: 'LearnBoost',
    text: '$29/yr vs $49/mo forever. The math was obvious. My students trust the testimonials more because they look authentic — not stock-photo perfect.',
    rating: 5,
  },
];

type Feature = {
  icon: typeof Play;
  title: string;
  body: string;
};

const features: Feature[] = [
  { icon: Play, title: 'Written or video', body: 'Customers leave text or short video testimonials — no account needed. Under 60s videos only.' },
  { icon: Check, title: 'You approve it', body: 'Every submission waits for your OK. Nothing goes live until you say yes.' },
  { icon: Mail, title: 'One script tag', body: 'Paste one <script> on your site. Your approved testimonials render wherever you want.' },
  { icon: Sparkles, title: 'Lifetime or yearly', body: '$45 one-time, or $29/year. No recurring server headaches ever.' },
];

export default function Landing() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* ---------- HERO ---------- */}
      <section className="pt-16 sm:pt-24 pb-24 sm:pb-32 relative overflow-hidden">
        <div className="grid lg:grid-cols-[1fr_1.1fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E4EEEB] text-[#0F4C46] text-[13px] font-medium mb-6">
              <Shield className="w-3.5 h-3.5" /> Stop paying the SaaS tax
            </div>
            <h1 className="font-display text-[48px] sm:text-[64px] lg:text-[72px] leading-[1.05] tracking-[-0.02em] text-balance mb-6">
              Collect testimonials<br />
              <span className="text-[#0F4C46]">without the monthly bill.</span>
            </h1>
            <p className="text-[17px] text-[#5E5A50] text-pretty max-w-xl mb-8 leading-relaxed">
              TestimonialKit gives your customers a simple link to leave a written or video
              testimonial. You approve it, then paste one script onto your site.
              Pay once or yearly, keep it forever.
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#0F4C46] text-[#F7F4EE] font-medium hover:bg-[#0B3A36] transition-colors shadow-sm"
              >
                Start free — no card required
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-xl border border-[#D8D2C6] text-[#14120E] font-medium hover:bg-white transition-colors"
              >
                View pricing
              </a>
            </div>

            <p className="text-[13.5px] text-[#5E5A50]">
              Free for 1 space &amp; 5 testimonials. Then <strong className="font-medium text-[#14120E]">$29/year</strong> or <strong className="font-medium text-[#14120E]">$45 lifetime</strong>.
            </p>
          </div>

          {/* Hero showcase */}
          <div className="relative">
            <div className="rounded-2xl bg-white border border-[#E2DDD2] p-6 sm:p-8 shadow-sm">
              <div className="space-y-4">
                {testimonials.slice(0, 2).map((t, i) => (
                  <TestimonialCard
                    key={t.id}
                    testimonial={{
                      id: t.id,
                      name: t.name,
                      role: t.role,
                      company: t.company,
                      text: t.text,
                      video_url: '',
                      approved: true,
                      created_at: new Date().toISOString(),
                    }}
                    index={i}
                    showApproved={true}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="py-20 sm:py-28 border-t border-[#E2DDD2]">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium text-[#0F4C46] mb-3 uppercase tracking-wider">How it works</p>
          <h2 className="font-display text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.01em] text-balance">
            Three steps. One afternoon.
          </h2>
        </div>

        <ol className="mt-12 grid sm:grid-cols-3 gap-8 sm:gap-10">
          {[
            {
              n: '01',
              title: 'Share one link',
              body: 'Send your customers a unique link. They leave a written or short video testimonial — no account needed.',
            },
            {
              n: '02',
              title: 'You approve it',
              body: 'Every submission waits in your dashboard. Nothing goes live on your site until you click approve.',
            },
            {
              n: '03',
              title: 'Embed the wall',
              body: 'Paste one script tag on your site. Your approved testimonials render in a gorgeous masonry grid.',
            },
          ].map((step) => (
            <li key={step.n} className="relative bg-white border border-[#E2DDD2] rounded-2xl p-7">
              <span className="font-display text-3xl text-[#0F4C46] font-semibold">{step.n}</span>
              <h3 className="font-medium text-[18px] leading-tight mt-4">{step.title}</h3>
              <p className="mt-2 text-[15px] text-[#5E5A50] text-pretty leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- FEATURE HIGHLIGHTS ---------- */}
      <section className="py-20 sm:py-28 border-t border-[#E2DDD2]">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium text-[#0F4C46] mb-3 uppercase tracking-wider">What you get</p>
          <h2 className="font-display text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.01em] text-balance">
            Built for the way founders work.
          </h2>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div
                key={i}
                className="bg-white border border-[#E2DDD2] rounded-2xl p-6 flex flex-col items-start"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E4EEEB] text-[#0F4C46] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-medium text-[16px] mb-2">{f.title}</h3>
                <p className="text-[14px] text-[#5E5A50] text-pretty leading-relaxed">{f.body}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ---------- PRICING ---------- */}
      <section id="pricing" className="py-20 sm:py-28 border-t border-[#E2DDD2]">
        <div className="max-w-3xl">
          <p className="text-[13px] font-medium text-[#0F4C46] mb-3 uppercase tracking-wider">Pricing</p>
          <h2 className="font-display text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.01em] text-balance">
            Fair pricing. No surprises.
          </h2>
        </div>

        <div className="mt-12 grid lg:grid-cols-3 gap-6 max-w-5xl">
          {/* Free */}
          <div className="bg-white border border-[#E2DDD2] rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <h3 className="font-medium text-[18px]">Free</h3>
              <p className="mt-4 font-display text-4xl">$0</p>
              <p className="mt-1 text-[14px] text-[#5E5A50]">Try it out on one project.</p>
              <ul className="mt-6 space-y-3 text-[14.5px] text-[#14120E]">
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#0F4C46] shrink-0" /> 1 space
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#0F4C46] shrink-0" /> Up to 5 testimonials
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#0F4C46] shrink-0" /> "Powered by" badge included
                </li>
              </ul>
            </div>
            <Link
              to="/login"
              className="mt-8 block text-center px-5 py-3 rounded-xl border border-[#D8D2C6] font-medium hover:bg-[#F7F4EE] transition-colors text-[14.5px]"
            >
              Get started free
            </Link>
          </div>

          {/* Yearly */}
          <div className="bg-white border-2 border-[#0F4C46] rounded-2xl p-8 flex flex-col justify-between relative shadow-sm">
            <div>
              <span className="absolute -top-3 left-8 text-xs font-medium bg-[#0F4C46] text-[#F7F4EE] px-3 py-1 rounded-full">
                Most popular
              </span>
              <h3 className="font-medium text-[18px] mt-1">Yearly</h3>
              <p className="mt-4 font-display text-4xl">
                $29 <span className="text-sm font-normal text-[#5E5A50]">/ year</span>
              </p>
              <p className="mt-1 text-[14px] text-[#5E5A50]">Billed annually. Cancel anytime.</p>
              <ul className="mt-6 space-y-3 text-[14.5px] text-[#14120E]">
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#0F4C46] shrink-0" /> Unlimited spaces
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#0F4C46] shrink-0" /> Unlimited testimonials
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#0F4C46] shrink-0" /> Remove "Powered by" badge
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#0F4C46] shrink-0" /> Video uploads (up to 50MB)
                </li>
              </ul>
            </div>
            <Link
              to="/login"
              className="mt-8 block text-center px-5 py-3 rounded-xl bg-[#0F4C46] text-[#F7F4EE] font-medium hover:bg-[#0B3A36] transition-colors text-[14.5px]"
            >
              Subscribe — $29/year
            </Link>
          </div>

          {/* Lifetime */}
          <div className="bg-[#14120E] text-[#F7F4EE] rounded-2xl p-8 flex flex-col justify-between relative shadow-md">
            <div>
              <span className="absolute -top-3 left-8 text-xs font-medium bg-[#C4704F] text-[#F7F4EE] px-3 py-1 rounded-full">
                Best value
              </span>
              <h3 className="font-medium text-[18px] mt-1">Lifetime</h3>
              <p className="mt-4 font-display text-4xl">
                $45 <span className="text-sm font-normal text-[#A19D94]">one-time</span>
              </p>
              <p className="mt-1 text-[14px] text-[#A19D94]">Pay once, own forever.</p>
              <ul className="mt-6 space-y-3 text-[14.5px] text-[#DCE6E2]">
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#8FA79E] shrink-0" /> Everything in Yearly
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#8FA79E] shrink-0" /> Never pay again
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#8FA79E] shrink-0" /> All future updates included
                </li>
                <li className="flex gap-2.5 items-center">
                  <Check className="w-4 h-4 text-[#8FA79E] shrink-0" /> Priority support
                </li>
              </ul>
            </div>
            <Link
              to="/login"
              className="mt-8 block text-center px-5 py-3 rounded-xl bg-[#F7F4EE] text-[#14120E] font-medium hover:bg-white transition-colors text-[14.5px]"
            >
              Buy lifetime — $45
            </Link>
          </div>
        </div>

        <p className="mt-8 text-[13.5px] text-[#5E5A50] text-center">
          Backed by our 30-day no-questions-asked money-back guarantee.
        </p>
      </section>

      {/* ---------- TESTIMONIALS SLIDER / GRID ---------- */}
      <section className="py-20 sm:py-28 border-t border-[#E2DDD2]">
        <div className="max-w-3xl mb-12">
          <p className="text-[13px] font-medium text-[#0F4C46] mb-3 uppercase tracking-wider">Social proof</p>
          <h2 className="font-display text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.01em] text-balance">
            Loved by independent creators.
          </h2>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white border border-[#E2DDD2] rounded-2xl p-6 flex flex-col justify-between">
              <div>
                <div className="flex gap-1 mb-4 text-[#0F4C46]">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-[15.5px] leading-relaxed text-[#14120E]">“{t.text}”</p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#E2DDD2] flex items-center justify-between">
                <div>
                  <p className="font-medium text-[14.5px]">{t.name}</p>
                  <p className="text-[13px] text-[#5E5A50]">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="py-20 sm:py-28 border-t border-[#E2DDD2]">
        <div className="max-w-3xl mb-12">
          <p className="text-[13px] font-medium text-[#0F4C46] mb-3 uppercase tracking-wider">FAQ</p>
          <h2 className="font-display text-[36px] sm:text-[44px] leading-[1.1] tracking-[-0.01em] text-balance">
            Common questions.
          </h2>
        </div>

        <div className="max-w-3xl space-y-4">
          <details className="bg-white border border-[#E2DDD2] rounded-2xl p-6 group">
            <summary className="font-medium text-[16px] cursor-pointer list-none flex justify-between items-center">
              Can I really use this forever for $45?
              <span className="text-[#0F4C46] group-open:rotate-45 transition-transform text-xl">+</span>
            </summary>
            <p className="mt-3 text-[15px] text-[#5E5A50] leading-relaxed">
              Yes. The lifetime tier is a single $45 payment. You get unlimited spaces, unlimited testimonials, and all future updates with zero recurring fees.
            </p>
          </details>

          <details className="bg-white border border-[#E2DDD2] rounded-2xl p-6 group">
            <summary className="font-medium text-[16px] cursor-pointer list-none flex justify-between items-center">
              How does the embed work on my website?
              <span className="text-[#0F4C46] group-open:rotate-45 transition-transform text-xl">+</span>
            </summary>
            <p className="mt-3 text-[15px] text-[#5E5A50] leading-relaxed">
              We give you a simple 2-line snippet (a div and a script tag) that you paste anywhere on your HTML, React, Webflow, or WordPress site. It renders instantly.
            </p>
          </details>

          <details className="bg-white border border-[#E2DDD2] rounded-2xl p-6 group">
            <summary className="font-medium text-[16px] cursor-pointer list-none flex justify-between items-center">
              Can customers submit video testimonials?
              <span className="text-[#0F4C46] group-open:rotate-45 transition-transform text-xl">+</span>
            </summary>
            <p className="mt-3 text-[15px] text-[#5E5A50] leading-relaxed">
              Yes! Customers can record or upload a video directly through your collection link. Videos are stored securely and played right in your embedded testimonial wall.
            </p>
          </details>
        </div>
      </section>

      {/* ---------- FOOTER ---------- */}
      <footer className="py-14 border-t border-[#E2DDD2] flex flex-col sm:flex-row justify-between gap-4 text-[13.5px] text-[#5E5A50]">
        <span>TestimonialKit · built for founders</span>
        <span>© 2026 TestimonialKit. All rights reserved.</span>
        <span>30-day money-back guarantee</span>
      </footer>
    </div>
  );
}
