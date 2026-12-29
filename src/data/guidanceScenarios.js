export const GUIDANCE_SCENARIOS = [
  {
    id: 'qr-receive',
    relatedTopicId: 'upi-qr',
    keywords: ['qr', 'qr code', 'scan', 'receive money', 'collect request', 'upi pin', 'olx', 'buyer', 'ಕ್ಯೂಆರ್', 'ಹಣ ಪಡೆಯಲು'],
    samplePrompt: {
      en: 'Someone sent me a QR code to receive money',
      kn: 'ಹಣ ಪಡೆಯಲು ಯಾರೋ QR ಕೋಡ್ ಕಳುಹಿಸಿದ್ದಾರೆ',
    },
    title: {
      en: 'UPI / QR Code Fraud Attempt',
      kn: 'UPI / QR ಕೋಡ್ ವಂಚನೆಯ ಪ್ರಯತ್ನ',
    },
    explanation: {
      en: 'A QR code or UPI PIN is only used to SEND money, never to receive it. This strongly resembles a UPI/QR collection scam.',
      kn: 'QR ಕೋಡ್ ಅಥವಾ UPI PIN ಅನ್ನು ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ, ಪಡೆಯಲು ಅಲ್ಲ. ಇದು UPI/QR ವಂಚನೆಯ ಲಕ್ಷಣವಾಗಿದೆ.',
    },
    actions: {
      en: [
        'Do NOT scan the QR code and do NOT enter your UPI PIN.',
        'Decline any unexpected UPI collect request.',
        'Stop chatting with the person and report the number on Chakshu if suspicious.',
      ],
      kn: [
        'QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಬೇಡಿ ಮತ್ತು UPI PIN ನಮೂದಿಸಬೇಡಿ.',
        'ಅನಿರೀಕ್ಷಿತ UPI collect request ತಿರಸ್ಕರಿಸಿ.',
        'ಚಾಟ್ ನಿಲ್ಲಿಸಿ ಮತ್ತು ಅನುಮಾನಾಸ್ಪದವಾಗಿದ್ದರೆ Chakshu ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not enter your PIN even for a small "test" amount like Re 1.', 'Do not share screenshots of your bank app.'],
      kn: ['₹1 ಪರೀಕ್ಷೆಗಾಗಿ ಸಹ PIN ನಮೂದಿಸಬೇಡಿ.', 'ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'],
    },
  },
  {
    id: 'police-call',
    relatedTopicId: 'digital-arrest',
    keywords: ['police', 'cbi', 'customs', 'parcel', 'arrest', 'digital arrest', 'video call', 'aadhaar crime', 'drugs', 'court', 'ಪೊಲೀಸ್', 'ಬಂಧನ', 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್'],
    samplePrompt: {
      en: 'I received a call claiming to be from the police',
      kn: 'ಪೊಲೀಸ್ ಎಂದು ಹೇಳಿಕೊಂಡು ಯಾರೋ ಕರೆ ಮಾಡಿದ್ದಾರೆ',
    },
    title: {
      en: 'Possible Digital Arrest / Impersonation Scam',
      kn: 'ಸಂಭಾವ್ಯ ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ / ನಕಲಿ ಅಧಿಕಾರಿ ಕರೆ',
    },
    explanation: {
      en: 'Indian law enforcement does NOT conduct "digital arrests", interrogate citizens over video calls, or ask for money transfers to clear cases.',
      kn: 'ಭಾರತೀಯ ಪೊಲೀಸರು ವಿಡಿಯೋ ಕರೆ ಮೂಲಕ "ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್" ಮಾಡುವುದಿಲ್ಲ ಅಥವಾ ಪ್ರಕರಣ ಮುಕ್ತಗೊಳಿಸಲು ಹಣ ಕೇಳುವುದಿಲ್ಲ.',
    },
    actions: {
      en: [
        'Hang up calmly and do not join any video call.',
        'Speak to a trusted family member right away.',
        'If unsure, verify directly with your local police station.',
        'Report the caller on Chakshu or cybercrime.gov.in.',
      ],
      kn: [
        'ಶಾಂತವಾಗಿ ಕರೆ ಕಟ್ ಮಾಡಿ ಮತ್ತು ಯಾವುದೇ ವಿಡಿಯೋ ಕರೆಗೆ ಸೇರಬೇಡಿ.',
        'ತಕ್ಷಣ ಕುಟುಂಬದ ನಂಬಿಕಸ್ಥರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
        'ಸಂದೇಹವಿದ್ದರೆ ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
        'Chakshu ಅಥವಾ cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not follow orders to stay silent or tell nobody.', 'Do not transfer money to any "verification" account.'],
      kn: ['ಯಾರಿಗೂ ಹೇಳದಂತೆ ಇರುವ ಸೂಚನೆ ಪಾಲಿಸಬೇಡಿ.', 'ಯಾವುದೇ "ಪರಿಶೀಲನೆ" ಖಾತೆಗೆ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ.'],
    },
  },
  {
    id: 'job-fee',
    relatedTopicId: 'fake-jobs',
    keywords: ['job', 'internship', 'registration fee', 'work from home', 'task', 'telegram', 'salary', 'pay fee', 'offer letter', 'ಉದ್ಯೋಗ', 'ಶುಲ್ಕ', 'ಇಂಟರ್ನ್'],
    samplePrompt: {
      en: 'A job offer is asking me to pay a registration fee',
      kn: 'ಉದ್ಯೋಗ ಕೊಡುಗೆಗೆ ನೋಂದಣಿ ಶುಲ್ಕ ಕೇಳುತ್ತಿದ್ದಾರೆ',
    },
    title: {
      en: 'Likely Fake Job / Internship Scam',
      kn: 'ಸಂಭಾವ್ಯ ನಕಲಿ ಉದ್ಯೋಗ / ಇಂಟರ್ನ್‌ಶಿಪ್ ವಂಚನೆ',
    },
    explanation: {
      en: 'Genuine employers do not charge registration, training, ID card, or prepaid task fees to offer employment or internships.',
      kn: 'ನಿಜವಾದ ಕಂಪನಿಗಳು ಕೆಲಸ ಅಥವಾ ಇಂಟರ್ನ್‌ಶಿಪ್ ನೀಡಲು ನೋಂದಣಿ, ತರಬೇತಿ ಅಥವಾ ಟಾಸ್ಕ್ ಶುಲ್ಕ ಕೇಳುವುದಿಲ್ಲ.',
    },
    actions: {
      en: [
        'Stop communicating and do not pay any fee.',
        'Verify the company independently using its official website careers page.',
        'Warn classmates or friends if the ad was shared in a group.',
      ],
      kn: [
        'ಸಂಪರ್ಕ ನಿಲ್ಲಿಸಿ ಮತ್ತು ಯಾವುದೇ ಶುಲ್ಕ ಪಾವತಿಸಬೇಡಿ.',
        'ಕಂಪನಿಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಮೂಲಕ ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
        'ಗುಂಪಿನಲ್ಲಿ ಹಂಚಿಕೊಂಡಿದ್ದರೆ ಸ್ನೇಹಿತರಿಗೆ ಎಚ್ಚರಿಸಿ.',
      ],
    },
    avoid: {
      en: ['Do not upload Aadhaar/PAN copies to unverified HR forms.', 'Do not pay a "refundable deposit".'],
      kn: ['ಅಪರಿಚಿತ ಫಾರ್ಮ್‌ಗಳಲ್ಲಿ ಆಧಾರ್/PAN ಅಪ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.', '"ಮರುಪಾವತಿ ಠೇವಣಿ" ಕಟ್ಟಬೇಡಿ.'],
    },
  },
  {
    id: 'shared-otp',
    relatedTopicId: 'otp-banking',
    keywords: ['shared otp', 'told otp', 'gave otp', 'otp', 'pin', 'cvv', 'password shared', 'accidentally shared', 'ಒಟಿಪಿ', 'ಪಿನ್'],
    samplePrompt: {
      en: 'I accidentally shared my OTP',
      kn: 'ನಾನು ಆಕಸ್ಮಿಕವಾಗಿ ನನ್ನ OTP ಹಂಚಿಕೊಂಡಿದ್ದೇನೆ',
    },
    title: {
      en: 'OTP / Banking Credential Exposure',
      kn: 'OTP / ಬ್ಯಾಂಕಿಂಗ್ ಮಾಹಿತಿ ಬಹಿರಂಗವಾಗಿದೆ',
    },
    explanation: {
      en: 'An OTP can authorize a login or money transfer. Quick action helps protect your account.',
      kn: 'OTP ಯನ್ನು ಲಾಗಿನ್ ಅಥವಾ ಹಣ ವರ್ಗಾವಣೆಗೆ ಬಳಸಬಹುದು. ತಕ್ಷಣ ಕ್ರಮ ಕೈಗೊಳ್ಳುವುದು ಮುಖ್ಯ.',
    },
    actions: {
      en: [
        'Contact your bank immediately via official contact details to secure cards, UPI, and net banking.',
        'Change relevant passwords/PINs from a safe device.',
        'If money was deducted, call 1930 immediately and report at cybercrime.gov.in.',
        'Keep SMS alerts and transaction IDs safe.',
      ],
      kn: [
        'ಕಾರ್ಡ್, UPI ಮತ್ತು ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಸುರಕ್ಷಿತಗೊಳಿಸಲು ತಕ್ಷಣ ಅಧಿಕೃತ ಮಾರ್ಗದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ.',
        'ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ಪಾಸ್‌ವರ್ಡ್/PIN ಬದಲಾಯಿಸಿ.',
        'ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
        'SMS ಎಚ್ಚರಿಕೆ ಮತ್ತು ವಹಿವಾಟು ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿಟ್ಟುಕೊಳ್ಳಿ.',
      ],
    },
    avoid: {
      en: ['Do not share any second OTP to "reverse" a charge.', 'Do not stay on the call with the stranger.'],
      kn: ['ವಹಿವಾಟು ರದ್ದುಗೊಳಿಸಲು ಇನ್ನೊಂದು OTP ಹೇಳಬೇಡಿ.', 'ಅಪರಿಚಿತರೊಂದಿಗೆ ಕರೆಯಲ್ಲಿ ಮುಂದುವರಿಯಬೇಡಿ.'],
    },
  },
  {
    id: 'install-apk',
    relatedTopicId: 'remote-access',
    keywords: ['apk', 'anydesk', 'teamviewer', 'quicksupport', 'screen share', 'remote', 'install app', 'wedding invite', 'challan apk', 'ಎಪಿಕೆ', 'ಸ್ಕ್ರೀನ್ ಶೇರ್'],
    samplePrompt: {
      en: 'Someone asked me to install an APK',
      kn: 'ಯಾರೋ APK ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲು ಕೇಳಿದ್ದಾರೆ',
    },
    title: {
      en: 'Malicious APK / Remote Access Risk',
      kn: 'ಅಪಾಯಕಾರಿ APK / ರಿಮೋಟ್ ಆ್ಯಕ್ಸೆಸ್ ಅಪಾಯ',
    },
    explanation: {
      en: 'Unknown APK files and remote-access apps can expose your screen, read incoming SMS OTPs, and let fraudsters operate banking apps.',
      kn: 'ಅಪರಿಚಿತ APK ಮತ್ತು ರಿಮೋಟ್ ಆ್ಯಪ್‌ಗಳು ನಿಮ್ಮ ಪರದೆ, SMS OTP ಮತ್ತು ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ನಿಯಂತ್ರಣವನ್ನು ವಂಚಕರಿಗೆ ನೀಡಬಹುದು.',
    },
    actions: {
      en: [
        'Do NOT download or install the file.',
        'If already installed: turn off mobile data/Wi-Fi, uninstall it immediately, and change passwords from another safe phone.',
        'Keep Google Play Protect enabled.',
      ],
      kn: [
        'ಆ ಫೈಲ್ ಅನ್ನು ಡೌನ್‌ಲೋಡ್ ಅಥವಾ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        'ಈಗಾಗಲೇ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿದ್ದರೆ: ಡೇಟಾ/Wi-Fi ಆಫ್ ಮಾಡಿ, ತಕ್ಷಣ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ ಮತ್ತು ಬೇರೆ ಫೋನ್‌ನಿಂದ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ.',
        'Google Play Protect ಆನ್ ಇಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not read out any remote connection code.', 'Do not open banking apps while a suspicious app is installed.'],
      kn: ['ರಿಮೋಟ್ ಸಂಪರ್ಕ ಕೋಡ್ ಓದಿ ಹೇಳಬೇಡಿ.', 'ಅನುಮಾನಾಸ್ಪದ ಆ್ಯಪ್ ಇರುವಾಗ ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ತೆರೆಯಬೇಡಿ.'],
    },
  },
  {
    id: 'clicked-link',
    relatedTopicId: 'phishing-links',
    keywords: ['clicked', 'link', 'suspicious link', 'website', 'phishing', 'fake site', 'opened url', 'ಲಿಂಕ್', 'ಕ್ಲಿಕ್'],
    samplePrompt: {
      en: 'I clicked a suspicious link',
      kn: 'ನಾನು ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿದ್ದೇನೆ',
    },
    title: {
      en: 'Suspicious Link / Phishing Exposure',
      kn: 'ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ / ಫಿಶಿಂಗ್ ಅಪಾಯ',
    },
    explanation: {
      en: 'Merely opening a link rarely steals money by itself, but entering passwords/OTPs or downloading files on that page can cause harm.',
      kn: 'ಕೇವಲ ಲಿಂಕ್ ತೆರೆಯುವುದಕ್ಕಿಂತ ಹೆಚ್ಚಾಗಿ, ಆ ಪುಟದಲ್ಲಿ ಪಾಸ್‌ವರ್ಡ್/OTP ನೀಡುವುದು ಅಥವಾ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡುವುದು ಅಪಾಯಕಾರಿ.',
    },
    actions: {
      en: [
        'Close the page immediately without entering details or allowing downloads.',
        'If you typed credentials, change them now and enable 2FA.',
        'Contact your bank if card or UPI info was entered.',
        'Paste the URL as text into CyberSafe URL Checker if you want to inspect its pattern.',
      ],
      kn: [
        'ಯಾವುದೇ ಮಾಹಿತಿ ನೀಡದೆ ಅಥವಾ ಡೌನ್‌ಲೋಡ್ ಮಾಡದೆ ಪುಟವನ್ನು ತಕ್ಷಣ ಮುಚ್ಚಿ.',
        'ಪಾಸ್‌ವರ್ಡ್ ನೀಡಿದ್ದರೆ ತಕ್ಷಣ ಬದಲಾಯಿಸಿ ಮತ್ತು 2FA ಆನ್ ಮಾಡಿ.',
        'ಕಾರ್ಡ್ ಅಥವಾ UPI ಮಾಹಿತಿ ನೀಡಿದ್ದರೆ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ.',
        'ಮಾದರಿ ಪರಿಶೀಲಿಸಲು URL ಅನ್ನು CyberSafe URL ಪರಿಶೀಲಕದಲ್ಲಿ ಹಾಕಿ ನೋಡಬಹುದು.',
      ],
    },
    avoid: {
      en: ['Do not reopen or forward the link to friends.', 'Do not allow browser notifications from that site.'],
      kn: ['ಲಿಂಕ್ ಮತ್ತೆ ತೆರೆಯಬೇಡಿ ಅಥವಾ ಸ್ನೇಹಿತರಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ.', 'ಆ ಸೈಟ್‌ಗೆ ಬ್ರೌಸರ್ ನೋಟಿಫಿಕೇಶನ್ ಅನುಮತಿ ನೀಡಬೇಡಿ.'],
    },
  },
  {
    id: 'kyc-sms',
    relatedTopicId: 'phishing-links',
    keywords: ['kyc', 'account blocked', 'pan update', 'sim block', 'electricity', 'power cut', 'ಕೆವೈಸಿ', 'ಬಂದ್'],
    samplePrompt: {
      en: 'I got a message saying my KYC expired and account will be blocked',
      kn: 'KYC ಮುಗಿದಿದೆ, ಖಾತೆ ಬಂದ್ ಆಗುತ್ತದೆ ಎಂಬ ಸಂದೇಶ ಬಂದಿದೆ',
    },
    title: {
      en: 'Fake KYC / Service Disconnection Alert',
      kn: 'ನಕಲಿ KYC / ಸೇವೆ ಕಡಿತದ ಎಚ್ಚರಿಕೆ',
    },
    explanation: {
      en: 'Banks and utility providers do not threaten immediate disconnection via random SMS links or personal mobile numbers.',
      kn: 'ಬ್ಯಾಂಕ್ ಮತ್ತು ವಿದ್ಯುತ್ ಇಲಾಖೆಗಳು SMS ಲಿಂಕ್ ಅಥವಾ ವೈಯಕ್ತಿಕ ಸಂಖ್ಯೆಗಳಿಂದ ತಕ್ಷಣ ಕಡಿತಗೊಳಿಸುವ ಬೆದರಿಕೆ ಹಾಕುವುದಿಲ್ಲ.',
    },
    actions: {
      en: [
        'Verify your status directly in the official app, branch, or official website.',
        'Ignore phone numbers listed inside the SMS.',
        'Report suspicious SMS on Chakshu.',
      ],
      kn: [
        'ಅಧಿಕೃತ ಆ್ಯಪ್, ಶಾಖೆ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
        'SMS ನಲ್ಲಿರುವ ಫೋನ್ ಸಂಖ್ಯೆಗಳನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ.',
        'ಅನುಮಾನಾಸ್ಪದ SMS ಅನ್ನು Chakshu ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not click KYC links or install "update" APKs.'],
      kn: ['KYC ಲಿಂಕ್ ಒತ್ತಬೇಡಿ ಅಥವಾ APK ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.'],
    },
  },
  {
    id: 'loan-harass',
    relatedTopicId: 'loan-apps',
    keywords: ['loan', 'blackmail', 'morphed', 'contacts', 'harassment', 'extortion', 'threat', 'ಸಾಲ', 'ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್', 'ಬೆದರಿಕೆ'],
    samplePrompt: {
      en: 'A loan app or stranger is blackmailing me',
      kn: 'ಸಾಲದ ಆ್ಯಪ್ ಅಥವಾ ಅಪರಿಚಿತರು ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಮಾಡುತ್ತಿದ್ದಾರೆ',
    },
    title: {
      en: 'Loan App Harassment / Online Blackmail',
      kn: 'ಸಾಲದ ಆ್ಯಪ್ ಕಿರುಕುಳ / ಆನ್‌ಲೈನ್ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್',
    },
    explanation: {
      en: 'Threatening to leak contacts or altered photos is a common extortion tactic. Paying usually increases demands.',
      kn: 'ಕಾಂಟ್ಯಾಕ್ಟ್ ಅಥವಾ ನಕಲಿ ಫೋಟೋ ಹಂಚುವುದಾಗಿ ಬೆದರಿಸುವುದು ಸಾಮಾನ್ಯ ಸುಲಿಗೆ ತಂತ್ರ. ಹಣ ನೀಡಿದರೆ ಬೇಡಿಕೆ ಹೆಚ್ಚಾಗುತ್ತದೆ.',
    },
    actions: {
      en: [
        'Do not pay extortion demands.',
        'Capture screenshots of threats, app info, numbers, and payment proofs.',
        'Seek support from trusted family members and file a complaint at cybercrime.gov.in.',
      ],
      kn: [
        'ಸುಲಿಗೆ ಬೇಡಿಕೆಗಳಿಗೆ ಹಣ ಪಾವತಿಸಬೇಡಿ.',
        'ಬೆದರಿಕೆ, ಆ್ಯಪ್ ಮಾಹಿತಿ, ಸಂಖ್ಯೆ ಮತ್ತು ಪಾವತಿ ಸಾಕ್ಷಿಗಳ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆಯಿರಿ.',
        'ಕುಟುಂಬದವರ ಸಹಾಯ ಪಡೆದು cybercrime.gov.in ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ.',
      ],
    },
    avoid: {
      en: ['Do not delete threatening messages before preserving evidence.'],
      kn: ['ಸಾಕ್ಷಿಗಳನ್ನು ಉಳಿಸುವ ಮೊದಲು ಬೆದರಿಕೆ ಸಂದೇಶಗಳನ್ನು ಅಳಿಸಬೇಡಿ.'],
    },
  },
];
