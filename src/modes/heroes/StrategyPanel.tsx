import React, { useMemo, useState } from 'react';
import { StrategyDiagram } from '../../types';

export interface StrategyPanelProps {
  diagram?: StrategyDiagram;
  onPlayTap?: () => void;
}

const DEFAULT_COLORS = ['#38BDF8', '#10B981', '#F59E0B', '#A78BFA', '#FB7185'];

const KIND_META: Record<
  StrategyDiagram['kind'],
  { badge: string; title: string; expandText: string; tip: string }
> = {
  segment: {
    badge: '苏教策略 · 动态比例线段图',
    title: '数形结合线段推演盘',
    expandText: '点击展开条件拆解',
    tip: '破阵要诀：先锁定最短/基准的“1份量”，再观察其他线段是它的几倍、多几还是少几，对准总和或差量一举破阵！',
  },
  table: {
    badge: '苏教策略 · 列表整理条件',
    title: '对应条件战术整理表',
    expandText: '点击展开条件拆解',
    tip: '破阵要诀：把同一对象的已知条件对齐在同一行，纵向对比“变化量”与“总差额”，先求单一量再求目标量！',
  },
  reverse: {
    badge: '苏教策略 · 逆向倒推流程图',
    title: '时空回溯倒推还原盘',
    expandText: '点击开启逆向倒推拆解',
    tip: '破阵要诀：从最后一个已知结果出发，按箭头反方向“加变减、减变加、乘变除、除变乘”逐步还原初始状态！',
  },
};

