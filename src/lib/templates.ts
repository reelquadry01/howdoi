// Letter templates run LOCALLY in the browser only. Contents are never sent to a server.
export interface LetterFields { fullName: string; bankName: string; amount: string; date: string; reference: string; priorComplaintRef: string; resolution: string; contact: string; }
export const EMPTY_LETTER: LetterFields = { fullName: "", bankName: "", amount: "", date: "", reference: "", priorComplaintRef: "", resolution: "investigate the transfer and advise on resolution or reversal where applicable", contact: "" };
const ph = (v: string, label: string) => (v.trim() ? v.trim() : `[${label}]`);
export function generateFailedTransferLetter(f: LetterFields): string {
  return [
    `To: Customer Service Team, ${ph(f.bankName, "your bank name")}`,
    `Date: ${new Date().toLocaleDateString("en-GB", { timeZone: "Africa/Lagos" })}`,
    ``,
    `Dear Customer Service Team,`,
    ``,
    `I wish to report a transfer of ${ph(f.amount, "amount")} on ${ph(f.date, "date of transfer")} that was debited from my account but was not received by the beneficiary. The transaction reference is ${ph(f.reference, "transaction reference")}.`,
    f.priorComplaintRef.trim() ? `My earlier complaint reference is ${f.priorComplaintRef.trim()}.` : ``,
    `Please investigate, provide a complaint tracking reference, and ${ph(f.resolution, "requested resolution")}. I can provide the relevant transaction evidence through your authorised channel.`,
    ``,
    `Thank you.`,
    ``,
    `${ph(f.fullName, "your full name")}`,
    f.contact.trim() ? f.contact.trim() : `[your phone or email, only if you choose to include it]`,
    ``,
    `Reminder before sending: check you have NOT included your PIN, password, OTP or full card number anywhere in this letter.`,
  ].filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
}
export const FORBIDDEN_FIELD_NAMES = ["pin", "otp", "password", "cardnumber", "accountnumber", "bvn", "nin"];
export function assertNoForbiddenFields(keys: string[]): void {
  for (const k of keys) if (FORBIDDEN_FIELD_NAMES.includes(k.toLowerCase().replace(/[^a-z]/g, ""))) throw new Error(`Forbidden field: ${k}`);
}
