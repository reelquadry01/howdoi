import type { FieldSchema, TemplateDef } from "./types";
import { TOOL_PICK_LISTS } from "../data";

const REVIEW = {
  reviewStatus: "draft" as const,
  reviewedBy: "Yewande — HowDoI fact-check reviewer (AI reviewer), 2026-12-03",
  reviewNote: "Variants checked 2026-12-03: no invented fees, deadlines, laws or promised outcomes; no template asks for PIN/OTP/BVN/NIN/account numbers. Status stays DRAFT until a named human reviewer signs off.",
};
const nameField: FieldSchema = { id: "fullName", label: "Your name (optional)", kind: "text", autoComplete: "name", showsBlankWhenEmpty: true };
const contactField: FieldSchema = { id: "contact", label: "Phone or email for the reply (optional, only if you want it in the letter)", kind: "text", autoComplete: "email", maxLength: 80 };
const priorFields: FieldSchema[] = [
  { id: "priorComplaintDate", label: "Date you first complained (optional)", kind: "date", hint: "Fill this only if you already complained and it was not resolved — it adds an escalation paragraph." },
  { id: "priorRef", label: "Earlier complaint reference (optional)", kind: "text", maxLength: 60 },
];
const detailField: FieldSchema = { id: "detail", label: "One short line — anything else they should know (optional)", kind: "short-text", maxLength: 140, hint: "One line only. Never type your PIN, OTP, password, BVN, NIN or account number." };

export const FAILED_TRANSFER: TemplateDef = {
  ...REVIEW,
  slug: "failed-transfer-letter",
  haveReady: ["The date, amount and transaction reference of the transfer (from your receipt or bank app)", "Your bank's complaint tracking reference, if you already complained", "Never your PIN, OTP, password or account number — this letter never needs them"],
  title: "Failed bank transfer complaint letter",
  institutionLabel: "Customer Service Team",
  guideSlug: "failed-bank-transfer",
  guideLabel: "failed bank transfer guide",
  fields: [
    nameField,
    { id: "institution", label: "Your bank's name", kind: "text", autoComplete: "organization", listGroup: "banks", showsBlankWhenEmpty: true },
    { id: "amount", label: "Amount", kind: "amount", hint: "Example: ₦25,000", showsBlankWhenEmpty: true },
    { id: "date", label: "Date of transfer", kind: "date", showsBlankWhenEmpty: true },
    { id: "reference", label: "Transaction reference (optional)", kind: "text", maxLength: 60, hint: "From your receipt or app — this is not your account number." },
    { id: "situation", label: "What happened?", kind: "select", options: TOOL_PICK_LISTS["failed-transfer-letter"].situations },
    ...priorFields, detailField, contactField,
  ],
  resolutions: TOOL_PICK_LISTS["failed-transfer-letter"].resolutions,
  subject: (v, h) => `Complaint: failed transfer of ${h.amount(v.amount ?? "")} on ${h.date(v.date ?? "")}`,
  paragraphs: [
    { id: "opening", variants: [
      (v, h) => `I wish to report a transfer of ${h.amount(v.amount ?? "")} made on ${h.date(v.date ?? "")} from my account with ${h.ph(v.institution ?? "", "your bank name")}. I was debited, but the beneficiary has not received the money.`,
      (v, h) => `On ${h.date(v.date ?? "")} I made a transfer of ${h.amount(v.amount ?? "")} through ${h.ph(v.institution ?? "", "your bank name")} and the money left my account. The person I sent it to has confirmed that they never received it.`,
      (v, h) => `This letter is about a transfer of ${h.amount(v.amount ?? "")} on ${h.date(v.date ?? "")} at ${h.ph(v.institution ?? "", "your bank name")}. My account was debited and the beneficiary is still waiting for the money.`,
    ] },
    { id: "situation-pending", when: (v) => v.situation === "pending", variants: [
      () => `The transfer is still showing as pending, yet the money is no longer available in my account. I cannot use the money, and the beneficiary cannot use it either.`,
      () => `Although the transfer still shows as pending, my balance was reduced by the full amount. Please clarify the true status of this transaction.`,
    ] },
    { id: "situation-part", when: (v) => v.situation === "reversed-part", variants: [
      () => `Part of the amount was later reversed, but the balance is still missing. Please account for the full amount, not only the part that was returned.`,
      () => `A partial reversal was made, which confirms the transfer did not complete — yet the remaining part has not been returned. Please resolve the outstanding balance.`,
    ] },
    { id: "reference", when: (v) => !!v.reference?.trim(), variants: [
      (v) => `The transaction reference is ${v.reference.trim()}.`,
      (v) => `For easy tracing, the transaction reference is ${v.reference.trim()}.`,
    ] },
    { id: "detail", when: (v) => !!v.detail?.trim(), variants: [(v) => v.detail.trim(), (v) => `Please also note: ${v.detail.trim()}`] },
    { id: "prior", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      (v, h) => `${v.priorComplaintDate?.trim() ? `I first reported this on ${h.date(v.priorComplaintDate)}` : `I first reported this to the bank earlier`}${v.priorRef?.trim() ? ` (complaint reference: ${v.priorRef.trim()})` : ""}, and it has not been resolved. I am writing again so there is a clear written record.`,
      (v, h) => `This is a follow-up to my earlier complaint${v.priorComplaintDate?.trim() ? ` of ${h.date(v.priorComplaintDate)}` : ""}${v.priorRef?.trim() ? `, reference ${v.priorRef.trim()}` : ""}, which remains unresolved.`,
    ] },
    { id: "escalation", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      () => `If this cannot be resolved now, please tell me in writing how to escalate it within the bank, so I can take the next step with the Central Bank of Nigeria if needed.`,
      () => `Please treat this as a formal escalation. If the bank cannot resolve it, I will need your final response in writing so I can approach the Central Bank of Nigeria.`,
    ] },
    { id: "ask", variants: [
      (v) => `Please ${resolutionText(v)} Please also provide a complaint tracking reference for this letter. I can provide the transaction evidence through your authorised channel.`,
      (v) => `What I am asking for is this: ${resolutionText(v)} Kindly give me a complaint tracking reference, and tell me what evidence you need from me through your official channel.`,
    ] },
  ],
  closingNote: "Attachments reminder: your bank may ask for the transaction receipt — share it only through your bank's own app, branch or official channel, never through a link a stranger sends you.",
};
function resolutionText(v: Record<string, string>): string {
  switch (v.resolution) {
    case "complete": return "complete the transfer to the beneficiary without further delay.";
    case "explain": return "investigate this transfer, explain in plain language what happened, and advise on resolution or reversal where applicable.";
    default: return "investigate this transfer and reverse the money back to my account where the transfer did not reach the beneficiary.";
  }
}

