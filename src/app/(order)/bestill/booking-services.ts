import type { BookingService } from '@/components/booking-form';
import type { Service } from '@/content';
import { formatPriceNok } from '@/server/messages';

/**
 * The four services as the booking form shows them: slug, name and the price formatted
 * on the server («2 000»). Card and summary both use this price, so a changed price in
 * content.json shows in both after a rebuild.
 */
export function toBookingServices(services: ReadonlyArray<Service>): BookingService[] {
  return services.map(({ slug, name, priceNok }) => ({
    slug,
    name,
    price: formatPriceNok(priceNok),
  }));
}
