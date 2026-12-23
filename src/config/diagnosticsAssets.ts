import heroDiagnosticRoomImg from '../assets/images/services_hero_diagnostic_room_1797152013733.webp';
import ultrasoundRoomImg from '../assets/images/ultrasound_diagnostic_room_1797111188638.webp';
import digitalXrayImg from '../assets/images/service_digital_xray_1797147378440.webp';
import ecgMachineImg from '../assets/images/services_ecg_machine_1797152013773.webp';
import echo2dImg from '../assets/images/service_2d_echo_1797147382385.webp';
import pftSpirometryImg from '../assets/images/service_pft_spirometry_1797147381668.webp';

export const DIAGNOSTIC_IMAGES = {
  heroRoom: heroDiagnosticRoomImg,
  ultrasonography: ultrasoundRoomImg,
  digitalXray: digitalXrayImg,
  ecg: ecgMachineImg,
  echocardiography: echo2dImg,
  pft: pftSpirometryImg,
} as const;

export type DiagnosticImageKey = keyof typeof DIAGNOSTIC_IMAGES;
