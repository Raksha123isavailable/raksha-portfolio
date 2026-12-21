import React, { useState } from 'react';

/**
 * Reusable 3D perspective tilt + specular glare wrapper for cards and certificates.
 */
export function Tilt3DCard({
  children,
  className = '',
  maxTilt = 8,
  scale = 1.02,
  as: Component = 'div',
  ...rest
}) {
  const [state, setState] = useState({
    rx: 0,
    ry: 0,
    gx: 50,
    gy: 50,
    active: false,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setState({
      rx: Number(((0.5 - py) * (maxTilt * 2)).toFixed(2)),
      ry: Number(((px - 0.5) * (maxTilt * 2)).toFixed(2)),
      gx: Number((px * 100).toFixed(1)),
      gy: Number((py * 100).toFixed(1)),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <Component
      className={`tilt-3d-card ${state.active ? 'is-tilting' : ''} ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: state.active
          ? `perspective(950px) rotateX(${state.rx}deg) rotateY(${state.ry}deg) scale3d(${scale}, ${scale}, ${scale})`
          : 'perspective(950px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      }}
      {...rest}
    >
      <div
        className="tilt-3d-glare"
        aria-hidden="true"
        style={{
          opacity: state.active ? 1 : 0,
          background: `radial-gradient(circle at ${state.gx}% ${state.gy}%, rgba(255, 255, 255, 0.22), transparent 62%)`,
        }}
      />
      {children}
    </Component>
  );
}
