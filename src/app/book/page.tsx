import { BookNowClient } from '@/components/book/BookNowClient';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Book Your Stay — Sambodhi Retreat (Bodhgaya & Dhanbad)',
  description:
    'Plan your stay or event at Sambodhi Retreat Bodhgaya and Dhanbad. View verified room categories, starting rates, banquet venues, and direct reservation contacts.',
  canonicalPath: '/book',
  ogImage: '/images/bodhgaya/hero-main.webp',
});

export default async function BookNowPage({
  searchParams,
}: {
  searchParams?: Promise<{ property?: string }>;
}) {
  const params = searchParams ? await searchParams : {};
  const initialProperty = params.property === 'dhanbad' ? 'dhanbad' : 'bodhgaya';

  return <BookNowClient initialProperty={initialProperty} />;
}
