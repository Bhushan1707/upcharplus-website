import heroDiagnosticRoomImg from '../assets/images/services_hero_diagnostic_room_1797152013733.jpg';
import ultrasoundRoomImg from '../assets/images/ultrasound_diagnostic_room_1797111188638.jpg';
import digitalXrayImg from '../assets/images/service_digital_xray_1797147378440.jpg';
import ecgMachineImg from '../assets/images/services_ecg_machine_1797152013773.jpg';
import echo2dImg from '../assets/images/service_2d_echo_1797147382385.jpg';
import pftSpirometryImg from '../assets/images/service_pft_spirometry_1797147381668.jpg';

export const DIAGNOSTIC_IMAGES = {
  heroRoom: heroDiagnosticRoomImg,
  ultrasonography: ultrasoundRoomImg,
  digitalXray: digitalXrayImg,
  ecg: ecgMachineImg,
  echocardiography: echo2dImg,
  pft: pftSpirometryImg,
} as const;

export type DiagnosticImageKey = keyof typeof DIAGNOSTIC_IMAGES;