export const ELECTRICITY_BILLING: TemplateDef = {
  ...REVIEW,
  slug: "electricity-billing-letter",
  haveReady: ["Your meter number, and the bill or token you are disputing", "The amount, and the month the bill covers", "Any reference from an earlier complaint to your DisCo, if you have one"],
  title: "Electricity billing dispute letter",
  institutionLabel: "Customer Care Unit",
  guideSlug: "electricity-estimated-billing-complaint",
  guideLabel: "electricity estimated billing guide",
  fields: [
    nameField,
    { id: "institution", label: "Your electricity company (DisCo) name", kind: "text", hint: "Pick your DisCo or type it exactly as it is on your bill.", listGroup: "discos", showsBlankWhenEmpty: true },
    { id: "amount", label: "Amount on the bill you are disputing", kind: "amount", hint: "Example: ₦48,000", showsBlankWhenEmpty: true },
    { id: "date", label: "Bill month / date on the bill", kind: "date", showsBlankWhenEmpty: true },
    { id: "reference", label: "Meter or account reference on the bill (optional)", kind: "text", maxLength: 60, hint: "The meter/account number printed on your bill is fine to quote to your DisCo — never share passwords or OTPs." },
    { id: "situation", label: "What is wrong with the bill?", kind: "select", options: TOOL_PICK_LISTS["electricity-billing-letter"].situations },
    ...priorFields, detailField, contactField,
  ],
  resolutions: TOOL_PICK_LISTS["electricity-billing-letter"].resolutions,
  subject: (v, h) => `Billing dispute: bill of ${h.amount(v.amount ?? "")} dated ${h.date(v.date ?? "")}`,
  paragraphs: [
    { id: "opening", variants: [
      (v, h) => `I wish to dispute a bill of ${h.amount(v.amount ?? "")} dated ${h.date(v.date ?? "")} issued by ${h.ph(v.institution ?? "", "your distribution company")}.`,
      (v, h) => `This letter disputes my electricity bill of ${h.amount(v.amount ?? "")} for ${h.date(v.date ?? "")} from ${h.ph(v.institution ?? "", "your distribution company")}. I do not believe this bill reflects my usage.`,
    ] },
    { id: "sit-estimated", when: (v) => v.situation === "estimated" || !v.situation, variants: [
      () => `The bill appears to be estimated and is far above what my household normally uses. An estimate should not replace an actual reading where a meter is available.`,
      () => `This looks like an estimated bill, and the amount is much higher than my normal consumption. Please base my bill on an actual reading, not an estimate.`,
    ] },
    { id: "sit-nosupply", when: (v) => v.situation === "no-supply", variants: [
      () => `During the period covered by this bill, supply to my area was very poor or absent for long stretches, yet I was billed as if supply was normal.`,
      () => `I was charged for electricity I did not receive: supply during this bill period was little or none for much of the time.`,
    ] },
    { id: "sit-meter", when: (v) => v.situation === "wrong-meter", variants: [
      () => `The reading or meter details printed on this bill do not match my meter. Please check the meter and correct the record.`,
      () => `There is an error in the meter details on this bill. I am asking you to verify the meter physically and correct my account.`,
    ] },
    { id: "reference", when: (v) => !!v.reference?.trim(), variants: [(v) => `The meter/account reference on the bill is ${v.reference.trim()}.`] },
    { id: "detail", when: (v) => !!v.detail?.trim(), variants: [(v) => v.detail.trim(), (v) => `Please also note: ${v.detail.trim()}`] },
    { id: "prior", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      (v, h) => `${v.priorComplaintDate?.trim() ? `I first raised this on ${h.date(v.priorComplaintDate)}` : `I first raised this with you before`}${v.priorRef?.trim() ? ` (reference: ${v.priorRef.trim()})` : ""} and it has not been resolved, so I am putting it in writing.`,
      (v) => `This follows my earlier complaint${v.priorRef?.trim() ? `, reference ${v.priorRef.trim()}` : ""}, which is still unresolved.`,
    ] },
    { id: "escalation", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      () => `If this cannot be resolved, please give me your final response in writing, with the complaint acknowledgement, so I can take it to the regulator that covers my area if needed.`,
      () => `Please treat this as a formal escalation and let me know, in writing, the next step if we cannot agree — including the applicable regulator's complaint route.`,
    ] },
    { id: "ask", variants: [
      (v) => `Please ${elecAsk(v)} Please acknowledge this complaint in writing and give me a reference for it.`,
      (v) => `I am asking you to ${elecAsk(v, true)} Kindly acknowledge this letter in writing with a complaint reference.`,
    ] },
  ],
  closingNote: "Keep your copy of this letter and any acknowledgement the DisCo gives you — you may need them if you escalate to the regulator for your area.",
};
function elecAsk(v: Record<string, string>, bare = false): string {
  const m: Record<string, string> = {
    recalculate: "recalculate this bill from my actual usage or a fresh meter reading.",
    adjust: "adjust my account and remove the incorrect charge.",
    explain: "explain in writing, step by step, how this bill was calculated.",
  };
  const s = m[v.resolution] ?? m.recalculate; return bare ? s : s.charAt(0).toLowerCase() + s.slice(1);
}