export const StrategyPanel: React.FC<StrategyPanelProps> = ({ diagram, onPlayTap }) => {
  const [expanded, setExpanded] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const safeDiagram: StrategyDiagram = useMemo(() => {
    if (diagram && Array.isArray(diagram.lines) && diagram.lines.length > 0) {
      return diagram;
    }
    return {
      kind: 'segment',
      lines: [
        { label: '基准条件', valueText: '1 份基准量', ratio: 1, color: '#38BDF8' },
        { label: '关联条件', valueText: '对比目标量', ratio: 2, color: '#F59E0B' },
      ],
    };
  }, [diagram]);

  const meta = KIND_META[safeDiagram.kind] ?? KIND_META.segment;

  const normalizedLines = useMemo(() => {
    const rawRatios = safeDiagram.lines.map((l) => Math.max(0.08, Number(l.ratio) || 1));
    const maxR = Math.max(...rawRatios, 1);
    const minR = Math.min(...rawRatios, 1);
    return safeDiagram.lines.map((line, idx) => {
      const r = rawRatios[idx];
      const widthPct = Math.min(100, Math.max(18, Math.round((r / maxR) * 100)));
      const relativeMultiple = minR > 0 ? Number((r / minR).toFixed(2)) : 1;
      const tickCount =
        Number.isInteger(relativeMultiple) && relativeMultiple >= 2 && relativeMultiple <= 8
          ? relativeMultiple
          : 0;
      return {
        ...line,
        color: line.color || DEFAULT_COLORS[idx % DEFAULT_COLORS.length],
        widthPct,
        relativeMultiple,
        tickCount,
      };
    });
  }, [safeDiagram]);

  const handleToggleExpand = () => {
    onPlayTap?.();
    setExpanded((prev) => !prev);
  };

  const handleSelectLine = (idx: number) => {
    onPlayTap?.();
    setActiveIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="hw-strategy-panel" data-strategy-kind={safeDiagram.kind}>
      <div className="hw-strategy-head">
        <div className="hw-strategy-titles">
          <span className="hw-strategy-kicker">📐 {meta.badge}</span>
          <span className="hw-strategy-sub">{meta.title}</span>
        </div>
        <button
          type="button"
          onClick={handleToggleExpand}
          className={`hw-strategy-toggle ${expanded ? 'is-open' : ''}`}
          aria-expanded={expanded}
        >
          {expanded ? '收起条件拆解 ▲' : `🔍 ${meta.expandText}`}
        </button>
      </div>

      {/* 1. Segment Diagram (动态比例线段图) */}
      {safeDiagram.kind === 'segment' && (
        <div className="hw-seg-list">
          {normalizedLines.map((item, idx) => {
            const isSelected = activeIndex === idx;
            return (
              <button
                key={`seg-${idx}`}
                type="button"
                onClick={() => handleSelectLine(idx)}
                className={`hw-seg-row ${isSelected ? 'is-active' : ''}`}
              >
                <div className="hw-seg-meta">
                  <span className="hw-seg-label">
                    <i className="hw-seg-dot" style={{ backgroundColor: item.color }} />
                    {item.label}
                  </span>
                  <span className="hw-seg-val">{item.valueText}</span>
                </div>
                <div className="hw-seg-track">
                  <div
                    className="hw-seg-bar"
                    style={{
                      width: `${item.widthPct}%`,
                      background: `linear-gradient(90deg, ${item.color}CC, ${item.color})`,
                      boxShadow: `0 0 10px ${item.color}55`,
                    }}
                  >
                    {/* End cap bracket ticks like Sujiao textbook line diagrams */}
                    <span className="hw-seg-cap is-left" />
                    <span className="hw-seg-cap is-right" />
                    {item.tickCount >= 2 &&
                      Array.from({ length: item.tickCount - 1 }).map((_, tIdx) => (
                        <span
                          key={tIdx}
                          className="hw-seg-tick"
                          style={{ left: `${((tIdx + 1) / item.tickCount) * 100}%` }}
                        />
                      ))}
                  </div>
                </div>
                {expanded && (
                  <div className="hw-seg-ratio-tag">
                    量级刻度：{item.relativeMultiple} 倍基准份
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* 2. Condition Table (条件整理表) */}
      {safeDiagram.kind === 'table' && (
        <div className="hw-table-wrap">
          <div className="hw-table-header">
            <span>对象 / 条件</span>
            <span>已知数量关系</span>
            <span>量级图示</span>
          </div>
          {normalizedLines.map((item, idx) => (
            <button
              key={`tbl-${idx}`}
              type="button"
              onClick={() => handleSelectLine(idx)}
              className={`hw-table-row ${activeIndex === idx ? 'is-active' : ''}`}
            >
              <span className="hw-table-cell-label">
                <i className="hw-seg-dot" style={{ backgroundColor: item.color }} />
                {item.label}
              </span>
              <span className="hw-table-cell-val">{item.valueText}</span>
              <span className="hw-table-cell-meter">
                <span
                  className="hw-table-meter-fill"
                  style={{ width: `${item.widthPct}%`, backgroundColor: item.color }}
                />
              </span>
            </button>
          ))}
        </div>
      )}

      {/* 3. Reverse Flowchart (倒推流程图) */}
      {safeDiagram.kind === 'reverse' && (
        <div className="hw-rev-wrap">
          <div className="hw-rev-flow">
            {normalizedLines.map((item, idx) => (
              <React.Fragment key={`rev-${idx}`}>
                <button
                  type="button"
                  onClick={() => handleSelectLine(idx)}
                  className={`hw-rev-node ${activeIndex === idx ? 'is-active' : ''}`}
                  style={{ borderColor: item.color }}
                >
                  <span className="hw-rev-step-tag" style={{ color: item.color }}>
                    节点 {idx + 1} · {item.label}
                  </span>
                  <span className="hw-rev-step-val">{item.valueText}</span>
                </button>
                {idx < normalizedLines.length - 1 && (
                  <div className="hw-rev-arrow" aria-hidden="true">
                    <span className="hw-rev-fwd">⬇ 正向变化</span>
                    {expanded && <span className="hw-rev-bwd">⬆ 逆向还原</span>}
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Expandable Condition Breakdown Insight Drawer */}
      {expanded && (
        <div className="hw-strategy-breakdown">
          <div className="hw-breakdown-title">⚡ 少年团条件拆解透视</div>
          <p className="hw-breakdown-tip">{meta.tip}</p>
          {safeDiagram.kind === 'reverse' && normalizedLines.length >= 2 && (
            <div className="hw-breakdown-chain">
              <span>逆推顺序：</span>
              {[...normalizedLines]
                .reverse()
                .map((l) => `【${l.label}: ${l.valueText}】`)
                .join(' ➔ ')}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
