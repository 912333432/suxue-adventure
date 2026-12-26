import React, { useId } from 'react';

export type VehicleAnimState = 'idle' | 'action' | 'celebrate' | 'hint';

export interface VehicleSvgProps {
  vehicleId: string;
  primaryColor: string;
  animState?: VehicleAnimState;
  compact?: boolean;
  className?: string;
}

function adjustHexColor(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  if (Number.isNaN(num)) return hex;
  const r = Math.min(255, Math.max(0, ((num >> 16) & 0xff) + amount));
  const g = Math.min(255, Math.max(0, ((num >> 8) & 0xff) + amount));
  const b = Math.min(255, Math.max(0, (num & 0xff) + amount));
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

const Wheel: React.FC<{
  cx: number;
  cy: number;
  r: number;
  hubColor: string;
}> = ({ cx, cy, r, hubColor }) => {
  const innerR = Math.round(r * 0.56);
  const boltR = Math.round(r * 0.34);
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <g className="vw-svg-wheel">
        <circle r={r} fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
        <circle
          r={r - 2.5}
          fill="none"
          stroke="#475569"
          strokeWidth="2.5"
          strokeDasharray="5 4"
        />
        <circle r={innerR} fill={hubColor} stroke="#FFFFFF" strokeWidth="2" />
        <line
          x1={-boltR}
          y1="0"
          x2={boltR}
          y2="0"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <line
          x1="0"
          y1={-boltR}
          x2="0"
          y2={boltR}
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle r={Math.max(3, r * 0.18)} fill="#0F172A" />
      </g>
    </g>
  );
};

const CuteEyes: React.FC<{ x: number; y: number; flip?: boolean }> = ({
  x,
  y,
  flip = false,
}) => {
  const offset = flip ? -11 : 11;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className="vw-svg-eyes">
        <ellipse cx="0" cy="0" rx="4.5" ry="5.5" fill="#FFFFFF" />
        <circle cx={flip ? -1.2 : 1.2} cy="0.5" r="2.7" fill="#0F172A" />
        <circle cx={flip ? -2 : 2} cy="-1.2" r="1.1" fill="#FFFFFF" />

        <ellipse cx={offset} cy="0" rx="4.5" ry="5.5" fill="#FFFFFF" />
        <circle cx={offset + (flip ? -1.2 : 1.2)} cy="0.5" r="2.7" fill="#0F172A" />
        <circle cx={offset + (flip ? -2 : 2)} cy="-1.2" r="1.1" fill="#FFFFFF" />
      </g>
    </g>
  );
};

