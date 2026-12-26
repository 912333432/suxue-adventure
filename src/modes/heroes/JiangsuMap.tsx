import React, { useMemo } from 'react';
import { JiangsuCityId, JiangsuCityMeta } from '../../types';
import { FALLBACK_JIANGSU_CITIES } from './catalog';

export interface JiangsuMapProps {
  cities: JiangsuCityMeta[];
  unlockedCities: JiangsuCityId[];
  cityQuestionStats: Record<string, { total: number; completed: number }>;
  onSelectCity: (city: JiangsuCityMeta) => void;
}

interface PositionedCity {
  city: JiangsuCityMeta;
  px: number; // 0..360 SVG X
  py: number; // 0..420 SVG Y
  pctX: number; // 0..100%
  pctY: number; // 0..100%
}

const SVG_W = 360;
const SVG_H = 420;

export const JiangsuMap: React.FC<JiangsuMapProps> = ({
  cities,
  unlockedCities,
  cityQuestionStats,
  onSelectCity,
}) => {
  const activeCities = cities.length > 0 ? cities : FALLBACK_JIANGSU_CITIES;

  const positionedCities = useMemo<PositionedCity[]>(() => {
    // Detect coordinate scale (0..1, 0..100, or custom pixel coordinates)
    let maxX = 0;
    let maxY = 0;
    for (const c of activeCities) {
      if (c.mapPos.x > maxX) maxX = c.mapPos.x;
      if (c.mapPos.y > maxY) maxY = c.mapPos.y;
    }

    const scaleX = maxX <= 1.2 ? 100 : maxX > 105 ? 100 / maxX : 1;
    const scaleY = maxY <= 1.2 ? 100 : maxY > 105 ? 100 / maxY : 1;

    const nodes = activeCities.map((city) => {
      const nx = Math.min(88, Math.max(12, city.mapPos.x * scaleX));
      const ny = Math.min(89, Math.max(11, city.mapPos.y * scaleY));
      return {
        city,
        ox: (nx / 100) * SVG_W,
        oy: (ny / 100) * SVG_H,
        px: (nx / 100) * SVG_W,
        py: (ny / 100) * SVG_H,
      };
    });

    // Deterministic minimum-distance relaxation so no two pins or labels ever overlap on 390px
    const MIN_DIST = 48;
    for (let iter = 0; iter < 28; iter++) {
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[j].px - nodes[i].px;
          const dy = nodes[j].py - nodes[i].py;
          const dist = Math.hypot(dx, dy) || 0.1;
          if (dist < MIN_DIST) {
            const push = (MIN_DIST - dist) * 0.45;
            const ux = dx / dist;
            const uy = dy / dist;
            nodes[i].px -= ux * push;
            nodes[i].py -= uy * push;
            nodes[j].px += ux * push;
            nodes[j].py += uy * push;
          }
        }
      }
      // Gentle anchor pull & strict viewport margin clamp
      for (const n of nodes) {
        n.px += (n.ox - n.px) * 0.08;
        n.py += (n.oy - n.py) * 0.08;
        n.px = Math.min(SVG_W - 36, Math.max(36, n.px));
        n.py = Math.min(SVG_H - 36, Math.max(32, n.py));
      }
    }

    return nodes.map((n) => ({
      city: n.city,
      px: n.px,
      py: n.py,
      pctX: (n.px / SVG_W) * 100,
      pctY: (n.py / SVG_H) * 100,
    }));
  }, [activeCities]);

  const unlockedSet = useMemo(() => new Set<string>(unlockedCities), [unlockedCities]);
  const unlockedCount = activeCities.filter((c) => unlockedSet.has(c.id)).length;

  return (
    <div className="hw-map-section">
      {/* Top Map Progress Banner */}
      <div className="hw-map-header">
        <div className="hw-map-title-group">
          <span className="hw-map-kicker">江海星图 · 十三太保</span>
          <h2 className="hw-map-title">点选江苏城市 · 破阵点亮地标勋章</h2>
        </div>
        <div className="hw-map-counter" aria-label={`已点亮 ${unlockedCount} 座城市，共 ${activeCities.length} 座`}>
          <span className="hw-map-counter-num">{unlockedCount}</span>
          <span className="hw-map-counter-sep">/{activeCities.length} 城</span>
        </div>
      </div>

      {/* Interactive SVG Map Canvas + Accessible Touch Pins */}
      <div className="hw-map-canvas" role="region" aria-label="江苏省十三城互动探索大地图">
        <svg
          viewBox={`0 0 ${SVG_W} ${SVG_H}`}
          className="hw-map-svg"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="hw-js-land" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#132A46" stopOpacity="0.92" />
              <stop offset="52%" stopColor="#0F293A" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#113841" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="hw-js-border" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#2DD4BF" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
            <linearGradient id="hw-yangtze-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#60A5FA" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="hw-canal-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FBBF24" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0.9" />
            </linearGradient>
            <pattern id="hw-grid-pat" width="36" height="36" patternUnits="userSpaceOnUse">
              <path
                d="M 36 0 L 0 0 0 36"
                fill="none"
                stroke="#38BDF8"
                strokeOpacity="0.07"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Tactical Star-Grid Backdrop */}
          <rect x="0" y="0" width={SVG_W} height={SVG_H} fill="url(#hw-grid-pat)" />

          {/* Yellow Sea Coastal Wave Ripples */}
          <path
            d="M 246 66 Q 282 135, 304 205 T 338 282"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.2"
            strokeWidth="1.5"
            strokeDasharray="6 6"
          />
          <text x="292" y="132" fill="#7DD3FC" fillOpacity="0.42" fontSize="10" fontWeight="600">
            黄 海
          </text>

          {/* Compass Rose */}
          <g transform="translate(316, 46)" opacity="0.72">
            <circle cx="0" cy="0" r="16" fill="#0B1628" stroke="#38BDF8" strokeWidth="1" strokeOpacity="0.45" />
            <polygon points="0,-12 3.5,0 0,-3 -3.5,0" fill="#F59E0B" />
            <polygon points="0,12 3.5,0 0,3 -3.5,0" fill="#38BDF8" opacity="0.6" />
            <text x="0" y="-18" textAnchor="middle" fill="#BAE6FD" fontSize="8" fontWeight="700">
              N
            </text>
          </g>

          {/* Jiangsu Province Authentic Geographic Contour */}
          <path
            d="M 34 44
               L 92 34
               L 136 52
               L 176 44
               L 228 44
               L 240 70
               L 218 96
               Q 258 138, 280 198
               T 314 270
               L 326 290
               L 300 305
               L 306 340
               L 292 386
               L 252 396
               L 218 372
               L 182 362
               L 136 356
               L 94 334
               L 78 294
               L 88 252
               L 118 228
               L 118 182
               L 98 146
               L 102 106
               L 58 82
               L 30 64 Z"
            fill="url(#hw-js-land)"
            stroke="url(#hw-js-border)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Hongze Lake (洪泽湖) & Taihu Lake (太湖) */}
          <path
            d="M 126 158 Q 146 150, 152 168 Q 146 184, 128 178 Q 120 170, 126 158 Z"
            fill="#0EA5E9"
            fillOpacity="0.28"
            stroke="#38BDF8"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <text x="125" y="192" fill="#7DD3FC" fillOpacity="0.58" fontSize="8.5">
            洪泽湖
          </text>

          <path
            d="M 206 350 Q 228 340, 240 356 Q 238 376, 214 374 Q 198 364, 206 350 Z"
            fill="#0EA5E9"
            fillOpacity="0.32"
            stroke="#38BDF8"
            strokeOpacity="0.55"
            strokeWidth="1"
          />
          <text x="205" y="387" fill="#7DD3FC" fillOpacity="0.58" fontSize="8.5">
            太湖
          </text>

          {/* Beijing-Hangzhou Grand Canal (京杭大运河 - North to South) */}
          <path
            d="M 82 54 Q 110 88, 132 118 T 172 162 Q 176 202, 170 246 L 172 276 Q 186 298, 202 316 T 236 340 L 268 368"
            fill="none"
            stroke="#F59E0B"
            strokeOpacity="0.24"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M 82 54 Q 110 88, 132 118 T 172 162 Q 176 202, 170 246 L 172 276 Q 186 298, 202 316 T 236 340 L 268 368"
            fill="none"
            stroke="url(#hw-canal-grad)"
            strokeWidth="2.2"
            strokeDasharray="6 4"
            strokeLinecap="round"
            className="hw-anim-river"
          />

          {/* Yangtze River (万里长江 - West to East into Sea) */}
          <path
            d="M 82 296 Q 116 274, 154 260 T 218 264 Q 262 276, 324 298"
            fill="none"
            stroke="#38BDF8"
            strokeOpacity="0.26"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M 82 296 Q 116 274, 154 260 T 218 264 Q 262 276, 324 298"
            fill="none"
            stroke="url(#hw-yangtze-grad)"
            strokeWidth="3.2"
            strokeDasharray="8 5"
            strokeLinecap="round"
            className="hw-anim-river"
          />

          {/* Subtle Waterway Labels */}
          <text x="40" y="318" fill="#7DD3FC" fillOpacity="0.65" fontSize="9" fontWeight="600">
            长江水脉
          </text>
          <text x="180" y="196" fill="#FDE68A" fillOpacity="0.65" fontSize="9" fontWeight="600">
            京杭大运河
          </text>

          {/* Tactical Constellation Lines Connecting Unlocked / Nearby Cities */}
          {positionedCities.map((node, idx) => {
            if (idx === 0) return null;
            const prev = positionedCities[idx - 1];
            const dist = Math.hypot(node.px - prev.px, node.py - prev.py);
            if (dist > 130) return null;
            return (
              <line
                key={`link-${prev.city.id}-${node.city.id}`}
                x1={prev.px}
                y1={prev.py}
                x2={node.px}
                y2={node.py}
                stroke="#2DD4BF"
                strokeOpacity="0.16"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            );
          })}

          {/* Underlying SVG Beacon Rings for Each City */}
          {positionedCities.map(({ city, px, py }) => {
            const unlocked = unlockedSet.has(city.id);
            return (
              <g key={`ring-${city.id}`} transform={`translate(${px}, ${py})`}>
                <circle
                  cx="0"
                  cy="0"
                  r={unlocked ? 16 : 13}
                  fill={unlocked ? 'rgba(16, 185, 129, 0.22)' : 'rgba(56, 189, 248, 0.14)'}
                  stroke={unlocked ? '#FBBF24' : '#38BDF8'}
                  strokeOpacity={unlocked ? 0.75 : 0.45}
                  strokeWidth="1.3"
                  className="hw-anim-beacon"
                />
              </g>
            );
          })}
        </svg>

        {/* Accessible 48x48px Touch Target Buttons for All 13 Cities */}
        {positionedCities.map(({ city, pctX, pctY }) => {
          const unlocked = unlockedSet.has(city.id);
          const stat = cityQuestionStats[city.id] ?? { total: 0, completed: 0 };
          return (
            <button
              key={city.id}
              type="button"
              data-city-id={city.id}
              onClick={() => onSelectCity(city)}
              style={{ left: `${pctX}%`, top: `${pctY}%` }}
              className={`hw-city-pin ${unlocked ? 'is-unlocked' : 'is-locked'}`}
              aria-label={`${city.name}（${unlocked ? '已点亮勋章' : '点击闯关点亮'}，地标：${city.landmark}）`}
            >
              <span className="hw-city-pin-core">
                <span className="hw-city-pin-emoji" aria-hidden="true">
                  {city.emoji}
                </span>
                {unlocked && (
                  <span className="hw-city-pin-badge" aria-hidden="true">
                    ★
                  </span>
                )}
              </span>
              <span className="hw-city-pin-label">
                {city.name}
                {stat.completed > 0 && !unlocked ? `·${stat.completed}` : ''}
              </span>
            </button>
          );
        })}
      </div>

      {/* Waterway Legend & Quick 13-City Selector Matrix */}
      <div className="hw-map-legend">
        <span className="hw-legend-item">
          <i className="hw-legend-dot is-gold" /> 已点亮勋章
        </span>
        <span className="hw-legend-item">
          <i className="hw-legend-dot is-cyan" /> 待守护城市
        </span>
        <span className="hw-legend-item">
          <i className="hw-legend-line is-yangtze" /> 长江
        </span>
        <span className="hw-legend-item">
          <i className="hw-legend-line is-canal" /> 大运河
        </span>
      </div>

      {/* 13-City Quick Jump Chips (Zero Horizontal Overflow Grid) */}
      <div className="hw-city-chip-grid" aria-label="十三城快速出征列表">
        {activeCities.map((city) => {
          const unlocked = unlockedSet.has(city.id);
          return (
            <button
              key={`chip-${city.id}`}
              type="button"
              onClick={() => onSelectCity(city)}
              className={`hw-city-chip ${unlocked ? 'is-unlocked' : ''}`}
            >
              <span className="hw-city-chip-emoji">{city.emoji}</span>
              <span className="hw-city-chip-name">{city.name}</span>
              <span className="hw-city-chip-state">{unlocked ? '★' : '⚔'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
