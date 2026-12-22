import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FACILITIES_PAGE_CONTENT_BY_LANG } from '../../config/facilitiesByLang';
import { FACILITIES_IMAGES } from '../../config/facilitiesAssets';
import { useLanguage } from '../../context/LanguageContext';
import { ClinicImage } from '../MedicalVisuals';
import { ComfortFeatureIcon } from './FacilityIcons';
import { prefersReducedMotion } from '../motion/MotionPrimitives';

gsap.registerPlugin(ScrollTrigger);

export const PatientComfortSection: React.FC = () => {
  const { language } = useLanguage();
  const sectionRef = useRef<HTMLElement | null>(null);
  const { comfortSection } = FACILITIES_PAGE_CONTENT_BY_LANG[language];

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const photos = el.querySelectorAll('[data-pc-photo]');
      const textBlock = el.querySelector('[data-pc-text]');
      const cards = el.querySelectorAll('[data-pc-card]');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 84%',
          once: true,
          fastScrollEnd: true,
        },
      });

      if (photos.length) {
        tl.fromTo(
          photos,
          { opacity: 0, y: 26, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0
        );
      }

      if (textBlock) {
        tl.fromTo(
          textBlock,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.14
        );
      }

      if (cards.length) {
        tl.fromTo(
          cards,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          0.26
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="patient-comfort"
      aria-labelledby="patient-comfort-heading"
      className="relative py-24 lg:py-28 bg-gradient-to-b from-[#EAF7F1] via-[#F7FCFA] to-[#FFFFFF] overflow-x-clip scroll-mt-24"
    >
      <div className="upchar-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-12 xl:gap-14 items-center lg:min-h-[470px]">
          {/* Left Side: Three-Image Composition (Waiting Area + Reception + Pharmacy) */}
          <div className="lg:col-span-6 relative">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute -left-5 -top-4 bottom-4 right-4 rounded-[34px] bg-gradient-to-br from-[#D4EFE1]/65 via-[#E8F8F0]/55 to-transparent"
            />

            <div className="relative z-10 grid grid-cols-12 gap-4 sm:gap-5 items-stretch">
              {/* Main Image: Comfortable Patient Waiting Area */}
              <div
                data-pc-photo
                className="group col-span-12 sm:col-span-7 rounded-[24px] overflow-hidden border-[3px] border-white shadow-[0_20px_46px_rgba(16,42,80,0.1)] bg-[#E4F4EC] h-[280px] sm:h-[430px] lg:h-[450px]"
              >
                <ClinicImage
                  src={FACILITIES_IMAGES.waitingArea}
                  alt={comfortSection.images.waitingAreaAlt}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  objectPosition="center center"
                />
              </div>

              {/* Secondary & Third Stacked Images: Clinic Reception + Pharmacy Interior */}
              <div className="col-span-12 sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-4 sm:gap-5">
                <div
                  data-pc-photo
                  className="group rounded-[22px] overflow-hidden border-[3px] border-white shadow-[0_16px_38px_rgba(16,42,80,0.09)] bg-[#E4F4EC] h-[180px] sm:h-[205px] lg:h-[215px]"
                >
                  <ClinicImage
                    src={FACILITIES_IMAGES.receptionDesk}
                    alt={comfortSection.images.receptionAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    objectPosition="center center"
                  />
                </div>

                <div
                  data-pc-photo
                  className="group rounded-[22px] overflow-hidden border-[3px] border-white shadow-[0_16px_38px_rgba(16,42,80,0.09)] bg-[#E4F4EC] h-[180px] sm:h-[205px] lg:h-[215px]"
                >
                  <ClinicImage
                    src={FACILITIES_IMAGES.pharmacyInterior}
                    alt={comfortSection.images.pharmacyAlt}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                    objectPosition="center center"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Heading + Copy + Four Mint Glass Cards */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div data-pc-text>
              <p className="text-[12.5px] font-bold tracking-[0.14em] uppercase text-[#079B55] mb-2.5">
                {comfortSection.eyebrow}
              </p>

              <h2
                id="patient-comfort-heading"
                className="font-heading text-[clamp(1.95rem,3vw,2.65rem)] font-extrabold leading-[1.14] tracking-[-0.024em] text-[#102A50]"
              >
                <span className="block">{comfortSection.headingLine1}</span>
                <span className="block text-[#079B55]">{comfortSection.headingLine2}</span>
              </h2>

              <p className="mt-4 text-[16px] lg:text-[16.5px] leading-[1.68] text-[#455E6C] max-w-[560px]">
                {comfortSection.description}
              </p>
            </div>

            {/* Four Mint Glass Cards */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-5">
              {comfortSection.cards.map((card) => (
                <div
                  key={card.id}
                  id={card.anchorId}
                  data-pc-card
                  className="facilities-mini-card px-5 py-4.5 flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-[12px] bg-[#E8F8F0] border border-[#C4EAD6] flex items-center justify-center shrink-0">
                    <ComfortFeatureIcon icon={card.icon} />
                  </div>
                  <h3 className="font-heading text-[15px] lg:text-[15.5px] font-bold leading-[1.35] text-[#102A50]">
                    {card.title}
                  </h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
