import { engineeringAreas, type EngineeringArea } from './engineering';
export const profile = {
  name: 'Mohamed Yousry',
  title: 'Embedded Software & Cybersecurity Engineer',
  linkedin: 'https://www.linkedin.com/in/yousry01',
  github: 'https://github.com/MohamedYousry01',
  email: 'moh.yousry01@gmail.com',
  whatsapp: 'https://wa.me/201121670202',
  phone: '+20 112 167 0202',
  location: 'Alexandria, Egypt',
  availability: 'Open to international relocation',
  resume: 'resume.pdf', // Original user-supplied resume; replace this file to update it.
  resumeDownloadName: 'Mohamed Yousry Resume.pdf',
  description: 'I have 4+ years of experience developing safety-critical medical device firmware in Embedded C. I build low-level drivers and bootloaders, integrate hardware-backed secure boot and secure updates, and trace security requirements through implementation and verification.',
};
export const href = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
const skillItems: Record<EngineeringArea, string[]> = {
  "firmware": [
    "C / Embedded C · Bare-metal",
    "NXP MPC5748G (Power Architecture) / STM32F446RE (ARM Cortex-M4)",
    "MCAL / HAL · Middleware · Device drivers",
    "RTOS (training)",
    "CAN · SPI · UART · I2C",
    "Timers · Interrupt synchronization · State machines",
    "PID · PI · ADRC",
    "BLDC motor, blower & valve control",
    "Sensor calibration · Digital filtering · Anti-windup",
    "S32 Design Studio · NXP SDK · STM32Cube"
  ],
  "security": [
    "HSM / SHE · Hardware root of trust",
    "Asset-based TARA · Cybersecurity requirements",
    "CAN authentication · Freshness · Replay protection",
    "Key management & provisioning",
    "AES-128 CBC · AES-CMAC",
    "SHA-256 · Concat KDF",
    "ECC P-256 · ECDH · ECDSA",
    "Cryptographic RNG · wolfCrypt",
    "JTAG password protection · Secure debug"
  ],
  "secure-boot": [
    "Bootloader architecture",
    "Image authentication & integrity",
    "Application validation",
    "Secure firmware update · OTA flows",
    "Application headers · Pre-build / post-build scripts",
    "SHE key-management scripts",
    "Flash programming",
    "Failure handling"
  ],
  "quality": [
    "Process & procedure development",
    "SOPs · Document control",
    "Configuration & change control",
    "Lifecycle documentation",
    "IEC 62304 Class C · IEC 81001-5-1",
    "ISO 13485 · ISO 14971 · IEC 60601",
    "Secure SDLC · Cybersecurity risk management"
  ],
  "verification": [
    "VectorCAST · CANoe · Unity",
    "Unit · Integration · Functional testing",
    "SIL / HIL · Security verification",
    "Requirements traceability",
    "Verification evidence",
    "Threat-to-test traceability · Structural coverage review",
    "MISRA C"
  ]
};
export const skills = engineeringAreas.map(area => ({ title: area.label, items: skillItems[area.id] }));
const expertiseItems: Record<EngineeringArea, {icon: string; description: string; tags: string; link?: string}> = {
  "firmware": {
    "icon": "cpu",
    "description": "Bare-metal Embedded C firmware for ventilators, CPAP systems, and syringe pumps, with sensor, motor, blower, and valve integration.",
    "tags": "NXP Power Architecture · ARM Cortex-M4 · PID / ADRC"
  },
  "security": {
    "icon": "shield",
    "description": "Asset-based TARA, cybersecurity requirements, cryptographic services, CAN protections, and hardware-backed key management.",
    "tags": "TARA · HSM / SHE · AES-CMAC · ECC"
  },
  "secure-boot": {
    "icon": "lock",
    "description": "Bootloader / HSM integration, AES-CMAC application authentication, secure update and OTA flows, and protected debug access.",
    "tags": "Hardware root of trust · SHE · Secure update"
  },
  "quality": {
    "icon": "check",
    "description": "Creating processes, procedures, and controlled records that support medical-device compliance.",
    "tags": "IEC 62304 · IEC 81001-5-1 · ISO 13485",
    "link": "projects/medical-device-compliance/"
  },
  "verification": {
    "icon": "check",
    "description": "Unit, integration, functional, SIL/HIL, and security verification with requirements and threat-to-test traceability.",
    "tags": "VectorCAST · CANoe · MISRA C"
  }
};
export const expertise = engineeringAreas.map(area => ({ title: area.label, ...expertiseItems[area.id] }));

export const deviceExperience = ['ICU ventilator', 'Blower-based ventilator', 'CPAP machine', 'Syringe pump'];
export const courses = [
  { title: 'CompTIA Security+', detail: 'In progress' },
  { title: 'IMT Diploma', detail: 'Embedded Software, ARM, AVR, RTOS, Automotive Communication' },
  { title: 'ISO/IEC 17025:2017 Training', detail: 'NIS' },
  { title: 'Sprints ISTQB Master Class', detail: 'Foundation Level, Agile' },
];
export const tools = [
  { title: 'IDEs & toolchains', items: ['S32 Design Studio', 'NXP SDK', 'STM32Cube', 'Eclipse', 'Atmel Studio', 'Pre-build / post-build scripts'] },
  { title: 'Debugging & flashing', items: ['P&E Micro debuggers', 'JTAG password protection', 'Secure debug access', 'Flash programming'] },
  { title: 'Version & configuration control', items: ['Git / GitHub', 'Configuration management', 'Change control'] },
  { title: 'Documentation & modeling', items: ['Enterprise Architect', 'Draw.io', 'Microsoft Visio'] },
];
export const languages = ['English — Professional proficiency', 'Arabic — Native'];
