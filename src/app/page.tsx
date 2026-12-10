import { content } from '@/content';

// Placeholder front page. Story 1.2 builds the real one.
export default function HomePage() {
  return (
    <main>
      <h1>{content.site.name}</h1>
      <p>{content.site.description}</p>
    </main>
  );
}
