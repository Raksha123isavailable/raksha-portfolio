import React, { useRef, useState } from 'react';

/**
 * Magnetic CTA button / link that subtly pulls toward the visitor's cursor.
 */
export function MagneticButton({
  children,
  className = '',
  href,
  onClick,
  type = 'button',
  strength = 0.28,
  ...rest
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setOffset({ x: Number(dx.toFixed(1)), y: Number(dy.toFixed(1)) });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
    transition: offset.x === 0 && offset.y === 0
      ? 'transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)'
      : 'transform 0.12s ease-out',
  };

  if (href) {
    return (
      <a
        ref={ref}
        href={href}
        className={className}
        style={style}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={ref}
      type={type}
      className={className}
      style={style}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {children}
    </button>
  );
}
