/**
 * GA4 event. Consent Mode decides what is stored. Never pass personal data
 * (e-mail, message text) in params.
 */
export function track(event: string, params: Record<string, string> = {}): void {
  if (typeof window !== 'undefined') window.gtag?.('event', event, params);
}
