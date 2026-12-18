import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';
import StillBackground from '@/components/StillBackground';

type Props = {
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
  copy?: string;
  image?: StaticImageData;
  imageAlt?: string;
  imagePortrait?: boolean;
  primary?: { href: string; label: string };
  secondary?: { href: string; label: string };
  aside?: React.ReactNode;
  /** Bild ruht vollflächig im Hintergrund, Text läuft darüber */
  still?: boolean;
  stillPosition?: string;
  stillPositionMobile?: string;
  /** Eigenes Hintergrundbild; dann steht `image` als gerahmtes Foto rechts */
  stillImage?: StaticImageData;
};

export default function PageHero({ eyebrow, title, lead, copy, image, imageAlt, imagePortrait, primary, secondary, aside, still, stillPosition, stillPositionMobile, stillImage }: Props) {
  if (still && image) {
    return (
      <section className={`hero hero-still page-still${stillImage ? ' has-photo' : ''}`}>
        <StillBackground image={stillImage ?? image} priority position={stillPosition} mobilePosition={stillPositionMobile} />
        <div className="shell hero-grid">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h1>{title}</h1>
            {lead && <p className="lead">{lead}</p>}
            {copy && <p className="copy">{copy}</p>}
            {(primary || secondary) && (
              <div className="button-row">
                {primary && (
                  <Link className="button button-primary" href={primary.href}>
                    {primary.label}
                  </Link>
                )}
                {secondary && (
                  <Link className="button button-ghost" href={secondary.href}>
                    {secondary.label}
                  </Link>
                )}
              </div>
            )}
          </div>
          {stillImage && (
            <div className="hero-image is-portrait">
              <Image src={image} alt={imageAlt ?? ''} sizes="(max-width: 860px) 92vw, 460px" priority placeholder="blur" />
            </div>
          )}
        </div>
        {imageAlt && !stillImage && <span className="sr-only">{imageAlt}</span>}
      </section>
    );
  }
  return (
    <section className="page-hero">
      <div className="shell page-hero-grid">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h1>{title}</h1>
          {lead && <p className="lead">{lead}</p>}
          {copy && <p className="copy">{copy}</p>}
          {(primary || secondary) && (
            <div className="button-row">
              {primary && (
                <Link className="button button-primary" href={primary.href}>
                  {primary.label}
                </Link>
              )}
              {secondary && (
                <Link className="button button-secondary" href={secondary.href}>
                  {secondary.label}
                </Link>
              )}
            </div>
          )}
        </div>
        {image ? (
          <div className={`hero-image${imagePortrait ? ' is-portrait' : ''}`}>
            <Image src={image} alt={imageAlt ?? ''} sizes="(max-width: 860px) 92vw, 540px" priority placeholder="blur" />
          </div>
        ) : (
          aside
        )}
      </div>
    </section>
  );
}
