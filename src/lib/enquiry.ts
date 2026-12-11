/**
 * THE ONLY integration point for buyer enquiries.
 * Phase 1: sends the form to Web3Forms (free), which emails the enquiry.
 * Later: replace the body of submitEnquiry() to send enquiries to the TRIMON Business App
 * through a separate, safe route. No other file needs to change.
 *
 * Setup: create .env with PUBLIC_WEB3FORMS_KEY=your_access_key (see .env.example).
 */
export type EnquiryResult = { ok: true } | { ok: false; reason: 'not-configured' | 'failed' };

const ENDPOINT = 'https://api.web3forms.com/submit';
const KEY = import.meta.env.PUBLIC_WEB3FORMS_KEY as string | undefined;

export async function submitEnquiry(data: Record<string, string>): Promise<EnquiryResult> {
  if (!KEY) return { ok: false, reason: 'not-configured' };
  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ access_key: KEY, subject: 'TRIMON APPAREL buyer enquiry', from_name: 'TRIMON APPAREL Website', ...data }),
    });
    const json = await res.json().catch(() => ({}));
    return res.ok && json.success !== false ? { ok: true } : { ok: false, reason: 'failed' };
  } catch {
    return { ok: false, reason: 'failed' };
  }
}
