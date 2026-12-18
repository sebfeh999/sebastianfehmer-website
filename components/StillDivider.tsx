import type { StaticImageData } from 'next/image';
import StillBackground from '@/components/StillBackground';

/** Schmales Bildfenster zwischen Abschnitten: das ruhende Bild scheint kurz durch, ohne Text darüber. */
export default function StillDivider({ image, position, mobilePosition }: { image?: StaticImageData; position?: string; mobilePosition?: string }) {
  return (
    <div className="still-divider" aria-hidden="true">
      <StillBackground image={image} position={position} mobilePosition={mobilePosition} />
    </div>
  );
}
