import { useEffect, useState } from 'react';

export interface DeviceCapabilities {
  isMobile: boolean;
  prefersReducedMotion: boolean;
  allow3D: boolean;
}

export function useDeviceCapabilities(): DeviceCapabilities {
  const [caps, setCaps] = useState<DeviceCapabilities>({
    isMobile: false,
    prefersReducedMotion: false,
    allow3D: true,
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const update = () => {
      const isMobile = mobileQuery.matches;
      const prefersReducedMotion = motionQuery.matches;

      let hasWebGL = false;
      try {
        const canvas = document.createElement('canvas');
        hasWebGL = !!(
          window.WebGLRenderingContext &&
          (canvas.getContext('webgl2') || canvas.getContext('webgl'))
        );
      } catch {
        hasWebGL = false;
      }

      setCaps({
        isMobile,
        prefersReducedMotion,
        // Enable optimized 3D on mobile AND desktop when WebGL is available
        allow3D: hasWebGL && !prefersReducedMotion,
      });
    };

    update();
    mobileQuery.addEventListener('change', update);
    motionQuery.addEventListener('change', update);
    return () => {
      mobileQuery.removeEventListener('change', update);
      motionQuery.removeEventListener('change', update);
    };
  }, []);

  return caps;
}