export const VehicleSvg: React.FC<VehicleSvgProps> = ({
  vehicleId,
  primaryColor,
  animState = 'idle',
  compact = false,
  className = '',
}) => {
  const rawUid = useId().replace(/:/g, '_');
  const lightColor = adjustHexColor(primaryColor, 42);
  const darkColor = adjustHexColor(primaryColor, -38);
  const bodyGradId = `vw_body_${rawUid}`;
  const glassGradId = `vw_glass_${rawUid}`;
  const steelGradId = `vw_steel_${rawUid}`;
  const clipId = `vw_clip_${rawUid}`;

  const stateClass = `vw-veh-svg vw-veh-svg--${animState} ${
    compact ? 'vw-veh-svg--compact' : ''
  } ${className}`.trim();

  return (
    <svg
      viewBox="0 0 280 176"
      className={stateClass}
      role="img"
      aria-label={vehicleId}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={lightColor} />
          <stop offset="52%" stopColor={primaryColor} />
          <stop offset="100%" stopColor={darkColor} />
        </linearGradient>
        <linearGradient id={glassGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E0F2FE" />
          <stop offset="55%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#38BDF8" />
        </linearGradient>
        <linearGradient id={steelGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="50%" stopColor="#94A3B8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="140" cy="158" rx="106" ry="10" fill="rgba(15, 23, 42, 0.13)" />

      {/* Celebratory floating stars on action / celebrate */}
      {(animState === 'celebrate' || animState === 'action') && !compact && (
        <g className="vw-svg-sparkles">
          <path
            d="M36 28 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z"
            fill="#FACC15"
          />
          <path
            d="M242 22 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 z"
            fill="#FB923C"
          />
          <circle cx="195" cy="18" r="4" fill="#38BDF8" />
          <circle cx="72" cy="18" r="3.5" fill="#4ADE80" />
        </g>
      )}

      {/* 1. EXCAVATOR: 大力神挖掘机 */}
      {(vehicleId === 'excavator' ||
        ![
          'excavator',
          'crane',
          'firetruck',
          'mixer',
          'dumptruck',
          'roller',
          'highspeed',
        ].includes(vehicleId)) && (
        <g className="vw-veh-chassis">
          {/* Caterpillar track assembly */}
          <rect
            x="42"
            y="124"
            width="126"
            height="30"
            rx="15"
            fill="#1E293B"
            stroke="#0F172A"
            strokeWidth="3"
          />
          <rect
            x="46"
            y="128"
            width="118"
            height="22"
            rx="11"
            fill="none"
            stroke="#FACC15"
            strokeWidth="3"
            strokeDasharray="8 6"
            className="vw-svg-tread"
          />
          <Wheel cx={64} cy={139} r={10} hubColor={primaryColor} />
          <Wheel cx={105} cy={139} r={10} hubColor={primaryColor} />
          <Wheel cx={146} cy={139} r={10} hubColor={primaryColor} />

          {/* Turntable base */}
          <rect
            x="58"
            y="114"
            width="94"
            height="12"
            rx="5"
            fill="#334155"
          />

          {/* Main Engine & Operator Cabin */}
          <g className="vw-veh-body">
            <rect
              x="44"
              y="66"
              width="112"
              height="50"
              rx="14"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            {/* Engine vents */}
            <rect x="54" y="80" width="24" height="5" rx="2.5" fill={darkColor} />
            <rect x="54" y="90" width="24" height="5" rx="2.5" fill={darkColor} />
            <rect x="54" y="100" width="24" height="5" rx="2.5" fill={darkColor} />
            {/* Counterweight stripe */}
            <path
              d="M45 104 L155 104 L155 112 Q155 116 146 116 L54 116 Q45 116 45 112 Z"
              fill="#1E293B"
            />
            {/* Cabin Glass */}
            <path
              d="M94 73 L142 73 Q149 73 151 82 L151 102 L94 102 Z"
              fill={`url(#${glassGradId})`}
              stroke="#0284C7"
              strokeWidth="2"
            />
            {/* Glare streak */}
            <path
              d="M100 77 L112 77 L103 97 L96 97 Z"
              fill="rgba(255,255,255,0.45)"
            />
            <CuteEyes x={122} y={88} />
            {/* Smiling mouth bumper */}
            <path
              d="M132 108 Q140 114 148 108"
              fill="none"
              stroke="#FDE047"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Roof Beacon */}
            <rect x="108" y="57" width="14" height="9" rx="4" fill="#FB923C" />
            <circle
              cx="115"
              cy="58"
              r="7"
              fill="rgba(251, 146, 60, 0.35)"
              className="vw-svg-beacon"
            />
            {/* Headlight */}
            <circle cx="154" cy="96" r="5.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
            <polygon
              points="159,93 182,85 182,107 159,99"
              fill="rgba(254, 240, 138, 0.32)"
            />

            {/* Articulated Hydraulic Digging Boom + Dipper + Bucket */}
            <g className="vw-excavator-boom" style={{ transformOrigin: '148px 84px' }}>
              {/* Hydraulic cylinder */}
              <line
                x1="138"
                y1="98"
                x2="184"
                y2="56"
                stroke={`url(#${steelGradId})`}
                strokeWidth="7"
                strokeLinecap="round"
              />
              {/* Upper boom */}
              <path
                d="M144 88 L190 36 Q198 29 206 36 L212 44 L156 96 Z"
                fill={`url(#${bodyGradId})`}
                stroke={darkColor}
                strokeWidth="2.5"
              />
              <circle cx="148" cy="88" r="6" fill="#334155" stroke="#F8FAFC" strokeWidth="1.5" />
              <circle cx="202" cy="40" r="6.5" fill="#334155" stroke="#F8FAFC" strokeWidth="1.5" />

              {/* Forearm dipper + bucket */}
              <g className="vw-excavator-dipper" style={{ transformOrigin: '202px 40px' }}>
                <path
                  d="M198 38 L240 94 L228 102 L192 46 Z"
                  fill={`url(#${bodyGradId})`}
                  stroke={darkColor}
                  strokeWidth="2.5"
                />
                <circle cx="234" cy="98" r="5.5" fill="#334155" stroke="#F8FAFC" strokeWidth="1.5" />

                {/* Toothed Shovel Bucket */}
                <g className="vw-excavator-bucket" style={{ transformOrigin: '234px 98px' }}>
                  <path
                    d="M232 95 L264 102 Q266 126 242 134 L216 124 L224 104 Z"
                    fill="#334155"
                    stroke="#0F172A"
                    strokeWidth="2.5"
                  />
                  {/* Bucket teeth */}
                  <polygon points="216,124 208,129 218,131" fill="#FACC15" />
                  <polygon points="224,128 217,135 228,135" fill="#FACC15" />
                  <polygon points="234,132 228,139 239,138" fill="#FACC15" />
                  {/* Golden treasure / dirt mound inside bucket on action/celebrate */}
                  {(animState === 'action' || animState === 'celebrate') && (
                    <g>
                      <circle cx="244" cy="108" r="7" fill="#F59E0B" />
                      <circle cx="234" cy="111" r="6" fill="#FBBF24" />
                      <path
                        d="M248 92 l2.5 5 5 2.5 -5 2.5 -2.5 5 -2.5 -5 -5 -2.5 5 -2.5 z"
                        fill="#FEF08A"
                      />
                    </g>
                  )}
                </g>
              </g>
            </g>
          </g>
        </g>
      )}

      {/* 2. CRANE: 擎天大吊车 */}
      {vehicleId === 'crane' && (
        <g className="vw-veh-chassis">
          {/* Crane Telescoping Lattice Boom behind/above cab */}
          <g className="vw-crane-boom" style={{ transformOrigin: '94px 104px' }}>
            {/* Hydraulic lift piston */}
            <line
              x1="115"
              y1="108"
              x2="148"
              y2="56"
              stroke={`url(#${steelGradId})`}
              strokeWidth="7"
              strokeLinecap="round"
            />
            {/* Main Boom */}
            <path
              d="M84 102 L222 20 L230 32 L94 114 Z"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            {/* Lattice crossbars */}
            <path
              d="M110 92 L122 80 L136 86 L148 68 L166 70 L180 50 L198 52 L212 32"
              fill="none"
              stroke="rgba(255,255,255,0.65)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Pulley head */}
            <circle cx="227" cy="26" r="8" fill="#1E293B" stroke="#FACC15" strokeWidth="2.5" />

            {/* Hoist Cable & Balance Hook */}
            <g className="vw-crane-hook">
              <line
                x1="227"
                y1="32"
                x2="227"
                y2="82"
                stroke="#334155"
                strokeWidth="2.6"
              />
              {/* Pulley block */}
              <rect
                x="219"
                y="76"
                width="16"
                height="13"
                rx="4"
                fill="#FACC15"
                stroke="#1E293B"
                strokeWidth="2"
              />
              {/* Heavy steel hook */}
              <path
                d="M227 89 L227 97 Q227 107 219 105 Q214 103 217 98"
                fill="none"
                stroke="#334155"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              {/* Cargo crate on hook */}
              <g transform="translate(207, 106)">
                <rect
                  x="0"
                  y="0"
                  width="36"
                  height="24"
                  rx="5"
                  fill="#38BDF8"
                  stroke="#0369A1"
                  strokeWidth="2"
                />
                <line x1="6" y1="6" x2="30" y2="18" stroke="#BAE6FD" strokeWidth="2" />
                <text
                  x="18"
                  y="16"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="800"
                  fill="#FFFFFF"
                >
                  ★
                </text>
              </g>
            </g>
          </g>

          {/* Heavy Carrier Truck Body */}
          <g className="vw-veh-body">
            {/* Turret cab */}
            <rect
              x="60"
              y="78"
              width="58"
              height="38"
              rx="10"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            <rect
              x="72"
              y="84"
              width="28"
              height="18"
              rx="4"
              fill={`url(#${glassGradId})`}
            />
            {/* Lower deck chassis with hazard stripes */}
            <rect
              x="34"
              y="112"
              width="162"
              height="24"
              rx="7"
              fill="#1E293B"
            />
            <rect
              x="40"
              y="118"
              width="110"
              height="8"
              rx="3"
              fill="#FACC15"
            />
            {/* Front Driver Cab */}
            <path
              d="M134 74 L182 74 Q196 74 198 92 L198 124 L134 124 Z"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            <path
              d="M144 81 L182 81 Q190 81 192 94 L192 103 L144 103 Z"
              fill={`url(#${glassGradId})`}
              stroke="#0284C7"
              strokeWidth="2"
            />
            <CuteEyes x={166} y={92} />
            {/* Roof Beacon */}
            <circle cx="158" cy="69" r="5" fill="#F97316" className="vw-svg-beacon" />
            {/* Headlight */}
            <circle cx="196" cy="112" r="5" fill="#FEF08A" />
            {/* Outrigger stabilizer feet */}
            <rect x="40" y="136" width="8" height="14" rx="2" fill="#64748B" />
            <rect x="35" y="148" width="18" height="5" rx="2" fill="#FACC15" />
          </g>

          {/* 3 Heavy Axles */}
          <Wheel cx={66} cy={140} r={15} hubColor={primaryColor} />
          <Wheel cx={112} cy={140} r={15} hubColor={primaryColor} />
          <Wheel cx={168} cy={140} r={15} hubColor={primaryColor} />
        </g>
      )}

      {/* 3. FIRETRUCK: 云梯消防车 */}
      {vehicleId === 'firetruck' && (
        <g className="vw-veh-chassis">
          {/* Elevating Extension Turntable Ladder + Water Cannon */}
          <g className="vw-fire-ladder" style={{ transformOrigin: '84px 72px' }}>
            <line
              x1="74"
              y1="72"
              x2="208"
              y2="34"
              stroke="#E2E8F0"
              strokeWidth="9"
              strokeLinecap="round"
            />
            <line
              x1="74"
              y1="66"
              x2="206"
              y2="28"
              stroke="#94A3B8"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Ladder rungs */}
            {[0, 1, 2, 3, 4, 5].map((step) => {
              const lx = 92 + step * 20;
              const ly = 67 - step * 5.6;
              return (
                <line
                  key={step}
                  x1={lx}
                  y1={ly - 6}
                  x2={lx + 2}
                  y2={ly + 3}
                  stroke="#475569"
                  strokeWidth="2.5"
                />
              );
            })}
            {/* Water Nozzle */}
            <rect
              x="203"
              y="24"
              width="16"
              height="10"
              rx="4"
              transform="rotate(-15 210 29)"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="2"
            />
            {/* Animated Water Jet Stream */}
            <g className="vw-water-jet">
              <path
                d="M220 25 Q248 16 268 38"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="10 6"
              />
              <path
                d="M220 25 Q246 22 262 48"
                fill="none"
                stroke="#BAE6FD"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <circle cx="268" cy="42" r="5" fill="#38BDF8" />
              <circle cx="258" cy="54" r="3.5" fill="#7DD3FC" />
              <circle cx="272" cy="28" r="3.5" fill="#BAE6FD" />
            </g>
          </g>

          {/* Main Firetruck Rescue Body */}
          <g className="vw-veh-body">
            {/* Ladder turntable pedestal */}
            <rect x="64" y="64" width="36" height="12" rx="4" fill="#CBD5E1" />

            {/* Rescue Body */}
            <path
              d="M36 74 L196 74 Q214 74 218 94 L218 132 Q218 138 210 138 L42 138 Q36 138 36 130 Z"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            {/* White reflective rescue stripe */}
            <rect x="38" y="112" width="178" height="9" fill="#FFFFFF" opacity="0.92" />
            <text
              x="92"
              y="120"
              fontSize="8"
              fontWeight="900"
              fill={darkColor}
            >
              119 RESCUE
            </text>

            {/* Chrome roll-up equipment shutter */}
            <rect
              x="48"
              y="82"
              width="44"
              height="26"
              rx="4"
              fill={`url(#${steelGradId})`}
              stroke="#475569"
              strokeWidth="1.5"
            />
            <line x1="50" y1="89" x2="90" y2="89" stroke="#E2E8F0" strokeWidth="1.5" />
            <line x1="50" y1="95" x2="90" y2="95" stroke="#E2E8F0" strokeWidth="1.5" />
            <line x1="50" y1="101" x2="90" y2="101" stroke="#E2E8F0" strokeWidth="1.5" />

            {/* Pressure gauge & hose reel */}
            <circle cx="114" cy="95" r="11" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2" />
            <circle cx="114" cy="95" r="7" fill="#FACC15" />

            {/* Front Cab Window */}
            <path
              d="M148 80 L198 80 Q210 80 212 96 L212 106 L148 106 Z"
              fill={`url(#${glassGradId})`}
              stroke="#0284C7"
              strokeWidth="2"
            />
            <CuteEyes x={180} y={93} />

            {/* Flashing Red & Blue Siren Lights */}
            <g>
              <rect x="158" y="64" width="14" height="10" rx="4" fill="#EF4444" className="vw-siren-red" />
              <circle cx="165" cy="67" r="10" fill="rgba(239, 68, 68, 0.35)" className="vw-siren-red" />
              <rect x="174" y="64" width="14" height="10" rx="4" fill="#3B82F6" className="vw-siren-blue" />
              <circle cx="181" cy="67" r="10" fill="rgba(59, 130, 246, 0.35)" className="vw-siren-blue" />
            </g>

            {/* Chrome Bumper & Headlight */}
            <rect x="212" y="124" width="12" height="11" rx="4" fill="#E2E8F0" stroke="#64748B" />
            <circle cx="215" cy="115" r="5.5" fill="#FEF08A" stroke="#CA8A04" strokeWidth="1.5" />
          </g>

          <Wheel cx={74} cy={140} r={16} hubColor={primaryColor} />
          <Wheel cx={176} cy={140} r={16} hubColor={primaryColor} />
        </g>
      )}

      {/* 4. MIXER: 旋风搅拌车 */}
      {vehicleId === 'mixer' && (
        <g className="vw-veh-chassis">
          <defs>
            <clipPath id={clipId}>
              <ellipse
                cx="104"
                cy="88"
                rx="56"
                ry="32"
                transform="rotate(-11 104 88)"
              />
            </clipPath>
          </defs>

          <g className="vw-veh-body">
            {/* Rear frame & chute */}
            <path d="M36 68 L54 74 L50 96 L38 88 Z" fill="#64748B" />
            <path
              d="M28 96 L52 90 L52 100 L30 106 Z"
              fill="#CBD5E1"
              stroke="#475569"
              strokeWidth="1.5"
            />
            {(animState === 'action' || animState === 'celebrate') && (
              <g>
                <circle cx="24" cy="112" r="4.5" fill="#38BDF8" />
                <circle cx="18" cy="122" r="3.5" fill="#FACC15" />
              </g>
            )}

            {/* Rotating Mixing Drum */}
            <g className="vw-mixer-drum">
              <ellipse
                cx="104"
                cy="88"
                rx="56"
                ry="32"
                transform="rotate(-11 104 88)"
                fill={`url(#${bodyGradId})`}
                stroke={darkColor}
                strokeWidth="2.5"
              />
              {/* Clipped scrolling spiral bands for 3D spin illusion */}
              <g clipPath={`url(#${clipId})`}>
                <g className="vw-mixer-stripes">
                  {[-80, -40, 0, 40, 80, 120, 160].map((offset) => (
                    <path
                      key={offset}
                      d={`M${offset} 45 Q${offset + 18} 88 ${offset - 6} 132`}
                      fill="none"
                      stroke="rgba(255, 255, 255, 0.82)"
                      strokeWidth="10"
                      strokeLinecap="round"
                    />
                  ))}
                </g>
                {/* Top gloss highlight on drum */}
                <ellipse
                  cx="100"
                  cy="70"
                  rx="44"
                  ry="8"
                  transform="rotate(-11 100 70)"
                  fill="rgba(255,255,255,0.28)"
                />
              </g>
            </g>

            {/* Drum cradle & chassis */}
            <rect x="42" y="118" width="174" height="18" rx="6" fill="#1E293B" />
            <rect x="144" y="88" width="14" height="30" rx="5" fill="#94A3B8" />

            {/* Front Cab */}
            <path
              d="M160 68 L204 68 Q220 68 222 92 L222 128 L160 128 Z"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            <path
              d="M170 76 L206 76 Q215 76 216 94 L216 104 L170 104 Z"
              fill={`url(#${glassGradId})`}
              stroke="#0284C7"
              strokeWidth="2"
            />
            <CuteEyes x={193} y={90} />
            <circle cx="186" cy="62" r="5" fill="#FACC15" className="vw-svg-beacon" />
            <circle cx="220" cy="115" r="5" fill="#FEF08A" />
          </g>

          <Wheel cx={66} cy={140} r={15} hubColor={primaryColor} />
          <Wheel cx={110} cy={140} r={15} hubColor={primaryColor} />
          <Wheel cx={190} cy={140} r={15} hubColor={primaryColor} />
        </g>
      )}

      {/* 5. DUMPTRUCK: 巨无霸自卸卡车 */}
      {vehicleId === 'dumptruck' && (
        <g className="vw-veh-chassis">
          <g className="vw-veh-body">
            {/* Hydraulic lift cylinder */}
            <line
              x1="128"
              y1="122"
              x2="112"
              y2="78"
              stroke={`url(#${steelGradId})`}
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Tilting Dump Bed loaded with colorful blocks & stars */}
            <g className="vw-dump-bed" style={{ transformOrigin: '52px 116px' }}>
              {/* Cargo blocks inside bed */}
              <rect x="56" y="54" width="22" height="18" rx="4" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="80" y="50" width="24" height="22" rx="4" fill="#F43F5E" stroke="#BE123C" strokeWidth="1.5" />
              <rect x="106" y="55" width="22" height="18" rx="4" fill="#A855F7" stroke="#7E22CE" strokeWidth="1.5" />
              {/* Dump Bed Shell */}
              <path
                d="M34 66 L154 66 L154 52 L174 52 L174 58 L146 58 L146 116 L46 116 Z"
                fill={`url(#${bodyGradId})`}
                stroke={darkColor}
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              {/* Bed reinforcement ribs */}
              <rect x="58" y="76" width="10" height="32" rx="3" fill={darkColor} opacity="0.45" />
              <rect x="86" y="76" width="10" height="32" rx="3" fill={darkColor} opacity="0.45" />
              <rect x="114" y="76" width="10" height="32" rx="3" fill={darkColor} opacity="0.45" />
            </g>

            {/* Heavy Chassis */}
            <rect x="44" y="116" width="176" height="20" rx="6" fill="#1E293B" />

            {/* Monster Cab */}
            <path
              d="M152 68 L206 68 Q222 68 224 90 L224 126 L152 126 Z"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            <path
              d="M164 76 L208 76 Q216 76 218 92 L218 103 L164 103 Z"
              fill={`url(#${glassGradId})`}
              stroke="#0284C7"
              strokeWidth="2"
            />
            <CuteEyes x={191} y={90} />
            {/* Front Bull-Bar Grille */}
            <rect x="218" y="108" width="9" height="18" rx="3" fill="#475569" />
            <circle cx="220" cy="113" r="4.5" fill="#FEF08A" />
          </g>

          {/* Giant Quarry Wheels */}
          <Wheel cx={78} cy={138} r={20} hubColor={primaryColor} />
          <Wheel cx={184} cy={138} r={20} hubColor={primaryColor} />
        </g>
      )}

      {/* 6. ROLLER: 轰隆隆压路机 */}
      {vehicleId === 'roller' && (
        <g className="vw-veh-chassis">
          {/* Newly paved sparkly road strip underneath */}
          <rect
            x="28"
            y="150"
            width="216"
            height="8"
            rx="4"
            fill="#334155"
          />
          <line
            x1="38"
            y1="154"
            x2="234"
            y2="154"
            stroke="#FACC15"
            strokeWidth="2"
            strokeDasharray="10 8"
            className="vw-svg-tread"
          />

          <g className="vw-veh-body">
            {/* Canopy Cab & Engine Body */}
            <path
              d="M52 88 L156 88 Q170 88 174 104 L174 130 L52 130 Z"
              fill={`url(#${bodyGradId})`}
              stroke={darkColor}
              strokeWidth="2.5"
            />
            {/* Canopy Roof & Pillars */}
            <rect x="64" y="54" width="66" height="9" rx="4.5" fill={darkColor} />
            <line x1="72" y1="62" x2="72" y2="88" stroke="#334155" strokeWidth="4" />
            <line x1="120" y1="62" x2="120" y2="88" stroke="#334155" strokeWidth="4" />
            {/* Windshield & Cute Eyes */}
            <rect
              x="76"
              y="64"
              width="42"
              height="24"
              rx="5"
              fill={`url(#${glassGradId})`}
              stroke="#0284C7"
              strokeWidth="2"
            />
            <CuteEyes x={96} y={76} />

            {/* Exhaust stack + cute puff cloud */}
            <rect x="148" y="62" width="9" height="26" rx="3" fill="#334155" />
            <circle cx="152" cy="50" r="6" fill="rgba(226, 232, 240, 0.8)" className="vw-svg-puff" />
            <circle cx="144" cy="39" r="4.5" fill="rgba(226, 232, 240, 0.6)" className="vw-svg-puff" />

            {/* Front Heavy Yoke Arm */}
            <path
              d="M164 108 L206 108 L206 132"
              fill="none"
              stroke="#1E293B"
              strokeWidth="8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Rear Giant Tractor Wheel */}
          <Wheel cx={84} cy={132} r={23} hubColor={primaryColor} />

          {/* Massive Metallic Front Compactor Roller Drum */}
          <g transform="translate(204, 128)" className="vw-roller-drum">
            <g className="vw-svg-wheel">
              <circle
                r="26"
                fill={`url(#${steelGradId})`}
                stroke="#334155"
                strokeWidth="3.5"
              />
              <circle
                r="19"
                fill="none"
                stroke="#E2E8F0"
                strokeWidth="2.5"
                strokeDasharray="9 7"
              />
              <circle r="10" fill={primaryColor} stroke="#FFFFFF" strokeWidth="2" />
              <circle r="4" fill="#1E293B" />
            </g>
          </g>
        </g>
      )}

      {/* 7. HIGHSPEED: 复兴号高铁 */}
      {vehicleId === 'highspeed' && (
        <g className="vw-veh-chassis">
          {/* Background Jiangsu Yangtze River Bridge Towers & Cables */}
          <g opacity="0.45">
            <path d="M56 140 L64 46 L72 140 Z" fill="#64748B" />
            <path d="M196 140 L204 46 L212 140 Z" fill="#64748B" />
            <path
              d="M20 96 Q64 56 64 52 Q134 104 204 52 Q232 76 264 96"
              fill="none"
              stroke="#94A3B8"
              strokeWidth="2"
            />
          </g>

          {/* Viaduct Bridge Deck & Rushing Tracks */}
          <rect x="16" y="138" width="248" height="12" rx="4" fill="#475569" />
          <line
            x1="20"
            y1="142"
            x2="260"
            y2="142"
            stroke="#CBD5E1"
            strokeWidth="2.5"
            strokeDasharray="14 8"
            className="vw-svg-tread"
          />

          {/* Speed Wind Streaks */}
          <g className="vw-speed-lines">
            <line x1="12" y1="74" x2="46" y2="74" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
            <line x1="6" y1="92" x2="34" y2="92" stroke={primaryColor} strokeWidth="3" strokeLinecap="round" />
            <line x1="18" y1="110" x2="42" y2="110" stroke="#FACC15" strokeWidth="2.5" strokeLinecap="round" />
          </g>

          {/* Aerodynamic Fuxing Bullet Train Body */}
          <g className="vw-train-body">
            {/* Roof Pantograph */}
            <path
              d="M68 78 L80 62 L66 52 L88 52"
              fill="none"
              stroke="#475569"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="80" cy="52" r="4" fill="#FACC15" className="vw-svg-beacon" />

            {/* Pearl White Aerodynamic Nose & Fuselage */}
            <path
              d="M34 80 L176 80 Q222 80 254 114 Q262 123 252 132 L34 132 Q28 132 28 124 L28 88 Q28 80 34 80 Z"
              fill="#F8FAFC"
              stroke="#CBD5E1"
              strokeWidth="2.5"
            />

            {/* Signature Swooping Fuxing Ribbon in primaryColor */}
            <path
              d="M28 108 L184 108 Q220 108 253 123 L248 130 Q216 118 182 118 L28 118 Z"
              fill={`url(#${bodyGradId})`}
            />
            <path
              d="M34 82 L170 82 Q196 82 214 92 L198 92 Q180 87 162 87 L34 87 Z"
              fill={primaryColor}
            />

            {/* Passenger Cabin Windows */}
            {[44, 76, 108, 140].map((wx) => (
              <rect
                key={wx}
                x={wx}
                y="91"
                width="22"
                height="13"
                rx="4"
                fill={`url(#${glassGradId})`}
                stroke="#0284C7"
                strokeWidth="1.5"
              />
            ))}

            {/* Aerodynamic Cockpit Windshield + Cute Eyes */}
            <path
              d="M178 88 Q210 89 234 107 L182 106 Z"
              fill="#0F172A"
            />
            <path
              d="M182 90 Q208 91 228 105 L185 104 Z"
              fill={`url(#${glassGradId})`}
            />
            <CuteEyes x={202} y={98} />

            {/* Bright LED Headlight & Beam */}
            <ellipse cx="246" cy="121" rx="6" ry="3.5" fill="#FEF08A" stroke="#F59E0B" strokeWidth="1.5" />
            <polygon
              points="252,118 276,110 276,132 252,124"
              fill="rgba(254, 240, 138, 0.36)"
            />

            {/* Bogie Undercarriage Wheels */}
            <rect x="46" y="131" width="44" height="6" rx="3" fill="#1E293B" />
            <rect x="166" y="131" width="44" height="6" rx="3" fill="#1E293B" />
            <Wheel cx={56} cy={135} r={6} hubColor={primaryColor} />
            <Wheel cx={80} cy={135} r={6} hubColor={primaryColor} />
            <Wheel cx={176} cy={135} r={6} hubColor={primaryColor} />
            <Wheel cx={200} cy={135} r={6} hubColor={primaryColor} />
          </g>
        </g>
      )}
    </svg>
  );
};
