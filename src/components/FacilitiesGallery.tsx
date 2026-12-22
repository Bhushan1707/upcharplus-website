import React from 'react';
import { FACILITIES_CONTENT } from '../config/siteContent';
import { RevealImage, ScrollTransform } from './motion/MotionPrimitives';
import { ClinicImage } from './MedicalVisuals';

export const FacilitiesGallery: React.FC = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-stretch">
      {/* Large Left Photograph */}
      <ScrollTransform
        fromScale={0.9}
        fromRotate={-2}
        fromY={28}
        className="sm:col-span-7"
      >
        <RevealImage
          className="h-[250px] sm:h-full sm:min-h-[355px] xl:min-h-[395px] w-full"
          maskClassName="facility-main-mask shadow-[0_12px_30px_rgba(9,37,74,0.08)]"
        >
          <ClinicImage
            src={FACILITIES_CONTENT.gallery.main.src}
            alt={FACILITIES_CONTENT.gallery.main.alt}
            className="w-full h-full object-cover"
          />
        </RevealImage>
      </ScrollTransform>

      {/* Two Stacked Smaller Photographs on the Right */}
      <div className="sm:col-span-5 grid grid-cols-2 sm:grid-cols-1 gap-3.5">
        <ScrollTransform
          fromScale={0.92}
          fromRotate={-5}
          fromY={26}
          className="h-[150px] sm:h-[172px] xl:h-[190px]"
        >
          <RevealImage
            className="h-full w-full"
            maskClassName="facility-sub-mask shadow-[0_8px_22px_rgba(9,37,74,0.07)]"
          >
            <ClinicImage
              src={FACILITIES_CONTENT.gallery.upperRight.src}
              alt={FACILITIES_CONTENT.gallery.upperRight.alt}
              className="w-full h-full object-cover"
              objectPosition="32% center"
            />
          </RevealImage>
        </ScrollTransform>

        <ScrollTransform
          fromScale={0.92}
          fromRotate={5}
          fromY={26}
          className="h-[150px] sm:h-[172px] xl:h-[190px]"
        >
          <RevealImage
            className="h-full w-full"
            maskClassName="facility-sub-mask shadow-[0_8px_22px_rgba(9,37,74,0.07)]"
          >
            <ClinicImage
              src={FACILITIES_CONTENT.gallery.lowerRight.src}
              alt={FACILITIES_CONTENT.gallery.lowerRight.alt}
              className="w-full h-full object-cover"
              objectPosition="62% 35%"
            />
          </RevealImage>
        </ScrollTransform>
      </div>
    </div>
  );
};
