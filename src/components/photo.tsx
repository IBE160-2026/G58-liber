import Image from 'next/image';
import type { ContentImage } from '@/content';
import styles from './photo.module.css';

/**
 * One picture from content.json in a 4:3 frame with a surface behind it, so nothing
 * jumps while it loads. If it fails, the frame and the alt text stay (UX-DR33).
 */
export function Photo({
  image,
  sizes,
  eager = false,
  className,
}: {
  image: ContentImage;
  /** How wide the picture is shown, so the browser downloads a fitting size. */
  sizes: string;
  /** For the picture at the top of a page: load it first (NFR-1). */
  eager?: boolean;
  /** For a frame with another shape than 4:3. */
  className?: string;
}) {
  return (
    <div className={className ? `${styles.frame} ${className}` : styles.frame}>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
      />
    </div>
  );
}