export const TELECOM: TemplateDef = {
  ...REVIEW,
  slug: "telecom-complaint-letter",
  haveReady: ["The phone number affected, and the date the problem started", "Your network's ticket or complaint reference, if you have one"],
  title: "Telecommunications complaint letter",
  institutionLabel: "Customer Care Team",
  guideSlug: "telecom-complaint-escalation",
  guideLabel: "telecom complaint and NCC escalation guide",
  fields: [
    nameField,
    { id: "institution", label: "Your network provider's name", kind: "text", listGroup: "telcos", showsBlankWhenEmpty: true },
    { id: "amount", label: "Amount involved, if money was taken (optional)", kind: "amount" },
    { id: "date", label: "Date the problem started", kind: "date", showsBlankWhenEmpty: true },
    { id: "reference", label: "Earlier complaint / ticket reference (optional)", kind: "text", maxLength: 60 },
    { id: "situation", label: "What is the problem?", kind: "select", options: TOOL_PICK_LISTS["telecom-complaint-letter"].situations },
    ...priorFields, detailField, contactField,
  ],
  resolutions: TOOL_PICK_LISTS["telecom-complaint-letter"].resolutions,
  subject: (v, h) => `Complaint: ${telecomTopic(v)} since ${h.date(v.date ?? "")}`,
  paragraphs: [
    { id: "opening", variants: [
      (v, h) => `I wish to complain about a problem with my line on ${h.ph(v.institution ?? "", "your network provider")}, which started on ${h.date(v.date ?? "")}.`,
      (v, h) => `This is a formal complaint to ${h.ph(v.institution ?? "", "your network provider")} about a problem on my line since ${h.date(v.date ?? "")}.`,
    ] },
    { id: "sit-data", when: (v) => v.situation === "data" || !v.situation, variants: [
      (v, h) => `My data or airtime is finishing far faster than my usage can explain${v.amount?.trim() ? ` — about ${h.amount(v.amount)} is involved` : ""}. Please show me a clear breakdown of what was charged and why.`,
      (v, h) => `Deductions on my line do not match my usage${v.amount?.trim() ? ` (about ${h.amount(v.amount)} in total)` : ""}. I need an itemised explanation, not a general answer.`,
    ] },
    { id: "sit-billing", when: (v) => v.situation === "billing", variants: [
      () => `I was charged for a service I did not subscribe to. I did not give consent for this subscription, and I want it stopped and the charges reviewed.`,
      () => `An unsolicited subscription was placed on my line and money was deducted for it. Please cancel it and account for every deduction.`,
    ] },
    { id: "sit-service", when: (v) => v.situation === "service", variants: [
      () => `Service in my area has been poor or completely unavailable for days, while I continue to pay for plans I cannot use.`,
      () => `I have had little or no usable service for days. Paying customers should not carry the full cost of a service that is not delivered.`,
    ] },
    { id: "sit-sim", when: (v) => v.situation === "sim", variants: [
      () => `There is a problem with my SIM/line that your channels have not fixed despite my reports. I need a clear answer on what is wrong and when it will be resolved.`,
      () => `My SIM/line problem remains unresolved after repeated reports. Please state the cause and the fix, in writing.`,
    ] },
    { id: "reference", when: (v) => !!v.reference?.trim(), variants: [(v) => `The ticket/complaint reference I was given is ${v.reference.trim()}.`] },
    { id: "detail", when: (v) => !!v.detail?.trim(), variants: [(v) => v.detail.trim(), (v) => `Please also note: ${v.detail.trim()}`] },
    { id: "prior", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      (v, h) => `${v.priorComplaintDate?.trim() ? `I first reported this on ${h.date(v.priorComplaintDate)}` : `I first reported this to you earlier`}${v.priorRef?.trim() ? ` (reference: ${v.priorRef.trim()})` : ""}, and it is still not resolved.`,
      (v) => `This is a follow-up to my complaint${v.priorRef?.trim() ? `, reference ${v.priorRef.trim()}` : ""}, which remains unresolved.`,
    ] },
    { id: "escalation", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      () => `If you cannot resolve this, please give me your final response in writing so I can escalate to the Nigerian Communications Commission (NCC), as the regulator advises consumers to complain to their provider first.`,
      () => `Please treat this as a formal escalation. If it is not resolved, I will take your written response to the Nigerian Communications Commission (NCC).`,
    ] },
    { id: "ask", variants: [
      (v) => `Please ${telecomAsk(v)} Please give me a complaint reference for this letter.`,
      (v) => `What I am asking for: ${telecomAsk(v)} Kindly confirm receipt with a complaint reference.`,
    ] },
  ],
  closingNote: "Safety note: if the problem is urgent fraud on your line, contact your provider and your bank through their official channels immediately — do not wait for a letter.",
};
function telecomTopic(v: Record<string, string>): string {
  return { data: "unexplained data/airtime deductions", billing: "charge for a service I did not subscribe to", service: "poor or unavailable service", sim: "unresolved SIM/line problem" }[v.situation] ?? "unexplained data/airtime deductions";
}
function telecomAsk(v: Record<string, string>): string {
  return { refund: "refund the charges taken from my line for this problem.", fix: "fix this problem and confirm in writing when it is fixed.", explain: "explain these charges and usage in writing, item by item." }[v.resolution] ?? "refund the charges taken from my line for this problem.";
}

