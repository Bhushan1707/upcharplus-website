import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import {
  NEWSLETTER_CONFIG,
  type HealthAwarenessLocaleCopy,
} from '../../config/healthAwarenessData';
import { isValidNewsletterEmail } from '../../utils/healthAwarenessUtils';
import { RevealOnScroll } from '../motion/MotionPrimitives';

interface HealthUpdatesCTAProps {
  copy: HealthAwarenessLocaleCopy['updatesCta'];
  onExploreArticles: () => void;
}

export const HealthUpdatesCTA: React.FC<HealthUpdatesCTAProps> = ({
  copy,
  onExploreArticles,
}) => {
  const endpoint = NEWSLETTER_CONFIG.endpoint;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!endpoint) return;

    if (!isValidNewsletterEmail(email)) {
      setStatus('error');
      setFeedback(copy.emailInvalidMessage);
      return;
    }

    setStatus('submitting');
    setFeedback(null);

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });

      if (!response.ok) {
        throw new Error('Subscription endpoint returned an error');
      }

      setStatus('success');
      setFeedback(copy.submitSuccessMessage);
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback(copy.submitErrorMessage);
    }
  };

  return (
    <section
      aria-labelledby="health-updates-cta-heading"
      className="relative pt-6 pb-16 sm:pb-20 lg:pb-24"
    >
      <div className="upchar-container max-w-[1440px]">
        <RevealOnScroll y={22}>
          <div className="health-updates-cta relative overflow-hidden rounded-[28px] px-6 py-9 sm:px-10 sm:py-11 lg:px-12 lg:py-12 text-white">
            {/* Subtle Organic Wave Accents */}
            <svg
              viewBox="0 0 1200 220"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
              aria-hidden="true"
            >
              <path
                d="M-40 185 C220 120, 440 220, 740 155 C940 110, 1080 55, 1240 80 L1240 220 L-40 220 Z"
                fill="#00B866"
                fillOpacity="0.35"
              />
              <path
                d="M720 0 C860 55, 960 125, 1200 115 L1200 0 Z"
                fill="#034848"
                fillOpacity="0.4"
              />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-7 lg:gap-10">
              {/* Left: Frosted-glass mail icon + copy */}
              <div className="flex items-start sm:items-center gap-5 max-w-[640px]">
                <span className="w-15 h-15 rounded-2xl bg-white/15 border border-white/25 backdrop-blur-md flex items-center justify-center shrink-0 shadow-[0_8px_24px_rgba(0,0,0,0.12)]">
                  <Mail className="w-7 h-7 text-white" strokeWidth={1.75} aria-hidden="true" />
                </span>

                <div>
                  <h2
                    id="health-updates-cta-heading"
                    className="text-[24px] sm:text-[28px] lg:text-[30px] font-extrabold tracking-tight text-white leading-tight"
                  >
                    {copy.heading}
                  </h2>
                  <p className="mt-2 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-white/90">
                    {endpoint ? copy.descriptionConfigured : copy.descriptionFallback}
                  </p>
                </div>
              </div>

              {/* Right: Configurable backend subscription form OR honest Explore Articles CTA */}
              {endpoint ? (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="w-full lg:w-auto lg:min-w-[440px]"
                >
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <div className="relative flex-1">
                      <Mail
                        className="w-4 h-4 text-[#008C4B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                        aria-hidden="true"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status !== 'idle') {
                            setStatus('idle');
                            setFeedback(null);
                          }
                        }}
                        placeholder={copy.emailPlaceholder}
                        aria-label={copy.emailPlaceholder}
                        className="w-full rounded-full bg-white text-[#102B50] placeholder:text-[#6B7E8C] pl-11 pr-5 py-3.5 text-[14px] font-medium focus:outline-none focus:ring-2 focus:ring-white/80"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#EAF9F2] text-[#007D42] px-6 py-3.5 text-[14.5px] font-bold shadow-[0_10px_24px_rgba(0,0,0,0.14)] transition-colors cursor-pointer whitespace-nowrap disabled:opacity-70"
                    >
                      <span>
                        {status === 'submitting' ? copy.submittingLabel : copy.subscribeLabel}
                      </span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  {feedback && (
                    <p
                      role="status"
                      className={`mt-2.5 text-[13px] font-medium flex items-center gap-1.5 ${
                        status === 'success' ? 'text-[#C8FFE2]' : 'text-[#FFE2B5]'
                      }`}
                    >
                      {status === 'success' && (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{feedback}</span>
                    </p>
                  )}
                </form>
              ) : (
                <div className="shrink-0">
                  <button
                    type="button"
                    onClick={onExploreArticles}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full bg-white hover:bg-[#ECF9F3] text-[#007C41] px-7 py-3.5 text-[15px] font-bold shadow-[0_12px_28px_rgba(0,0,0,0.16)] transition-all hover:-translate-y-0.5 cursor-pointer whitespace-nowrap"
                  >
                    <span>{copy.exploreArticlesLabel}</span>
                    <ArrowRight className="w-4.5 h-4.5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
