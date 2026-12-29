export const EMERGENCY_GUIDES = [
  {
    id: 'money-deducted',
    icon: 'card-outline',
    isFinancial: true,
    title: {
      en: 'Money deducted through online fraud',
      kn: 'ಆನ್‌ಲೈನ್ ವಂಚನೆಯಿಂದ ಹಣ ಕಡಿತವಾಗಿದೆ',
    },
    steps: {
      en: [
        'Contact your bank immediately using independently verified official contact details (from the back of your card, passbook, or official bank website) to report the transaction and ask about securing your account.',
        'Report financial cyber fraud by calling 1930 as soon as possible.',
        'Submit a formal complaint through the official National Cyber Crime Reporting Portal (https://www.cybercrime.gov.in/).',
        'Preserve transaction IDs (UTR/RRN), SMS alerts, screenshots, phone numbers, chat logs, and website URLs as evidence.',
        'Follow instructions provided directly by your bank and official law-enforcement authorities.',
      ],
      kn: [
        'ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿದ ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳ ಮೂಲಕ (ಕಾರ್ಡ್ ಹಿಂಭಾಗ, ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್) ತಕ್ಷಣ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ.',
        'ಆರ್ಥಿಕ ಸೈಬರ್ ವಂಚನೆಯನ್ನು ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ 1930 ಗೆ ಕರೆ ಮಾಡಿ ವರದಿ ಮಾಡಿ.',
        'ಅಧಿಕೃತ ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಕ್ರೈಮ್ ವರದಿ ಪೋರ್ಟಲ್ (https://www.cybercrime.gov.in/) ಮೂಲಕ ದೂರು ಸಲ್ಲಿಸಿ.',
        'ವಹಿವಾಟು ಸಂಖ್ಯೆ (UTR/RRN), SMS ಎಚ್ಚರಿಕೆಗಳು, ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು, ಫೋನ್ ಸಂಖ್ಯೆ, ಚಾಟ್‌ಗಳು ಮತ್ತು URL ಗಳನ್ನು ಸಾಕ್ಷಿಯಾಗಿ ಉಳಿಸಿಟ್ಟುಕೊಳ್ಳಿ.',
        'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮತ್ತು ಅಧಿಕೃತ ಅಧಿಕಾರಿಗಳು ನೀಡುವ ಸೂಚನೆಗಳನ್ನು ಪಾಲಿಸಿ.',
      ],
    },
    avoid: {
      en: [
        'Do not pay any "recovery agent" or stranger who promises to bring your money back.',
        'Do not call helpline numbers found in random web comments or forwarded messages.',
        'Do not delete suspicious chats or SMS alerts — they help investigation.',
      ],
      kn: [
        'ಹಣ ಮರಳಿ ಕೊಡಿಸುವುದಾಗಿ ಹೇಳುವ ಅಪರಿಚಿತರಿಗೆ ಅಥವಾ "ರಿಕವರಿ ಏಜೆಂಟ್" ಗಳಿಗೆ ಹಣ ನೀಡಬೇಡಿ.',
        'ಅಪರಿಚಿತ ಕಾಮೆಂಟ್ ಅಥವಾ ಫಾರ್ವರ್ಡ್ ಸಂದೇಶಗಳಲ್ಲಿರುವ ಸಂಖ್ಯೆಗಳಿಗೆ ಕರೆ ಮಾಡಬೇಡಿ.',
        'ಅನುಮಾನಾಸ್ಪದ ಚಾಟ್ ಅಥವಾ SMS ಗಳನ್ನು ಅಳಿಸಬೇಡಿ — ಅವು ತನಿಖೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತವೆ.',
      ],
    },
    evidence: {
      en: ['UPI UTR / bank transaction ID', 'Date, time, and exact amount', 'Receiver UPI ID / account number / phone number', 'Screenshots of SMS, chats, and payment alerts'],
      kn: ['UPI UTR / ಬ್ಯಾಂಕ್ ವಹಿವಾಟು ಸಂಖ್ಯೆ', 'ದಿನಾಂಕ, ಸಮಯ ಮತ್ತು ನಿಖರ ಮೊತ್ತ', 'ಹಣ ಪಡೆದವರ UPI ID / ಖಾತೆ / ಫೋನ್ ಸಂಖ್ಯೆ', 'SMS, ಚಾಟ್ ಮತ್ತು ಪಾವತಿ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು'],
    },
  },
  {
    id: 'otp-shared',
    icon: 'key-outline',
    isFinancial: true,
    title: {
      en: 'OTP or banking credentials shared',
      kn: 'OTP ಅಥವಾ ಬ್ಯಾಂಕಿಂಗ್ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳಲಾಗಿದೆ',
    },
    steps: {
      en: [
        'Disconnect the call immediately and stop sharing any further details.',
        'Contact your bank right away via official channels to review recent activity and secure cards, UPI, or net banking.',
        'Change net-banking, email, and UPI app passwords/PINs from a safe device.',
        'If money was deducted, call 1930 immediately and report at https://www.cybercrime.gov.in/.',
        'Save call logs, phone numbers, SMS messages, and any reference numbers.',
      ],
      kn: [
        'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ ಮತ್ತು ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಮಾಹಿತಿ ನೀಡುವುದನ್ನು ನಿಲ್ಲಿಸಿ.',
        'ಅಧಿಕೃತ ಮಾರ್ಗದ ಮೂಲಕ ತಕ್ಷಣ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ ಕಾರ್ಡ್, UPI ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್ ಸುರಕ್ಷಿತಗೊಳಿಸಿ.',
        'ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ನೆಟ್-ಬ್ಯಾಂಕಿಂಗ್, ಇಮೇಲ್ ಮತ್ತು UPI ಪಾಸ್‌ವರ್ಡ್/PIN ಬದಲಾಯಿಸಿ.',
        'ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಮತ್ತು https://www.cybercrime.gov.in/ ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
        'ಕರೆ ವಿವರ, ಫೋನ್ ಸಂಖ್ಯೆ, SMS ಮತ್ತು ದೂರು ಸಂಖ್ಯೆಯನ್ನು ಉಳಿಸಿಟ್ಟುಕೊಳ್ಳಿ.',
      ],
    },
    avoid: {
      en: ['Do not share a second OTP to "cancel" the first one.', 'Do not accept unexpected UPI collect requests.'],
      kn: ['ಮೊದಲ OTP ರದ್ದುಗೊಳಿಸಲು ಇನ್ನೊಂದು OTP ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.', 'ಅನಿರೀಕ್ಷಿತ UPI collect request ಒಪ್ಪಿಕೊಳ್ಳಬೇಡಿ.'],
    },
    evidence: {
      en: ['Caller phone number & call duration', 'SMS OTP/alert timestamps (hide OTP before sharing publicly)', 'Bank complaint reference number'],
      kn: ['ಕರೆ ಮಾಡಿದವರ ಫೋನ್ ಸಂಖ್ಯೆ ಮತ್ತು ಸಮಯ', 'SMS ಎಚ್ಚರಿಕೆ ಸಮಯಗಳು', 'ಬ್ಯಾಂಕ್ ದೂರಿನ ಸಂಖ್ಯೆ'],
    },
  },
  {
    id: 'link-clicked',
    icon: 'link-outline',
    isFinancial: false,
    title: {
      en: 'Suspicious link clicked',
      kn: 'ಅನುಮಾನಾಸ್ಪದ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಲಾಗಿದೆ',
    },
    steps: {
      en: [
        'Close the browser tab immediately and do not enter any personal, login, or banking details.',
        'If a file started downloading, cancel it and do not open or install it.',
        'If you typed passwords or OTPs, change those passwords right away and enable two-factor authentication.',
        'Inform your bank if card or banking info was submitted.',
        'Run a security scan using Google Play Protect or your trusted device security tool.',
      ],
      kn: [
        'ಬ್ರೌಸರ್ ಟ್ಯಾಬ್ ತಕ್ಷಣ ಮುಚ್ಚಿ ಮತ್ತು ಯಾವುದೇ ವೈಯಕ್ತಿಕ/ಲಾಗಿನ್/ಬ್ಯಾಂಕ್ ವಿವರ ನೀಡಬೇಡಿ.',
        'ಯಾವುದಾದರೂ ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಆದರೆ ಅದನ್ನು ತೆರೆಯಬೇಡಿ ಅಥವಾ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.',
        'ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ OTP ಟೈಪ್ ಮಾಡಿದ್ದರೆ ತಕ್ಷಣ ಬದಲಾಯಿಸಿ ಮತ್ತು 2FA ಸಕ್ರಿಯಗೊಳಿಸಿ.',
        'ಕಾರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ನೀಡಿದ್ದರೆ ಬ್ಯಾಂಕ್‌ಗೆ ತಿಳಿಸಿ.',
        'Google Play Protect ಮೂಲಕ ಸಾಧನವನ್ನು ಸ್ಕ್ಯಾನ್ ಮಾಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not forward the link to anyone else to "test" it.', 'Do not grant website notification or file permissions.'],
      kn: ['ಪರೀಕ್ಷಿಸಲು ಆ ಲಿಂಕ್ ಅನ್ನು ಬೇರೆಯವರಿಗೆ ಫಾರ್ವರ್ಡ್ ಮಾಡಬೇಡಿ.', 'ವೆಬ್‌ಸೈಟ್ ನೋಟಿಫಿಕೇಶನ್ ಅಥವಾ ಫೈಲ್ ಅನುಮತಿ ನೀಡಬೇಡಿ.'],
    },
    evidence: {
      en: ['Screenshot of the message containing the link', 'Sender number or email address'],
      kn: ['ಲಿಂಕ್ ಹೊಂದಿರುವ ಸಂದೇಶದ ಸ್ಕ್ರೀನ್‌ಶಾಟ್', 'ಕಳುಹಿಸಿದವರ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್ ವಿಳಾಸ'],
    },
  },
  {
    id: 'unknown-app',
    icon: 'apps-outline',
    isFinancial: false,
    title: {
      en: 'Unknown application installed',
      kn: 'ಅಪರಿಚಿತ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಲಾಗಿದೆ',
    },
    steps: {
      en: [
        'Turn off Wi-Fi and mobile data temporarily to stop any active remote access or background sending.',
        'Open Android Settings > Apps and uninstall the suspicious APK or remote-support app immediately.',
        'Remove any unusual Accessibility or Device Admin permissions granted to unknown apps.',
        'From a different safe device, change email, UPI, and banking passwords if you opened them while the app was installed.',
        'If money moved, contact your bank, call 1930, and report at cybercrime.gov.in.',
      ],
      kn: [
        'ರಿಮೋಟ್ ಪ್ರವೇಶ ನಿಲ್ಲಿಸಲು ತಾತ್ಕಾಲಿಕವಾಗಿ Wi-Fi ಮತ್ತು ಮೊಬೈಲ್ ಡೇಟಾ ಆಫ್ ಮಾಡಿ.',
        'Android Settings > Apps ಗೆ ಹೋಗಿ ಅನುಮಾನಾಸ್ಪದ APK ಅಥವಾ ರಿಮೋಟ್ ಆ್ಯಪ್ ತಕ್ಷಣ ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿ.',
        'ಅಪರಿಚಿತ ಆ್ಯಪ್‌ಗಳಿಗೆ ನೀಡಿದ Accessibility ಅಥವಾ Device Admin ಅನುಮತಿಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.',
        'ಬೇರೆ ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ಇಮೇಲ್, UPI ಮತ್ತು ಬ್ಯಾಂಕ್ ಪಾಸ್‌ವರ್ಡ್‌ಗಳನ್ನು ಬದಲಾಯಿಸಿ.',
        'ಹಣ ಕಡಿತವಾಗಿದ್ದರೆ ಬ್ಯಾಂಕ್, 1930 ಮತ್ತು cybercrime.gov.in ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not open banking apps before uninstalling the suspicious app.', 'Do not reinstall "cleanup" apps from random links.'],
      kn: ['ಅನುಮಾನಾಸ್ಪದ ಆ್ಯಪ್ ತೆಗೆಯುವ ಮೊದಲು ಬ್ಯಾಂಕ್ ಆ್ಯಪ್ ತೆರೆಯಬೇಡಿ.', 'ಅಪರಿಚಿತ ಲಿಂಕ್‌ಗಳಿಂದ "ಕ್ಲೀನ್‌ಅಪ್" ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.'],
    },
    evidence: {
      en: ['App name and source message/number', 'Screenshots of permissions or transaction alerts'],
      kn: ['ಆ್ಯಪ್ ಹೆಸರು ಮತ್ತು ಕಳುಹಿಸಿದವರ ಸಂಖ್ಯೆ/ಸಂದೇಶ', 'ಅನುಮತಿ ಅಥವಾ ವಹಿವಾಟು ಎಚ್ಚರಿಕೆಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು'],
    },
  },
  {
    id: 'social-compromised',
    icon: 'person-circle-outline',
    isFinancial: false,
    title: {
      en: 'Social media account compromised',
      kn: 'ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಖಾತೆ ಹ್ಯಾಕ್ ಆಗಿದೆ',
    },
    steps: {
      en: [
        'Try recovering the account using the platform’s official "Forgot password / Hacked account" help flow.',
        'If still logged in, change the password, log out all other sessions, and enable two-factor authentication.',
        'Change passwords on your linked email account as well.',
        'Warn close friends and family through a phone call or alternate app not to send money if they receive requests from your profile.',
        'Report impersonation or hijacking inside the platform and, if serious, on cybercrime.gov.in.',
      ],
      kn: [
        'ಆ ಆ್ಯಪ್‌ನ ಅಧಿಕೃತ "Forgot password / Hacked account" ಮಾರ್ಗದಿಂದ ಖಾತೆ ಮರಳಿ ಪಡೆಯಲು ಪ್ರಯತ್ನಿಸಿ.',
        'ಲಾಗಿನ್ ಆಗಿದ್ದರೆ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ, ಇತರ ಎಲ್ಲಾ ಸಾಧನಗಳಿಂದ ಲಾಗ್-ಔಟ್ ಮಾಡಿ ಮತ್ತು 2FA ಆನ್ ಮಾಡಿ.',
        'ಸಂಪರ್ಕಿತ ಇಮೇಲ್ ಖಾತೆಯ ಪಾಸ್‌ವರ್ಡ್ ಸಹ ಬದಲಾಯಿಸಿ.',
        'ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕೇಳುವ ಸಂದೇಶ ಬಂದರೆ ಹಣ ಕಳುಹಿಸದಂತೆ ಸ್ನೇಹಿತರು/ಕುಟುಂಬದವರಿಗೆ ಬೇರೆ ಮಾರ್ಗದಿಂದ ತಿಳಿಸಿ.',
        'ಆ್ಯಪ್‌ನಲ್ಲಿ ವರದಿ ಮಾಡಿ ಮತ್ತು ಗಂಭೀರವಾಗಿದ್ದರೆ cybercrime.gov.in ನಲ್ಲಿ ದೂರು ನೀಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not pay strangers offering to "recover hacked accounts".', 'Do not reuse the old password on any other service.'],
      kn: ['ಖಾತೆ ಮರಳಿ ಕೊಡಿಸುವುದಾಗಿ ಹೇಳುವ ಅಪರಿಚಿತರಿಗೆ ಹಣ ನೀಡಬೇಡಿ.', 'ಹಳೆಯ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಬೇರೆಲ್ಲಿಯೂ ಮತ್ತೆ ಬಳಸಬೇಡಿ.'],
    },
    evidence: {
      en: ['Profile URL/username', 'Screenshots of unauthorized messages or login alert emails'],
      kn: ['ಪ್ರೊಫೈಲ್ URL/ಬಳಕೆದಾರ ಹೆಸರು', 'ಅನಧಿಕೃತ ಸಂದೇಶಗಳು ಅಥವಾ ಲಾಗಿನ್ ಎಚ್ಚರಿಕೆ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು'],
    },
  },
  {
    id: 'suspicious-call',
    icon: 'call-outline',
    isFinancial: false,
    title: {
      en: 'Suspicious bank or government call received',
      kn: 'ಅನುಮಾನಾಸ್ಪದ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಕರೆ ಬಂದಿದೆ',
    },
    steps: {
      en: [
        'Hang up calmly if the caller threatens arrest, disconnection, or demands OTPs/money.',
        'Do not call back the same number or join a video call.',
        'Verify independently using official numbers listed on your bank passbook/card or official .gov.in website.',
        'Talk to a trusted family member or colleague if you feel shaken or unsure.',
        'You can report suspected fraud communications using Chakshu (https://sancharsaathi.gov.in/sfc/).',
      ],
      kn: [
        'ಕರೆ ಮಾಡಿದವರು ಬಂಧನ, ಖಾತೆ ಕಡಿತದ ಬೆದರಿಕೆ ಹಾಕಿದರೆ ಅಥವಾ OTP/ಹಣ ಕೇಳಿದರೆ ಶಾಂತವಾಗಿ ಕರೆ ಕಟ್ ಮಾಡಿ.',
        'ಅದೇ ಸಂಖ್ಯೆಗೆ ಮರಳಿ ಕರೆ ಮಾಡಬೇಡಿ ಮತ್ತು ವಿಡಿಯೋ ಕರೆಗೆ ಸೇರಬೇಡಿ.',
        'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್/ಕಾರ್ಡ್ ಅಥವಾ ಅಧಿಕೃತ .gov.in ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿರುವ ಸಂಖ್ಯೆಯಿಂದ ಸ್ವತಂತ್ರವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
        'ಭಯ ಅಥವಾ ಗೊಂದಲವಾದರೆ ಕುಟುಂಬದ ನಂಬಿಕಸ್ಥರೊಂದಿಗೆ ಮಾತನಾಡಿ.',
        'ಅನುಮಾನಾಸ್ಪದ ಕರೆ/ಸಂದೇಶವನ್ನು Chakshu (https://sancharsaathi.gov.in/sfc/) ಮೂಲಕ ವರದಿ ಮಾಡಬಹುದು.',
      ],
    },
    avoid: {
      en: ['Do not follow instructions to keep the call "secret".', 'Do not transfer money to any "safe" or "verification" account.'],
      kn: ['ಕರೆ ಬಗ್ಗೆ "ರಹಸ್ಯವಾಗಿಡಿ" ಎಂಬ ಸೂಚನೆ ಪಾಲಿಸಬೇಡಿ.', '"ಸುರಕ್ಷಿತ" ಅಥವಾ "ಪರಿಶೀಲನೆ" ಖಾತೆಗೆ ಹಣ ವರ್ಗಾಯಿಸಬೇಡಿ.'],
    },
    evidence: {
      en: ['Caller number, date, and time', 'Brief notes of what was claimed'],
      kn: ['ಕರೆ ಮಾಡಿದವರ ಸಂಖ್ಯೆ, ದಿನಾಂಕ ಮತ್ತು ಸಮಯ', 'ಅವರು ಹೇಳಿದ ವಿಷಯದ ಸಂಕ್ಷಿಪ್ತ ಟಿಪ್ಪಣಿ'],
    },
  },
  {
    id: 'blackmail-threats',
    icon: 'warning-outline',
    isFinancial: false,
    title: {
      en: 'Online blackmail or threats',
      kn: 'ಆನ್‌ಲೈನ್ ಬ್ಲ್ಯಾಕ್‌ಮೇಲ್ ಅಥವಾ ಬೆದರಿಕೆಗಳು',
    },
    steps: {
      en: [
        'Do not pay money — paying usually leads to repeated demands.',
        'Stop replying, but take screenshots of profiles, phone numbers, messages, and threats before blocking.',
        'Lock down social media privacy settings so strangers cannot view contacts or photos.',
        'Reach out to a trusted family member, friend, or counsellor — you do not have to handle this alone.',
        'File a complaint on https://www.cybercrime.gov.in/ or contact local police authorities.',
      ],
      kn: [
        'ಹಣ ಪಾವತಿಸಬೇಡಿ — ಹಣ ನೀಡಿದರೆ ಸಾಮಾನ್ಯವಾಗಿ ಮತ್ತೆ ಮತ್ತೆ ಬೇಡಿಕೆ ಬರುತ್ತದೆ.',
        'ಪ್ರತಿಕ್ರಿಯಿಸುವುದನ್ನು ನಿಲ್ಲಿಸಿ; ಬ್ಲಾಕ್ ಮಾಡುವ ಮೊದಲು ಪ್ರೊಫೈಲ್, ಸಂಖ್ಯೆ, ಸಂದೇಶ ಮತ್ತು ಬೆದರಿಕೆಯ ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ತೆಗೆಯಿರಿ.',
        'ಅಪರಿಚಿತರು ಫೋಟೋ/ಕಾಂಟ್ಯಾಕ್ಟ್ ನೋಡದಂತೆ ಸಾಮಾಜಿಕ ಜಾಲತಾಣ ಗೌಪ್ಯತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಲಾಕ್ ಮಾಡಿ.',
        'ನಂಬಿಕಸ್ಥ ಕುಟುಂಬದವರು ಅಥವಾ ಸ್ನೇಹಿತರೊಂದಿಗೆ ಮಾತನಾಡಿ — ಒಂಟಿಯಾಗಿ ಎದುರಿಸಬೇಕಿಲ್ಲ.',
        'https://www.cybercrime.gov.in/ ನಲ್ಲಿ ದೂರು ಸಲ್ಲಿಸಿ ಅಥವಾ ಸ್ಥಳೀಯ ಪೊಲೀಸರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
      ],
    },
    avoid: {
      en: ['Do not delete evidence before saving screenshots.', 'Do not send additional photos, IDs, or money.'],
      kn: ['ಸ್ಕ್ರೀನ್‌ಶಾಟ್ ಉಳಿಸುವ ಮೊದಲು ಸಾಕ್ಷಿಗಳನ್ನು ಅಳಿಸಬೇಡಿ.', 'ಹೆಚ್ಚುವರಿ ಫೋಟೋಗಳು, ಗುರುತುಪತ್ರ ಅಥವಾ ಹಣ ಕಳುಹಿಸಬೇಡಿ.'],
    },
    evidence: {
      en: ['Screenshots of chats, threats, and demands', 'Account URLs, usernames, phone numbers', 'Payment proofs if any money was already sent'],
      kn: ['ಚಾಟ್, ಬೆದರಿಕೆ ಮತ್ತು ಬೇಡಿಕೆಗಳ ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳು', 'ಖಾತೆ URL, ಹೆಸರು ಮತ್ತು ಫೋನ್ ಸಂಖ್ಯೆಗಳು', 'ಹಣ ಕಳುಹಿಸಿದ್ದರೆ ಪಾವತಿ ರಸೀದಿ'],
    },
  },
  {
    id: 'other-incident',
    icon: 'help-buoy-outline',
    isFinancial: false,
    title: {
      en: 'Other cyber fraud incidents',
      kn: 'ಇತರ ಸೈಬರ್ ವಂಚನೆ ಘಟನೆಗಳು',
    },
    steps: {
      en: [
        'Pause communication with the suspected person or account immediately.',
        'If money or bank credentials are involved, contact your bank via official details and call 1930.',
        'Change passwords on affected accounts and enable two-factor authentication.',
        'Collect screenshots, emails, URLs, and transaction references.',
        'Submit a detailed report through https://www.cybercrime.gov.in/ or Chakshu for suspicious messages/calls.',
      ],
      kn: [
        'ಅನುಮಾನಾಸ್ಪದ ವ್ಯಕ್ತಿ ಅಥವಾ ಖಾತೆಯೊಂದಿಗೆ ಸಂಪರ್ಕವನ್ನು ತಕ್ಷಣ ನಿಲ್ಲಿಸಿ.',
        'ಹಣ ಅಥವಾ ಬ್ಯಾಂಕ್ ಮಾಹಿತಿ ಒಳಗೊಂಡಿದ್ದರೆ ಅಧಿಕೃತ ಮಾರ್ಗದಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
        'ಪರಿಣಾಮಿತ ಖಾತೆಗಳ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ 2FA ಆನ್ ಮಾಡಿ.',
        'ಸ್ಕ್ರೀನ್‌ಶಾಟ್, ಇಮೇಲ್, URL ಮತ್ತು ವಹಿವಾಟು ಸಂಖ್ಯೆಗಳನ್ನು ಸಂಗ್ರಹಿಸಿ.',
        'https://www.cybercrime.gov.in/ ಅಥವಾ ಅನುಮಾನಾಸ್ಪದ ಕರೆ/ಸಂದೇಶಕ್ಕಾಗಿ Chakshu ನಲ್ಲಿ ವರದಿ ಮಾಡಿ.',
      ],
    },
    avoid: {
      en: ['Do not rush into paying fees or clicking follow-up links.', 'Do not rely on unofficial third-party "cyber recovery" ads.'],
      kn: ['ಶುಲ್ಕ ಪಾವತಿಸಲು ಅಥವಾ ಮುಂದಿನ ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತಲು ಆತುರಪಡಬೇಡಿ.', 'ಅನಧಿಕೃತ "ಸೈಬರ್ ರಿಕವರಿ" ಜಾಹೀರಾತುಗಳನ್ನು ನಂಬಬೇಡಿ.'],
    },
    evidence: {
      en: ['Complete timeline of events', 'Messages, emails, phone numbers, URLs', 'Transaction IDs if money moved'],
      kn: ['ಘಟನೆಯ ಸಂಪೂರ್ಣ ವಿವರ ಮತ್ತು ಸಮಯ', 'ಸಂದೇಶ, ಇಮೇಲ್, ಫೋನ್ ಸಂಖ್ಯೆ, URL', 'ಹಣ ಹೋಗಿದ್ದರೆ ವಹಿವಾಟು ಸಂಖ್ಯೆ'],
    },
  },
];