export const UNAUTHORISED_DEBIT: TemplateDef = {
  ...REVIEW,
  slug: "unauthorised-debit-letter",
  haveReady: ["The date and amount of the debit you did not approve", "The bank statement or alert showing the debit (keep the original safe)", "Your bank's complaint reference, if you already reported it"],
  title: "Unauthorised debit notification letter",
  institutionLabel: "Customer Service / Fraud Team",
  guideSlug: "failed-bank-transfer",
  guideLabel: "banking guides — act urgently through your bank's official channel first",
  fields: [
    nameField,
    { id: "institution", label: "Your bank's name", kind: "text", autoComplete: "organization", listGroup: "banks", showsBlankWhenEmpty: true },
    { id: "amount", label: "Amount of the debit you did not authorise", kind: "amount", showsBlankWhenEmpty: true },
    { id: "date", label: "Date of the debit", kind: "date", showsBlankWhenEmpty: true },
    { id: "reference", label: "Transaction reference (optional)", kind: "text", maxLength: 60 },
    { id: "situation", label: "What best describes it?", kind: "select", options: TOOL_PICK_LISTS["unauthorised-debit-letter"].situations },
    ...priorFields, detailField, contactField,
  ],
  resolutions: TOOL_PICK_LISTS["unauthorised-debit-letter"].resolutions,
  subject: (v, h) => `Unauthorised debit notification: ${h.amount(v.amount ?? "")} on ${h.date(v.date ?? "")}`,
  paragraphs: [
    { id: "opening", variants: [
      (v, h) => `I wish to formally notify ${h.ph(v.institution ?? "", "your bank name")} of a debit of ${h.amount(v.amount ?? "")} on ${h.date(v.date ?? "")} which I did not authorise.`,
      (v, h) => `A debit of ${h.amount(v.amount ?? "")} was taken from my account on ${h.date(v.date ?? "")} without my authorisation. This letter is my formal notification to ${h.ph(v.institution ?? "", "your bank name")}.`,
    ] },
    { id: "sit-unknown", when: (v) => v.situation === "unknown" || !v.situation, variants: [
      () => `I do not recognise this transaction. I did not make it, approve it, or share my PIN, password or OTP for it.`,
      () => `This transaction is unknown to me. I neither carried it out nor authorised anyone else to.`,
    ] },
    { id: "sit-duplicate", when: (v) => v.situation === "duplicate", variants: [
      () => `This is a duplicate: I made one transaction and was charged twice. The second debit was not a separate purchase.`,
      () => `One transaction was debited twice from my account. Only one of those debits was authorised.`,
    ] },
    { id: "sit-cancelled", when: (v) => v.situation === "cancelled", variants: [
      () => `This debit is for a payment/subscription I had already cancelled. My cancellation ended any authorisation for further debits.`,
      () => `I cancelled this payment before this debit, yet the money was still taken. The authorisation had been withdrawn.`,
    ] },
    { id: "reference", when: (v) => !!v.reference?.trim(), variants: [(v) => `The transaction reference is ${v.reference.trim()}.`] },
    { id: "detail", when: (v) => !!v.detail?.trim(), variants: [(v) => v.detail.trim()] },
    { id: "prior", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      (v, h) => `${v.priorComplaintDate?.trim() ? `I reported this on ${h.date(v.priorComplaintDate)}` : `I reported this to the bank earlier`}${v.priorRef?.trim() ? ` (reference: ${v.priorRef.trim()})` : ""} and it has not been resolved.`,
    ] },
    { id: "ask", variants: [
      (v) => `Please ${v.resolution === "explain" ? "investigate urgently and tell me in writing who took this money and on what authority." : "investigate urgently and, if the debit was not authorised, reverse it."} Please give me a complaint tracking reference and secure my account as needed.`,
      (v) => `I am asking the bank to ${v.resolution === "explain" ? "investigate and explain this debit in writing." : "investigate and reverse this debit if it was not authorised."} Kindly provide a tracking reference for this notification.`,
    ] },
  ],
  closingNote: "URGENT: also call or visit your bank through its official channel immediately — a letter alone is not the fastest way to secure your account.",
};

