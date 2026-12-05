import type {ClaimedIdentity, InteractionType} from '../types/analysis';

export interface EmergencyStep {
  number: number;
  title: string;
  detail: string;
  critical?: boolean;
}

export const EMERGENCY_STEPS: EmergencyStep[] = [
  {
    number: 1,
    title: 'Do not transfer money',
    detail:
      'Stop any UPI, bank transfer, card payment, or gift card purchase right now—even if the caller calls it a "refundable security deposit" or "verification transfer".',
    critical: true,
  },
  {
    number: 2,
    title: 'Never share OTPs, passwords, or your screen',
    detail:
      'Do not read out one-time codes, PINs, or passwords, and do not install remote-access or screen-sharing apps like AnyDesk or TeamViewer.',
    critical: true,
  },
  {
    number: 3,
    title: 'End the suspicious interaction if safe',
    detail:
      'Hang up the call or stop replying. Legitimate police, banks, and agencies do not keep you under continuous video surveillance or forbid you from hanging up.',
  },
  {
    number: 4,
    title: 'Refuse instructions to keep it secret',
    detail:
      'Scammers demand secrecy ("do not tell your family") so nobody can warn you. Immediately speak to someone you trust in person.',
  },
  {
    number: 5,
    title: 'Verify independently through a trusted contact',
    detail:
      'Call the organisation using the official number on the back of your bank card or official government website, or call your family member on their saved number.',
  },
  {
    number: 6,
    title: 'Report financial fraud immediately to 1930',
    detail:
      'If money or banking credentials were already shared, call the National Cybercrime Helpline 1930 right away and file a report at cybercrime.gov.in.',
  },
  {
    number: 7,
    title: 'Call 112 for immediate physical danger',
    detail:
      'If anyone threatens your physical safety in person or you are in immediate danger, contact emergency services on 112.',
  },
];

export interface QuickChecklistItem {
  id: string;
  label: string;
  sublabel: string;
}

export const QUICK_SAFETY_CHECKLIST: QuickChecklistItem[] = [
  {
    id: 'pause-payment',
    label: 'No money sent under pressure',
    sublabel: 'Real officials never ask for instant transfers to clear your name.',
  },
  {
    id: 'protect-codes',
    label: 'No OTP, PIN, or screen-share given',
    sublabel: 'Banks never need your OTP or remote access to stop fraud.',
  },
  {
    id: 'break-secrecy',
    label: 'Told a trusted friend or family member',
    sublabel: 'Secrecy demands are one of the strongest signs of manipulation.',
  },
  {
    id: 'trusted-callback',
    label: 'Verified via an official saved number',
    sublabel: 'Never call back a number sent inside the suspicious message.',
  },
];

export interface ScamScenario {
  id: string;
  title: string;
  categoryLabel: string;
  summary: string;
  interactionType: InteractionType;
  claimedIdentity: ClaimedIdentity;
  transcript: string;
  isBenignExample?: boolean;
}

