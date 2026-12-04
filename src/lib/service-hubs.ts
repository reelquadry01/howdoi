export type HubService={id:string;title:string;institution:string;mark:string;scope:string;summary:string;eligibility:string[];documents:string[];steps:string[];cost:string;timing:string;problems:string[];mail:string;url:string;source:string;checked:string;status:{kind:"open"|"unconfirmed"|"reference";text:string};guides?:{href:string;label:string}[]};
export const HUB_SERVICES:HubService[]=[
  {
    "id": "nelfund",
    "title": "NELFUND student loan",
    "institution": "Nigerian Education Loan Fund",
    "mark": "NELFUND",
    "scope": "Nigeria — federal",
    "summary": "An interest-free education loan, not a scholarship or grant. The official application portal verifies nationality, education and student status.",
    "eligibility": [
      "Nigerian applicants enrolled in eligible public tertiary institutions; confirm your institution and programme in the portal.",
      "Institution records must support student verification. Eligibility and approval are determined by NELFUND."
    ],
    "documents": [
      "Admission or matriculation information and JAMB details where applicable",
      "NIN and BVN as required by the official system",
      "Access to your own email account"
    ],
    "steps": [
      "Open the official student loan portal and select Get Started.",
      "Answer the nationality and education questions and verify student status.",
      "Create or sign into your account, complete the loan request and check all entered information.",
      "Submit and retain the application acknowledgement. Check your dashboard for updates."
    ],
    "cost": "The official portal describes the facility as interest-free and without hidden charges. Review the repayment declaration before accepting.",
    "timing": "The portal estimates 15–30 minutes to fill the form; that is not approval or disbursement time. Confirm intake and processing status in your account.",
    "problems": [
      "Student verification fails: ask your institution’s student affairs or registry office to confirm the record supplied to NELFUND.",
      "Application pending or disbursement unclear: use the support channel linked on the portal; retain the application reference."
    ],
    "mail": "nelfund-enquiry",
    "url": "https://portal.nelf.gov.ng/",
    "source": "https://www.nelf.gov.ng/",
    "checked": "2026-12-04",
    "status": {
      "kind": "open",
      "text": "Open — applications run through the official portal"
    },
    "guides": [
      {
        "href": "/guides/print-jamb-admission-letter",
        "label": "Print your JAMB admission letter"
      }
    ]
  },
  {
    "id": "scholarship",
    "title": "Federal scholarships and bursaries",
    "institution": "Federal Ministry of Education — Federal Scholarship Board",
    "mark": "FSB",
    "scope": "Nigeria — federal",
    "summary": "The Board administers educational award programmes. Scholarships, education bursaries and other award types have separate criteria and application periods.",
    "eligibility": [
      "Read the current award notice before applying: course, institution, level and other requirements vary.",
      "An information page alone is not proof that applications are open."
    ],
    "documents": [
      "Academic records and admission/enrolment evidence",
      "Identity and other supporting records specified in the award notice",
      "Contact information and any requested referee details"
    ],
    "steps": [
      "Read the Federal Scholarship Board’s programme information and identify the award that matches your studies.",
      "Confirm the current application window and criteria from the Ministry’s official scholarship portal.",
      "Create an account, complete the application and upload only the required documents.",
      "Retain your acknowledgement and use the account to monitor progress and award notices."
    ],
    "cost": "Check the official award instructions; no application fee is assumed here.",
    "timing": "Deadlines and award dates are programme-specific. No live opening or deadline is confirmed here.",
    "problems": [
      "If unsure about eligibility, ask the scholarship board before submitting.",
      "If an application does not appear in your account, retain the reference and contact official support."
    ],
    "mail": "scholarship-enquiry",
    "url": "https://scholarship.education.gov.ng/",
    "source": "https://education.gov.ng/scholarship-award-department/",
    "checked": "2026-12-04",
    "status": {
      "kind": "unconfirmed",
      "text": "Not confirmed — no current application window was confirmed on the official pages checked on 4 December 2026"
    }
  },
  {
    "id": "siwes",
    "title": "SIWES industrial training and placement",
    "institution": "Industrial Training Fund",
    "mark": "ITF",
    "scope": "Nigeria — federal",
    "summary": "SIWES connects eligible students with practical work experience. ITF provides a management platform for registration, placements, logbooks and allowance tracking.",
    "eligibility": [
      "Ask your school’s SIWES coordinator whether your course and level participate and when your placement should begin."
    ],
    "documents": [
      "Institution introduction or placement letter where required",
      "Student registration and placement details requested by your coordinator",
      "Logbook and ITF Form 8 for assessment; confirm the current submission process"
    ],
    "steps": [
      "Contact your school’s SIWES coordinator for its placement instructions and schedule.",
      "Identify employers relevant to your discipline and send a tailored placement enquiry with the documents requested.",
      "Use the ITF student portal and complete the registration or placement workflow applicable to your institution.",
      "Keep a daily training record and obtain the required supervisor assessment; confirm final submission with your coordinator."
    ],
    "cost": "No universal application charge or allowance amount is stated here.",
    "timing": "Placement dates and assessment deadlines follow the institution’s schedule; confirm before applying.",
    "problems": [
      "No placement yet: request assistance from your coordinator and contact suitable employers.",
      "Allowance or registration issue: confirm school submissions and raise the issue through ITF’s official channels."
    ],
    "mail": "siwes-application",
    "url": "https://siwesonline.itf.gov.ng/",
    "source": "https://siwes.itf.gov.ng/Identity/LandingPage/studentmore",
    "checked": "2026-12-04",
    "status": {
      "kind": "open",
      "text": "Open — registration and placements run through your institution and the ITF portal"
    }
  },
  {
    "id": "ptad",
    "title": "PTAD I Am Alive pension confirmation",
    "institution": "Pension Transitional Arrangement Directorate",
    "mark": "PTAD",
    "scope": "Nigeria — federal, PTAD-administered pensions",
    "summary": "PTAD offers liveness confirmation for already verified pensioners in its system. Missing your confirmation suspends your pension until you complete it. This is not the contributory RSA pension process run by PFAs.",
    "eligibility": [
      "Already verified PTAD pensioners who need to complete the applicable liveness exercise.",
      "If you have never been verified or are unsure which pension arrangement covers you, contact PTAD or your pension administrator first."
    ],
    "documents": [
      "PTAD verification pension number",
      "The bank account number associated with the pension record (enter only on the official portal)",
      "A suitable device for the portal’s confirmation process"
    ],
    "steps": [
      "Visit the PTAD website and follow its I Am Alive service link.",
      "Enter the pension verification number and matching account number on the official portal only.",
      "Follow the available identity confirmation instructions. Ask PTAD for help if facial confirmation is unsuccessful or fingerprint assistance is needed.",
      "Keep the success confirmation and any SMS notification securely."
    ],
    "cost": "No fee is published for I Am Alive confirmation. Do not pay an unofficial intermediary for it — PTAD never asks pensioners for BVN, card PIN or ATM details for this exercise.",
    "timing": "PTAD states in its I Am Alive guidance that if you miss your confirmation, you will be suspended from the pension payroll for that month, and for every month you miss afterwards. If you complete the confirmation late, PTAD says the suspension is lifted automatically, you return to the payroll from the next payment cycle, and the missed months are paid as arrears. Check your own assigned confirmation window directly with PTAD — there is no single deadline for everyone.",
    "problems": [
      "Missed your window? Complete the confirmation as soon as you can — PTAD says late completion lifts the suspension automatically and the missed months are paid as arrears.",
      "Pensioners abroad: PTAD asks for a Certificate of Aliveness from the Nigerian embassy or high commission every six months.",
      "If another person's record appears, stop and contact PTAD rather than continuing.",
      "If verification fails, contact PTAD through its official office or the support channels on its website; do not give anyone a card PIN or OTP."
    ],
    "mail": "ptad-enquiry",
    "url": "https://iamalive.ptad.gov.ng/",
    "source": "https://ptad.gov.ng/",
    "checked": "2026-12-04",
    "status": {
      "kind": "open",
      "text": "Open — confirmation runs on the official portal; PTAD assigns each pensioner a window"
    }
  },
  {
    "id": "civil",
    "title": "Civil service promotion and official circulars",
    "institution": "Office of the Head of the Civil Service of the Federation",
    "mark": "OHCSF",
    "scope": "Federal civil service; state services have separate rules",
    "summary": "Federal officers should use the Public Service Rules and the applicable current circular for promotion, confirmation, training and related HR procedures.",
    "eligibility": [
      "Federal officers: confirm the cadre, grade level, employing MDA and relevant exercise with your HR unit.",
      "State employees should consult their state service rules and commission instead."
    ],
    "documents": [
      "Current appointment, posting or promotion letters",
      "Relevant performance and qualification records where requested",
      "The applicable circular and any required departmental recommendation"
    ],
    "steps": [
      "Ask your HR unit which rules and circular apply to your role and requested action.",
      "Consult the official Public Service Rules and current OHCSF circulars; check the scope and effective date.",
      "Prepare the records required by your department and submit through the authorised internal channel.",
      "Retain acknowledgement and request clarification or status updates from HR if necessary."
    ],
    "cost": "Check the applicable circular. No fee or promotion entitlement is assumed.",
    "timing": "Each exercise has its own schedule; obtain dates from the relevant circular and HR unit.",
    "problems": [
      "If payroll or grade records differ, ask HR/payroll to reconcile the records.",
      "If an exercise does not apply to your cadre, seek written clarification rather than using a different cadre’s instructions."
    ],
    "mail": "civil-promotion",
    "url": "https://ohcsf.gov.ng/ohcsf-circular/",
    "source": "https://ohcsf.gov.ng/publication/public-service-rules/",
    "checked": "2026-12-04",
    "status": {
      "kind": "reference",
      "text": "Reference — rules and circulars to consult; there is no application to submit"
    }
  },
  {
    "id": "nde",
    "title": "Find skills and employment support through NDE",
    "institution": "National Directorate of Employment",
    "mark": "NDE",
    "scope": "Nigeria — federal",
    "summary": "NDE provides employment-related programmes, including vocational development and job initiatives. Availability varies by programme and location.",
    "eligibility": [
      "Check each advertised programme’s age, skill, location and employment criteria; no active intake is assumed."
    ],
    "documents": [
      "Your skills and training history",
      "Contact details and any qualification records requested in the official notice"
    ],
    "steps": [
      "Visit NDE’s official website and identify the programme that fits your goals.",
      "Read the programme details and confirm whether an intake is accepting applications in your location.",
      "Prepare the stated records and apply using the designated official channel.",
      "Retain your acknowledgement and check official announcements for selection and training dates."
    ],
    "cost": "Confirm the programme’s official terms. Do not pay unofficial registration agents.",
    "timing": "No open intake, selection date or deadline is confirmed here.",
    "problems": [
      "If the programme has no current intake, ask NDE about future rounds or the appropriate state office.",
      "If a message demands payment to secure a slot, verify it through NDE first."
    ],
    "mail": "nde-enquiry",
    "url": "https://nde.gov.ng/",
    "source": "https://nde.gov.ng/flexible-job-initiative/",
    "checked": "2026-12-04",
    "status": {
      "kind": "unconfirmed",
      "text": "Not confirmed — no open intake was confirmed on the official pages checked on 4 December 2026"
    }
  },
  {
    "id": "lsetf",
    "title": "LSETF business loan programme",
    "institution": "Lagos State Employment Trust Fund",
    "mark": "LSETF",
    "scope": "Lagos State only",
    "summary": "LSETF lists startup, micro-enterprise and SME loan products for qualifying Lagos businesses. These are repayable loans, not free grants.",
    "eligibility": [
      "Select the appropriate loan category. The published micro and SME categories require an operating business of at least one year; the startup category has different training evidence requirements.",
      "Confirm registered Lagos residency, business location and the current product-specific conditions."
    ],
    "documents": [
      "Lagos residency ID, LIRS tax ID and government identity document",
      "BVN and photographs where requested; submit these only to the official lender",
      "Business records and bank statements for established businesses; CAC and corporate records for the SME category",
      "Recognised vocational training evidence for the startup category"
    ],
    "steps": [
      "Read the LSETF MSME loan product page and select the product that matches your business stage.",
      "Review the interest, equity contribution, repayment period and documentation for that specific product.",
      "Follow the official application link and enter accurate business information.",
      "Submit the required records, retain acknowledgement and monitor the lender’s response. Review the written offer before accepting."
    ],
    "cost": "The product page lists 9% annual interest and a 5% equity contribution for its main startup, micro and SME loan products; some local-government variants differ. Amounts: micro loans of ₦50,000–₦500,000 over 12 months, and SME loans of ₦500,000–₦5,000,000 over 24–36 months. Confirm the current offer and all charges before you accept.",
    "timing": "Not published — the product listing does not state an application window or approval timeline. Confirm directly with LSETF before relying on any date.",
    "problems": [
      "If you cannot meet the requirements, ask which product is suitable instead of paying someone to bypass screening.",
      "If a loan is offered, compare repayments with business cash flow and confirm the complete terms."
    ],
    "mail": "lsetf-enquiry",
    "url": "https://www.lsetf.ng/content/msme-loan-programme",
    "source": "https://www.lsetf.ng/content/msme-loan-programme",
    "checked": "2026-12-04",
    "status": {
      "kind": "open",
      "text": "Open — products are listed on LSETF's official page; approval is LSETF's decision"
    },
    "guides": [
      {
        "href": "/guides/verify-a-registered-company",
        "label": "Check if a business is registered with CAC"
      }
    ]
  },
  {
    "id": "boi",
    "title": "Prepare an application for BOI financing",
    "institution": "Bank of Industry",
    "mark": "BOI",
    "scope": "Nigeria — programme-specific",
    "summary": "MyBOI allows businesses to apply for financing, submit documents and track an application. Loan terms and qualification criteria depend on the financing product.",
    "eligibility": [
      "Choose a product that covers your business type and activity; confirm the financing and security requirements.",
      "Do not assume every intervention fund is currently accepting applications."
    ],
    "documents": [
      "Business profile and registration documents where applicable",
      "Business plan or funding-use proposal and financial records appropriate to the product",
      "Any collateral, identity and other supporting documents required by the selected facility"
    ],
    "steps": [
      "Open MyBOI and review the financing categories and document checklist.",
      "Register or sign in and complete your business profile.",
      "Choose the financing product and complete the request with the relevant documents.",
      "Track the credit assessment and respond to any clarification requests; review any offer and repayment obligations before accepting."
    ],
    "cost": "BOI's own homepage describes single-digit-interest loans, but it publishes no amount or rate that applies to every business, so no figure is stated here. Amounts, rates, fees and security depend on the product and your written offer — check them inside MyBOI before you apply.",
    "timing": "Not published as a single timeline — BOI states that processing depends on the programme and how complete your documents are.",
    "problems": [
      "If documents are missing, review the product checklist before submitting again.",
      "If the portal has an issue, use official support and keep the application reference."
    ],
    "mail": "boi-enquiry",
    "url": "https://onlineportal.boi.ng/",
    "source": "https://www.boi.ng/myboi-portal-launch/",
    "checked": "2026-12-04",
    "status": {
      "kind": "open",
      "text": "Open — applications run through the MyBOI portal; each product has its own criteria"
    },
    "guides": [
      {
        "href": "/guides/verify-a-registered-company",
        "label": "Check if a business is registered with CAC"
      }
    ]
  }
];
export { SERVICE_HUBS,HUB_ENTRIES } from "./hub-catalogue";
