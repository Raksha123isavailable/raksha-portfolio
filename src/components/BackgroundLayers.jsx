import React from 'react';

/**
 * Static, non-animated attractive atmospheric background so text and details
 * across every page remain crisp, calm, and effortless to read.
 */
export function BackgroundLayers() {
  return (
    <div aria-hidden="true">
      <div className="bg-static-atmosphere" />
      <div className="bg-static-grid" />
    </div>
  );
}
