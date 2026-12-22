import heroReceptionImg from '../assets/images/about_banner_interior_1797148702993.jpg';
import consultationRoomImg from '../assets/images/about_consultation_room_1797148699557.jpg';
import ultrasoundRoomImg from '../assets/images/ultrasound_diagnostic_room_1797111188638.jpg';
import laboratoryAreaImg from '../assets/images/pathology_lab_samples_1797111189184.jpg';
import digitalXrayImg from '../assets/images/service_digital_xray_1797147378440.jpg';
import ecgCardiacImg from '../assets/images/services_ecg_machine_1797152013773.jpg';
import pftAreaImg from '../assets/images/service_pft_spirometry_1797147381668.jpg';
import waitingAreaImg from '../assets/images/about_clinic_corridor_1797148702510.jpg';
import receptionDeskImg from '../assets/images/hero_modern_reception_1797140277955.jpg';
import pharmacyInteriorImg from '../assets/images/service_modern_pharmacy_1797147383028.jpg';
import daycareRoomImg from '../assets/images/modern_patient_care_room_1797111190535.jpg';

/**
 * Centralized facility photography map.
 * Replace any entry here with actual Upchar PLUS clinic photographs without
 * modifying individual section components. Every slot uses a distinct image.
 */
export const FACILITIES_IMAGES = {
  heroReception: heroReceptionImg,
  consultationRoom: consultationRoomImg,
  ultrasoundRoom: ultrasoundRoomImg,
  laboratoryArea: laboratoryAreaImg,
  digitalXray: digitalXrayImg,
  ecgCardiac: ecgCardiacImg,
  pftArea: pftAreaImg,
  waitingArea: waitingAreaImg,
  receptionDesk: receptionDeskImg,
  pharmacyInterior: pharmacyInteriorImg,
  daycareRoom: daycareRoomImg,
} as const;

export type FacilityImageKey = keyof typeof FACILITIES_IMAGES;
