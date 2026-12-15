import Image from 'next/image';
import wasser from '@/public/images/wassertropfen-hero.jpg';

/** Ruhendes Hintergrundbild: bleibt stehen, während der Inhalt darüber scrollt. */
export default function StillBackground({ priority = false }: { priority?: boolean }) {
  return (
    <div className="still-bg" aria-hidden="true">
      <div className="still-bg-img">
        <Image src={wasser} alt="" fill sizes="100vw" priority={priority} placeholder="blur" />
      </div>
    </div>
  );
}
