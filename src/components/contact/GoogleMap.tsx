import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, MapPin } from 'lucide-react';
import {
  buildGoogleMapsEmbedUrl,
  contactConfig,
  type ContactLanguage,
  type ContactLocaleContent,
} from '../../config/contactConfig';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

interface GoogleMapProps {
  language: ContactLanguage;
  content: ContactLocaleContent['centre'];
}

export const GoogleMap: React.FC<GoogleMapProps> = ({ language, content }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim() || null;

  const embedUrl = buildGoogleMapsEmbedUrl({
    apiKey,
    language,
    zoom: 16,
    customEmbedUrl: contactConfig.customMapEmbedUrl,
  });

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            once: true,
            fastScrollEnd: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="contact-google-map"
      className="mt-6 w-full overflow-hidden rounded-[18px] border border-[#DCEEE5] bg-[#EFF9F4] shadow-[0_12px_28px_rgba(16,43,80,0.08)]"
    >
      {embedUrl ? (
        <iframe
          title={content.mapTitle}
          src={embedUrl}
          className="block w-full h-[265px] min-h-[250px] border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <div className="flex flex-col items-center justify-center text-center px-6 py-10 min-h-[255px] bg-gradient-to-br from-[#F3FBF7] to-[#E3F5EC]">
          <span className="w-12 h-12 rounded-2xl bg-white border border-[#CBEAD9] shadow-xs flex items-center justify-center mb-3.5">
            <MapPin className="w-6 h-6 text-[#079B50]" aria-hidden="true" />
          </span>
          <h3 className="font-heading text-[16px] font-bold text-[#102B50]">
            {content.mapFallbackTitle}
          </h3>
          <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#536477] max-w-[340px]">
            {content.mapFallbackDescription}
          </p>
          <a
            href={contactConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#079B50] hover:text-[#006B52] transition-colors"
          >
            <span>{content.getDirectionsCta}</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
};
