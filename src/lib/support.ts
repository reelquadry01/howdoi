/**
 * Support / tip-jar config — SINGLE RECORD for HowDoI's voluntary support
 * ("buy me a coffee") payment details.
 *
 * OWNER TO FILL: the owner supplies the real details (bank name, account
 * number, account name and/or an external tip link). Until then both fields
 * stay null and the /support page renders the support message with NO
 * payment route — never a fabricated, sample or borrowed account number.
 *
 * When details are added, treat them like official contact data:
 * - They render on /support ONLY, as copyable text.
 * - The page tells visitors to confirm the account name their bank shows
 *   matches `accountName` before sending.
 * - `publishedNote` records, Sule-style, where the owner published or
 *   confirmed these details (e.g. "Owner-supplied 2026-12-04, confirmed on
 *   the owner's verified channel") so the provenance is auditable.
 */

export interface SupportBankTransfer {
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface SupportTipLink {
  /** Full https URL of the owner's payment/tip link. */
  url: string;
  /** Short label for the button, e.g. "Tip with a payment link". */
  label: string;
}

export interface SupportConfig {
  /** OWNER TO FILL — null until the owner supplies real bank details. */
  bankTransfer: SupportBankTransfer | null;
  /** OWNER TO FILL — null until the owner supplies a real tip link. */
  tipLink: SupportTipLink | null;
  /** OWNER TO FILL — provenance note for the details above (see header). */
  publishedNote: string | null;
}

export const SUPPORT_CONFIG: SupportConfig = {
  bankTransfer: null,
  tipLink: null,
  publishedNote: null,
};

/** True when at least one real payment route has been supplied. */
export const supportPaymentsReady = (config: SupportConfig = SUPPORT_CONFIG): boolean =>
  config.bankTransfer !== null || config.tipLink !== null;

/** Exact domain of a tip link, for the same domain-display honesty as official links. Returns null for an unparseable URL. */
export function supportLinkDomain(url: string): string | null {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return null;
  }
}
