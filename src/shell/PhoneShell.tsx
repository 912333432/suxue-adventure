import React from 'react';
import { GradeId, isVehicleGrade } from '../types';

export type AgeBandId = 'k1-k3' | 'g1-g2' | 'g3-g4' | 'g5-g6';

export function getAgeBand(grade: GradeId): AgeBandId {
  if (grade === 'k1' || grade === 'k3') return 'k1-k3';
  if (grade === 'g1' || grade === 'g2') return 'g1-g2';
  if (grade === 'g3' || grade === 'g4') return 'g3-g4';
  return 'g5-g6';
}

interface PhoneShellProps {
  grade: GradeId;
  toastMessage?: string | null;
  header: React.ReactNode;
  banner?: React.ReactNode;
  children: React.ReactNode;
  overlays?: React.ReactNode;
}

export const PhoneShell: React.FC<PhoneShellProps> = ({
  grade,
  toastMessage,
  header,
  banner,
  children,
  overlays,
}) => {
  const vehicleTheme = isVehicleGrade(grade);
  const ageBand = getAgeBand(grade);

  return (
    <div
      data-age-band={ageBand}
      className={`phone-stage-backdrop age-band-${ageBand} ${
        vehicleTheme ? 'stage-vehicle' : 'stage-hero'
      }`}
    >
      <div className="phone-frame-bezel">
        <div
          id="phone-viewport"
          data-age-band={ageBand}
          className={`phone-viewport age-band-${ageBand} ${
            vehicleTheme ? 'viewport-vehicle' : 'viewport-hero'
          }`}
        >
          {header}

          {toastMessage && (
            <div className="shell-reward-toast" role="status" aria-live="polite">
              {toastMessage}
            </div>
          )}

          <main id="world-scroll-container" className="phone-world-scroll">
            {banner}
            <div className="phone-world-content">{children}</div>
          </main>

          {overlays}
        </div>
      </div>
    </div>
  );
};