export const REFUND_REQUEST: TemplateDef = {
  ...REVIEW,
  slug: "consumer-refund-letter",
  haveReady: ["The receipt or order confirmation for the purchase", "The date, the amount paid, and how you paid", "Photos or messages that show the problem, if you have them"],
  title: "Consumer refund request letter",
  institutionLabel: "Customer Service Team",
  guideSlug: null,
  guideLabel: null,
  fields: [
    nameField,
    { id: "institution", label: "Seller / company name", kind: "text", autoComplete: "organization", showsBlankWhenEmpty: true },
    { id: "amount", label: "Amount you paid", kind: "amount", showsBlankWhenEmpty: true },
    { id: "date", label: "Date of purchase", kind: "date", showsBlankWhenEmpty: true },
    { id: "reference", label: "Order / receipt reference (optional)", kind: "text", maxLength: 60 },
    { id: "situation", label: "Why are you asking for a refund?", kind: "select", options: TOOL_PICK_LISTS["consumer-refund-letter"].situations },
    ...priorFields, detailField, contactField,
  ],
  resolutions: TOOL_PICK_LISTS["consumer-refund-letter"].resolutions,
  subject: (v, h) => `Refund request: purchase of ${h.amount(v.amount ?? "")} on ${h.date(v.date ?? "")}`,
  paragraphs: [
    { id: "opening", variants: [
      (v, h) => `On ${h.date(v.date ?? "")} I paid ${h.amount(v.amount ?? "")} to ${h.ph(v.institution ?? "", "the seller")} and I am writing to request a resolution.`,
      (v, h) => `This letter concerns my purchase from ${h.ph(v.institution ?? "", "the seller")} on ${h.date(v.date ?? "")}, for which I paid ${h.amount(v.amount ?? "")}.`,
    ] },
    { id: "sit-defective", when: (v) => v.situation === "defective" || !v.situation, variants: [
      () => `The item is defective and does not work as it should. I am ready to return it in the condition it is now.`,
      () => `The item stopped working / was faulty from the start, through no fault of mine. I can return it for inspection.`,
    ] },
    { id: "sit-notdelivered", when: (v) => v.situation === "not-delivered", variants: [
      () => `I paid in full, but the item/service was never delivered. I have received nothing for this payment.`,
      () => `Despite full payment, nothing was delivered to me. A refund is the fair resolution where no goods or service were provided.`,
    ] },
    { id: "sit-different", when: (v) => v.situation === "different", variants: [
      () => `What I received is materially different from what was advertised and what I agreed to buy.`,
      () => `The item supplied does not match the description I relied on when I paid.`,
    ] },
    { id: "reference", when: (v) => !!v.reference?.trim(), variants: [(v) => `My order/receipt reference is ${v.reference.trim()}.`] },
    { id: "detail", when: (v) => !!v.detail?.trim(), variants: [(v) => v.detail.trim()] },
    { id: "prior", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      (v, h) => `${v.priorComplaintDate?.trim() ? `I raised this with you on ${h.date(v.priorComplaintDate)}` : `I raised this with you before`}${v.priorRef?.trim() ? ` (reference: ${v.priorRef.trim()})` : ""} and it has not been resolved. If we cannot resolve it, I may take the matter to the Federal Competition and Consumer Protection Commission (FCCPC).`,
    ] },
    { id: "ask", variants: [
      (v) => `Please ${refundAsk(v)} I can provide the receipt and photos through your official channel.`,
      (v) => `What I am asking for is: ${refundAsk(v)} Receipt and evidence are available on request through your official channel.`,
    ] },
  ],
  closingNote: "Keep your receipt, adverts/screenshots of what was promised, and this letter together — they are your evidence if you escalate to the FCCPC.",
};
function refundAsk(v: Record<string, string>): string {
  return { refund: "refund the full amount I paid.", replace: "replace the item with a working one of the same description.", repair: "repair the item properly at no cost to me." }[v.resolution] ?? "refund the full amount I paid.";
}

