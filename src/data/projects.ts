import { engineeringOrder, type EngineeringArea } from './engineering';
export interface Project {
  slug: string; number: string; category: string; area: EngineeringArea; title: string; shortTitle: string;
  summary: string; tags: string[]; scene: number; context: string; challenge: string;
  responsibilities: string[]; approach: string[]; tradeoffs: { title: string; text: string }[];
  verification: string[]; outcomes: string[]; competencies: string[];
}
const projectContent: Project[] = [
  {
    slug: 'icu-ventilator-firmware', area: 'firmware', number: '01', category: 'MEDICAL DEVICE ENGINEERING',
    title: 'ICU Medical Ventilator Embedded Firmware', shortTitle: 'Ventilator control architecture',
    summary: 'Real-time embedded software for pressure regulation, hardware communication, and patient safety alarms in a medical ventilator.',
    tags: ['Embedded C', 'NXP Power Architecture', 'CAN', 'IEC 62304'], scene: 1,
    context: 'Professional embedded development in a safety-critical medical-device environment at Ezzmedical. This case study highlights my engineering contributions; diagrams are conceptual, and confidential implementation details are omitted.',
    challenge: 'Coordinate pressure regulation, peripheral communication, and alarm handling within a real-time firmware architecture. Control behavior and failure handling must remain understandable and verifiable across hardware and software integration.',
    responsibilities: ['C / Embedded C firmware on NXP Power Architecture / STM32 and ARM Cortex-M4, within layered MCAL/HAL, middleware, and application architecture.', 'Device drivers, state machines, and ADC, GPIO, CAN, PWM, I2C, UART, and SPI interfaces using NXP SDK peripherals and services.', 'RTOS tasks, queues, semaphores, mutexes, timers, and interrupt synchronization for real-time sensing, actuation, and pressure regulation.', 'PID and ADRC control work, patient safety alarms, integration, and verification.', 'Participation in IEC 62304 Class C development activities within an IEC 60601 and ISO 13485 environment.'],
    approach: ['Separate hardware-facing interfaces, control logic, communications, and alarm responsibilities through explicit software boundaries.', 'Coordinate periodic sensing and control with communication and monitoring activities.', 'Use pressure feedback and filtering to support regulation, with alarm monitoring considered alongside normal operation.', 'Integrate incrementally so interface behavior and control interactions can be reviewed together.'],
    tradeoffs: [{ title: 'Responsiveness & signal quality', text: 'Filtering reduces measurement noise but introduces delay. Control design must consider both effects rather than treating filtering as an isolated improvement.' }, { title: 'Scheduling & integration', text: 'Periodic control requires predictable execution while peripheral communication and alarm handling also need timely service.' }],
    verification: ['Unit-level checks for control and interface logic, with integration testing at subsystem boundaries.', 'Review expected and abnormal behavior, including communication faults and alarm conditions.', 'Maintain traceability between software requirements, implementation, and verification evidence.'],
    outcomes: ['Contributed firmware, control, communication, and integration work within a medical ventilator program.', 'Connected real-time behavior with safety-conscious lifecycle and verification activities. Related medical-device experience also includes blower-based ventilators, CPAP machines, and syringe pumps.'],
    competencies: ['Medical device firmware', 'Real-time architecture', 'Peripheral integration', 'Safety-focused verification'],
  },
  {
    slug: 'hardware-backed-cybersecurity', area: 'security', number: '02', category: 'EMBEDDED CYBERSECURITY',
    title: 'Hardware-Backed Embedded Cybersecurity', shortTitle: 'Cryptographic services and key protection',
    summary: 'Asset-based TARA, cybersecurity requirements, CAN protections, cryptographic services, and hardware-backed key management.',
    tags: ['TARA', 'HSM / SHE', 'AES-CMAC', 'ECC P-256'], scene: 2,
    context: 'Professional work with embedded cryptography, HSM / SHE services, and secure firmware architecture. Algorithm names describe technical experience; they do not imply that every algorithm executes inside the same hardware security module.',
    challenge: 'Provide clear cryptographic service boundaries while managing keys and authentication across constrained embedded software. Protecting key material requires attention to provisioning, allowed operations, and error handling as well as algorithm selection.',
    responsibilities: ['Item definitions and asset-based TARA linking threats and damage scenarios to cybersecurity goals for boot/update, CAN communication, key management, and debug access.', 'Hardware-backed key storage, key management and provisioning, and HSM / SHE integration.', 'AES-128 CBC, AES-CMAC, and SHA-256 integration work.', 'ECC P-256, ECDH, and ECDSA signature-verification work.', 'CAN authentication, integrity, freshness, timeout, and recovery requirements addressing flooding, spoofing, tampering, and replay; wolfCrypt integration.'],
    approach: ['Expose a deliberate cryptographic-services interface to application firmware.', 'Distinguish hardware-protected key operations from software cryptographic capabilities.', 'Treat provisioning and runtime key usage as distinct lifecycle responsibilities. Document risk-treatment and residual-risk acceptance claims for interfaces based on physical-access assumptions, diagnostics, and fault handling.', 'Validate inputs and propagate authentication failures through explicit application decisions.'],
    tradeoffs: [{ title: 'Hardware protection & capability', text: 'Hardware security services offer protection boundaries but have platform-specific capabilities and interfaces. Software services need equally clear ownership and error semantics.' }, { title: 'Interoperability & misuse resistance', text: 'An algorithm interface must constrain how callers supply data and handle results. Encryption alone does not establish message authenticity.' }],
    verification: ['Use known-answer vectors and positive / negative authentication cases for cryptographic integration.', 'Check malformed inputs, incorrect keys, altered messages, and signature rejection behavior.', 'Review key lifecycle boundaries and application behavior on service errors, and maintain traceability from threats and mitigations through cybersecurity requirements to test evidence.'],
    outcomes: ['Contributed hardware-backed cryptographic integration and key-lifecycle work.', 'Supported authentication and secure firmware architecture with a defined service layer.'],
    competencies: ['TARA', 'Cybersecurity requirements', 'Embedded cryptography', 'CAN security', 'Key lifecycle', 'Security verification'],
  },
  {
    slug: 'secure-boot-firmware-update', area: 'secure-boot', number: '03', category: 'FIRMWARE INTEGRITY',
    title: 'Secure Bootloader & Firmware Update', shortTitle: 'Authenticated boot and image rejection',
    summary: 'Bootloader architecture and firmware update management with authenticated images, application validation, and explicit failure handling.',
    tags: ['Secure boot', 'Flash programming', 'HSM', 'Validation'], scene: 3,
    context: 'Professional embedded bootloader and secure-update work. All architecture and memory regions shown here are illustrative: no production addresses, image formats, key material, or security configuration are disclosed.',
    challenge: 'Control the transition from power-on to application execution so that an image is validated before it is trusted. Firmware update and flash programming must also account for invalid inputs, errors, and interrupted operations.',
    responsibilities: ['Designed and built bootloader/HSM secure-boot integration, including bootloader/application memory partitioning and authenticated application handoff.', 'AES-CMAC application authentication before activation, backed by the HSM / SHE trust anchor.', 'Secure firmware-update and OTA flows that verify application authenticity and integrity before activation, with C55 Flash services and flash programming.', 'Failure handling and application validation.', 'Pre-build/post-build application-header and AES-CMAC generation scripts, SHE key-management scripts, and JTAG password protection for secure debug/flashing controls.'],
    approach: ['Establish explicit boot stages: initialize, inspect, authenticate, validate, and hand off.', 'Keep image validation separate from execution decisions.', 'Treat flash operations and update state as error-prone operations requiring defined failure paths.', 'Use cryptographic services through a controlled interface rather than exposing key material to ordinary application logic.'],
    tradeoffs: [{ title: 'Memory & recovery', text: 'Staging space and recovery options compete with available flash capacity. The conceptual layout deliberately avoids claiming a particular production update strategy.' }, { title: 'Boot time & assurance', text: 'Image verification introduces startup work. Its cost must be considered alongside the requirement to reject unauthenticated firmware.' }],
    verification: ['Exercise accepted images and rejected images, including altered or malformed inputs.', 'Check flash-operation failures and update interruption handling against the selected system requirements.', 'Verify that failed validation cannot reach the normal application-execution path.'],
    outcomes: ['Designed and built the bootloader/HSM integration and supporting application-header, AES-CMAC, and SHE key-management tooling.', 'Connected firmware execution decisions with hardware-backed authentication services.'],
    competencies: ['Boot architecture', 'Firmware integrity', 'Flash management', 'Failure handling'],
  },
  {
    slug: 'real-time-control-algorithms', area: 'firmware', number: '04', category: 'CONTROL SYSTEMS',
    title: 'Real-Time Control Algorithms', shortTitle: 'Pressure control feedback loop',
    summary: 'Pressure, flow, and brushless DC motor control, supported by PID, PI, ADRC, cascade control, signal filtering, and real-time execution.',
    tags: ['PID / PI', 'ADRC', 'BLDC motor control', 'Signal filtering'], scene: 1,
    context: 'Professional experience developing embedded control algorithms for pressure and flow regulation, including brushless DC (BLDC) motor control. The interactive plot on this page is an independent educational model, not a measurement, clinical prediction, or reproduction of a production controller.',
    challenge: 'Translate feedback-control concepts into firmware that runs with finite sampling, actuator limits, noisy measurements, and disturbances. A useful response must consider both transient behavior and practical implementation constraints.',
    responsibilities: ['PID and PI control development.', 'ADRC and cascade-control work.', 'Pressure and flow regulation.', 'Brushless DC (BLDC) motor control and embedded actuator integration.', 'Sensor calibration, digital filtering, real-time signal processing, and anti-windup.', 'Real-time execution and integration with embedded sensing / actuation.'],
    approach: ['Define reference, measured variable, control output, and feedback paths explicitly, including BLDC motor, blower, and valve actuation where applicable.', 'Consider sampling and filter delay when evaluating a controller.', 'Handle actuator saturation and integrator behavior through anti-windup strategies.', 'Compare tracking, overshoot, settling behavior, and disturbance recovery as related design concerns.'],
    tradeoffs: [{ title: 'Speed & overshoot', text: 'A faster response can increase overshoot and control effort. Tuning requires balancing these effects against the actual system constraints.' }, { title: 'Robustness & complexity', text: 'More elaborate controller structures can address disturbances but add model, tuning, and verification responsibilities.' }],
    verification: ['Explore reference tracking, saturation, and disturbance scenarios.', 'Check deterministic execution and behavior across expected operating conditions.', 'Review the combined sensing, filtering, control, and actuation path during integration.'],
    outcomes: ['Designed and tuned PID, PI, and ADRC pressure/flow controllers. My resume reports a controller rise-time reduction from approximately 1,000 ms to 80 ms.', 'Integrated sensor calibration, real-time signal processing, configuration handling, firmware timing, filtering, and actuator constraints.'],
    competencies: ['Feedback control', 'BLDC motor control', 'Embedded implementation', 'Disturbance handling', 'Signal processing'],
  },
  {
    slug: 'safety-critical-verification', area: 'verification', number: '05', category: 'SOFTWARE ASSURANCE',
    title: 'Safety-Critical Embedded Software Verification', shortTitle: 'Requirements and verification flow',
    summary: 'Requirements traceability, unit and integration testing, coding-rule reviews, and lifecycle evidence for safety-critical firmware.',
    tags: ['VectorCAST', 'CANoe', 'SIL / HIL', 'IEC 62304 Class C'], scene: 4,
    context: 'Professional software verification and validation in a medical-device environment. The flow illustrates engineering practice without disclosing internal reports or claiming product certification, regulatory approval, or numerical coverage results.',
    challenge: 'Build reviewable evidence that software behavior meets its requirements, including abnormal behavior. Testing must connect back to requirements and design, while coverage is interpreted as a structural indicator rather than proof of correctness.',
    responsibilities: ['Unit testing with VectorCAST and Unity.', 'Integration, functional, SIL/HIL, and security verification, supported by VectorCAST, CANoe, and requirements traceability.', 'Statement and branch coverage analysis; MC/DC concepts where applicable.', 'MISRA C-oriented software quality work.', 'IEC 62304 Class C lifecycle documentation, test reports, and traceability from identified threats and mitigations to security verification evidence.'],
    approach: ['Start with requirements and define observable acceptance behavior.', 'Exercise nominal, boundary, and error paths at appropriate software boundaries.', 'Use structural coverage to identify unexercised logic and inform further investigation.', 'Keep test results, reviews, and traceability together as lifecycle evidence.'],
    tradeoffs: [{ title: 'Isolation & realism', text: 'Unit tests provide controlled conditions. Integration tests reveal interactions that isolated tests cannot represent.' }, { title: 'Coverage & confidence', text: 'Statement, branch, and MC/DC concepts illuminate different structural questions. None replaces meaningful assertions or requirement-based testing.' }],
    verification: ['Review test intent and expected results against linked requirements.', 'Investigate uncovered logic and negative paths without inventing coverage targets or achieved percentages.', 'Retain lifecycle documentation and evidence in the controlled engineering environment.'],
    outcomes: ['Contributed unit testing, integration verification, traceability, and lifecycle documentation.', 'Supported a reviewable connection between embedded implementation and verification evidence.'],
    competencies: ['Verification design', 'Coverage interpretation', 'Traceability', 'Software lifecycle'],
  },
  {
    slug: 'medical-device-compliance', area: 'quality', number: '06', category: 'MEDICAL DEVICE COMPLIANCE',
    title: 'Medical Device Compliance & Process Engineering', shortTitle: 'Process and procedure development',
    summary: 'Processes, procedures, and controlled evidence supporting IEC 62304 Class C, IEC 81001-5-1:2022, ISO 13485, and ISO 14971 engineering activities.',
    tags: ['IEC 62304', 'IEC 81001-5-1', 'ISO 13485', 'SOP development'], scene: 5,
    context: 'Process and procedure development for medical-device engineering. The focus is on translating applicable standard requirements into clear responsibilities, repeatable activities, controlled documentation, and reviewable evidence.',
    challenge: 'Make software lifecycle, cybersecurity, and quality-system expectations usable in day-to-day engineering. Procedures need to connect requirements, responsibilities, reviews, change control, and records without losing their relevance to the actual work.',
    responsibilities: ['Create and maintain software lifecycle processes and procedures supporting IEC 62304 activities.', 'Develop secure health-software lifecycle processes and procedures supporting IEC 81001-5-1, including security requirements, risk management, and verification.', 'Create and maintain SOPs and controlled documentation supporting ISO 13485 quality-system activities.', 'Translate safety and cybersecurity risk controls into firmware requirements and design artifacts under IEC 62304 Class C, IEC 81001-5-1:2022, ISO 13485, and ISO 14971; apply MISRA-C and FDA guidance.', 'Maintain SOPs, software designs, test evidence, release notes, configuration/change-control records, traceability, and audit preparation.'],
    approach: ['Identify applicable requirements and map them to defined processes and responsibilities.', 'Document the sequence of activities, required inputs, review points, and expected records.', 'Connect software development and verification procedures with risk-management and quality-system activities.', 'Maintain controlled versions of procedures and records as engineering needs and approved changes evolve.'],
    tradeoffs: [{ title: 'Consistency & usability', text: 'Procedures need enough structure to produce consistent records while remaining practical for the engineers who follow them.' }, { title: 'Shared framework & distinct scopes', text: 'IEC 62304 addresses medical-device software lifecycle processes; IEC 81001-5-1 addresses security activities in the health-software lifecycle; ISO 13485 addresses medical-device quality management. Their responsibilities and evidence need appropriate boundaries.' }],
    verification: ['Review procedure content against the applicable requirements and intended engineering workflow.', 'Check that responsibilities, review and approval points, required records, and change controls are explicit.', 'Review traceability and retained documentation for consistency and completeness during process reviews and audit preparation.'],
    outcomes: ['Contributed processes, procedures, SOPs, and lifecycle documentation supporting medical-device engineering compliance activities.', 'Connected engineering work with controlled records, defined responsibilities, and reviewable evidence.'],
    competencies: ['Process engineering', 'SOP development', 'Controlled documentation', 'Requirements mapping', 'Compliance support'],
  },
];


export const projects: Project[] = projectContent
  .sort((a, b) => engineeringOrder[a.area] - engineeringOrder[b.area])
  .map((project, index) => ({ ...project, number: String(index + 1).padStart(2, '0') }));
