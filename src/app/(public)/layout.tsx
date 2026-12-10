import { PublicFrame } from '@/components/public-frame';
import { getPublicContact } from '@/server/config';

/** Every public page gets the shared frame with the order button (Story 1.2). */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const { phone } = getPublicContact();
  return <PublicFrame phone={phone}>{children}</PublicFrame>;
}
