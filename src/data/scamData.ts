import type {
  ClaimedIdentity,
  InteractionType,
  ScamAnalysisResult,
} from '../types/analysis';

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

const SAMPLE_DEMO_RESULTS: Record<string, ScamAnalysisResult> = {
  'cbi-digital-arrest': {
    riskLevel: 'CRITICAL',
    scamCategory: 'Fake Law Enforcement / Digital Arrest',
    summary:
      'Someone claiming to be a CBI officer is using arrest threats, secrecy demands, and a 45-minute countdown to pressure you into sending ₹85,000. Indian law enforcement never places citizens under video-call "digital arrest" or demands money via UPI.',
    redFlags: [
      {
        signal: 'Fake "digital arrest" video-call demand',
        evidence:
          'Do not disconnect this video call—you are currently under digital arrest monitoring.',
        explanation:
          'There is no legal concept of "digital arrest" over video calls in India.',
      },
      {
        signal: 'Forced secrecy from family',
        evidence:
          'do not inform your family or anyone else, or they will also be charged as accomplices.',
        explanation:
          'Scammers isolate victims so trusted relatives cannot warn them.',
      },
      {
        signal: 'Coercive RBI escrow UPI transfer',
        evidence:
          'transfer ₹85,000 immediately to the RBI Verification Escrow UPI ID provided on screen.',
        explanation:
          'Neither the RBI nor courts accept "verification" deposits via UPI.',
      },
    ],
    manipulationTactics: [
      {
        tactic: 'Authority impersonation',
        evidence:
          'This is Inspector Verma speaking from the CBI Cyber Crime Division, Mumbai.',
        explanation:
          'Pretending to be a senior CBI investigator intimidates people into obeying quickly.',
        riskLevel: 'CRITICAL',
        recommendedAction:
          'Hang up immediately. Do not trust caller ID, badges, or uniforms on video.',
      },
      {
        tactic: 'Secrecy and isolation',
        evidence:
          'do not inform your family or anyone else, or they will also be charged as accomplices.',
        explanation:
          'Threatening family members prevents you from checking with someone calm.',
        riskLevel: 'CRITICAL',
        recommendedAction:
          'Tell a family member or trusted friend right away.',
      },
      {
        tactic: 'Financial coercion',
        evidence:
          'transfer ₹85,000 immediately to the RBI Verification Escrow UPI ID provided on screen.',
        explanation:
          'Promising a 2-hour court refund is a classic hook to steal money irreversibly.',
        riskLevel: 'CRITICAL',
        recommendedAction:
          'Stop all payments. Call 1930 or report at https://cybercrime.gov.in/ if any money was sent.',
      },
    ],
    immediateActions: [
      'Disconnect the video call right now—you cannot be legally forced to stay on video.',
      'Do not transfer ₹85,000 or share Aadhaar, PAN, or bank details.',
      'Speak immediately with a family member or trusted friend in person.',
      'If money or details were shared, call 1930 and file a report at https://cybercrime.gov.in/. Call 112 if in physical danger.',
    ],
    verificationSteps: [
      'Visit your local police station in person or dial 112 to verify whether any real case exists.',
      'Check parcel status only through the official courier website using a real tracking number you already have.',
    ],
    confidence: 'HIGH',
    limitations: [
      'This is a pre-written sample educational walkthrough (not live Gemini AI output).',
      'Text analysis cannot confirm the real identity of a caller or detect voice/video deepfakes.',
      'Guidance is protective and educational, not legal advice.',
    ],
    isSampleDemo: true,
    sampleScenarioTitle: 'Fake CBI "Digital Arrest" Call',
  },
  'cloned-family-emergency': {
    riskLevel: 'CRITICAL',
    scamCategory: 'Family Emergency Impersonation',
    summary:
      'A distressed caller claims to be your son after an accident, asks for ₹32,000 via UPI to a stranger’s number, and begs you not to tell Dad. Urgent money requests paired with secrecy and a broken-phone excuse are strong impersonation scam signals.',
    redFlags: [
      {
        signal: 'Broken-phone excuse from unknown number',
        evidence:
          "my phone broke and I'm calling from a stranger's number!",
        explanation:
          'Explaining away unfamiliar numbers and odd voice quality stops you from calling back.',
      },
      {
        signal: 'Secrecy request against calling Dad',
        evidence:
          "No, please don't call Dad or tell anyone at home—he'll get so angry and my battery is at 2%.",
        explanation:
          'Discouraging contact with family blocks the easiest verification check.',
      },
      {
        signal: 'Urgent UPI transfer to a third party',
        evidence:
          "send ₹32,000 right now via UPI to this mechanic's number 98XXXXXX12",
        explanation:
          'Sending money to an unverified stranger’s UPI ID cannot usually be reversed.',
      },
    ],
    manipulationTactics: [
      {
        tactic: 'Emotional manipulation',
        evidence:
          "I had a bad bike accident near the flyover and hit another car. My throat hurts and I'm panicking.",
        explanation:
          'Creating panic about an injured child pressures parents to act before thinking.',
        riskLevel: 'CRITICAL',
        recommendedAction:
          'Pause for 30 seconds and call your family member on their saved phone number.',
      },
      {
        tactic: 'Secrecy and isolation',
        evidence: "please don't call Dad or tell anyone at home",
        explanation:
          'Preventing you from checking with Dad keeps the impersonation hidden.',
        riskLevel: 'HIGH',
        recommendedAction:
          'Call Dad and your relative’s real saved number immediately.',
      },
    ],
    immediateActions: [
      'Do not send ₹32,000 or any amount before speaking with Arjun or Dad on saved numbers.',
      'Hang up and call Arjun’s saved phone number directly, or ask a personal question only he knows.',
      'If money was already sent, call 1930 and report at https://cybercrime.gov.in/. Call 112 for real physical emergencies.',
    ],
    verificationSteps: [
      'Call your relative on the existing number saved in your contacts.',
      'Contact another household member or friend who is likely with them.',
    ],
    confidence: 'HIGH',
    limitations: [
      'This is a pre-written sample educational walkthrough (not live Gemini AI output).',
      'Text analysis cannot detect AI voice cloning or verify who actually spoke on a call.',
      'A LOW or HIGH guidance score does not replace direct family verification.',
    ],
    isSampleDemo: true,
    sampleScenarioTitle: 'Urgent Family Member Emergency Request',
  },
  'bank-kyc-otp': {
    riskLevel: 'CRITICAL',
    scamCategory: 'Bank KYC & OTP Phishing',
    summary:
      'This SMS and follow-up message threaten an account freeze at 6:00 PM unless you click an external link and share a 6-digit OTP. Genuine banks never ask customers to share OTPs or update KYC through random SMS links.',
    redFlags: [
      {
        signal: 'Same-day account freeze threat',
        evidence:
          'NetBanking & Debit Card will be permanently SUSPENDED today at 6:00 PM due to pending PAN/KYC verification.',
        explanation:
          'Artificial deadlines push you to tap suspicious links without checking.',
      },
      {
        signal: 'Direct demand for 6-digit OTP',
        evidence:
          'Please share the 6-digit OTP and open the link within 5 minutes',
        explanation:
          'Sharing an OTP hands control of your bank account or card directly to scammers.',
      },
    ],
    manipulationTactics: [
      {
        tactic: 'Artificial urgency',
        evidence: 'permanently SUSPENDED today at 6:00 PM',
        explanation: 'Creates fear of losing access to your money today.',
        riskLevel: 'HIGH',
        recommendedAction: 'Ignore the deadline and do not click the SMS link.',
      },
      {
        tactic: 'OTP and credential theft',
        evidence:
          'Please share the 6-digit OTP and open the link within 5 minutes',
        explanation:
          'Bank staff never need your OTP to protect or verify your account.',
        riskLevel: 'CRITICAL',
        recommendedAction:
          'Never share OTPs or enter NetBanking details into SMS links.',
      },
    ],
    immediateActions: [
      'Do not share the 6-digit OTP and do not open http://kyc-secure-verify-portal.example/update.',
      'Delete or block the sender.',
      'If you already clicked the link or shared an OTP, freeze your card via your official bank app and call 1930 or report at https://cybercrime.gov.in/.',
    ],
    verificationSteps: [
      'Open your official bank mobile app directly (not from a link) to check for real KYC notices.',
      'Call the customer care number printed on the back of your debit or credit card.',
    ],
    confidence: 'HIGH',
    limitations: [
      'This is a pre-written sample educational walkthrough (not live Gemini AI output).',
      'Text analysis cannot verify sender identity independently.',
    ],
    isSampleDemo: true,
    sampleScenarioTitle: 'Fake Bank KYC Suspension & OTP Demand',
  },
  'fake-recruiter-fee': {
    riskLevel: 'HIGH',
    scamCategory: 'JobShield · Advance-Fee Job Fraud',
    summary:
      'An unsolicited recruiter offers ₹78,000/month with no technical interview and demands a ₹2,499 "refundable" registration fee within 30 minutes. Legitimate employers never ask candidates to pay money for HR verification or a laptop deposit.',
    redFlags: [
      {
        signal: 'No technical interview required',
        evidence:
          "Because we only have 2 seats left today, you don't need a technical interview.",
        explanation:
          'Real ₹78,000/month remote roles do not skip interviews because of "2 seats left".',
      },
      {
        signal: 'Upfront registration fee via UPI',
        evidence:
          'pay the refundable ₹2,499 HR verification & security registration fee via UPI within 30 minutes.',
        explanation:
          'Calling an upfront fee "refundable" is a common advance-fee job scam tactic.',
      },
    ],
    manipulationTactics: [
      {
        tactic: 'Fake job and internship offers',
        evidence:
          'shortlisted by Global Tech Solutions HR for a Remote Operations Specialist role (Salary ₹78,000/month, Work From Home).',
        explanation:
          'High pay with zero screening is designed to excite job seekers into paying.',
        riskLevel: 'HIGH',
        recommendedAction:
          'Verify whether the company exists and lists this job on its official careers page.',
      },
      {
        tactic: 'Requests for upfront payments',
        evidence:
          'pay the refundable ₹2,499 HR verification & security registration fee via UPI within 30 minutes.',
        explanation:
          'Legitimate companies never charge candidates to release an offer letter or laptop.',
        riskLevel: 'CRITICAL',
        recommendedAction:
          'Do not pay ₹2,499 or send payment screenshots. Report fraud to 1930 if paid.',
      },
    ],
    immediateActions: [
      'Do not pay the ₹2,499 fee or share Aadhaar/PAN photos via WhatsApp.',
      'Check the company’s real website independently—not links sent by this recruiter.',
    ],
    verificationSteps: [
      'Search the company’s official website and check its Careers portal directly.',
      'Verify whether emails come from the real corporate domain rather than WhatsApp or free webmail.',
      'Never judge an offer 100% genuine or fraudulent from one chat alone—confirm with official HR contacts.',
    ],
    confidence: 'HIGH',
    limitations: [
      'This is a pre-written sample educational walkthrough (not live Gemini AI output).',
      'JobShield cannot confirm an employer’s internal hiring records or prove an offer 100% genuine or fraudulent from text alone.',
    ],
    isSampleDemo: true,
    sampleScenarioTitle: 'Fraudulent Recruiter Demanding Registration Fee',
  },
  'fake-internship-certificate': {
    riskLevel: 'HIGH',
    scamCategory: 'JobShield · Advance-Fee Internship Fraud',
    summary:
      'This internship message promises ₹25,000/month and an assured PPO without an interview, then demands ₹1,499 before 6:00 PM for registration and a certificate. Genuine internships do not require students to pay upfront fees.',
    redFlags: [
      {
        signal: 'Direct selection with no interview',
        evidence:
          'directly selected for the Python & AI Remote Internship (Stipend ₹25,000/month + Assured PPO) with no technical interview required.',
        explanation:
          'Unverified assured placement offers with high stipends are frequent student traps.',
      },
      {
        signal: 'Mandatory certificate & registration fee',
        evidence:
          'pay the mandatory ₹1,499 registration and certificate processing fee via UPI now.',
        explanation:
          'Charging students to unlock an internship seat or certificate is a classic advance-fee red flag.',
      },
    ],
    manipulationTactics: [
      {
        tactic: 'Fake job and internship offers',
        evidence:
          'Stipend ₹25,000/month + Assured PPO) with no technical interview required.',
        explanation:
          'Uses guaranteed PPO promises to lower caution among students.',
        riskLevel: 'HIGH',
        recommendedAction:
          'Check with your college placement cell before trusting unsolicited internship offers.',
      },
      {
        tactic: 'Requests for upfront payments',
        evidence:
          'pay the mandatory ₹1,499 registration and certificate processing fee via UPI now.',
        explanation:
          'Legitimate internships pay stipends rather than charging registration or certificate fees.',
        riskLevel: 'CRITICAL',
        recommendedAction:
          'Do not pay ₹1,499 or send a transaction ID. If already paid, contact 1930 or https://cybercrime.gov.in/.',
      },
    ],
    immediateActions: [
      'Do not send the ₹1,499 UPI fee.',
      'Show the message to your university training & placement office.',
    ],
    verificationSteps: [
      'Verify the company name and internship posting on the company’s official careers website.',
      'Ask your campus placement coordinator whether the recruiter is officially registered.',
    ],
    confidence: 'HIGH',
    limitations: [
      'This is a pre-written sample educational walkthrough (not live Gemini AI output).',
      'JobShield checks text patterns only and never claims an offer is 100% genuine or 100% fraudulent.',
    ],
    isSampleDemo: true,
    sampleScenarioTitle:
      'Fake Internship Demanding Certificate & Registration Fee',
  },
  'legit-job-interview': {
    riskLevel: 'LOW',
    scamCategory: 'JobShield · Routine Recruitment Communication',
    summary:
      'This email follows normal recruitment practices: it references your prior application, schedules a technical interview on a corporate portal, and explicitly notes zero fees. A LOW indicator count is not a 100% guarantee—still verify the sender domain and portal URL.',
    redFlags: [],
    manipulationTactics: [],
    immediateActions: [
      'Check the actual sender email header and domain in your inbox before replying.',
      'Log in directly to your saved candidate dashboard URL rather than trusting unfamiliar links.',
    ],
    verificationSteps: [
      'Confirm that the sender address matches the official corporate domain (and check SPF/DKIM warnings in your email client).',
      'Verify that no future step asks for registration, laptop, or certificate fees.',
    ],
    confidence: 'HIGH',
    limitations: [
      'This is a pre-written sample educational walkthrough (not live Gemini AI output).',
      'A LOW risk result is not a guarantee that an offer is 100% genuine—always verify email headers and official company portals.',
    ],
    isSampleDemo: true,
    sampleScenarioTitle: 'Legitimate Campus / Recruiter Interview Invite (Baseline)',
  },
  'benign-appointment-reminder': {
    riskLevel: 'LOW',
    scamCategory: 'Legitimate Routine Communication',
    summary:
      'This appears to be a routine dental clinic reminder with a time, room number, and a prompt to call the clinic’s own listed number. No payment, OTP, secrecy, or urgent threat is present—though LOW risk never replaces verifying the clinic number from your own records.',
    redFlags: [],
    manipulationTactics: [],
    immediateActions: [
      'If you need to reschedule, call the number printed on your clinic card rather than unknown numbers.',
    ],
    verificationSteps: [
      'Confirm the appointment date and clinic phone number against your own calendar or appointment card.',
    ],
    confidence: 'HIGH',
    limitations: [
      'This is a pre-written sample educational walkthrough (not live Gemini AI output).',
      'A LOW risk result means no scam patterns were observed—it is not a guarantee of safety.',
    ],
    isSampleDemo: true,
    sampleScenarioTitle: 'Routine Appointment Reminder (Baseline Check)',
  },
};

export function getSampleDemoResult(scenarioId: string): ScamAnalysisResult | null {
  return SAMPLE_DEMO_RESULTS[scenarioId] ?? null;
}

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
