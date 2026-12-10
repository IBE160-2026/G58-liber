import { PublicFrame } from '@/components/public-frame';
import { getPublicContact } from '@/server/config';

/**
 * /bestill gets the public frame without «Bestill tjeneste» and without «Hopp til
 * bestilling» (Story 1.3), so «Send bestilling» is the only filled button on the page.
 * <html> and <body> come from the root layout.
 */
export default function OrderLayout({ children }: { children: React.ReactNode }) {
  const { phone } = getPublicContact();
  return (
    <PublicFrame phone={phone} showOrderButton={false}>
      {children}
    </PublicFrame>
  );
}
