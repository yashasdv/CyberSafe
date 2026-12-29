export const FRAUD_TOPICS = [
  {
    id: 'upi-qr',
    icon: 'qr-code-outline',
    title: { en: 'UPI and QR Code Fraud', kn: 'UPI ಮತ್ತು QR ಕೋಡ್ ವಂಚನೆ' },
    summary: {
      en: 'Tricking users into approving payments or scanning QR codes while thinking they will receive money.',
      kn: 'ಹಣ ಬರುತ್ತದೆ ಎಂದು ನಂಬಿಸಿ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿಸಿ ಅಥವಾ ಪಾವತಿ ಒಪ್ಪಿಗೆ ಪಡೆದು ಹಣ ಕದಿಯುವುದು.',
    },
    exampleText: {
      en: 'A buyer on a classifieds site sends a QR code on WhatsApp saying: "Scan this and enter your UPI PIN to receive Rs 5,000 advance."',
      kn: 'ಮಾರಾಟ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಖರೀದಿದಾರರು WhatsApp ನಲ್ಲಿ QR ಕೋಡ್ ಕಳುಹಿಸಿ: "₹5,000 ಮುಂಗಡ ಪಡೆಯಲು ಇದನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ UPI PIN ಹಾಕಿ" ಎಂದು ಹೇಳುವುದು.',
    },
    whatIsIt: {
      en: 'A scam where fraudsters misuse UPI collect requests or QR codes to deduct money from your account instead of sending money to you.',
      kn: 'ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಕಳುಹಿಸುವ ಬದಲು, UPI collect request ಅಥವಾ QR ಕೋಡ್ ಬಳಸಿ ನಿಮ್ಮ ಖಾತೆಯಿಂದಲೇ ಹಣ ಕಳೆಯುವ ವಂಚನೆಯಾಗಿದೆ.',
    },
    howItHappens: {
      en: 'Scammers ask you to scan a QR code or approve a payment request and enter your UPI PIN to "receive" a refund, prize, or sale payment. Entering your UPI PIN always sends money out.',
      kn: 'ಮರುಪಾವತಿ, ಬಹುಮಾನ ಅಥವಾ ಮಾರಾಟದ ಹಣ "ಪಡೆಯಲು" QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ UPI PIN ನಮೂದಿಸಲು ಹೇಳುತ್ತಾರೆ. UPI PIN ಹಾಕಿದರೆ ಯಾವಾಗಲೂ ಹಣ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹೊರಗೆ ಹೋಗುತ್ತದೆ.',
    },
    howScammersApproach: {
      en: 'Usually via online marketplace chats, WhatsApp messages, or phone calls pretending to be buyers, landlords, or cashback agents.',
      kn: 'ಸಾಮಾನ್ಯವಾಗಿ ಆನ್‌ಲೈನ್ ಮಾರಾಟ ಆ್ಯಪ್, WhatsApp ಚಾಟ್ ಅಥವಾ ಖರೀದಿದಾರರು/ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಪ್ರತಿನಿಧಿಗಳಂತೆ ಕರೆ ಮಾಡುತ್ತಾರೆ.',
    },
    warningSigns: {
      en: [
        'Someone asks you to scan a QR code to receive money.',
        'You are asked to enter your UPI PIN for a refund or payment credit.',
        'Urgent pressure to approve an unexpected collect request.',
      ],
      kn: [
        'ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಲು ಹೇಳುವುದು.',
        'ಮರುಪಾವತಿ ಅಥವಾ ಹಣ ಪಡೆಯಲು UPI PIN ಕೇಳುವುದು.',
        'ಅನಿರೀಕ್ಷಿತ ಪಾವತಿ ವಿನಂತಿಯನ್ನು ತಕ್ಷಣ ಒಪ್ಪಿಕೊಳ್ಳಲು ಒತ್ತಡ ಹೇರುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Remember: you never need to enter a UPI PIN or scan a QR code to receive money.',
        'Read the screen carefully before approving any UPI request (check "Paying" vs "Receiving").',
        'Decline unexpected collect requests from strangers.',
      ],
      kn: [
        'ನೆನಪಿಡಿ: ಹಣ ಪಡೆಯಲು ಎಂದಿಗೂ UPI PIN ಹಾಕಬೇಕಿಲ್ಲ ಅಥವಾ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಕಿಲ್ಲ.',
        'ಯಾವುದೇ UPI ವಿನಂತಿ ಒಪ್ಪುವ ಮೊದಲು ಪರದೆಯ ಮೇಲೆ ಪಾವತಿ ವಿವರಗಳನ್ನು ಸರಿಯಾಗಿ ಓದಿ.',
        'ಅಪರಿಚಿತರಿಂದ ಬರುವ ಅನಿರೀಕ್ಷಿತ collect request ತಿರಸ್ಕರಿಸಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Stop further transactions and save screenshots and the UPI transaction ID (UTR).',
        'Contact your bank immediately using official contact details.',
        'Call 1930 and file a complaint at cybercrime.gov.in as soon as possible.',
      ],
      kn: [
        'ಮುಂದಿನ ವಹಿವಾಟು ನಿಲ್ಲಿಸಿ, ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಮತ್ತು UPI ವಹಿವಾಟು ಸಂಖ್ಯೆ (UTR) ಉಳಿಸಿಟ್ಟುಕೊಳ್ಳಿ.',
        'ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳ ಮೂಲಕ ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ.',
        'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ.',
      ],
    },
  },
  {
    id: 'otp-banking',
    icon: 'key-outline',
    title: { en: 'OTP and Banking Fraud', kn: 'OTP ಮತ್ತು ಬ್ಯಾಂಕಿಂಗ್ ವಂಚನೆ' },
    summary: {
      en: 'Stealing one-time passwords, PINs, or card details to access bank accounts or authorize payments.',
      kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಬಳಸಲು ಅಥವಾ ಹಣ ಪಡೆಯಲು OTP, PIN ಅಥವಾ ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಕದಿಯುವುದು.',
    },
    exampleText: {
      en: '"I am calling from your bank. A wrong debit occurred — tell me the 6-digit OTP on your phone so I can cancel it right away."',
      kn: '"ನಾನು ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನಿಂದ ಕರೆ ಮಾಡುತ್ತಿದ್ದೇನೆ. ತಪ್ಪು ಹಣ ಕಡಿತವಾಗಿದೆ — ಅದನ್ನು ರದ್ದುಗೊಳಿಸಲು ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬಂದ OTP ಹೇಳಿ."',
    },
    whatIsIt: {
      en: 'Fraudsters trick you into reading out an OTP, MPIN, CVV, or password that authorizes them to move money or log into your account.',
      kn: 'ವಂಚಕರು OTP, MPIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಪಡೆದು ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಲಾಗಿನ್ ಆಗಿ ಹಣ ವರ್ಗಾಯಿಸುತ್ತಾರೆ.',
    },
    howItHappens: {
      en: 'While speaking with you on a phone call, the scammer triggers a login or payment on your account, then asks you to share the OTP that arrives on your phone.',
      kn: 'ನಿಮ್ಮೊಂದಿಗೆ ಕರೆಯಲ್ಲಿ ಮಾತನಾಡುತ್ತಲೇ ವಂಚಕರು ಪಾವತಿ ಅಥವಾ ಲಾಗಿನ್ ಪ್ರಾರಂಭಿಸಿ, ಆಗ ನಿಮ್ಮ ಫೋನ್‌ಗೆ ಬರುವ OTP ಯನ್ನು ಕೇಳುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'Through urgent phone calls, fake bank SMS alerts, card-upgrade offers, or refund calls.',
      kn: 'ತುರ್ತು ಫೋನ್ ಕರೆಗಳು, ನಕಲಿ ಬ್ಯಾಂಕ್ SMS, ಕಾರ್ಡ್ ಅಪ್‌ಗ್ರೇಡ್ ಅಥವಾ ಮರುಪಾವತಿ ಕರೆಗಳ ಮೂಲಕ ಸಂಪರ್ಕಿಸುತ್ತಾರೆ.',
    },
    warningSigns: {
      en: [
        'Caller asks for an OTP to "cancel" a charge or "verify" your account.',
        'Requests for CVV, card expiry date, ATM PIN, or net banking password.',
        'Caller creates fear of immediate account suspension.',
      ],
      kn: [
        'ವಹಿವಾಟು ರದ್ದುಗೊಳಿಸಲು ಅಥವಾ ಪರಿಶೀಲಿಸಲು OTP ಕೇಳುವುದು.',
        'CVV, ಕಾರ್ಡ್ ಅವಧಿ, ATM PIN ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಪಾಸ್‌ವರ್ಡ್ ಕೇಳುವುದು.',
        'ಖಾತೆ ತಕ್ಷಣ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂದು ಭಯ ಹುಟ್ಟಿಸುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Never share OTPs, PINs, CVVs, or passwords with anyone — not even callers claiming to be bank staff.',
        'Hang up and call your bank directly using the number on the back of your card.',
        'Enable SMS/app transaction alerts and check statements regularly.',
      ],
      kn: [
        'OTP, PIN, CVV ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಯಾರೊಂದಿಗೂ — ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ ಎಂದರೂ — ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.',
        'ಕರೆ ಕಟ್ ಮಾಡಿ ನಿಮ್ಮ ಕಾರ್ಡ್ ಹಿಂಭಾಗದಲ್ಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ನೀವೇ ಕರೆ ಮಾಡಿ.',
        'ವಹಿವಾಟು ಎಚ್ಚರಿಕೆ SMS ಗಳನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ ಮತ್ತು ಖಾತೆ ವಿವರಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Contact your bank immediately to block affected cards or net banking.',
        'Change passwords and PINs from a safe device.',
        'Report unauthorized transactions to 1930 and cybercrime.gov.in with SMS alerts and transaction IDs.',
      ],
      kn: [
        'ಕಾರ್ಡ್ ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ತಡೆಹಿಡಿಯಲು ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ.',
        'ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು PIN ಬದಲಾಯಿಸಿ.',
        'SMS ಎಚ್ಚರಿಕೆ ಮತ್ತು ವಹಿವಾಟು ಸಂಖ್ಯೆಯೊಂದಿಗೆ 1930 ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'phishing-links',
    icon: 'link-outline',
    title: { en: 'Phishing and Malicious Links', kn: 'ಫಿಶಿಂಗ್ ಮತ್ತು ಅಪಾಯಕಾರಿ ಲಿಂಕ್‌ಗಳು' },
    summary: {
      en: 'Fake websites sent via SMS, email, or chat to steal passwords, bank details, or install harmful apps.',
      kn: 'ಪಾಸ್‌ವರ್ಡ್, ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಕದಿಯಲು ಅಥವಾ ಅಪಾಯಕಾರಿ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಕಳುಹಿಸುವ ನಕಲಿ ಲಿಂಕ್‌ಗಳು.',
    },
    exampleText: {
      en: '"Your KYC expires tonight. Update now to avoid suspension: http://sb1-kyc-verify.xyz/login" (Sample educational text)',
      kn: '"ನಿಮ್ಮ KYC ಇಂದು ರಾತ್ರಿ ಮುಗಿಯುತ್ತದೆ. ತಕ್ಷಣ ನವೀಕರಿಸಿ: http://sb1-kyc-verify.xyz/login" (ಮಾದರಿ ಶೈಕ್ಷಣಿಕ ಉದಾಹರಣೆ)',
    },
    whatIsIt: {
      en: 'Phishing uses fake messages and lookalike web pages designed to copy real banks, courier companies, or government portals.',
      kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕ್, ಕೊರಿಯರ್ ಅಥವಾ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಂತೆ ಕಾಣುವ ನಕಲಿ ಸಂದೇಶ ಮತ್ತು ವೆಬ್ ಪುಟಗಳನ್ನು ಬಳಸುವ ವಂಚನೆಯಾಗಿದೆ.',
    },
    howItHappens: {
      en: 'Clicking the link opens a convincing fake login page or triggers a file download. Whatever you type is sent straight to the scammer.',
      kn: 'ಲಿಂಕ್ ಒತ್ತಿದರೆ ನಕಲಿ ಲಾಗಿನ್ ಪುಟ ತೆರೆಯುತ್ತದೆ ಅಥವಾ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಆಗುತ್ತದೆ. ನೀವು ಟೈಪ್ ಮಾಡುವ ಮಾಹಿತಿ ವಂಚಕರಿಗೆ ತಲುಪುತ್ತದೆ.',
    },
    howScammersApproach: {
      en: 'Mass SMS messages, WhatsApp forwards, spoofed emails, and paid search ads.',
      kn: 'SMS ಸಂದೇಶಗಳು, WhatsApp ಫಾರ್ವರ್ಡ್‌ಗಳು, ನಕಲಿ ಇಮೇಲ್‌ಗಳು ಮತ್ತು ಹುಡುಕಾಟ ಜಾಹೀರಾತುಗಳ ಮೂಲಕ ಬರುತ್ತವೆ.',
    },
    warningSigns: {
      en: [
        'Misspelled brand names, extra words, or unusual endings like .xyz or .top.',
        'Shortened links hiding the destination in urgent messages.',
        'Poor grammar, threats, or unexpected courier/tax/KYC demands.',
      ],
      kn: [
        'ತಪ್ಪು ಕಾಗುಣಿತದ ಹೆಸರುಗಳು ಅಥವಾ .xyz, .top ನಂತಹ ಅಸಾಮಾನ್ಯ ಡೊಮೇನ್ ಅಂತ್ಯಗಳು.',
        'ತುರ್ತು ಸಂದೇಶಗಳಲ್ಲಿ ಅಸಲಿ ವಿಳಾಸ ಮರೆಮಾಚುವ ಚಿಕ್ಕ ಲಿಂಕ್‌ಗಳು.',
        'ತಪ್ಪು ಭಾಷೆ, ಬೆದರಿಕೆಗಳು ಅಥವಾ ಅನಿರೀಕ್ಷಿತ ಕೊರಿಯರ್/ತೆರಿಗೆ/KYC ಬೇಡಿಕೆಗಳು.',
      ],
    },
    prevention: {
      en: [
        'Do not tap links in unexpected SMS or chat messages.',
        'Use the official app or type the official address directly into your browser.',
        'Inspect suspicious links locally in CyberSafe URL Checker before acting.',
      ],
      kn: [
        'ಅನಿರೀಕ್ಷಿತ SMS ಅಥವಾ ಚಾಟ್ ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತಬೇಡಿ.',
        'ಅಧಿಕೃತ ಆ್ಯಪ್ ಬಳಸಿ ಅಥವಾ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ನೀವೇ ಅಧಿಕೃತ ವಿಳಾಸ ಟೈಪ್ ಮಾಡಿ.',
        'ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್‌ಗಳನ್ನು CyberSafe URL ಪರಿಶೀಲಕದಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ನೋಡಿ.',
      ],
    },
    ifVictim: {
      en: [
        'If you typed credentials, change passwords immediately and turn on two-factor authentication.',
        'Inform your bank if banking or card details were entered.',
        'Preserve the message/URL screenshot and report suspected fraud links on Chakshu or cybercrime.gov.in.',
      ],
      kn: [
        'ಲಾಗಿನ್ ವಿವರ ನೀಡಿದ್ದರೆ ತಕ್ಷಣ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ ಮತ್ತು 2FA ಆನ್ ಮಾಡಿ.',
        'ಬ್ಯಾಂಕ್/ಕಾರ್ಡ್ ಮಾಹಿತಿ ನೀಡಿದ್ದರೆ ತಕ್ಷಣ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.',
        'ಸಂದೇಶ/URL ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ Chakshu ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'fake-jobs',
    icon: 'briefcase-outline',
    title: { en: 'Fake Job and Internship Scams', kn: 'ನಕಲಿ ಉದ್ಯೋಗ ಮತ್ತು ಇಂಟರ್ನ್‌ಶಿಪ್ ವಂಚನೆ' },
    summary: {
      en: 'Offers promising easy pay or internships that demand registration fees or prepaid online tasks.',
      kn: 'ಸುಲಭ ಸಂಬಳ ಅಥವಾ ಇಂಟರ್ನ್‌ಶಿಪ್ ಆಮಿಷ ತೋರಿಸಿ ನೋಂದಣಿ ಶುಲ್ಕ ಅಥವಾ ಟಾಸ್ಕ್ ಹಣ ಕೇಳುವುದು.',
    },
    exampleText: {
      en: '"Part-time work from home: like videos and earn Rs 3,000 daily. Join our Telegram group and pay Rs 1,000 for your first prepaid task."',
      kn: '"ಮನೆಯಿಂದ ಪಾರ್ಟ್-ಟೈಮ್ ಕೆಲಸ: ವಿಡಿಯೋ ಲೈಕ್ ಮಾಡಿ ದಿನಕ್ಕೆ ₹3,000 ಗಳಿಸಿ. Telegram ಗುಂಪಿಗೆ ಸೇರಿ ₹1,000 ನೋಂದಣಿ ಶುಲ್ಕ ಪಾವತಿಸಿ."',
    },
    whatIsIt: {
      en: 'Fraudsters target students and job seekers with fake remote jobs, internships, or task-based earning schemes requiring upfront payments.',
      kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು ಮತ್ತು ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿಗಳನ್ನು ಗುರಿಯಾಗಿಸಿಕೊಂಡು ಮುಂಗಡ ಹಣ ಕೇಳುವ ನಕಲಿ ಕೆಲಸ ಅಥವಾ ಇಂಟರ್ನ್‌ಶಿಪ್ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Scammers may pay a tiny reward first to win trust, then ask for larger "task deposits," training fees, or laptop/ID charges before disappearing.',
      kn: 'ಮೊದಲು ನಂಬಿಕೆ ಹುಟ್ಟಿಸಲು ಸಣ್ಣ ಹಣ ಕೊಟ್ಟು, ನಂತರ ದೊಡ್ಡ "ಟಾಸ್ಕ್ ಠೇವಣಿ", ತರಬೇತಿ ಶುಲ್ಕ ಅಥವಾ ಐಡಿ ಶುಲ್ಕ ಪಡೆದು ಮಾಯವಾಗುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'WhatsApp/Telegram invites, fake HR emails, social media ads, and spoofed job-portal messages.',
      kn: 'WhatsApp/Telegram ಆಹ್ವಾನಗಳು, ನಕಲಿ HR ಇಮೇಲ್‌ಗಳು ಮತ್ತು ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಜಾಹೀರಾತುಗಳ ಮೂಲಕ ಬರುತ್ತವೆ.',
    },
    warningSigns: {
      en: [
        'Asking for registration, deposit, training, or certificate release fees.',
        'Unrealistic daily pay with no interview or skill check.',
        'Communication only on Telegram/WhatsApp with personal Gmail addresses.',
      ],
      kn: [
        'ನೋಂದಣಿ, ಠೇವಣಿ, ತರಬೇತಿ ಅಥವಾ ಪ್ರಮಾಣಪತ್ರ ಶುಲ್ಕ ಕೇಳುವುದು.',
        'ಸಂದರ್ಶನ ಇಲ್ಲದೆ ಅತಿಯಾದ ದೈನಂದಿನ ಸಂಬಳದ ಭರವಸೆ.',
        'Telegram/WhatsApp ಅಥವಾ ವೈಯಕ್ತಿಕ Gmail ಮೂಲಕ ಮಾತ್ರ ಸಂಪರ್ಕಿಸುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Genuine employers do not ask candidates to pay fees to get hired.',
        'Verify the company website, official HR email domain, and job listing directly.',
        'Be wary of "prepaid task" groups promising doubled returns.',
      ],
      kn: [
        'ನಿಜವಾದ ಕಂಪನಿಗಳು ಕೆಲಸ ನೀಡಲು ಅಭ್ಯರ್ಥಿಗಳಿಂದ ಶುಲ್ಕ ಕೇಳುವುದಿಲ್ಲ.',
        'ಕಂಪನಿಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮತ್ತು HR ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನೀವೇ ಪರಿಶೀಲಿಸಿ.',
        'ಹಣ ದುಪ್ಪಟ್ಟು ಮಾಡುವ "ಪ್ರಿಪೇಯ್ಡ್ ಟಾಸ್ಕ್" ಗುಂಪುಗಳಿಂದ ದೂರವಿರಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Stop sending any more money — scammers often promise refunds if you pay one more fee.',
        'Save chats, group links, payment receipts, and UPI IDs.',
        'Contact your bank, call 1930, and file a complaint at cybercrime.gov.in.',
      ],
      kn: [
        'ಹೆಚ್ಚುವರಿ ಹಣ ಕಳುಹಿಸುವುದನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ.',
        'ಚಾಟ್‌ಗಳು, ಗುಂಪಿನ ಲಿಂಕ್, ಪಾವತಿ ರಸೀದಿ ಮತ್ತು UPI ID ಗಳನ್ನು ಉಳಿಸಿ.',
        'ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ, 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ.',
      ],
    },
  },
  {
    id: 'digital-arrest',
    icon: 'videocam-off-outline',
    title: { en: 'Digital Arrest Scams', kn: 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ವಂಚನೆ' },
    summary: {
      en: 'Impersonators posing as police, CBI, or customs officials threaten arrest on video calls to extort money.',
      kn: 'ಪೊಲೀಸ್, CBI ಅಥವಾ ಕಸ್ಟಮ್ಸ್ ಅಧಿಕಾರಿಗಳಂತೆ ನಟಿಸಿ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧನದ ಬೆದರಿಕೆ ಹಾಕಿ ಹಣ ಸುಲಿಯುವುದು.',
    },
    exampleText: {
      en: '"A parcel in your Aadhaar name contains illegal items. You are under digital arrest — stay on video call, tell nobody, and transfer money for verification."',
      kn: '"ನಿಮ್ಮ ಆಧಾರ್ ಹೆಸರಿನ ಪಾರ್ಸೆಲ್‌ನಲ್ಲಿ ಅಕ್ರಮ ವಸ್ತುಗಳು ಸಿಕ್ಕಿವೆ. ನೀವು ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್‌ನಲ್ಲಿದ್ದೀರಿ — ಯಾರಿಗೂ ಹೇಳದೆ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿರಿ ಮತ್ತು ಹಣ ವರ್ಗಾಯಿಸಿ."',
    },
    whatIsIt: {
      en: 'A psychological intimidation scam where fraudsters claim you are under "digital arrest" and demand secrecy and money transfers.',
      kn: 'ನೀವು "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಆಗಿದ್ದೀರಿ ಎಂದು ಭಯ ಹುಟ್ಟಿಸಿ, ರಹಸ್ಯವಾಗಿರುವಂತೆ ಹೇಳಿ ಹಣ ವರ್ಗಾಯಿಸಲು ಒತ್ತಡ ಹೇರುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Victims receive automated or live calls about illegal parcels, SIM misuse, or money laundering, then get moved to video calls with fake uniforms and fake warrants.',
      kn: 'ಅಕ್ರಮ ಪಾರ್ಸೆಲ್, SIM ದುರುಪಯೋಗ ಅಥವಾ ಹಣ ಅಕ್ರಮ ವರ್ಗಾವಣೆ ಎಂದು ಕರೆ ಮಾಡಿ, ನಕಲಿ ಸಮವಸ್ತ್ರ ಮತ್ತು ನಕಲಿ ವಾರಂಟ್ ತೋರಿಸಿ ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಹೆದರಿಸುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'Phone calls claiming to be courier services, TRAI, police, CBI, ED, or courts.',
      kn: 'ಕೊರಿಯರ್, TRAI, ಪೊಲೀಸ್, CBI, ED ಅಥವಾ ನ್ಯಾಯಾಲಯದಿಂದ ಕರೆ ಮಾಡುತ್ತಿರುವುದಾಗಿ ಹೇಳುತ್ತಾರೆ.',
    },
    warningSigns: {
      en: [
        'Use of the phrase "digital arrest" (Indian law has no digital arrest via video call).',
        'Forcing you to stay on video call and forbidding you from telling family.',
        'Demanding money transfer to a "verification" or "safe" bank account.',
      ],
      kn: [
        '"ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಎಂಬ ಪದ ಬಳಸುವುದು (ಭಾರತೀಯ ಕಾನೂನಿನಲ್ಲಿ ವಿಡಿಯೋ ಕರೆ ಮೂಲಕ ಬಂಧನವಿಲ್ಲ).',
        'ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿಯೇ ಇರುವಂತೆ ಮತ್ತು ಕುಟುಂಬದವರಿಗೆ ಹೇಳದಂತೆ ಒತ್ತಡ ಹೇರುವುದು.',
        'ಪರಿಶೀಲನೆ ಹೆಸರಿನಲ್ಲಿ ಬೇರೆ ಖಾತೆಗೆ ಹಣ ವರ್ಗಾಯಿಸಲು ಕೇಳುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Remember: Police and agencies do NOT conduct arrests or collect verification money over video calls.',
        'Disconnect immediately and talk to a trusted family member.',
        'Verify with your local police station or official helpline if unsure.',
      ],
      kn: [
        'ನೆನಪಿಡಿ: ಪೊಲೀಸ್ ಅಥವಾ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಗಳು ವಿಡಿಯೋ ಕರೆಯಲ್ಲಿ ಬಂಧನ ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
        'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ ಕುಟುಂಬದ ನಂಬಿಕಸ್ಥರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
        'ಸಂದೇಹವಿದ್ದರೆ ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಠಾಣೆಯನ್ನು ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.',
      ],
    },
    ifVictim: {
      en: [
        'End the call immediately and seek support from family.',
        'If money was transferred, contact your bank and call 1930 right away.',
        'Preserve phone numbers, call logs, fake documents, and transfer receipts for cybercrime.gov.in.',
      ],
      kn: [
        'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ ಕುಟುಂಬದವರ ಸಹಾಯ ಪಡೆಯಿರಿ.',
        'ಹಣ ವರ್ಗಾಯಿಸಿದ್ದರೆ ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
        'ಫೋನ್ ಸಂಖ್ಯೆ, ಕರೆ ವಿವರ, ನಕಲಿ ದಾಖಲೆ ಮತ್ತು ರಸೀದಿಗಳನ್ನು cybercrime.gov.in ಗಾಗಿ ಉಳಿಸಿ.',
      ],
    },
  },
  {
    id: 'investment-trading',
    icon: 'trending-up-outline',
    title: { en: 'Investment and Trading Scams', kn: 'ಹೂಡಿಕೆ ಮತ್ತು ಟ್ರೇಡಿಂಗ್ ವಂಚನೆ' },
    summary: {
      en: 'Fake trading apps and messaging groups promising guaranteed high returns in stocks or crypto.',
      kn: 'ಷೇರು ಅಥವಾ ಕ್ರಿಪ್ಟೋದಲ್ಲಿ ಖಚಿತ ಹೆಚ್ಚಿನ ಲಾಭದ ಭರವಸೆ ನೀಡುವ ನಕಲಿ ಆ್ಯಪ್ ಮತ್ತು ಗುಂಪುಗಳು.',
    },
    exampleText: {
      en: '"Join our VIP stock tip group! Guaranteed 30% monthly profit using our exclusive trading app — limited seats."',
      kn: '"ನಮ್ಮ VIP ಸ್ಟಾಕ್ ಟಿಪ್ ಗುಂಪಿಗೆ ಸೇರಿ! ನಮ್ಮ ವಿಶೇಷ ಟ್ರೇಡಿಂಗ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ತಿಂಗಳಿಗೆ ಖಚಿತ 30% ಲಾಭ."',
    },
    whatIsIt: {
      en: 'Scammers create fake stock, IPO, or crypto platforms showing fabricated profits to persuade victims to deposit large sums.',
      kn: 'ನಕಲಿ ಸ್ಟಾಕ್, IPO ಅಥವಾ ಕ್ರಿಪ್ಟೋ ಆ್ಯಪ್‌ಗಳಲ್ಲಿ ಸುಳ್ಳು ಲಾಭವನ್ನು ತೋರಿಸಿ ದೊಡ್ಡ ಮೊತ್ತ ಹೂಡಿಕೆ ಮಾಡಿಸುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'After adding victims to group chats with fake testimonials, scammers direct them to deposit funds into personal or shell bank accounts. Withdrawals get blocked with demands for "tax" or "unlock" fees.',
      kn: 'ನಕಲಿ ಸಾಕ್ಷಿಗಳಿರುವ ಗುಂಪಿಗೆ ಸೇರಿಸಿ ಬೇರೆ ಖಾತೆಗಳಿಗೆ ಹಣ ಹಾಕಿಸುತ್ತಾರೆ. ಹಣ ಹಿಂತೆಗೆಯಲು ಹೋದಾಗ "ತೆರಿಗೆ" ಅಥವಾ "ಅನ್‌ಲಾಕ್" ಶುಲ್ಕ ಕೇಳುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'Social media ads, fake videos mimicking famous investors, and unsolicited WhatsApp/Telegram groups.',
      kn: 'ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಜಾಹೀರಾತುಗಳು, ಪ್ರಸಿದ್ಧ ಹೂಡಿಕೆದಾರರ ನಕಲಿ ವಿಡಿಯೋಗಳು ಮತ್ತು WhatsApp/Telegram ಗುಂಪುಗಳು.',
    },
    warningSigns: {
      en: [
        'Promises of guaranteed or unusually high returns with "no risk".',
        'Instructions to transfer money to random personal or unfamiliar company accounts.',
        'Trading apps downloaded via APK links instead of verified app stores.',
      ],
      kn: [
        'ಯಾವುದೇ ಅಪಾಯವಿಲ್ಲದೆ ಖಚಿತ ಹೆಚ್ಚಿನ ಲಾಭದ ಭರವಸೆ.',
        'ಅಪರಿಚಿತ ವೈಯಕ್ತಿಕ ಅಥವಾ ಬೇರೆ ಕಂಪನಿ ಖಾತೆಗಳಿಗೆ ಹಣ ಕಳುಹಿಸಲು ಹೇಳುವುದು.',
        'ಅಧಿಕೃತ ಸ್ಟೋರ್ ಬದಲಿಗೆ APK ಲಿಂಕ್ ಮೂಲಕ ಟ್ರೇಡಿಂಗ್ ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿಸುವುದು.',
      ],
    },
    prevention: {
      en: [
        'No legitimate investment can guarantee high fixed profits.',
        'Check whether a broker or advisor is officially registered on SEBI’s official website.',
        'Exit unsolicited investment tip groups immediately.',
      ],
      kn: [
        'ಯಾವುದೇ ನಿಜವಾದ ಹೂಡಿಕೆಯು ಹೆಚ್ಚಿನ ಖಚಿತ ಲಾಭವನ್ನು ಭರವಸೆ ನೀಡುವುದಿಲ್ಲ.',
        'ಬ್ರೋಕರ್ ಅಥವಾ ಸಲಹೆಗಾರರು SEBI ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೋಂದಾಯಿತರಾಗಿದ್ದಾರೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.',
        'ಅನಿರೀಕ್ಷಿತ ಹೂಡಿಕೆ ಸಲಹಾ ಗುಂಪುಗಳಿಂದ ತಕ್ಷಣ ಹೊರಬನ್ನಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Do not pay extra "tax" or "withdrawal" charges.',
        'Document app names, account numbers, UPI IDs, and group chat screenshots.',
        'Report quickly via your bank, 1930, and cybercrime.gov.in.',
      ],
      kn: [
        'ಹೆಚ್ಚುವರಿ "ತೆರಿಗೆ" ಅಥವಾ "ವಿತ್‌ಡ್ರಾ" ಶುಲ್ಕ ಪಾವತಿಸಬೇಡಿ.',
        'ಆ್ಯಪ್ ಹೆಸರು, ಖಾತೆ ಸಂಖ್ಯೆ, UPI ID ಮತ್ತು ಚಾಟ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳನ್ನು ಉಳಿಸಿ.',
        'ತಕ್ಷಣ ಬ್ಯಾಂಕ್, 1930 ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'social-impersonation',
    icon: 'people-outline',
    title: { en: 'Social Media Impersonation', kn: 'ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ನಕಲಿ ಖಾತೆ ವಂಚನೆ' },
    summary: {
      en: 'Scammers clone or hijack a friend’s or relative’s account to ask contacts for emergency money.',
      kn: 'ಸ್ನೇಹಿತರು ಅಥವಾ ಸಂಬಂಧಿಕರ ನಕಲಿ ಖಾತೆ ತೆರೆದು ಅಥವಾ ಹ್ಯಾಕ್ ಮಾಡಿ ತುರ್ತು ಹಣ ಕೇಳುವುದು.',
    },
    exampleText: {
      en: '"Hey, stuck at a hospital with a UPI limit issue. Send Rs 10,000 to this number now — I will return it tonight."',
      kn: '"ಹೇ, ಆಸ್ಪತ್ರೆಯಲ್ಲಿ ಸಿಲುಕಿದ್ದೇನೆ, UPI ಲಿಮಿಟ್ ಮುಗಿದಿದೆ. ಈಗ ₹10,000 ಈ ಸಂಖ್ಯೆಗೆ ಕಳುಹಿಸಿ — ರಾತ್ರಿ ವಾಪಸ್ ಕೊಡುತ್ತೇನೆ."',
    },
    whatIsIt: {
      en: 'Fraudsters copy photos and names from public profiles (or take over real accounts) and message friends asking for urgent transfers or OTPs.',
      kn: 'ಫೋಟೋ ಮತ್ತು ಹೆಸರು ನಕಲಿಸಿ ನಕಲಿ ಪ್ರೊಫೈಲ್ ಮಾಡಿ (ಅಥವಾ ಖಾತೆ ಹ್ಯಾಕ್ ಮಾಡಿ) ಪರಿಚಿತರಲ್ಲಿ ತುರ್ತು ಹಣ ಅಥವಾ OTP ಕೇಳುವುದು.',
    },
    howItHappens: {
      en: 'Because the message appears to come from someone you trust, people transfer money quickly without calling to verify.',
      kn: 'ಸಂದೇಶ ಪರಿಚಿತರಿಂದ ಬಂದಂತೆ ಕಾಣುವುದರಿಂದ ಜನರು ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸದೆ ಬೇಗನೆ ಹಣ ಕಳುಹಿಸಿಬಿಡುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'Instagram, Facebook, WhatsApp, or email using cloned profiles or compromised accounts.',
      kn: 'Instagram, Facebook, WhatsApp ಅಥವಾ ಇಮೇಲ್ ಮೂಲಕ ನಕಲಿ/ಹ್ಯಾಕ್ ಆದ ಖಾತೆಗಳಿಂದ ಸಂದೇಶ ಕಳುಹಿಸುತ್ತಾರೆ.',
    },
    warningSigns: {
      en: [
        'Friend asks for urgent money sent to an unfamiliar UPI ID or phone number.',
        'Refuses to take a quick voice call ("mic broken", "in meeting").',
        'Unusual wording or sudden request for a login code/OTP.',
      ],
      kn: [
        'ಸ್ನೇಹಿತರು ಅಪರಿಚಿತ UPI ID ಅಥವಾ ಸಂಖ್ಯೆಗೆ ತುರ್ತು ಹಣ ಕಳುಹಿಸಲು ಕೇಳುವುದು.',
        'ಧ್ವನಿ ಕರೆಗೆ ಬರಲು ನಿರಾಕರಿಸುವುದು ("ಮೈಕ್ ಹಾಳಾಗಿದೆ", "ಮೀಟಿಂಗ್‌ನಲ್ಲಿದ್ದೇನೆ").',
        'ಅಸಾಮಾನ್ಯ ಭಾಷೆ ಅಥವಾ ಲಾಗಿನ್ ಕೋಡ್/OTP ಕೇಳುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Always call the person directly on their known phone number before sending money.',
        'Keep social profiles private and enable two-factor authentication.',
        'Never forward SMS verification codes to friends.',
      ],
      kn: [
        'ಹಣ ಕಳುಹಿಸುವ ಮೊದಲು ಆ ವ್ಯಕ್ತಿಯ ಹಳೆಯ/ಪರಿಚಿತ ಸಂಖ್ಯೆಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿ.',
        'ಸಾಮಾಜಿಕ ಖಾತೆಗಳನ್ನು ಪ್ರೈವೇಟ್ ಇಟ್ಟು 2FA ಆನ್ ಮಾಡಿ.',
        'SMS ಪರಿಶೀಲನಾ ಕೋಡ್‌ಗಳನ್ನು ಯಾರಿಗೂ ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Warn friends and family through another channel if your account is impersonated.',
        'Report the fake profile inside the platform and save screenshots.',
        'If money was sent, contact your bank, call 1930, and report at cybercrime.gov.in.',
      ],
      kn: [
        'ನಿಮ್ಮ ಹೆಸರಿನಲ್ಲಿ ನಕಲಿ ಖಾತೆ ಇದ್ದರೆ ಬೇರೆ ಮಾರ್ಗದ ಮೂಲಕ ಸ್ನೇಹಿತರಿಗೆ ಎಚ್ಚರಿಸಿ.',
        'ಆ ಆ್ಯಪ್‌ನಲ್ಲಿ ನಕಲಿ ಪ್ರೊಫೈಲ್ ವರದಿ ಮಾಡಿ ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸಿ.',
        'ಹಣ ಕಳುಹಿಸಿದ್ದರೆ ಬ್ಯಾಂಕ್, 1930 ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'fake-customer-care',
    icon: 'headset-outline',
    title: { en: 'Fake Customer Care Scams', kn: 'ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ವಂಚನೆ' },
    summary: {
      en: 'Fraudulent helpline numbers planted in search results or social media to intercept refund requests.',
      kn: 'ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು ಅಥವಾ ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳಲ್ಲಿ ನಕಲಿ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳನ್ನು ಹಾಕಿ ಮೋಸ ಮಾಡುವುದು.',
    },
    exampleText: {
      en: 'You search online for a courier helpline, call the first number shown, and the "agent" asks you to pay Rs 10 via a link to process a refund.',
      kn: 'ಕೊರಿಯರ್ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಯನ್ನು ಹುಡುಕಿ ಕರೆ ಮಾಡಿದಾಗ, ಮರುಪಾವತಿಗಾಗಿ ಲಿಂಕ್ ಮೂಲಕ ₹10 ಪಾವತಿಸಲು "ಏಜೆಂಟ್" ಹೇಳುವುದು.',
    },
    whatIsIt: {
      en: 'Scammers publish fake customer-care numbers for banks, couriers, airlines, and payment apps so worried customers call them instead of the real company.',
      kn: 'ಬ್ಯಾಂಕ್, ಕೊರಿಯರ್, ವಿಮಾನಯಾನ ಮತ್ತು ಪಾವತಿ ಆ್ಯಪ್‌ಗಳ ನಕಲಿ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳನ್ನು ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಹಾಕಿ ವಂಚಿಸುವುದು.',
    },
    howItHappens: {
      en: 'Once you call, the fake agent pretends to help and sends a phishing link, collect request, or asks you to install a remote-access app.',
      kn: 'ನೀವು ಕರೆ ಮಾಡಿದಾಗ ಸಹಾಯ ಮಾಡುವಂತೆ ನಟಿಸಿ ಫಿಶಿಂಗ್ ಲಿಂಕ್, collect request ಅಥವಾ ರಿಮೋಟ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'Poisoned search engine results, fake map listings, and replies under public complaint posts.',
      kn: 'ನಕಲಿ ಹುಡುಕಾಟ ಫಲಿತಾಂಶಗಳು, ಮ್ಯಾಪ್ ಲಿಸ್ಟಿಂಗ್ ಮತ್ತು ದೂರು ಪೋಸ್ಟ್‌ಗಳ ಕೆಳಗಿನ ಕಾಮೆಂಟ್‌ಗಳು.',
    },
    warningSigns: {
      en: [
        'Number found in comments, random blogs, or unverified ads rather than the official app/website.',
        'Agent calls back from a personal mobile number.',
        'Asks for card details, OTP, small "verification payment", or screen sharing.',
      ],
      kn: [
        'ಅಧಿಕೃತ ಆ್ಯಪ್/ವೆಬ್‌ಸೈಟ್ ಬದಲು ಕಾಮೆಂಟ್ ಅಥವಾ ಅಪರಿಚಿತ ಜಾಹೀರಾತಿನಿಂದ ಸಿಕ್ಕ ಸಂಖ್ಯೆ.',
        'ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಮರಳಿ ಕರೆ ಮಾಡುವುದು.',
        'ಕಾರ್ಡ್ ಮಾಹಿತಿ, OTP, ₹10 ಪರಿಶೀಲನೆ ಪಾವತಿ ಅಥವಾ ಸ್ಕ್ರೀನ್ ಶೇರ್ ಕೇಳುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Get customer-care numbers only from inside the official app, bank card, or official website.',
        'Never post phone numbers, ticket IDs, or bank info publicly on social media comments.',
        'Hang up immediately if "support" asks for OTP, PIN, or remote apps.',
      ],
      kn: [
        'ಅಧಿಕೃತ ಆ್ಯಪ್, ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಿಂದ ಮಾತ್ರ ಕಸ್ಟಮರ್ ಕೇರ್ ಸಂಖ್ಯೆ ಪಡೆಯಿರಿ.',
        'ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳ ಕಾಮೆಂಟ್‌ಗಳಲ್ಲಿ ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ಹಾಕಬೇಡಿ.',
        'ಸಹಾಯ ಕೇಂದ್ರದವರು OTP, PIN ಅಥವಾ ರಿಮೋಟ್ ಆ್ಯಪ್ ಕೇಳಿದರೆ ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Uninstall any app installed on the caller’s instruction and disconnect internet briefly if unsure.',
        'Contact your bank directly through verified channels.',
        'Report to 1930, cybercrime.gov.in, and Chakshu.',
      ],
      kn: [
        'ಕರೆ ಮಾಡಿದವರ ಸೂಚನೆಯಂತೆ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ ಆ್ಯಪ್ ಅನ್ನು ತಕ್ಷಣ ತೆಗೆದುಹಾಕಿ.',
        'ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಮಾರ್ಗದ ಮೂಲಕ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ.',
        '1930, cybercrime.gov.in ಮತ್ತು Chakshu ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
  {
    id: 'loan-apps',
    icon: 'cash-outline',
    title: { en: 'Loan Application Scams', kn: 'ಸಾಲದ ಆ್ಯಪ್ (Loan App) ವಂಚನೆ' },
    summary: {
      en: 'Unregulated instant-loan apps charging abusive fees, stealing contacts, or blackmailing borrowers.',
      kn: 'ಅನಧಿಕೃತ ತಕ್ಷಣದ ಸಾಲದ ಆ್ಯಪ್‌ಗಳು ಹೆಚ್ಚಿನ ಶುಲ್ಕ, ಕಾಂಟ್ಯಾಕ್ಟ್ ಕಳ್ಳತನ ಮತ್ತು ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಮಾಡುವುದು.',
    },
    exampleText: {
      en: '"Instant Rs 20,000 loan approved in 2 minutes with zero documents! Install our APK and allow contacts & gallery access."',
      kn: '"ಯಾವುದೇ ದಾಖಲೆ ಇಲ್ಲದೆ 2 ನಿಮಿಷದಲ್ಲಿ ₹20,000 ಸಾಲ! ನಮ್ಮ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಕಾಂಟ್ಯಾಕ್ಟ್ ಮತ್ತು ಗ್ಯಾಲರಿ ಅನುಮತಿ ನೀಡಿ."',
    },
    whatIsIt: {
      en: 'Predatory or fake loan apps offer easy instant loans via APK links or ads, harvest phone contacts/photos, and harass victims for inflated repayments.',
      kn: 'ಸುಲಭ ಸಾಲದ ಹೆಸರಿನಲ್ಲಿ APK ಲಿಂಕ್ ಮೂಲಕ ಫೋನ್ ಕಾಂಟ್ಯಾಕ್ಟ್ ಮತ್ತು ಫೋಟೋ ಪಡೆದು ಬೆದರಿಕೆ ಹಾಕಿ ಹಣ ಸುಲಿಯುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Once granted broad permissions, scammers send tiny amounts or nothing, then demand huge interest within days using threatening messages and doctored images.',
      kn: 'ಫೋನ್ ಅನುಮತಿ ಪಡೆದ ನಂತರ ಸಣ್ಣ ಮೊತ್ತ ಕಳುಹಿಸಿ, ಕೆಲವೇ ದಿನಗಳಲ್ಲಿ ದೊಡ್ಡ ಬಡ್ಡಿ ಕೇಳುತ್ತಾರೆ ಮತ್ತು ಬೆದರಿಕೆ/ನಕಲಿ ಫೋಟೋಗಳಿಂದ ಕಿರುಕುಳ ನೀಡುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'SMS links, WhatsApp forwards, pop-up ads, and unofficial APK download sites.',
      kn: 'SMS ಲಿಂಕ್‌ಗಳು, WhatsApp ಸಂದೇಶಗಳು, ಪಾಪ್-ಅಪ್ ಜಾಹೀರಾತುಗಳು ಮತ್ತು ಅನಧಿಕೃತ APK ಸೈಟ್‌ಗಳು.',
    },
    warningSigns: {
      en: [
        'Loan offered via APK file or WhatsApp without verifying a regulated bank/NBFC.',
        'App demands contacts, photos, SMS, or call-log permissions.',
        'Guarantees instant approval regardless of credit checks.',
      ],
      kn: [
        'ನೋಂದಾಯಿತ ಬ್ಯಾಂಕ್/NBFC ಪರಿಶೀಲನೆ ಇಲ್ಲದೆ APK ಅಥವಾ WhatsApp ಮೂಲಕ ಸಾಲ ನೀಡುವುದು.',
        'ಕಾಂಟ್ಯಾಕ್ಟ್, ಫೋಟೋ, SMS ಅಥವಾ ಕರೆ ಲಾಗ್ ಅನುಮತಿ ಕೇಳುವುದು.',
        'ಯಾವುದೇ ಪರಿಶೀಲನೆ ಇಲ್ಲದೆ ತಕ್ಷಣ ಸಾಲ ಖಚಿತ ಎನ್ನುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Borrow only from RBI-regulated banks and registered lenders.',
        'Never install loan apps from SMS or WhatsApp APK links.',
        'Review and deny unnecessary permissions before using any finance app.',
      ],
      kn: [
        'RBI ನಿಯಂತ್ರಿತ ಬ್ಯಾಂಕ್‌ಗಳು ಮತ್ತು ನೋಂದಾಯಿತ ಸಂಸ್ಥೆಗಳಿಂದ ಮಾತ್ರ ಸಾಲ ಪಡೆಯಿರಿ.',
        'SMS ಅಥವಾ WhatsApp APK ಲಿಂಕ್‌ಗಳಿಂದ ಸಾಲದ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        'ಯಾವುದೇ ಆ್ಯಪ್‌ಗೆ ಅನಗತ್ಯ ಅನುಮತಿಗಳನ್ನು ನೀಡಬೇಡಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Do not panic or give in to blackmail demands.',
        'Preserve app details, threatening messages, numbers, and payment proofs.',
        'File a complaint at cybercrime.gov.in and seek support from trusted family members or local police.',
      ],
      kn: [
        'ಭಯಪಡಬೇಡಿ ಮತ್ತು ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್‌ಗೆ ಮಣಿಯಬೇಡಿ.',
        'ಆ್ಯಪ್ ವಿವರ, ಬೆದರಿಕೆ ಸಂದೇಶ, ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಪಾವತಿ ಸಾಕ್ಷಿಗಳನ್ನು ಉಳಿಸಿ.',
        'cybercrime.gov.in ನಲ್ಲಿ ದೂರು ದಾಖಲಿಸಿ ಮತ್ತು ಕುಟುಂಬ ಅಥವಾ ಸ್ಥಳೀಯ ಪೊಲೀಸರ ಸಹಾಯ ಪಡೆಯಿರಿ.',
      ],
    },
  },
  {
    id: 'remote-access',
    icon: 'phone-portrait-outline',
    title: { en: 'Remote Access Application Scams', kn: 'ರಿಮೋಟ್ ಆ್ಯಕ್ಸೆಸ್ ಆ್ಯಪ್ ವಂಚನೆ' },
    summary: {
      en: 'Persuading users to install screen-sharing apps so fraudsters can watch OTPs and control banking apps.',
      kn: 'ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಸಿ OTP ನೋಡುವುದು ಮತ್ತು ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ನಿಯಂತ್ರಿಸುವುದು.',
    },
    exampleText: {
      en: '"To complete your electricity bill update, please download AnyDesk/QuickSupport and read out the 9-digit code on your screen."',
      kn: '"ವಿದ್ಯುತ್ ಬಿಲ್ ನವೀಕರಿಸಲು AnyDesk/QuickSupport ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ಪರದೆಯಲ್ಲಿರುವ 9-ಅಂಕಿಯ ಕೋಡ್ ಹೇಳಿ."',
    },
    whatIsIt: {
      en: 'Scammers abuse legitimate screen-sharing/remote-support tools to see everything on your phone screen — including OTPs, banking apps, and PIN entry.',
      kn: 'ನೈಜ ರಿಮೋಟ್-ಸಪೋರ್ಟ್ ಆ್ಯಪ್‌ಗಳನ್ನು ದುರುಪಯೋಗಪಡಿಸಿಕೊಂಡು ನಿಮ್ಮ ಫೋನ್ ಪರದೆ, OTP ಮತ್ತು ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ನೋಡುವ ವಂಚನೆ.',
    },
    howItHappens: {
      en: 'Once you share the pairing code, the fraudster watches you open your payment app or guides you into authorizing a transfer.',
      kn: 'ಕೋಡ್ ಹಂಚಿಕೊಂಡ ನಂತರ ನೀವು ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ತೆರೆದಾಗ ವಂಚಕರು ಎಲ್ಲವನ್ನೂ ನೋಡಿ ಹಣ ವರ್ಗಾವಣೆಗೆ ದಾರಿ ತಪ್ಪಿಸುತ್ತಾರೆ.',
    },
    howScammersApproach: {
      en: 'Fake utility disconnection calls, bank KYC calls, and bogus customer-support agents.',
      kn: 'ನಕಲಿ ವಿದ್ಯುತ್ ಕಡಿತ ಕರೆಗಳು, ಬ್ಯಾಂಕ್ KYC ಕರೆಗಳು ಮತ್ತು ನಕಲಿ ಕಸ್ಟಮರ್ ಕೇರ್ ಪ್ರತಿನಿಧಿಗಳು.',
    },
    warningSigns: {
      en: [
        'Stranger asks you to install AnyDesk, TeamViewer, QuickSupport, or an APK file.',
        'Asked to read out a remote connection code.',
        'Caller instructs you to open your banking/UPI app while sharing your screen.',
      ],
      kn: [
        'ಅಪರಿಚಿತರು AnyDesk, TeamViewer, QuickSupport ಅಥವಾ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಹೇಳುವುದು.',
        'ರಿಮೋಟ್ ಸಂಪರ್ಕ ಕೋಡ್ ಓದಿ ಹೇಳಲು ಕೇಳುವುದು.',
        'ಸ್ಕ್ರೀನ್ ಶೇರ್ ಆಗಿರುವಾಗ ಬ್ಯಾಂಕ್/UPI ಆ್ಯಪ್ ತೆರೆಯಲು ಹೇಳುವುದು.',
      ],
    },
    prevention: {
      en: [
        'Legitimate banks, power boards, and government staff never ask for remote screen-sharing apps.',
        'Never install unknown APKs sent over WhatsApp or SMS.',
        'Keep Play Protect enabled and disallow installs from unknown sources.',
      ],
      kn: [
        'ಅಧಿಕೃತ ಬ್ಯಾಂಕ್, ವಿದ್ಯುತ್ ಮಂಡಳಿ ಅಥವಾ ಸರ್ಕಾರಿ ಸಿಬ್ಬಂದಿ ಎಂದಿಗೂ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆ್ಯಪ್ ಕೇಳುವುದಿಲ್ಲ.',
        'WhatsApp ಅಥವಾ SMS ಮೂಲಕ ಬಂದ ಅಪರಿಚಿತ APK ಫೈಲ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        'Play Protect ಆನ್ ಇಟ್ಟುಕೊಳ್ಳಿ ಮತ್ತು ಅಪರಿಚಿತ ಮೂಲದಿಂದ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದನ್ನು ತಡೆಯಿರಿ.',
      ],
    },
    ifVictim: {
      en: [
        'Disconnect Wi-Fi/mobile data immediately to cut off remote control.',
        'Uninstall the remote-access app and change banking/UPI/email passwords from another safe phone.',
        'Call your bank, dial 1930, and report at cybercrime.gov.in if any money moved.',
      ],
      kn: [
        'ರಿಮೋಟ್ ನಿಯಂತ್ರಣ ತಪ್ಪಿಸಲು ತಕ್ಷಣ Wi-Fi/ಮೊಬೈಲ್ ಡೇಟಾ ಆಫ್ ಮಾಡಿ.',
        'ರಿಮೋಟ್ ಆ್ಯಪ್ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ, ಬೇರೆ ಸುರಕ್ಷಿತ ಫೋನ್‌ನಿಂದ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಬದಲಾಯಿಸಿ.',
        'ಹಣ ಕಳೆದುಕೊಂಡಿದ್ದರೆ ತಕ್ಷಣ ಬ್ಯಾಂಕ್, 1930 ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
  },
];
