import type { Metadata } from 'next';
import Link from 'next/link';
import { PublicFrame } from '@/components/public-frame';
import { ROUTES } from '@/components/routes';
import { content } from '@/content';
import { getPublicContact } from '@/server/config';
import styles from './not-found.module.css';

export const metadata: Metadata = {
  title: content.notFound.title,
};

/** 404 (UX-DR31): the same frame as the other pages, a short message and two links. */
export default function NotFound() {
  const { notFound } = content;
  const { phone } = getPublicContact();

  return (
    <PublicFrame phone={phone}>
      <section className={`wrap ${styles.notFound}`}>
        <h1>{notFound.title}</h1>
        <p className="lead">{notFound.text}</p>
        <ul className={styles.links}>
          <li>
            <Link href={ROUTES.home} className="text-link">
              {notFound.homeLink}
            </Link>
          </li>
          <li>
            <Link href={ROUTES.order} className="text-link">
              {notFound.orderLink}
            </Link>
          </li>
        </ul>
      </section>
    </PublicFrame>
  );
}
