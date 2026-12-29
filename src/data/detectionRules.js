// Pure JS detection rule datasets — no React Native imports.
// Used by src/logic/messageAnalyzer.js and src/logic/urlAnalyzer.js.

export const MESSAGE_RULES = [
  {
    id: 'urgency_block',
    severity: 'medium',
    weight: 22,
    patterns: [
      /\b(urgent|immediately|right now|act now|within \d+\s*(hours?|hrs?|minutes?|mins?)|last warning|final notice|today only|expire[sd]?\s+today)\b/gi,
      /\b(account|card|sim|wallet|upi|net\s?banking|pan|aadhaar|electricity|power)\s+(will be|has been|is|got|may be)\s+(blocked|suspended|deactivated|frozen|disconnected|closed|terminated)\b/gi,
      /\b(blocked|suspended|disconnected|deactivated)\s+(within|today|tonight|soon)\b/gi,
      /(ಖಾತೆ.{0,18}(ಸ್ಥಗಿತ|ಬಂದ್)|ತಕ್ಷಣ|ಕೊನೆಯ ಎಚ್ಚರಿಕೆ)/gi,
    ],
  },
  {
    id: 'otp_pin_request',
    severity: 'high',
    weight: 45,
    patterns: [
      /\b(share|send|enter|tell|provide|forward|confirm|verify|type)\s+(your|the|me|us)?\s*(?:\d+[-\s]?digit\s+)?(otp|one[\s-]?time[\s-]?password|upi[\s-]?pin|mpin|pin|cvv|password|passcode|atm[\s-]?pin)\b/gi,
      /\b(otp|upi[\s-]?pin|mpin|cvv)\s+(required|needed|is must|to verify|to cancel|for refund|to receive)\b/gi,
      /\benter\s+(your\s+)?(upi\s+)?pin\s+to\s+receive\b/gi,
      /(otp|ಪಿನ್|ಪಾಸ್‌ವರ್ಡ್).{0,20}(ಕಳುಹಿಸಿ|ಹೇಳಿ|ಹಂಚಿಕೊಳ್ಳಿ|ನೀಡಿ)/gi,
    ],
  },
  {
    id: 'unexpected_payment',
    severity: 'medium',
    weight: 28,
    patterns: [
      /\b(registration|processing|verification|refundable|security|release|clearance|delivery|customs|joining|activation|training)\s+(fee|fees|charge|charges|amount|deposit)\b/gi,
      /\b(pay|transfer|send|deposit)\s+(rs\.?|inr|₹)?\s*\d[\d,]*/gi,
      /\b(collect\s+request|approve\s+(the\s+)?(payment|request|mandate)|scan\s+(this|the)?\s*qr\s*(code)?\s*to\s*(receive|get|claim))\b/gi,
      /(ನೋಂದಣಿ ಶುಲ್ಕ|ಪಾವತಿಸಿ|ಹಣ ಕಳುಹಿಸಿ|qr\s*ಕೋಡ್.{0,15}ಸ್ಕ್ಯಾನ್)/gi,
    ],
  },
  {
    id: 'fake_kyc',
    severity: 'high',
    weight: 38,
    patterns: [
      /\b(update|complete|verify|re[\s-]?verify|submit|link)\s+(your\s+)?(kyc|e[\s-]?kyc|pan|aadhaar|aadhar)\b/gi,
      /\b(kyc|pan|aadhaar|aadhar)\s+(update|verification|expired|pending|suspended|not updated|incomplete)\b/gi,
      /\b(account\s+kyc|sim\s+kyc|wallet\s+kyc|kyc\s+link)\b/gi,
      /(ಕೆವೈಸಿ|kyc\s*ನವೀಕರಿಸಿ|ಆಧಾರ್\s*ಲಿಂಕ್)/gi,
    ],
  },
  {
    id: 'prize_lottery',
    severity: 'medium',
    weight: 32,
    patterns: [
      /\b(congratulations|congrats|winner|won|selected)\b.{0,45}\b(lottery|prize|jackpot|crore|lakh|cashback|reward|gift|kbc|lucky\s*draw|iphone|car)\b/gi,
      /\b(claim\s+(your\s+)?(prize|reward|bonus|cashback|gift|refund))\b/gi,
      /\b(free\s+(gift|recharge|voucher|bonus|cashback)|bumper\s+prize)\b/gi,
      /(ಲಾಟರಿ|ಬಹುಮಾನ|ಗೆದ್ದಿದ್ದೀರಿ)/gi,
    ],
  },
  {
    id: 'fake_job',
    severity: 'medium',
    weight: 32,
    patterns: [
      /\b(earn|make)\s+(rs\.?|inr|₹)?\s*\d[\d,]*\s*(per|a|\/)\s*(day|hour|week|month)\b/gi,
      /\b(part[\s-]?time|work[\s-]?from[\s-]?home|wfh|online)\s+(job|task|income|typing)\b.{0,50}\b(fee|deposit|telegram|whatsapp|guaranteed|daily\s*pay|like\s*and\s*earn|rating)\b/gi,
      /\b(guaranteed\s+(job|internship|placement|income|return)|instant\s+(selection|hiring)|no\s+interview\s+job|prepaid\s+task)\b/gi,
      /(ಮನೆಯಿಂದ ಕೆಲಸ|ದಿನಕ್ಕೆ.{0,12}ಸಂಪಾದಿಸಿ|ಉದ್ಯೋಗ ಶುಲ್ಕ)/gi,
    ],
  },
  {
    id: 'impersonation',
    severity: 'medium',
    weight: 22,
    patterns: [
      /\b(rbi|reserve\s+bank|sbi|hdfc|icici|axis\s+bank|pnb|canara|bob|bank\s+of\s+india|income\s+tax|uidai|epfo|trai|cbi|ed\b|cyber\s+cell|narcotics|customs|mumbai\s+police|delhi\s+police|supreme\s+court|bescom|electricity\s+board)\b/gi,
      /\b(calling\s+from\s+(the\s+)?(police|cbi|bank|customs|cyber)|dear\s+(valuable\s+)?customer)\b/gi,
      /(ಪೊಲೀಸ್|ಸಿಬಿಐ|ಆರ್‌ಬಿಐ|ಬ್ಯಾಂಕ್\s*ಅಧಿಕಾರಿ|ವಿದ್ಯುತ್\s*ಇಲಾಖೆ)/gi,
    ],
  },
  {
    id: 'unknown_app',
    severity: 'high',
    weight: 45,
    patterns: [
      /\b(install|download|open)\b.{0,35}\b(\.apk|apk\s*file|anydesk|teamviewer|quicksupport|rustdesk|airdroid|screen[\s-]?share|support\s*app|remote\s*app)\b/gi,
      /\b(anydesk|teamviewer|quicksupport|rustdesk|\.apk)\b/gi,
      /\b(share\s+(your\s+)?screen|give\s+remote\s+access)\b/gi,
      /(apk\s*ಫೈಲ್|ಸ್ಕ್ರೀನ್\s*ಶೇರ್|ಇನ್‌ಸ್ಟಾಲ್\s*ಮಾಡಿ)/gi,
    ],
  },
  {
    id: 'suspicious_link',
    severity: 'medium',
    weight: 24,
    patterns: [
      /https?:\/\/[^\s"'<>]+/gi,
      /\b(?:bit\.ly|tinyurl\.com|t\.co|cutt\.ly|rb\.gy|is\.gd|shorturl\.at|tiny\.cc|goo\.gl|ow\.ly)\/[^\s"'<>]*/gi,
      /\b\d{1,3}(?:\.\d{1,3}){3}(?::\d+)?(?:\/[^\s"'<>]*)?\b/g,
    ],
  },
  {
    id: 'threat_manipulation',
    severity: 'high',
    weight: 45,
    patterns: [
      /\b(digital\s+arrest|arrest\s+warrant|non[\s-]?bailable|money\s+laundering|illegal\s+parcel|drugs?\s+found|fir\s+(filed|registered)|stay\s+on\s+(the\s+)?(video|skype|call)|do\s+not\s+(tell|inform|disconnect))\b/gi,
      /\b(legal\s+action|court\s+case|police\s+complaint|leak\s+(your\s+)?(photos?|videos?|contacts?)|blackmail|pay\s+or\s+else)\b/gi,
      /(ಡಿಜಿಟಲ್\s*ಅರೆಸ್ಟ್|ಬಂಧನ|ಕಾನೂನು\s*ಕ್ರಮ|ಯಾರಿಗೂ\s*ಹೇಳಬೇಡಿ|ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್)/gi,
    ],
  },
];

export const SAMPLE_MESSAGES = [
  {
    id: 'otp',
    labelKey: 'messageAnalyzer.sampleOtp',
    text: 'Dear customer, your refund of Rs 4,999 is pending. Please share the 6-digit OTP sent to your mobile immediately to receive the money in your bank account.',
  },
  {
    id: 'kyc',
    labelKey: 'messageAnalyzer.sampleKyc',
    text: 'URGENT: Your SBI account will be blocked today because your KYC is expired. Update KYC immediately at http://sb1-kyc-verify.xyz/login or contact customer care.',
  },
  {
    id: 'prize',
    labelKey: 'messageAnalyzer.samplePrize',
    text: 'Congratulations! Your mobile number won Rs 25,00,000 in the KBC lucky draw. Pay Rs 999 processing fee to claim your prize today.',
  },
  {
    id: 'job',
    labelKey: 'messageAnalyzer.sampleJob',
    text: 'Work from home! Earn Rs 5000 per day by simple online rating tasks. Instant selection, pay Rs 500 refundable registration fee to start on Telegram.',
  },
  {
    id: 'normal',
    labelKey: 'messageAnalyzer.sampleNormal',
    text: 'Hi Amma, I reached college safely. Will come home by 6:30 pm after lab class. Please keep dinner ready.',
  },
];

export const URL_SHORTENERS = [
  'bit.ly',
  'tinyurl.com',
  't.co',
  'cutt.ly',
  'rb.gy',
  'is.gd',
  'shorturl.at',
  'tiny.cc',
  'goo.gl',
  'ow.ly',
  'buff.ly',
  'rebrand.ly',
  'shorte.st',
  's.id',
  'clck.ru',
  'u.to',
];

export const HIGH_RISK_TLDS = [
  'xyz',
  'top',
  'click',
  'loan',
  'zip',
  'shop',
  'buzz',
  'rest',
  'gq',
  'tk',
  'ml',
  'cf',
  'ga',
  'work',
  'support',
  'online',
  'site',
  'live',
  'info',
];

// Official domains mapped so legitimate domains are NOT falsely flagged as lookalikes.
export const KNOWN_BRANDS = [
  { brand: 'sbi', tokens: ['sbi', 'onlinesbi', 'yonosbi', 'sb1'], official: ['sbi.co.in', 'onlinesbi.sbi', 'statebankofindia.com'] },
  { brand: 'hdfc', tokens: ['hdfc', 'hdfcbank'], official: ['hdfcbank.com'] },
  { brand: 'icici', tokens: ['icici', 'icicibank'], official: ['icicibank.com'] },
  { brand: 'axis', tokens: ['axisbank', 'axis-bank'], official: ['axisbank.com'] },
  { brand: 'pnb', tokens: ['pnbindia', 'pnb-bank', 'pnbkyc'], official: ['pnbindia.in'] },
  { brand: 'canara', tokens: ['canarabank'], official: ['canarabank.com'] },
  { brand: 'paytm', tokens: ['paytm', 'p4ytm', 'paytmm'], official: ['paytm.com'] },
  { brand: 'phonepe', tokens: ['phonepe', 'ph0nepe', 'phonepay'], official: ['phonepe.com'] },
  { brand: 'gpay', tokens: ['gpay', 'googlepay'], official: ['pay.google.com', 'google.com'] },
  { brand: 'uidai', tokens: ['uidai', 'aadhaar', 'aadhar'], official: ['uidai.gov.in', 'myaadhaar.uidai.gov.in'] },
  { brand: 'incometax', tokens: ['incometax', 'itrefund'], official: ['incometax.gov.in', 'incometaxindia.gov.in'] },
  { brand: 'indiapost', tokens: ['indiapost', 'ind1apost'], official: ['indiapost.gov.in'] },
  { brand: 'cybercrime', tokens: ['cybercrime'], official: ['cybercrime.gov.in'] },
  { brand: 'amazon', tokens: ['amazon', 'amaz0n', 'arnazon'], official: ['amazon.in', 'amazon.com'] },
  { brand: 'flipkart', tokens: ['flipkart', 'fl1pkart'], official: ['flipkart.com'] },
  { brand: 'irctc', tokens: ['irctc', '1rctc'], official: ['irctc.co.in'] },
  { brand: 'whatsapp', tokens: ['whatsapp', 'whatsap'], official: ['whatsapp.com', 'wa.me'] },
];

export const SUSPICIOUS_URL_PARAMS = [
  'otp',
  'pin',
  'mpin',
  'upi',
  'kyc',
  'cvv',
  'password',
  'passwd',
  'pwd',
  'login',
  'verify',
  'verification',
  'redirect',
  'redirect_uri',
  'next',
  'returnurl',
  'token',
  'refund',
  'pan',
  'aadhaar',
  'account',
];

export const SAMPLE_URLS = [
  { id: 'safe', labelKey: 'urlChecker.sampleSafe', url: 'https://www.wikipedia.org/wiki/India' },
  { id: 'shortener', labelKey: 'urlChecker.sampleShortener', url: 'https://bit.ly/3exampleKYC' },
  { id: 'ip', labelKey: 'urlChecker.sampleIp', url: 'http://192.168.1.50/login/sbi-update' },
  { id: 'lookalike', labelKey: 'urlChecker.sampleLookalike', url: 'https://sb1-kyc-verify.xyz/login' },
  { id: 'params', labelKey: 'urlChecker.sampleParams', url: 'https://example-portal.com/check?otp=123456&pin=9999&redirect=http://other.example' },
  { id: 'invalid', labelKey: 'urlChecker.sampleInvalid', url: 'not a valid url ::: //' },
];
