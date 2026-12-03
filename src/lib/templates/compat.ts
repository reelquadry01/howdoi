// Backwards-compatible API for the original failed-transfer letter callers/tests.
import { FAILED_TRANSFER } from "./definitions";
import { renderLetter } from "./engine";
export interface LetterFields { fullName: string; bankName: string; amount: string; date: string; reference: string; priorComplaintRef: string; resolution: string; contact: string; }
export const EMPTY_LETTER: LetterFields = { fullName: "", bankName: "", amount: "", date: "", reference: "", priorComplaintRef: "", resolution: "investigate the transfer and advise on resolution or reversal where applicable", contact: "" };
export function generateFailedTransferLetter(f: LetterFields): string {
  const resolution = /complete/i.test(f.resolution) ? "complete" : /explain|investigate/i.test(f.resolution) ? "explain" : "reverse";
  return renderLetter(FAILED_TRANSFER, {
    fullName: f.fullName, institution: f.bankName, amount: f.amount, date: f.date, reference: f.reference,
    priorRef: f.priorComplaintRef, situation: "not-received", resolution, contact: f.contact,
  }).body;
}
