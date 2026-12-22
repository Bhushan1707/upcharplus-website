import heroFamilyImg from '../assets/images/hero_health_family_1797167253438.jpg';
import pkgBasicImg from '../assets/images/basic_health_checkup_1797111190426.jpg';
import pkgComprehensiveImg from '../assets/images/service_family_care_1797145657934.jpg';
import pkgDiabetesImg from '../assets/images/package_diabetes_checkup_1797147413469.jpg';
import pkgCardiacImg from '../assets/images/service_cardiac_lung_1797145657705.jpg';
import pkgSeniorImg from '../assets/images/package_senior_citizen_1797147412774.jpg';
import pkgWomensImg from '../assets/images/package_womens_health_1797147413559.jpg';
import diagLabImg from '../assets/images/service_pathology_lab_1797145655215.jpg';
import diagUsgImg from '../assets/images/ultrasound_diagnostic_room_1797111188638.jpg';
import diagXrayImg from '../assets/images/service_digital_xray_1797147378440.jpg';
import diagEcgEchoImg from '../assets/images/service_2d_echo_1797147382385.jpg';
import diagPftImg from '../assets/images/service_pft_spirometry_1797147381668.jpg';
import whoRoutineImg from '../assets/images/who_routine_adult_1797167253738.jpg';
import whoPreventiveImg from '../assets/images/who_preventive_couple_1797167255346.jpg';
import whoSeniorImg from '../assets/images/who_senior_wellness_1797167256080.jpg';
import whoWomensImg from '../assets/images/who_womens_wellness_1797167256422.jpg';

/**
 * Centralized photography map for the Health Check-up Packages page.
 * Every image slot uses a distinct verified local asset so no photograph is repeated.
 */
export const HEALTH_PACKAGES_IMAGES = {
  heroFamily: heroFamilyImg,
  pkgBasic: pkgBasicImg,
  pkgComprehensive: pkgComprehensiveImg,
  pkgDiabetes: pkgDiabetesImg,
  pkgCardiac: pkgCardiacImg,
  pkgSenior: pkgSeniorImg,
  pkgWomens: pkgWomensImg,
  diagLab: diagLabImg,
  diagUsg: diagUsgImg,
  diagXray: diagXrayImg,
  diagEcgEcho: diagEcgEchoImg,
  diagPft: diagPftImg,
  whoRoutine: whoRoutineImg,
  whoPreventive: whoPreventiveImg,
  whoSenior: whoSeniorImg,
  whoWomens: whoWomensImg,
} as const;

export type HealthPackageImageKey = keyof typeof HEALTH_PACKAGES_IMAGES;
