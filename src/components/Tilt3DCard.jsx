import React from 'react';

/**
 * Clean architectural card wrapper — crisp elevation on hover without distracting glare.
 */
export function Tilt3DCard({
  children,
  className = '',
  as: Component = 'div',
  maxTilt: _maxTilt,
  scale: _scale,
  ...rest
}) {
  return (
    <Component className={`tilt-3d-card ${className}`} {...rest}>
      {children}
    </Component>
  );
}
