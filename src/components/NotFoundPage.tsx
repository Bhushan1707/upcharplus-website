import React from 'react';
import { useLanguage, type SiteLanguage } from '../context/LanguageContext';
import { ServiceLinks } from './seo/ServiceLinks';

const COPY: Record<SiteLanguage, { heading: string; body: string; home: string; services: string }> = {
  en: {
    heading: 'This page does not exist',
    body: 'The link may be old or mistyped. Go to the homepage, or pick a service below.',
    home: 'Go to the homepage',
    services: 'Popular services',
  },
  mr: {
    heading: 'हे पान अस्तित्वात नाही',
    body: 'लिंक जुनी किंवा चुकीची असू शकते. मुख्यपृष्ठावर जा किंवा खालील सेवा निवडा.',
    home: 'मुख्यपृष्ठावर जा',
    services: 'प्रमुख सेवा',
  },
  hi: {
    heading: 'यह पेज मौजूद नहीं है',
    body: 'लिंक पुराना या गलत हो सकता है। मुख्यपृष्ठ पर जाएँ या नीचे से कोई सेवा चुनें।',
    home: 'मुख्यपृष्ठ पर जाएँ',
    services: 'प्रमुख सेवाएँ',
  },
};

interface NotFoundPageProps {
  onNavigate: (href: string, id: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const copy = COPY[language];

  return (
    <section className="bg-gradient-to-br from-[#F4FBF8] via-[#EDF9F3] to-[#E2F4EC] py-20 sm:py-28">
      <div className="upchar-container">
        <h1 className="font-heading text-[clamp(2rem,3.6vw,3rem)] font-bold leading-tight text-[#09254A]">
          {copy.heading}
        </h1>
        <p className="mt-4 max-w-[560px] text-[16px] leading-[1.65] text-[#33505F]">{copy.body}</p>
        <a
          href="/"
          onClick={(event) => {
            event.preventDefault();
            onNavigate('/', 'home');
          }}
          className="btn-primary-green mt-6 inline-flex items-center px-6 py-3 text-[14px] font-semibold"
        >
          {copy.home}
        </a>
        <ServiceLinks
          heading={copy.services}
          slugs={['general-medicine', 'pathology-lab', 'ultrasonography', 'ecg']}
          onNavigate={onNavigate}
          className="mt-14"
        />
      </div>
    </section>
  );
};
