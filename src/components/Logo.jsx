import React from 'react';

const OneLogo = ({ className = '' }) => (
  <div className={className}>
    <svg viewBox="0 0 680 220" role="img" aria-label="ONE logo">
      <title>ONE</title>
      <g fill="currentColor">
        <path d="M60 40c-28 0-50 22-50 50v40c0 28 22 50 50 50h60c28 0 50-22 50-50V90c0-28-22-50-50-50H60zm55 60c0-20 16-36 36-36h9c20 0 36 16 36 36v20c0 20-16 36-36 36h-9c-20 0-36-16-36-36v-20z" />
        <path d="M260 40c-28 0-50 22-50 50v40c0 28 22 50 50 50h50c28 0 50-22 50-50V90c0-28-22-50-50-50h-50zm40 60c0-20 16-36 36-36h6c20 0 36 16 36 36v20c0 20-16 36-36 36h-6c-20 0-36-16-36-36v-20z" />
        <path d="M470 40c-28 0-50 22-50 50v40c0 28 22 50 50 50h90c28 0 50-22 50-50v-6h-44v6c0 8-6 14-14 14h-78c-8 0-14-6-14-14V90c0-8 6-14 14-14h78c8 0 14 6 14 14v6h44v-6c0-28-22-50-50-50h-90z" />
      </g>
    </svg>
  </div>
);

export { OneLogo };
