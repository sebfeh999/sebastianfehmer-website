import Image, { type StaticImageData } from 'next/image';
import Link from 'next/link';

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
};

export default function PageHero({ eyebrow, title, lead, copy, image, imageAlt, imagePortrait, primary, secondary, aside }: Props) {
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
