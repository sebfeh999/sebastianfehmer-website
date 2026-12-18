import Image, { type StaticImageData } from 'next/image';
import wasser from '@/public/images/wassertropfen-hero.jpg';

/** Ruhendes Hintergrundbild: bleibt stehen, während der Inhalt darüber scrollt. */
export default function StillBackground({
  priority = false,
  image = wasser,
  position,
  mobilePosition,
}: {
  priority?: boolean;
  image?: StaticImageData;
  /** Bildausschnitt auf breiten Bildschirmen */
  position?: string;
  /** Bildausschnitt auf Handy/Tablet hochkant (schmales Fenster, daher eigene Werte) */
  mobilePosition?: string;
}) {
  const vars = {
    ...(position ? { '--pos': position } : {}),
    ...(mobilePosition ? { '--pos-m': mobilePosition } : {}),
  } as React.CSSProperties;
  return (
    <div className="still-bg" aria-hidden="true">
      <div className="still-bg-img" style={vars}>
        <Image src={image} alt="" fill sizes="100vw" priority={priority} placeholder="blur" />
      </div>
    </div>
  );
}