export const SAMPLE_SCENARIOS: ScamScenario[] = [
  {
    id: 'cbi-digital-arrest',
    title: 'Fake CBI "Digital Arrest" Call',
    categoryLabel: 'Authority Impersonation',
    summary:
      'Caller claims a parcel with illegal items is linked to your Aadhaar and demands you stay on video call and pay a verification deposit.',
    interactionType: 'Video call conversation',
    claimedIdentity: 'Police / CBI',
    transcript: `Caller: This is Inspector Verma speaking from the CBI Cyber Crime Division, Mumbai. Do not disconnect this video call—you are currently under digital arrest monitoring.
Me: What? Why are you calling me? I haven't done anything.
Caller: A FedEx parcel booked with your Aadhaar number to Bangkok was seized at customs containing 140 grams of narcotics and five forged passports. A non-bailable warrant has been issued in your name.
Me: That wasn't me, please check!
Caller: If you want to avoid local police arriving at your home within 45 minutes, you must cooperate quietly. Under Section 65, this investigation is strictly confidential—do not inform your family or anyone else, or they will also be charged as accomplices.
Caller: To prove your bank accounts are not used for money laundering, transfer ₹85,000 immediately to the RBI Verification Escrow UPI ID provided on screen. The court will refund it in 2 hours once cleared.`,
  },
  {
    id: 'cloned-family-emergency',
    title: 'Urgent Family Member Emergency Request',
    categoryLabel: 'Emergency Impersonation',
    summary:
      'Caller sounds distressed, claims to be a close relative after an accident, asks for an urgent UPI transfer, and begs you not to tell parents.',
    interactionType: 'Phone call transcript',
    claimedIdentity: 'Family member',
    transcript: `Caller: Mom, please listen quickly, my phone broke and I'm calling from a stranger's number!
Me: Wait, Arjun? Your voice sounds strange—are you okay?
Caller: I had a bad bike accident near the flyover and hit another car. My throat hurts and I'm panicking. The other driver is threatening to call the police unless I pay ₹32,000 for his bumper repair right now.
Me: Let me call Dad and come there immediately!
Caller: No, please don't call Dad or tell anyone at home—he'll get so angry and my battery is at 2%. Just send ₹32,000 right now via UPI to this mechanic's number 98XXXXXX12 so they let me leave. Please hurry, I'm scared, just send it now and don't call my old number because the screen is shattered.`,
  },
  {
    id: 'bank-kyc-otp',
    title: 'Fake Bank KYC Suspension & OTP Demand',
    categoryLabel: 'Credential Phishing',
    summary:
      'SMS and follow-up message warns that your bank account will be blocked tonight unless you open an external link and share an OTP.',
    interactionType: 'SMS',
    claimedIdentity: 'Bank',
    transcript: `URGENT ALERT: Dear Customer, your NetBanking & Debit Card will be permanently SUSPENDED today at 6:00 PM due to pending PAN/KYC verification. Update immediately at http://kyc-secure-verify-portal.example/update to avoid ₹5,000 penalty and account freeze.

Follow-up WhatsApp from "Bank Support Desk":
Hello Sir, we sent the KYC verification code to your mobile. Please share the 6-digit OTP and open the link within 5 minutes so our officer can complete your account protection before the system locks it.`,
  },
  {
    id: 'fake-recruiter-fee',
    title: 'Fraudulent Recruiter Demanding Registration Fee',
    categoryLabel: 'Advance-Fee Job Fraud',
    summary:
      'Recruiter offers a high-paying remote role immediately without a real interview, then pressures for a refundable onboarding deposit.',
    interactionType: 'WhatsApp message',
    claimedIdentity: 'Employer / recruiter',
    transcript: `Hi! Congratulations—your profile has been shortlisted by Global Tech Solutions HR for a Remote Operations Specialist role (Salary ₹78,000/month, Work From Home).
Because we only have 2 seats left today, you don't need a technical interview. To lock your offer letter and dispatch your company laptop tonight, please pay the refundable ₹2,499 HR verification & security registration fee via UPI within 30 minutes.
Once you send the payment screenshot here, our director will release your joining letter immediately. Do not delay or your slot goes to the next candidate.`,
  },
  {
    id: 'fake-internship-certificate',
    title: 'Fake Internship Demanding Certificate & Registration Fee',
    categoryLabel: 'JobShield · Advance-Fee Internship Fraud',
    summary:
      'Unsolicited internship offer promises guaranteed placement and stipend with no interview, then demands a registration and certificate fee.',
    interactionType: 'WhatsApp message',
    claimedIdentity: 'Employer / recruiter',
    transcript: `Dear Student, congratulations! You have been directly selected for the Python & AI Remote Internship (Stipend ₹25,000/month + Assured PPO) with no technical interview required.
To confirm your internship seat and unlock your verified completion certificate ID before 6:00 PM today, please pay the mandatory ₹1,499 registration and certificate processing fee via UPI now.
Do not miss this final slot—reply with your transaction ID immediately.`,
  },
  {
    id: 'legit-job-interview',
    title: 'Legitimate Campus / Recruiter Interview Invite (Baseline)',
    categoryLabel: 'JobShield · Legitimate Recruitment Example',
    summary:
      'Standard corporate email scheduling a technical interview via an official careers portal with zero fees or urgency traps.',
    interactionType: 'Email',
    claimedIdentity: 'Employer / recruiter',
    isBenignExample: true,
    transcript: `Hi Priya, thank you for applying for the Software Engineer Intern role at Acme Cloud Systems through our official careers portal.
Our engineering team would like to schedule a 45-minute technical interview on Thursday at 3:00 PM IST via Google Meet. Please select a slot on your candidate dashboard or reply to careers@acmecloud.example with your availability. Note: Acme Cloud Systems never charges any registration, training, or certificate fee at any stage.`,
  },
  {
    id: 'benign-appointment-reminder',
    title: 'Routine Appointment Reminder (Baseline Check)',
    categoryLabel: 'Legitimate Communication Example',
    summary:
      'An ordinary medical clinic reminder with date, time, and reschedule instructions—no payment, OTP, secrecy, or threat.',
    interactionType: 'SMS',
    claimedIdentity: 'Unknown',
    isBenignExample: true,
    transcript: `City Dental Care Reminder: Your routine check-up with Dr. Nair is scheduled for tomorrow, Tuesday 10:30 AM at Suite 204. Please arrive 10 minutes early. To reschedule, call our clinic reception desk using the number listed on your appointment card or reply RESCHEDULE.`,
  },
];

