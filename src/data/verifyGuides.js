export const VERIFY_GUIDES = [
  {
    id: 'verify-bank',
    icon: 'business-outline',
    title: { en: 'Bank Communications', kn: 'ಬ್ಯಾಂಕ್ ಸಂದೇಶಗಳು ಮತ್ತು ಕರೆಗಳು' },
    steps: {
      en: [
        'Hang up on urgent calls about blocked accounts or suspicious debits.',
        'Call the official customer care number printed on the back of your debit/credit card or passbook.',
        'Check alerts directly inside your official bank mobile app.',
      ],
      kn: [
        'ಖಾತೆ ಬಂದ್ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಕಡಿತದ ತುರ್ತು ಕರೆಗಳನ್ನು ಕಟ್ ಮಾಡಿ.',
        'ನಿಮ್ಮ ಕಾರ್ಡ್ ಹಿಂಭಾಗ ಅಥವಾ ಪಾಸ್‌ಬುಕ್‌ನಲ್ಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ನೀವೇ ಕರೆ ಮಾಡಿ.',
        'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ಎಚ್ಚರಿಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    redFlags: {
      en: ['Asking for OTP, MPIN, CVV, or KYC via external SMS link.', 'Caller insists you act within minutes without hanging up.'],
      kn: ['OTP, MPIN, CVV ಅಥವಾ ಬಾಹ್ಯ ಲಿಂಕ್ ಮೂಲಕ KYC ಕೇಳುವುದು.', 'ಕರೆ ಕಟ್ ಮಾಡದೆ ತಕ್ಷಣ ಮಾಡಲು ಒತ್ತಡ ಹೇರುವುದು.'],
    },
  },
  {
    id: 'verify-govt',
    icon: 'ribbon-outline',
    title: { en: 'Government Messages & Calls', kn: 'ಸರ್ಕಾರಿ ಸಂದೇಶಗಳು ಮತ್ತು ಕರೆಗಳು' },
    steps: {
      en: [
        'Check that official Indian government web portals end with .gov.in or .nic.in.',
        'Visit the relevant ministry or local office website directly instead of clicking SMS links.',
        'Verify any legal/police claim directly with your local police station.',
      ],
      kn: [
        'ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು .gov.in ಅಥವಾ .nic.in ನಿಂದ ಕೊನೆಯಾಗುವುದನ್ನು ಪರಿಶೀಲಿಸಿ.',
        'SMS ಲಿಂಕ್ ಒತ್ತುವ ಬದಲು ಸಂಬಂಧಿತ ಇಲಾಖೆಯ ವೆಬ್‌ಸೈಟ್‌ಗೆ ನೇರವಾಗಿ ಭೇಟಿ ನೀಡಿ.',
        'ಯಾವುದೇ ಕಾನೂನು/ಪೊಲೀಸ್ ವಿಷಯವನ್ನು ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    redFlags: {
      en: ['Threats of "digital arrest" over video calls.', 'Asking for money transfers to personal bank accounts or UPI IDs.'],
      kn: ['ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಬೆದರಿಕೆ.', 'ವೈಯಕ್ತಿಕ ಖಾತೆ ಅಥವಾ UPI ID ಗೆ ಹಣ ಕೇಳುವುದು.'],
    },
  },
  {
    id: 'verify-care',
    icon: 'headset-outline',
    title: { en: 'Customer Care Numbers', kn: 'ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆಗಳು' },
    steps: {
      en: [
        'Open the official company app or website first and go to "Help / Contact Us".',
        'Check invoices or physical cards for printed toll-free numbers.',
        'Avoid trusting numbers posted in public comment sections or unverified search ads.',
      ],
      kn: [
        'ಮೊದಲು ಅಧಿಕೃತ ಕಂಪನಿ ಆ್ಯಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ತೆರೆದು "Help / Contact Us" ನೋಡಿ.',
        'ಬಿಲ್ ಅಥವಾ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಮುದ್ರಿತವಾದ ಟೋಲ್-ಫ್ರೀ ಸಂಖ್ಯೆಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
        'ಸಾರ್ವಜನಿಕ ಕಾಮೆಂಟ್ ಅಥವಾ ಅಪರಿಚಿತ ಜಾಹೀರಾತು ಸಂಖ್ಯೆಗಳನ್ನು ನಂಬಬೇಡಿ.',
      ],
    },
    redFlags: {
      en: ['Agent demands remote-control app installation.', 'Requests a small payment to "unlock" your refund.'],
      kn: ['ರಿಮೋಟ್-ಕಂಟ್ರೋಲ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುವುದು.', 'ಮರುಪಾವತಿ ಪಡೆಯಲು ಸಣ್ಣ ಪಾವತಿ ಕೇಳುವುದು.'],
    },
  },
  {
    id: 'verify-jobs',
    icon: 'briefcase-outline',
    title: { en: 'Job & Internship Offers', kn: 'ಉದ್ಯೋಗ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್ ಕೊಡುಗೆಗಳು' },
    steps: {
      en: [
        'Check whether the HR email uses the company’s genuine domain (not free personal Gmail).',
        'Look up the job opening on the company’s official careers page.',
        'Search the company name along with words like "scam" or "review" independently.',
      ],
      kn: [
        'HR ಇಮೇಲ್ ಕಂಪನಿಯ ಅಧಿಕೃತ ಡೊಮೇನ್ ಬಳಸುತ್ತಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
        'ಕಂಪನಿಯ ಅಧಿಕೃತ Careers ಪುಟದಲ್ಲಿ ಉದ್ಯೋಗದ ವಿವರ ಹುಡುಕಿ.',
        'ಕಂಪನಿಯ ಹೆಸರಿನ ಜೊತೆ "scam" ಅಥವಾ "review" ಎಂದು ಪ್ರತ್ಯೇಕವಾಗಿ ಹುಡುಕಿ.',
      ],
    },
    redFlags: {
      en: ['Any registration, training, or task deposit fee.', 'Guaranteed high daily earnings with zero interview.'],
      kn: ['ಯಾವುದೇ ನೋಂದಣಿ, ತರಬೇತಿ ಅಥವಾ ಟಾಸ್ಕ್ ಠೇವಣಿ ಶುಲ್ಕ.', 'ಸಂದರ್ಶನವಿಲ್ಲದೆ ಖಚಿತ ಹೆಚ್ಚಿನ ದೈನಂದಿನ ಆದಾಯ.'],
    },
  },
  {
    id: 'verify-websites',
    icon: 'globe-outline',
    title: { en: 'Websites & Links', kn: 'ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು ಲಿಂಕ್‌ಗಳು' },
    steps: {
      en: [
        'Inspect the exact main domain right before the first single slash (/).',
        'Type known official addresses directly into your browser.',
        'Run unfamiliar links through CyberSafe URL Checker first without opening them.',
      ],
      kn: [
        'ಮೊದಲ slash (/) ಗೆ ಮುಂಚಿರುವ ನಿಖರ ಮುಖ್ಯ ಡೊಮೇನ್ ಅನ್ನು ಪರಿಶೀಲಿಸಿ.',
        'ಪರಿಚಿತ ಅಧಿಕೃತ ವಿಳಾಸಗಳನ್ನು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನೀವೇ ಟೈಪ್ ಮಾಡಿ.',
        'ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳನ್ನು ತೆರೆಯದೆ CyberSafe URL ಪರಿಶೀಲಕದಲ್ಲಿ ನೋಡಿ.',
      ],
    },
    redFlags: {
      en: ['Spelling tricks like `0` instead of `o` or `1` instead of `l`.', 'Shortened links or IP numbers in banking/govt messages.'],
      kn: ['`o` ಬದಲಿಗೆ `0` ಅಥವಾ `l` ಬದಲಿಗೆ `1` ನಂತಹ ಕಾಗುಣಿತ ಮೋಸಗಳು.', 'ಬ್ಯಾಂಕ್/ಸರ್ಕಾರಿ ಸಂದೇಶಗಳಲ್ಲಿ ಚಿಕ್ಕ ಲಿಂಕ್ ಅಥವಾ IP ಸಂಖ್ಯೆ.'],
    },
  },
  {
    id: 'verify-payments',
    icon: 'card-outline',
    title: { en: 'Payment Requests', kn: 'ಪಾವತಿ ವಿನಂತಿಗಳು' },
    steps: {
      en: [
        'If a friend or relative messages asking for money, call them on their known phone number first.',
        'Confirm whether the UPI screen says "Paying" or "Receiving" before entering a PIN.',
        'Verify invoice details directly with the merchant or service provider.',
      ],
      kn: [
        'ಸ್ನೇಹಿತರು ಅಥವಾ ಸಂಬಂಧಿಕರು ಹಣ ಕೇಳಿ ಸಂದೇಶ ಕಳುಹಿಸಿದರೆ, ಮೊದಲು ಅವರ ಹಳೆಯ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.',
        'PIN ಹಾಕುವ ಮೊದಲು ಪರದೆಯ ಮೇಲೆ ಪಾವತಿ ವಿವರಗಳನ್ನು ಸರಿಯಾಗಿ ಪರಿಶೀಲಿಸಿ.',
        'ವ್ಯಾಪಾರಿ ಅಥವಾ ಸೇವಾ ಸಂಸ್ಥೆಯೊಂದಿಗೆ ನೇರವಾಗಿ ಬಿಲ್ ವಿವರ ಖಚಿತಪಡಿಸಿ.',
      ],
    },
    redFlags: {
      en: ['Asking you to enter your UPI PIN or scan a QR code to receive money.', 'Urgency refusing a voice call ("no network", "in surgery").'],
      kn: ['ಹಣ ಪಡೆಯಲು UPI PIN ಅಥವಾ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಕೇಳುವುದು.', 'ಧ್ವನಿ ಕರೆ ಮಾಡಲು ನಿರಾಕರಿಸಿ ತುರ್ತು ಒತ್ತಡ ಹೇರುವುದು.'],
    },
  },
  {
    id: 'verify-investment',
    icon: 'trending-up-outline',
    title: { en: 'Investment Opportunities', kn: 'ಹೂಡಿಕೆ ಅವಕಾಶಗಳು' },
    steps: {
      en: [
        'Verify whether the broker or advisor is registered with SEBI via official regulatory portals.',
        'Discuss large financial decisions with a trusted family member or independent advisor.',
        'Use only official, well-known apps from verified app stores.',
      ],
      kn: [
        'ಬ್ರೋಕರ್ ಅಥವಾ ಸಲಹೆಗಾರರು SEBI ನಲ್ಲಿ ನೋಂದಾಯಿತರಾಗಿದ್ದಾರೆಯೇ ಎಂದು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
        'ದೊಡ್ಡ ಆರ್ಥಿಕ ನಿರ್ಧಾರಗಳನ್ನು ಕುಟುಂಬದವರು ಅಥವಾ ಸ್ವತಂತ್ರ ಸಲಹೆಗಾರರೊಂದಿಗೆ ಚರ್ಚಿಸಿ.',
        'ಅಧಿಕೃತ ಆ್ಯಪ್ ಸ್ಟೋರ್‌ನಿಂದ ಪರಿಚಿತ ಆ್ಯಪ್‌ಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ.',
      ],
    },
    redFlags: {
      en: ['Promises of guaranteed, risk-free monthly profits.', 'Being told to transfer funds to unrelated personal bank accounts.'],
      kn: ['ಅಪಾಯವಿಲ್ಲದೆ ಖಚಿತ ಮಾಸಿಕ ಲಾಭದ ಭರವಸೆ.', 'ಸಂಬಂಧವಿಲ್ಲದ ವೈಯಕ್ತಿಕ ಖಾತೆಗಳಿಗೆ ಹಣ ವರ್ಗಾಯಿಸಲು ಹೇಳುವುದು.'],
    },
  },
];
