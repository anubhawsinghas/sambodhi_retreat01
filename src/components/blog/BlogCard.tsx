import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import type { BlogPost } from '@/types/content';
import styles from './BlogCard.module.css';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.media}>
        <Image
          src={post.coverImage.src}
          alt={post.coverImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.image}
        />
      </div>

      <div className={styles.body}>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>

        <div className={styles.actions}>
          <Button href={`/blog/${post.slug}`} variant="ghost">
            <span>Read article</span>
            <ArrowRight size={15} aria-hidden="true" />
          </Button>
        </div>
      </div>
    </article>
  );
}