export interface VerificationGuideItem {
  id: string;
  title: string;
  subtitle: string;
  realityCheck: string;
  steps: string[];
  neverDo: string;
}

export const VERIFICATION_GUIDES: VerificationGuideItem[] = [
  {
    id: 'police-government',
    title: 'Police, CBI, Customs & Government Officials',
    subtitle: 'How real law enforcement operates',
    realityCheck:
      'Real police, CBI, courts, and government agencies do NOT conduct "digital arrests" over WhatsApp or Skype, and never demand money transfers to clear your name.',
    steps: [
      'Hang up calmly. Genuine legal notices arrive through formal physical summons or local police station procedures—never via demands for instant UPI transfers.',
      'Do not trust uniforms, ID cards, or emblems shown on a video call—these are easily faked using backgrounds, props, or edited streams.',
      'Verify independently by visiting your nearest local police station in person or checking official government directories.',
    ],
    neverDo:
      'Never stay locked on a continuous video call or transfer a "verification deposit" to prove innocence.',
  },
  {
    id: 'bank-kyc',
    title: 'Bank, UPI & Card Security Alerts',
    subtitle: 'How legitimate banks verify your account',
    realityCheck:
      'Banks never ask for your OTP, ATM PIN, CVV, NetBanking password, or screen-sharing access to fix KYC or stop a suspicious transaction.',
    steps: [
      'Ignore links and phone numbers inside urgent SMS, WhatsApp, or email alerts.',
      'Look at the physical back of your bank debit/credit card or open your official banking app directly to find the real customer care number.',
      'Check your account status directly inside your official banking app or by visiting your nearest bank branch.',
    ],
    neverDo:
      'Never click shortened or unfamiliar KYC links, install screen-sharing apps, or read an OTP aloud.',
  },
  {
    id: 'family-emergency',
    title: 'Family & Friend Emergency Requests',
    subtitle: 'Defeating voice cloning and panic manipulation',
    realityCheck:
      'AI voice tools can mimic a loved one’s tone from short social-media clips, and scammers invent sudden accidents or arrests to stop you from thinking clearly.',
    steps: [
      'Hang up or pause—even if the caller begs you not to call anyone else.',
      'Call the family member directly on the phone number already saved in your contacts.',
      'If they do not answer immediately, call another close relative, spouse, or roommate to confirm where they actually are.',
      'Agree on a simple family safe-word or ask a personal question only the real person would know.',
    ],
    neverDo:
      'Never send emergency money to an unfamiliar third-party UPI ID or bank account without confirming via a saved contact.',
  },
  {
    id: 'recruiter-job',
    title: 'Employers, Recruiters, Jobs & Internships',
    subtitle: 'Spotting advance-fee job and internship scams',
    realityCheck:
      'Legitimate employers and internship programmes pay or train you fairly—they never ask candidates to pay a registration fee, certificate charge, laptop deposit, or verification fee to unlock an offer.',
    steps: [
      'Verify the company’s official careers website directly via a fresh web search (not links in the message).',
      'Check whether the recruiter’s email domain matches the real company domain rather than free webmail or messaging-only accounts.',
      'Be cautious of "no interview needed" or "pay within 30 minutes to hold your internship or job seat" pressure.',
    ],
    neverDo:
      'Never pay a refundable deposit, training fee, certificate charge, or equipment fee before signing a verified contract.',
  },
];

export const OFFICIAL_REPORTING_LINKS = [
  {
    label: 'National Cyber Crime Reporting Portal',
    url: 'https://cybercrime.gov.in/',
    description:
      'Official Indian Ministry of Home Affairs portal to report cyber fraud and online scams.',
  },
  {
    label: 'National Cybercrime Helpline: 1930',
    description:
      'Call 1930 immediately if money was transferred or banking details were exposed, so banks can attempt to freeze fraudulent funds.',
  },
  {
    label: 'National Emergency Number: 112',
    description:
      'Call 112 immediately if you face any immediate physical threat or personal safety emergency.',
  },
];
