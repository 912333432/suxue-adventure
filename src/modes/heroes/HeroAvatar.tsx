import React from 'react';

export interface HeroAvatarProps {
  heroId: string;
  size?: 'sm' | 'md' | 'lg';
  active?: boolean;
  onClick?: () => void;
  className?: string;
}

const SIZE_PX: Record<'sm' | 'md' | 'lg', number> = {
  sm: 56,
  md: 82,
  lg: 124,
};

export const HeroAvatar: React.FC<HeroAvatarProps> = ({
  heroId,
  size = 'md',
  active = false,
  onClick,
  className = '',
}) => {
  const px = SIZE_PX[size];

  const renderJinlingMecha = () => (
    <svg
      viewBox="0 0 160 160"
      width={px}
      height={px}
      className={`hw-hero-svg hw-hero-mecha ${active ? 'is-burst' : ''}`}
      aria-label="金陵机甲少年·星辰"
    >
      <defs>
        <radialGradient id="hw-mecha-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#0EA5E9" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#1E3A8A" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#0B1221" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hw-mecha-armor" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="55%" stopColor="#0F172A" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id="hw-mecha-cyan" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7DD3FC" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>
        <linearGradient id="hw-mecha-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE68A" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>

      {/* Tactical star ring background */}
      <circle cx="80" cy="80" r="72" fill="url(#hw-mecha-bg)" />
      <circle
        cx="80"
        cy="80"
        r="64"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.2"
        strokeDasharray="8 6 2 6"
        opacity="0.55"
        className="hw-anim-spin-slow"
      />
      <polygon
        points="80,14 85,22 75,22"
        fill="#F59E0B"
        opacity="0.85"
      />

      {/* Flowing Cyber-Guochao Scarf Cape */}
      <path
        d="M38 98 C22 108, 16 128, 26 144 C38 138, 48 128, 55 118 Z"
        fill="#1D4ED8"
        opacity="0.9"
        className="hw-anim-sway"
      />
      <path
        d="M122 98 C138 110, 142 128, 134 143 C122 136, 112 126, 106 118 Z"
        fill="#0284C7"
        opacity="0.85"
        className="hw-anim-sway"
      />

      {/* Body & Ming-Battlement Mecha Pauldrons */}
      <g className="hw-anim-breathe">
        {/* Torso */}
        <path
          d="M46 102 L80 94 L114 102 L122 148 L38 148 Z"
          fill="url(#hw-mecha-armor)"
          stroke="#38BDF8"
          strokeWidth="1.5"
        />
        {/* Jinling Cloud-Brocade Gold Trim */}
        <path
          d="M62 100 L80 114 L98 100"
          fill="none"
          stroke="url(#hw-mecha-gold)"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        {/* Left & Right Mecha Shoulder Armor */}
        <polygon
          points="28,104 52,92 56,114 34,120"
          fill="#0F172A"
          stroke="url(#hw-mecha-cyan)"
          strokeWidth="2"
        />
        <polygon
          points="132,104 108,92 104,114 126,120"
          fill="#0F172A"
          stroke="url(#hw-mecha-cyan)"
          strokeWidth="2"
        />
        {/* Shoulder Gold Crests */}
        <line x1="34" y1="106" x2="49" y2="99" stroke="#F59E0B" strokeWidth="2.2" />
        <line x1="126" y1="106" x2="111" y2="99" stroke="#F59E0B" strokeWidth="2.2" />

        {/* Glowing Hexagonal Strategy Core */}
        <polygon
          points="80,116 89,121 89,131 80,136 71,131 71,121"
          fill="#0EA5E9"
          stroke="#BAE6FD"
          strokeWidth="1.6"
          className="hw-anim-core-pulse"
        />
        <circle cx="80" cy="126" r="3.5" fill="#FEF08A" />

        {/* Neck & High Tactical Collar */}
        <path d="M68 86 L92 86 L96 102 L80 108 L64 102 Z" fill="#1E293B" stroke="#38BDF8" strokeWidth="1.2" />
        <rect x="73" y="82" width="14" height="11" rx="4" fill="#FDE2C8" />

        {/* Teen Head */}
        <path
          d="M54 54 C54 36, 106 36, 106 54 C106 74, 95 87, 80 88 C65 87, 54 74, 54 54 Z"
          fill="#FFE4CA"
        />

        {/* Cyber Tactical Earpieces */}
        <polygon points="49,58 55,53 56,69 50,66" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1" />
        <polygon points="111,58 105,53 104,69 110,66" fill="#0284C7" stroke="#BAE6FD" strokeWidth="1" />

        {/* Sharp Confident Eyes + Blink */}
        <g className="hw-anim-blink">
          <ellipse cx="69" cy="63" rx="4.5" ry="4.8" fill="#0F172A" />
          <ellipse cx="91" cy="63" rx="4.5" ry="4.8" fill="#0F172A" />
          <circle cx="68" cy="62" r="2" fill="#38BDF8" />
          <circle cx="90" cy="62" r="2" fill="#38BDF8" />
          <circle cx="70.5" cy="60.5" r="1.2" fill="#FFFFFF" />
          <circle cx="92.5" cy="60.5" r="1.2" fill="#FFFFFF" />
        </g>
        {/* Eyebrows */}
        <path d="M62 55 L74 57" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M98 55 L86 57" stroke="#1E293B" strokeWidth="2.2" strokeLinecap="round" />

        {/* Translucent Holographic Tactical Visor */}
        <path
          d="M55 58 L105 58 L102 68 L84 68 L80 64 L76 68 L58 68 Z"
          fill="#38BDF8"
          fillOpacity="0.24"
          stroke="#7DD3FC"
          strokeWidth="1.2"
        />
        {/* Confident Smile */}
        <path
          d="M75 76 Q80 80 86 75.5"
          fill="none"
          stroke="#9A3412"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* Spiky Dynamic Teen Hair with Cyan Streak */}
        <path
          d="M50 57 C47 37, 62 23, 81 23 C100 23, 113 36, 110 56 C106 47, 100 43, 95 49 C91 40, 84 39, 80 49 C74 40, 67 42, 63 50 C58 45, 53 49, 50 57 Z"
          fill="#0F172A"
          stroke="#1E3A8A"
          strokeWidth="1"
        />
        {/* Cyan Lightning Hair Highlight & Gold Headband Crest */}
        <path d="M78 26 L73 43 L80 40 L76 50" fill="none" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
        <polygon points="80,32 85,38 80,42 75,38" fill="url(#hw-mecha-gold)" />
      </g>

      {/* Floating Holographic Strategy Polyhedron Drone */}
      <g className="hw-anim-float">
        <polygon
          points="132,42 144,50 132,62 120,50"
          fill="#0EA5E9"
          fillOpacity="0.3"
          stroke="#7DD3FC"
          strokeWidth="1.6"
        />
        <line x1="132" y1="42" x2="132" y2="62" stroke="#FDE047" strokeWidth="1.2" />
        <line x1="120" y1="50" x2="144" y2="50" stroke="#BAE6FD" strokeWidth="1.2" />
        <circle cx="132" cy="50" r="2.5" fill="#FEF08A" />
      </g>
    </svg>
  );

  const renderGusuPoet = () => (
    <svg
      viewBox="0 0 160 160"
      width={px}
      height={px}
      className={`hw-hero-svg hw-hero-poet ${active ? 'is-burst' : ''}`}
      aria-label="姑苏诗词少女·婉儿"
    >
      <defs>
        <radialGradient id="hw-poet-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#10B981" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#0F766E" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0B1221" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hw-poet-robe" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ECFDF5" />
          <stop offset="55%" stopColor="#A7F3D0" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
        <linearGradient id="hw-poet-jade" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="100%" stopColor="#047857" />
        </linearGradient>
        <linearGradient id="hw-poet-scroll" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FEF3C7" />
          <stop offset="50%" stopColor="#FFFBEB" />
          <stop offset="100%" stopColor="#FDE68A" />
        </linearGradient>
      </defs>

      {/* Suzhou Garden Octagonal Lattice Halo */}
      <circle cx="80" cy="80" r="72" fill="url(#hw-poet-bg)" />
      <polygon
        points="80,15 112,25 132,52 132,88 112,115 80,125 48,115 28,88 28,52 48,25"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="1.1"
        strokeDasharray="6 4"
        opacity="0.5"
      />

      {/* Fluttering Silk Ribbons */}
      <path
        d="M44 48 C24 56, 18 76, 27 96 C33 84, 38 72, 48 64"
        fill="none"
        stroke="#34D399"
        strokeWidth="3.5"
        strokeLinecap="round"
        className="hw-anim-sway"
      />
      <path
        d="M116 48 C136 56, 142 76, 133 96 C127 84, 122 72, 112 64"
        fill="none"
        stroke="#2DD4BF"
        strokeWidth="3.5"
        strokeLinecap="round"
        className="hw-anim-sway"
      />

      <g className="hw-anim-breathe">
        {/* Back Long Ink-Blue Hair */}
        <path
          d="M48 56 C42 82, 40 112, 46 132 L114 132 C120 112, 118 82, 112 56 Z"
          fill="#0F172A"
        />

        {/* Qinglv Jiangnan Neo-Chinese Tunic */}
        <path
          d="M44 102 C56 94, 104 94, 116 102 L124 148 L36 148 Z"
          fill="url(#hw-poet-robe)"
          stroke="#0D9488"
          strokeWidth="1.5"
        />
        {/* Cross-Collar Hanfu Lapels */}
        <path d="M63 94 L84 122 L97 94" fill="none" stroke="url(#hw-poet-jade)" strokeWidth="4" />
        <path d="M65 94 L82 118" fill="none" stroke="#F59E0B" strokeWidth="1.4" />
        {/* Jade Pendant */}
        <circle cx="80" cy="126" r="5.5" fill="#10B981" stroke="#FEF08A" strokeWidth="1.5" className="hw-anim-core-pulse" />

        {/* Neck */}
        <rect x="74" y="83" width="12" height="11" rx="4" fill="#FFE6D0" />

        {/* Twin Guofeng Hair Loops & Jade Hairpins */}
        <circle cx="52" cy="39" r="11" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
        <circle cx="108" cy="39" r="11" fill="#0F172A" stroke="#1E293B" strokeWidth="1" />
        <line x1="40" y1="34" x2="57" y2="43" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="39" cy="33" r="3.2" fill="#34D399" />
        <line x1="120" y1="34" x2="103" y2="43" stroke="#F59E0B" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="121" cy="33" r="3.2" fill="#34D399" />

        {/* Face */}
        <path
          d="M55 55 C55 37, 105 37, 105 55 C105 74, 94 87, 80 88 C66 87, 55 74, 55 55 Z"
          fill="#FFE8D4"
        />

        {/* Expressive Clear Jiangnan Eyes + Blink */}
        <g className="hw-anim-blink">
          <ellipse cx="69" cy="63" rx="4.5" ry="5" fill="#134E4A" />
          <ellipse cx="91" cy="63" rx="4.5" ry="5" fill="#134E4A" />
          <circle cx="69" cy="63.5" r="2.3" fill="#10B981" />
          <circle cx="91" cy="63.5" r="2.3" fill="#10B981" />
          <circle cx="70.8" cy="61" r="1.4" fill="#FFFFFF" />
          <circle cx="92.8" cy="61" r="1.4" fill="#FFFFFF" />
        </g>
        {/* Soft Brows & Classical Forehead Huadian */}
        <path d="M63 55 Q69 53 74 55.5" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M86 55.5 Q91 53 97 55" fill="none" stroke="#1E293B" strokeWidth="1.8" strokeLinecap="round" />
        <polygon points="80,49 82.2,52 80,55 77.8,52" fill="#10B981" />

        {/* Gentle Poetic Smile */}
        <path d="M76 76 Q80 79.5 84 76" fill="none" stroke="#BE123C" strokeWidth="2" strokeLinecap="round" />

        {/* Bangs */}
        <path
          d="M53 56 C53 35, 107 35, 107 56 C101 46, 94 44, 88 51 C84 44, 76 44, 72 51 C66 44, 59 46, 53 56 Z"
          fill="#0F172A"
        />
      </g>

      {/* Floating Luminous Poetry Silk Scroll */}
      <g className="hw-anim-float">
        <rect
          x="42"
          y="122"
          width="76"
          height="20"
          rx="4"
          fill="url(#hw-poet-scroll)"
          stroke="#D97706"
          strokeWidth="1.5"
        />
        <rect x="38" y="120" width="5" height="24" rx="2" fill="#047857" />
        <rect x="117" y="120" width="5" height="24" rx="2" fill="#047857" />
        {/* Stylized Glowing Ink-Poetry Strokes */}
        <path d="M54 128 L66 128 M56 134 L70 134 M78 127 L92 127 M82 134 L104 134" stroke="#065F46" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Drifting Firefly / Jade Petals */}
      <circle cx="32" cy="48" r="2.5" fill="#6EE7B7" className="hw-anim-core-pulse" />
      <circle cx="130" cy="44" r="3" fill="#FDE68A" className="hw-anim-core-pulse" />
      <circle cx="126" cy="112" r="2.2" fill="#5EEAD4" className="hw-anim-core-pulse" />
    </svg>
  );

  const renderJianghaiScholar = () => (
    <svg
      viewBox="0 0 160 160"
      width={px}
      height={px}
      className={`hw-hero-svg hw-hero-scholar ${active ? 'is-burst' : ''}`}
      aria-label="江海科学博士·阿泽"
    >
      <defs>
        <radialGradient id="hw-sch-bg" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.32" />
          <stop offset="65%" stopColor="#3B82F6" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#0B1221" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hw-sch-coat" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EEF2FF" />
          <stop offset="55%" stopColor="#C7D2FE" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <linearGradient id="hw-sch-goggles" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>

      {/* Orbital Radar Background */}
      <circle cx="80" cy="80" r="72" fill="url(#hw-sch-bg)" />
      <ellipse
        cx="80"
        cy="80"
        rx="66"
        ry="26"
        fill="none"
        stroke="#8B5CF6"
        strokeWidth="1.1"
        strokeDasharray="5 5"
        opacity="0.5"
        transform="rotate(-22 80 80)"
      />
      <ellipse
        cx="80"
        cy="80"
        rx="66"
        ry="26"
        fill="none"
        stroke="#38BDF8"
        strokeWidth="1.1"
        strokeDasharray="5 5"
        opacity="0.45"
        transform="rotate(22 80 80)"
      />

      <g className="hw-anim-breathe">
        {/* Expedition Science Coat */}
        <path
          d="M44 102 L80 94 L116 102 L124 148 L36 148 Z"
          fill="url(#hw-sch-coat)"
          stroke="#6366F1"
          strokeWidth="1.6"
        />
        {/* Inner Tech Vest */}
        <path d="M66 96 L94 96 L90 148 L70 148 Z" fill="#1E1B4B" />
        {/* Coat Lapels */}
        <polygon points="66,96 54,114 68,124" fill="#818CF8" />
        <polygon points="94,96 106,114 92,124" fill="#818CF8" />
        {/* Yangtze Wave & Compass Emblem */}
        <circle cx="80" cy="122" r="7" fill="#6366F1" stroke="#38BDF8" strokeWidth="1.6" className="hw-anim-core-pulse" />
        <path d="M75 122 Q78 119 80 122 T85 122" fill="none" stroke="#FEF08A" strokeWidth="1.8" />

        {/* Neck */}
        <rect x="73" y="83" width="14" height="12" rx="4" fill="#FFE3C8" />

        {/* Face */}
        <path
          d="M54 55 C54 37, 106 37, 106 55 C106 74, 95 87, 80 88 C65 87, 54 74, 54 55 Z"
          fill="#FFE5CC"
        />

        {/* Smart Framing Glasses & Curious Eyes */}
        <g className="hw-anim-blink">
          <ellipse cx="69" cy="64" rx="4.5" ry="4.8" fill="#1E1B4B" />
          <ellipse cx="91" cy="64" rx="4.5" ry="4.8" fill="#1E1B4B" />
          <circle cx="69" cy="64" r="2.1" fill="#8B5CF6" />
          <circle cx="91" cy="64" r="2.1" fill="#8B5CF6" />
          <circle cx="70.8" cy="62" r="1.3" fill="#FFFFFF" />
          <circle cx="92.8" cy="62" r="1.3" fill="#FFFFFF" />
        </g>
        {/* Sleek Tech Eyeglass Frames */}
        <rect x="60" y="58" width="18" height="12" rx="4" fill="none" stroke="#6366F1" strokeWidth="1.6" />
        <rect x="82" y="58" width="18" height="12" rx="4" fill="none" stroke="#6366F1" strokeWidth="1.6" />
        <line x1="78" y1="63" x2="82" y2="63" stroke="#6366F1" strokeWidth="1.6" />

        {/* Bright Explorer Grin */}
        <path d="M74 75.5 Q80 81 86 75.5" fill="none" stroke="#9A3412" strokeWidth="2.1" strokeLinecap="round" />

        {/* Windswept Explorer Hair */}
        <path
          d="M49 56 C46 34, 64 22, 82 22 C101 22, 114 36, 111 56 C106 48, 98 46, 93 52 C88 45, 79 45, 74 52 C68 46, 57 47, 49 56 Z"
          fill="#1E1B4B"
        />

        {/* AR Explorer Goggles Resting on Forehead */}
        <rect x="55" y="34" width="50" height="14" rx="7" fill="#0F172A" stroke="#A78BFA" strokeWidth="1.8" />
        <rect x="59" y="36.5" width="18" height="9" rx="4" fill="url(#hw-sch-goggles)" />
        <rect x="83" y="36.5" width="18" height="9" rx="4" fill="url(#hw-sch-goggles)" />
        <circle cx="65" cy="40" r="1.8" fill="#FFFFFF" opacity="0.8" />
        <circle cx="89" cy="40" r="1.8" fill="#FFFFFF" opacity="0.8" />
      </g>

      {/* Hovering Bilingual Atom-Globe Hologram */}
      <g className="hw-anim-float">
        <circle cx="131" cy="52" r="10" fill="#6366F1" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="1.5" />
        <ellipse cx="131" cy="52" rx="14" ry="5" fill="none" stroke="#C4B5FD" strokeWidth="1.2" transform="rotate(32 131 52)" />
        <ellipse cx="131" cy="52" rx="14" ry="5" fill="none" stroke="#7DD3FC" strokeWidth="1.2" transform="rotate(-32 131 52)" />
        <circle cx="131" cy="52" r="3" fill="#FEF08A" />
      </g>
    </svg>
  );

  const content =
    heroId === 'gusu-poet'
      ? renderGusuPoet()
      : heroId === 'jianghai-scholar'
        ? renderJianghaiScholar()
        : renderJinlingMecha();

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={`hw-hero-avatar-btn ${className}`}
        aria-label="点击触发少年英雄语音宣言"
      >
        {content}
      </button>
    );
  }

  return <div className={`hw-hero-avatar-wrap ${className}`}>{content}</div>;
};
