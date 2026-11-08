import { useEffect, useId, useRef, useState } from 'react';

type FlowMode = 'live' | 'boot';
const liveSteps = ['Protected key storage', 'Data submitted to HSM', 'Hardware-backed data protection', 'Protected result returned'];
const bootSteps = ['Read application image', 'Authenticate image with HSM', 'Image authentication accepted', 'Application execution enabled'];

export default function HeroArchitecture() {
  const id = `hero-${useId().replace(/:/g, '')}`;
  const root = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(560);
  const [mode, setMode] = useState<FlowMode>('live');
  const [phase, setPhase] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [visible, setVisible] = useState(false);
  const [documentVisible, setDocumentVisible] = useState(true);
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const resize = new ResizeObserver(([entry]) => setWidth(Math.max(260, Math.round(entry.contentRect.width))));
    const intersection = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: .15 });
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduced(preference.matches);
    const updateVisibility = () => setDocumentVisible(!document.hidden);
    resize.observe(element); intersection.observe(element); updatePreference(); updateVisibility();
    preference.addEventListener('change', updatePreference);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => { resize.disconnect(); intersection.disconnect(); preference.removeEventListener('change', updatePreference); document.removeEventListener('visibilitychange', updateVisibility); };
  }, []);
  const running = !paused && !reduced && visible && documentVisible;
  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => setPhase(p => (p + 1) % 4), 2400);
    return () => clearInterval(timer);
  }, [running, mode]);
  const narrow = width < 500;
  const H = narrow ? 606 : 440, cx = width / 2, cw = narrow ? 202 : 184, ch = 220;
  const x = cx - cw / 2, y = narrow ? 53 : 79;
  const sideW = narrow ? (width - 44) / 2 : 105;
  const rightX = width - sideW - 14;
  const flashY = narrow ? 323 : 95, ramY = narrow ? 407 : 188, i2cY = narrow ? 323 : 64, canY = narrow ? 431 : 214;
  const bottomY = narrow ? 526 : 359, bottomW = narrow ? (width - 44) / 2 : 145;
  const adcX = narrow ? 14 : 32, pwmX = width - bottomW - (narrow ? 14 : 32);
  const live = mode === 'live';
  const step = (live ? liveSteps : bootSteps)[phase];
  const Node = ({ nx, ny, w, title, lines, active = false, h = 65 }: { nx: number; ny: number; w: number; title: string; lines: string[]; active?: boolean; h?: number }) => <g className={`hero-node ${active ? 'hero-node-active' : ''}`}><rect x={nx} y={ny} width={w} height={h} rx="10"/><text x={nx + 12} y={ny + 23} className="hero-node-title">{title}</text>{lines.map((line, i) => <text key={line} x={nx + 12} y={ny + 43 + i * 16} className="hero-node-sub">{line}</text>)}</g>;
  const Trace = ({ path, active, secure = false, kind }: { path: string; active: boolean; secure?: boolean; kind: string }) => <g data-flow={kind} className={secure ? 'hero-secure-flow' : ''}><path d={path} className="hero-trace-base" markerEnd={`url(#${id}-arrow)`}/>{active && <><path d={path} className="hero-trace-glow"/><path d={path} className="hero-trace-current"/><circle r="3.2" className="hero-packet" style={{ offsetPath: `path('${path}')` }}/><circle r="2" className="hero-packet hero-packet-later" style={{ offsetPath: `path('${path}')` }}/></>}</g>;
  const flashPath = narrow ? `M${14 + sideW / 2} ${flashY}V297H${x + 26}V${y + 64}` : `M${14 + sideW} ${flashY + 32}H${x - 20}V${y + 48}H${x}`;
  const ramPath = narrow ? `M${14 + sideW / 2} ${ramY}V395H${x - 12}V${y + 110}H${x}` : `M${14 + sideW} ${ramY + 32}H${x - 20}V${y + 116}H${x}`;
  const scl = narrow ? `M${x + cw - 27} ${y + 70}V294H${rightX + sideW / 2 - 7}V${i2cY}` : `M${x + cw} ${y + 43}H${rightX - 20}V${i2cY + 45}H${rightX}`;
  const sda = narrow ? `M${rightX + sideW / 2 + 7} ${i2cY}V307H${x + cw - 13}V${y + 91}` : `M${rightX} ${i2cY + 65}H${rightX - 10}V${y + 65}H${x + cw}`;
  const canSend = narrow ? `M${x + cw} ${y + 160}H${width - 7}V${canY + 28}H${rightX + sideW}` : `M${x + cw} ${y + 155}H${rightX - 18}V${canY + 27}H${rightX}`;
  const canReceive = narrow ? `M${rightX} ${canY + 47}H${cx + 3}V${y + ch + 35}H${x + cw - 38}V${y + ch}` : `M${rightX} ${canY + 47}H${rightX - 9}V${y + 178}H${x + cw}`;
  const adc = `M${adcX + bottomW / 2} ${bottomY}V${bottomY - 18}H${x + 30}V${y + ch}`;
  const pwm = `M${x + cw - 30} ${y + ch}V${bottomY - 18}H${pwmX + bottomW / 2}V${bottomY}`;
  const request = `M${x + 25} ${y + 81}V${y + 125}H${x + 37}V${y + 137}`;
  const result = `M${x + cw - 34} ${y + 137}V${y + 86}H${x + cw - 48}`;
  function choose(next: FlowMode) { setMode(next); setPhase(0); }
  return <div ref={root} className={`hero-architecture ${running ? 'hero-playing' : 'hero-motion-paused'}`}>
    <div className="hero-flow-modes" aria-label="Architecture flow"><button type="button" aria-pressed={live} onClick={() => choose('live')}>Live system</button><button type="button" aria-pressed={!live} onClick={() => choose('boot')}>Secure boot</button></div>
    <svg className="hero-board" viewBox={`0 0 ${width} ${H}`} role="img" aria-labelledby={`${id}-title ${id}-desc`}>
      <title id={`${id}-title`}>CPU, HSM, feedback, actuation, and controller communication</title><desc id={`${id}-desc`}>Conceptual NXP hardware-security example. Protected keys remain within the HSM/SHE boundary while data enters for cryptographic protection and a protected result returns. ADC carries sensor feedback into the CPU. PWM drives motors, blowers, and valves. I2C connects sensors over SCL and SDA. CAN exchanges messages with other controllers, including alarms and live readings. Current sequence: {step}.</desc>
      <defs><pattern id={`${id}-grid`} width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".7" fill="#d6e2f2"/></pattern><marker id={`${id}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0 8 4 0 8" fill="#91a9c5"/></marker></defs>
      <rect width={width} height={H} fill={`url(#${id}-grid)`}/><text x="16" y="27" className="hero-board-caption">{live ? 'FEEDBACK · PROCESSING · SECURITY · OUTPUT' : 'FLASH IMAGE → HSM AUTHENTICATION → EXECUTION'}</text>
      <Trace path={flashPath} active={live || phase === 0} kind="flash"/><Trace path={ramPath} active={live} kind="ram"/><Trace path={scl} active={live} kind="i2c-clock"/><Trace path={sda} active={live} kind="i2c-data"/><Trace path={canSend} active={live} kind="can-send"/><Trace path={canReceive} active={live} kind="can-receive"/><Trace path={adc} active={live} kind="adc-feedback"/><Trace path={pwm} active={live} kind="pwm-output"/>
      <rect className="hero-chip-ring" x={x - 12} y={y - 12} width={cw + 24} height={ch + 24} rx="23"/>
      {Array.from({ length: 6 }, (_, i) => <g key={i} className="hero-chip-pins"><path d={`M${x + 20 + i * (cw - 40) / 5} ${y - 8}v8M${x + 20 + i * (cw - 40) / 5} ${y + ch}v8M${x - 8} ${y + 23 + i * 34}h8M${x + cw} ${y + 23 + i * 34}h8`}/></g>)}
      <rect className="hero-chip-shadow" x={x + 4} y={y + 6} width={cw} height={ch} rx="17"/><rect className="hero-chip-face" x={x} y={y} width={cw} height={ch} rx="17"/>
      <text x={cx} y={y + 38} textAnchor="middle" className="hero-cpu-label">CPU</text><text x={cx} y={y + 61} textAnchor="middle" className="hero-cpu-platform">NXP Power Architecture /</text><text x={cx} y={y + 78} textAnchor="middle" className="hero-cpu-platform">STM32</text><text x={cx} y={y + 100} textAnchor="middle" className="hero-board-caption">REAL-TIME FIRMWARE</text>
      <Trace path={request} active={phase === 1} kind="data-to-hsm"/><Trace path={result} active={phase === 3 || (!live && phase === 2)} secure kind="protected-result"/>
      <g className={`hero-hsm ${phase === 2 ? 'hero-hsm-operating' : ''}`} data-security-phase={phase}><rect x={x + 13} y={y + 125} width={cw - 26} height="80" rx="9"/><text x={x + 25} y={y + 146} className="hero-hsm-label">HSM / SHE</text><text x={x + 25} y={y + 164} className="hero-hsm-sub">AES / AES-CMAC</text><text x={x + 25} y={y + 189} className="hero-key-caption">KEY SLOTS · PROTECTED</text>{[0,1,2].map(i => <rect key={i} data-key-slot={i} x={x + cw - 48 + i * 8} y={y + 136} width="4" height="11" rx="1" className="hero-key-slot" style={{ animationDelay: `${i * .18}s` }}/>)}</g>
      <Node nx={14} ny={flashY} w={sideW} title="Flash" lines={['Code + image']} active={live || phase === 0}/><Node nx={14} ny={ramY} w={sideW} title="RAM" lines={['Runtime state']} active={live}/>
      <Node nx={rightX} ny={i2cY} w={sideW} h={100} title="I²C" lines={['Sensor bus']} active={live}/><text x={rightX + 12} y={i2cY + 65} className="hero-bus-label">SCL</text><text x={rightX + 12} y={i2cY + 84} className="hero-bus-label">SDA</text><path d={`M${rightX + 43} ${i2cY + 63}h7v-8h8v8h8v-8h8v8h8M${rightX + 43} ${i2cY + 82}h13v-8h16v8h13`} className={`hero-clock-wave ${live ? '' : 'hero-clock-idle'}`}/>
      <Node nx={rightX} ny={canY} w={sideW} h={84} title="CAN" lines={['Other controllers', 'Alarms', 'Live readings']} active={live}/>
      <Node nx={adcX} ny={bottomY} w={bottomW} h={72} title="ADC feedback" lines={['Sensors → CPU']} active={live}/><Node nx={pwmX} ny={bottomY} w={bottomW} h={72} title="PWM output" lines={['BLDC / Blower', 'Valves']} active={live}/>
    </svg>
    <div className="hero-security-status"><span className="status-dot"/><span aria-live={running ? 'off' : 'polite'}>{step}</span><span className="hero-phase" role="img" aria-label={`Step ${phase + 1} of 4`}>{[0,1,2,3].map(i => <span key={i} className={phase === i ? 'phase-active' : ''}/>)}</span></div>
    <div className="hero-architecture-controls"><p>Keys remain protected inside HSM.<br/><span>Conceptual NXP HSM/SHE capabilities.</span></p><button type="button" aria-label="Next architecture step" onClick={() => { setPhase(p => (p + 1) % 4); setPaused(true); }}>Next step</button><button type="button" aria-label={paused ? 'Play architecture animation' : 'Pause architecture animation'} aria-pressed={paused} disabled={reduced} onClick={() => setPaused(p => !p)}>{reduced ? 'Reduced motion' : paused ? 'Play' : 'Pause'}</button></div>
  </div>;
}
