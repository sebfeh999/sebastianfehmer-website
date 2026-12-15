import Image, { type StaticImageData } from 'next/image';
import wasser from '@/public/images/wassertropfen-hero.jpg';

/** Ruhendes Hintergrundbild: bleibt stehen, während der Inhalt darüber scrollt. */
export default function StillBackground({
  priority = false,
  image = wasser,
  position,
}: {
  priority?: boolean;
  image?: StaticImageData;
  position?: string;
}) {
  return (
    <div className="still-bg" aria-hidden="true">
      <div className="still-bg-img">
        <Image src={image} alt="" fill sizes="100vw" priority={priority} placeholder="blur" style={position ? { objectPosition: position } : undefined} />
      </div>
    </div>
  );
}
