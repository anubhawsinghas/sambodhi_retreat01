import { GalleryWithLightbox } from '@/components/shared/GalleryWithLightbox';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { buildMetadata } from '@/lib/seo';
import styles from '../dhanbad.module.css';

export const metadata = buildMetadata({
  title: 'Gallery — Sambodhi Retreat Dhanbad',
  description:
    'Photographs of Sambodhi Retreat Dhanbad — cottages, Bit & Bits Café, banquet halls, swimming pool, and landscaped grounds.',
  canonicalPath: '/dhanbad/gallery',
  ogImage: '/images/dhanbad/destination.webp',
});

export default function DhanbadGalleryPage() {
  return (
    <main>
      <section className={styles.section}>
        <div className={styles.container}>
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Dhanbad', path: '/dhanbad' },
              { name: 'Gallery', path: '/dhanbad/gallery' },
            ]}
          />

          <SectionHeading
            eyebrow="Dhanbad Gallery"
            title="Sambodhi Retreat Dhanbad"
            lead="Photographs across the Dhanbad estate — cottages, Bit &amp; Bits Café, convention halls, and sunlit lawns. Select an image to open the viewer."
            as="h1"
          />

          <div className={styles.galleryWrap}>
            <GalleryWithLightbox images={DHANBAD_PROPERTY.gallery} />
          </div>

          <div className={styles.actions}>
            <Button href="/dhanbad" variant="secondary">
              Back to Dhanbad
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
