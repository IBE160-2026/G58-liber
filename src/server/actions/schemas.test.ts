import { randomUUID } from 'node:crypto';
import { describe, expect, it } from 'vitest';
import { fieldErrors as messages } from '@/server/messages';
import { contactMessageSchema, createBookingSchema, todayInOslo, toFieldErrors } from './schemas';

// 10 December 2026 at 23:30 UTC is already 11 December in Oslo.
const fixedNow = new Date('2026-12-10T23:30:00Z');
const bookingSchema = createBookingSchema(() => fixedNow);

const validBooking = {
  service: 'boligfoto',
  address: 'Testveien 1, 0150 Oslo',
  desiredDate: '2026-12-11',
  name: 'Kari Testesen',
  email: 'kari@example.test',
  phone: '400 00 001',
  website: '',
  startedAt: '1800000000000',
  submissionId: randomUUID(),
};

function errorsFor(input: Record<string, unknown>) {
  const result = bookingSchema.safeParse(input);
  return result.success ? {} : toFieldErrors(result.error);
}

describe('todayInOslo', () => {
  it('uses the date in Europe/Oslo, not UTC', () => {
    expect(todayInOslo(fixedNow)).toBe('2026-12-11');
  });
});

describe('bookingSchema', () => {
  it('accepts valid values and trims text', () => {
    const result = bookingSchema.safeParse({ ...validBooking, name: '  Kari Testesen  ' });
    expect(result.success).toBe(true);
    expect(result.data?.name).toBe('Kari Testesen');
  });

  it('accepts all four services', () => {
    for (const service of ['boligfoto', 'video', 'tomt-naeringsbygg', 'annet-dronefoto']) {
      expect(bookingSchema.safeParse({ ...validBooking, service }).success).toBe(true);
    }
  });

  it('accepts phone numbers with country code', () => {
    expect(bookingSchema.safeParse({ ...validBooking, phone: '+47 400 00 001' }).success).toBe(
      true,
    );
  });

  it('accepts a booking without submissionId (no JavaScript)', () => {
    const { submissionId: _omit, ...rest } = validBooking;
    void _omit;
    expect(bookingSchema.safeParse(rest).success).toBe(true);
  });

  it('gives Norwegian messages for every invalid field', () => {
    expect(
      errorsFor({
        service: 'droner',
        address: '   ',
        desiredDate: '2026-12-10',
        name: '',
        email: 'kari@',
        phone: '123',
      }),
    ).toEqual({
      service: messages.service,
      address: messages.address,
      desiredDate: messages.desiredDate,
      name: messages.name,
      email: messages.email,
      phone: messages.phone,
    });
  });

  it('gives Norwegian messages when fields are missing', () => {
    expect(errorsFor({})).toMatchObject({
      service: messages.service,
      address: messages.address,
      desiredDate: messages.desiredDate,
      name: messages.name,
      email: messages.email,
      phone: messages.phone,
    });
  });

  it('rejects a date in the past and a date that does not exist', () => {
    expect(errorsFor({ ...validBooking, desiredDate: '2026-12-10' })).toEqual({
      desiredDate: messages.desiredDate,
    });
    expect(errorsFor({ ...validBooking, desiredDate: '2027-02-30' })).toEqual({
      desiredDate: messages.desiredDate,
    });
    expect(errorsFor({ ...validBooking, desiredDate: '11.12.2026' })).toEqual({
      desiredDate: messages.desiredDate,
    });
  });

  it('rejects phone numbers with letters or too many digits', () => {
    expect(errorsFor({ ...validBooking, phone: '400 OO OO1' })).toEqual({ phone: messages.phone });
    expect(errorsFor({ ...validBooking, phone: '1234567890123456' })).toEqual({
      phone: messages.phone,
    });
  });

  it('rejects a submissionId that is not a UUID', () => {
    expect(errorsFor({ ...validBooking, submissionId: 'abc' })).toHaveProperty('submissionId');
  });

  it('treats an empty submissionId (empty hidden field) as missing', () => {
    const result = bookingSchema.safeParse({ ...validBooking, submissionId: '' });
    expect(result.success).toBe(true);
    expect(result.data?.submissionId).toBeUndefined();
  });

  it('accepts address and name at the max length and rejects one more', () => {
    expect(errorsFor({ ...validBooking, address: 'a'.repeat(200), name: 'n'.repeat(100) })).toEqual(
      {},
    );
    expect(errorsFor({ ...validBooking, address: 'a'.repeat(201) })).toEqual({
      address: messages.address,
    });
    expect(errorsFor({ ...validBooking, name: 'n'.repeat(101) })).toEqual({ name: messages.name });
  });

  it('accepts an e-mail of 254 characters and rejects 255', () => {
    // a@ + four labels + .test: 2 + 4 * labelLength + 3 + 5 characters.
    const emailOfLength = (labelLength: number) =>
      `a@${Array.from({ length: 4 }, () => 'b'.repeat(labelLength)).join('.')}.test`;
    const email254 = emailOfLength(61);
    const email255 = `a${email254}`;
    expect(email254).toHaveLength(254);
    expect(email255).toHaveLength(255);
    expect(errorsFor({ ...validBooking, email: email254 })).toEqual({});
    expect(errorsFor({ ...validBooking, email: email255 })).toEqual({ email: messages.email });
  });
});

describe('contactMessageSchema', () => {
  const validMessage = {
    name: 'Ola Testesen',
    email: 'ola@example.test',
    message: 'Tar du oppdrag i Asker?',
    submissionId: randomUUID(),
  };

  it('accepts valid values', () => {
    expect(contactMessageSchema.safeParse(validMessage).success).toBe(true);
  });

  it('gives Norwegian messages for invalid values', () => {
    const result = contactMessageSchema.safeParse({ name: '', email: 'ola', message: ' ' });
    expect(result.success).toBe(false);
    expect(toFieldErrors(result.error!)).toEqual({
      name: messages.name,
      email: messages.email,
      message: messages.message,
    });
  });

  it('accepts a message of 2000 characters and rejects 2001', () => {
    expect(
      contactMessageSchema.safeParse({ ...validMessage, message: 'm'.repeat(2000) }).success,
    ).toBe(true);
    const result = contactMessageSchema.safeParse({ ...validMessage, message: 'm'.repeat(2001) });
    expect(toFieldErrors(result.error!)).toEqual({ message: messages.message });
  });
});