export const GENERAL_REQUEST: TemplateDef = {
  ...REVIEW,
  slug: "general-request-letter",
  haveReady: ["The name of the office you are writing to", "The reference number of anything you filed with that office before, if any", "Copies of any documents the office asked for"],
  title: "General request letter",
  institutionLabel: "The Officer in Charge",
  guideSlug: null,
  guideLabel: null,
  fields: [
    nameField,
    { id: "institution", label: "Office / organisation you are writing to", kind: "text", listGroup: "offices", showsBlankWhenEmpty: true },
    { id: "date", label: "Date of the matter this is about (optional)", kind: "date" },
    { id: "reference", label: "Reference, if you were given one (optional)", kind: "text", maxLength: 60 },
    { id: "situation", label: "What is this letter about?", kind: "select", options: TOOL_PICK_LISTS["general-request-letter"].situations },
    ...priorFields,
    { id: "detail", label: "One short line describing what happened / what you need", kind: "short-text", maxLength: 140, hint: "One line only. Never type ID numbers, PINs or passwords." },
    contactField,
  ],
  resolutions: TOOL_PICK_LISTS["general-request-letter"].resolutions,
  subject: (v) => `Letter: ${{ request: "request for assistance", complaint: "formal complaint", followup: "follow-up on an earlier matter" }[v.situation] ?? "request for assistance"}`,
  paragraphs: [
    { id: "opening", variants: [
      (v, h) => `I wish to write to ${h.ph(v.institution ?? "", "the office")} about a matter${v.date?.trim() ? ` from ${h.date(v.date)}` : ""}.`,
      (v, h) => `This letter is addressed to ${h.ph(v.institution ?? "", "the office")} and concerns a matter I need your office to attend to${v.date?.trim() ? ` (from ${h.date(v.date)})` : ""}.`,
    ] },
    { id: "detail", when: (v) => !!v.detail?.trim(), variants: [(v) => v.detail.trim(), (v) => `In short: ${v.detail.trim()}`] },
    { id: "reference", when: (v) => !!v.reference?.trim(), variants: [(v) => `The reference I was given is ${v.reference.trim()}.`] },
    { id: "prior", when: (v) => !!v.priorComplaintDate?.trim() || !!v.priorRef?.trim(), variants: [
      (v, h) => `${v.priorComplaintDate?.trim() ? `I first contacted your office on ${h.date(v.priorComplaintDate)}` : `I first contacted your office about this earlier`}${v.priorRef?.trim() ? ` (reference: ${v.priorRef.trim()})` : ""} and I have not received a resolution.`,
    ] },
    { id: "ask", variants: [
      (v) => `Please ${v.resolution === "respond" ? "give me a written response I can rely on, with a reference for this letter." : "attend to this request and tell me, in writing, the next step and what you need from me."}`,
      (v) => `I will be grateful if your office can ${v.resolution === "respond" ? "respond to this letter in writing, with a reference." : "attend to this matter and advise me on the next step in writing."}`,
    ] },
  ],
  closingNote: "Keep a copy of this letter and note the date and channel you send it through.",
};

export const TEMPLATES: TemplateDef[] = [FAILED_TRANSFER, ELECTRICITY_BILLING, TELECOM, UNAUTHORISED_DEBIT, REFUND_REQUEST, GENERAL_REQUEST];
export const templateBySlug = (slug: string) => TEMPLATES.find((t) => t.slug === slug);
