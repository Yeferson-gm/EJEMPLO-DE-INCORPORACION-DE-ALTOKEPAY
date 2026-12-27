import { requestAltokePay } from '#services/altokePayClient';

type PaymentLinkCreationInput = { readonly externalId: string } & Record<string, unknown>;

export const createPaymentLink = <T>(input: PaymentLinkCreationInput): Promise<T> =>
  requestAltokePay<T>('/api/v2/client/payment-links', {
    method: 'POST',
    headers: { 'Idempotency-Key': input.externalId },
    body: JSON.stringify(input),
  });
export const findPaymentLinkByExternalId = <T>(externalId: string): Promise<T> =>
  requestAltokePay<T>(`/api/v2/client/payment-links/${encodeURIComponent(externalId)}`);
export const cancelPaymentLink = <T>(externalId: string): Promise<T> =>
  requestAltokePay<T>(`/api/v2/client/payment-links/${encodeURIComponent(externalId)}/cancel`, { method: 'POST' });
