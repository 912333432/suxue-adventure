import React from 'react';
import { GradeId, isVehicleGrade } from '../types';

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

  return (
    <div
      className={`phone-stage-backdrop ${
        vehicleTheme ? 'stage-vehicle' : 'stage-hero'
      }`}
    >
      <div className="phone-frame-bezel">
        <div
          id="phone-viewport"
          className={`phone-viewport ${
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
