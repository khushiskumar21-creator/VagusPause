(() => {
  "use strict";

  // Quick-tap emergency presets (for instant 1-tap help without typing)
  const PRESET_RESPONSES = {
    digital_arrest: {
      riskTier: "high",
      badge: "HIGH-RISK SCAM HOOK · FAKE DIGITAL ARREST",
      title: "Stop and breathe. There is NO such thing as a digital arrest.",
      summary:
        "Scammers use fake uniforms, video calls, and scary legal words to freeze you in panic. Real police never arrest or question you over Skype or WhatsApp video.",
      redFlags: [
        "Indian law and real police have NO \"digital arrest\" or video-call custody.",
        "Real officers never force you to stay on camera or keep a video call running.",
        "Fake courtrooms, CBI logos, and police uniforms on video are easy to fake."
      ],
      steps: [
        "<strong>Hang up right now.</strong> End the video call or close the app. You are not breaking any law by disconnecting.",
        "<strong>Do not pay money or share any OTP, PIN, Aadhaar, or bank details.</strong> No police or court checks your innocence by taking money.",
        "<strong>Talk to a trusted family member or friend right away.</strong> Tell someone you trust before answering any new calls.",
        "<strong>Verify only through official numbers.</strong> Call Cyber Crime Helpline <strong>1930</strong>, visit <strong>cybercrime.gov.in</strong>, or walk into your local police station."
      ],
      script:
        "There is no legal rule called digital arrest. I am ending this call right now and will speak directly with my family and my local police station.",
      nearbyText:
        "Someone on a video call is pretending to be police and saying I am under \"digital arrest\". Please help me end the call and call a family member."
    },

    secrecy: {
      riskTier: "high",
      badge: "HIGH-RISK SCAM HOOK · FORCED SECRECY",
      title: "Stop and breathe. Real police never forbid you from telling your family.",
      summary:
        "Telling you \"do not hang up\" or \"do not tell anyone\" is the scammer's main trap. They know a family member will spot the lie in 10 seconds.",
      redFlags: [
        "Demanding you stay alone, keep quiet, or hide the call from your family is a classic scammer trick.",
        "Real police and banks always allow you to speak with family, a lawyer, or visit an office in person.",
        "Scammers threaten \"national security\" or extra charges just to isolate you from help."
      ],
      steps: [
        "<strong>Hang up right now.</strong> Put the phone down even if they shout or warn you not to cut the line.",
        "<strong>Do not pay money or share any OTP, PIN, or personal ID numbers.</strong> Keeping you rushed and isolated is how they steal.",
        "<strong>Talk to a trusted family member right now.</strong> Call your spouse, child, parent, or neighbor immediately and tell them what happened.",
        "<strong>Verify only through official numbers.</strong> If you want peace of mind, call <strong>1930</strong> or your local police station directly — never call back the scammer's number."
      ],
      script:
        "I never make decisions in secret or stay on a call under pressure. I am hanging up now to talk to my family.",
      nearbyText:
        "The person on my phone told me I am not allowed to tell anyone or hang up. That is a scam trick. Please help me disconnect and call my family."
    },

    parcel_threat: {
      riskTier: "high",
      badge: "HIGH-RISK SCAM HOOK · FAKE PARCEL OR BANK CASE",
      title: "Stop and breathe. Scammers invent fake parcels and frozen accounts.",
      summary:
        "Callers often claim a FedEx/DHL parcel with drugs or illegal IDs was caught in your name, or that your bank account will be frozen today. This script is fake.",
      redFlags: [
        "Real police, CBI, Customs, or RBI never ask you to clear your name by paying a \"verification fee\" or moving money.",
        "Claiming a random courier parcel has drugs or your Aadhaar card is a mass-produced scam script.",
        "Real banks never ask for OTPs, passwords, or remote screen-sharing apps on the phone."
      ],
      steps: [
        "<strong>Hang up right now.</strong> You do not owe any explanation to an unknown caller.",
        "<strong>Do not pay money, scan QR codes, or share OTPs, bank details, or screen access.</strong> Never transfer funds to a \"safe\" or \"RBI verification\" account.",
        "<strong>Talk to a trusted family member or friend.</strong> Let them hear what happened so you are not carrying the worry alone.",
        "<strong>Verify only through official numbers.</strong> Call the official number printed on the back of your bank card, or call <strong>1930</strong> for cyber fraud help."
      ],
      script:
        "If there is any real case or bank issue, send an official written notice to my address. I will not discuss personal details or send money on a phone call. Goodbye.",
      nearbyText:
        "A caller is threatening me with a fake parcel or bank freeze case to scare me into paying or sharing codes. Please help me hang up and check with my family."
    }
  };

  // Multi-Signal Fraud Dimensions for Dynamic Scoring
  const FRAUD_DIMENSIONS = [
    {
      key: "authority_impersonation",
      label: "Authority Impersonation",
      maxDimensionScore: 6,
      signals: [
        {
          id: "law_enforcement",
          label: "Fake Police / CBI / Court Claim",
          weight: 3,
          redFlag:
            "Claims to be police, CBI, cybercrime, NCB, or a court officer — scammers impersonate law enforcement to trigger instant obedience.",
          patterns: [
            /\bcbi\b/,
            /\bpolice\b/,
            /\bcyber\s*cell\b/,
            /\bcyber\s*crime\b/,
            /\bcrime\s*branch\b/,
            /\bncb\b/,
            /\bnarcotics\b/,
            /\benforcement\s+directorate\b/,
            /\bed\s+(?:notice|case|summon|summons|raid|officer)\b/,
            /\binterpol\b/,
            /\binspector\b/,
            /\bofficer\b/,
            /\bsuperintendent\b/,
            /\bdcp\b/,
            /\bmagistrate\b/,
            /\bjudge\b/,
            /\b(?:supreme|high)\s+court\b/,
            /\bcourt\s+(?:case|notice|order|summon|summons|warrant|hearing|action)\b/,
            /\b(?:to|in)\s+court\b/
          ]
        },
        {
          id: "gov_regulator",
          label: "Government / Regulator / Customs Claim",
          weight: 3,
          redFlag:
            "References regulators or government agencies (RBI, TRAI, Customs, Income Tax, UIDAI) that never settle cases or collect fees over sudden calls or texts.",
          patterns: [
            /\brbi\b/,
            /\btrai\b/,
            /\bcustoms\b/,
            /\bincome\s*tax\b/,
            /\btax\s+department\b/,
            /\btelecom\s+department\b/,
            /\buidai\b/,
            /\bgovernment\s+(?:official|notice|grant|subsidy|department)\b/,
            /\bministry\b/
          ]
        },
        {
          id: "bank_support",
          label: "Bank / Official Support Impersonation",
          weight: 2,
          redFlag:
            "Poses as a bank official, fraud desk, or customer support agent — real banks never ask you to verify accounts via links, OTPs, or urgent calls.",
          patterns: [
            /\b(?:calling\s+from|from\s+(?:your|the)|this\s+is|on\s+behalf\s+of)\s+(?:[\w]+\s+)?bank\b/,
            /\bbank\s+(?:official|officer|manager|executive|security|fraud\s+(?:team|department)|kyc\s+(?:team|desk)|helpdesk|support)\b/,
            /\bcard\s+department\b/,
            /\bfraud\s+department\b/,
            /\bcustomer\s+(?:care|support)\s+(?:executive|officer|team)\b/,
            /\bofficial\s+helpline\b/
          ]
        }
      ]
    },
    {
      key: "coercion_secrecy_arrest",
      label: "Coercion, Secrecy & Arrest Threats",
      maxDimensionScore: 8,
      signals: [
        {
          id: "digital_arrest",
          label: "Digital Arrest / Video Custody",
          weight: 5,
          redFlag:
            "Uses \"digital arrest\" or demands continuous video-call surveillance — Indian law has no video custody, and real officers never hold you on camera.",
          patterns: [
            /\bdigital\s+arrest\b/,
            /\bhouse\s+arrest\b/,
            /\bvirtual\s+custody\b/,
            /\bvideo\s+interrogation\b/,
            /\bstay\s+on\s+(?:video|camera|the\s+video)\b/,
            /\bon\s+camera\b/,
            /\brecording\s+your\s+statement\b/,
            /\bvideo\s+(?:statement|verification)\b/
          ]
        },
        {
          id: "forced_secrecy",
          label: "Forced Secrecy / Isolation",
          weight: 4,
          redFlag:
            "Forbids you from hanging up or telling family — isolation is how scammers stop a relative or neighbor from exposing the lie.",
          patterns: [
            /\bdo\s+not\s+hang\s+up\b/,
            /\bdon['’]t\s+hang\s+up\b/,
            /\bdo\s+not\s+disconnect\b/,
            /\bdon['’]t\s+disconnect\b/,
            /\bdon['’]t\s+cut\s+the\s+(?:call|line)\b/,
            /\bdo\s+not\s+(?:tell|inform)\b/,
            /\bdon['’]t\s+(?:tell|inform)\b/,
            /\btell\s+(?:anyone|your\s+family|spouse|children)\b/,
            /\bstay\s+on\s+the\s+line\b/,
            /\bkeep\s+(?:this|it)\s+secret\b/,
            /\bsecret\s+(?:case|investigation|inquiry|matter)\b/,
            /\bconfidential\b/,
            /\bnational\s+security\b/,
            /\bstay\s+alone\b/,
            /\block\s+the\s+door\b/
          ]
        },
        {
          id: "legal_threat",
          label: "Arrest / Account Freeze / Legal Threat",
          weight: 3,
          redFlag:
            "Threatens arrest, FIR, warrants, SIM disconnection, or frozen bank accounts to force fast action before you can think clearly.",
          patterns: [
            /\barrest(?:ed)?\b/,
            /\bwarrant\b/,
            /\bfir\b/,
            /\bmoney\s+laundering\b/,
            /\bcriminal\s+case\b/,
            /\blegal\s+action\b/,
            /\blawsuit\b/,
            /\bsummon(?:s|ed)?\b/,
            /\bsubpoena\b/,
            /\bprosecut(?:e|ion|ed)\b/,
            /\b(?:lock\s+(?:you|me|them)\s+up|in\s+jail|in\s+custody)\b/,
            /\b(?:freeze|frozen)\b/,
            /\bseize(?:d)?\b/,
            /\bsim\s+(?:card|will\s+be\s+blocked|block|disconnect)\b/,
            /\bsuspend(?:ed)?\b/,
            /\bblock(?:ed)?\b/,
            /\bblackmail(?:ing|ed)?\b/,
            /\bextortion\b/,
            /\bthreat(?:en|ening|ened|s)?\b/
          ]
        }
      ]
    },
    {
      key: "urgency_pressure",
      label: "Urgency & Time Pressure",
      maxDimensionScore: 5,
      signals: [
        {
          id: "countdown_urgency",
          label: "Strict Countdown / Expiry Deadline",
          weight: 3,
          redFlag:
            "Sets a tight countdown or \"expires soon\" deadline — real agencies and banks give written notice and reasonable time.",
          patterns: [
            /\b(?:within|in\s+the\s+next|only)\s+\d+\s*(?:mins?|minutes?|hrs?|hours?)\b/,
            /\b\d+\s*(?:mins?|minutes?|hours?)\s+(?:left|remaining|or\s+(?:else|(?:(?:they|we|you)\s+will\s+)?(?:arrest|lock|block|freeze|suspend)))\b/,
            /\bexpires?\s+(?:soon|today|tonight|in\s+\d+)\b/,
            /\bexpiring\s+(?:soon|today)\b/,
            /\btoday\s+only\b/,
            /\bbefore\s+midnight\b/,
            /\bdeadline\b/
          ]
        },
        {
          id: "immediate_action",
          label: "Immediate Action Pressure",
          weight: 2,
          redFlag:
            "Pushes you to act urgently \"right now\" or \"immediately\" so you skip verifying with family or official sources.",
          patterns: [
            /\burgent(?:ly)?\b/,
            /\bimmediately\b/,
            /\bright\s+now\b/,
            /\bact\s+(?:fast|now)\b/,
            /\bhurry\b/,
            /\bverify\s+(?:immediately|now|today)\b/
          ]
        },
        {
          id: "final_warning",
          label: "Final Warning / Last Chance Scare",
          weight: 3,
          redFlag:
            "Uses \"final warning\" or \"last notice\" phrasing — a high-pressure tactic common across SMS, WhatsApp, and phone scams.",
          patterns: [
            /\bfinal\s+(?:warning|notice|reminder)\b/,
            /\blast\s+(?:warning|chance|notice)\b/,
            /\bimmediate\s+action\s+required\b/
          ]
        }
      ]
    },
    {
      key: "financial_credential_hook",
      label: "Payment, Money & Credential Hook",
      maxDimensionScore: 7,
      signals: [
        {
          id: "otp_credentials",
          label: "OTP / PIN / ID / Remote Screen Access",
          weight: 4,
          redFlag:
            "Asks for an OTP, PIN, CVV, password, ID number, or screen-sharing app (AnyDesk/TeamViewer) — those hand direct control of your money to the caller.",
          patterns: [
            /\botp\b/,
            /\bpin\b/,
            /\bcvv\b/,
            /\bpassword\b/,
            /\bpasscode\b/,
            /\baadha?r\b/,
            /\bpan\s+card\b/,
            /\bscreen\s*shar(?:e|ing)\b/,
            /\banydesk\b/,
            /\bteamviewer\b/,
            /\brustdesk\b/,
            /\bremote\s+access\b/
          ]
        },
        {
          id: "kyc_bank_hook",
          label: "KYC Update / Bank or Card Verification",
          weight: 3,
          redFlag:
            "Requests a sudden KYC update or bank/card details — banks never ask you to update KYC via forwarded links, WhatsApp messages, or phone calls.",
          patterns: [
            /\bkyc\b/,
            /\bbank\s+details\b/,
            /\baccount\s+(?:number|details)\b/,
            /\bcard\s+(?:number|details)\b/,
            /\b(?:debit|credit)\s+card\b/,
            /\bnet\s*banking\b/,
            /\baccount\s+(?:compromised|deactivated|blocked|suspended|frozen)\b/
          ]
        },
        {
          id: "payment_transfer",
          label: "UPI / Money Transfer / Safe Account",
          weight: 4,
          redFlag:
            "Asks for a UPI transfer, QR scan, gift card, crypto, or move to a \"safe/verification account\" — real officials never inspect innocence by holding your money.",
          patterns: [
            /\bupi\b/,
            /\bqr\s*code\b/,
            /\bscan\s+(?:the\s+)?qr\b/,
            /\b(?:transfer|send)\s+(?:money|funds|cash|amount|₹|\$|rs)\b/,
            /\btransfer\b/,
            /\bwire\s+transfer\b/,
            /\bsafe\s+account\b/,
            /\bverification\s+account\b/,
            /\bgift\s*card\b/,
            /\b(?:usdt|bitcoin|crypto\s+(?:wallet|transfer))\b/,
            /\b(?:₹|rs\.?|inr|\$)\s*\d[\d,]*/
          ]
        },
        {
          id: "upfront_fee",
          label: "Upfront Fee / Deposit / Bail / Fine",
          weight: 3,
          redFlag:
            "Demands an upfront registration fee, clearance charge, bail, fine, or refundable deposit — paying a fee to unlock money, a job, or freedom is always a trap.",
          patterns: [
            /\b(?:registration|processing|verification|clearance|joining|training|handling|activation)\s+fee\b/,
            /\b(?:upfront|advance)\s+(?:fee|payment|charge)\b/,
            /\b(?:security|refundable|initial|advance|verification|safe)\s+deposit\b/,
            /\bdeposit\s+(?:money|cash|funds|amount|into|now|immediately|₹|\$|rs)\b/,
            /\b(?:pay|send|make)\s+(?:a\s+)?(?:deposit|fee)\b/,
            /\bbail\b/,
            /\b(?:pay|settle|clear|deposit)\s+(?:a|the|this|your)?\s*fine\b/,
            /\bfine\s+of\s+(?:₹|\$|rs|inr|\d)/,
            /\b(?:heavy|penalty|court|traffic|legal)\s+fine\b/,
            /\bpay\s+(?:now|immediately|online|via|through|for|₹|\$|rs)\b/,
            /\bpayment\b/
          ]
        }
      ]
    },
    {
      key: "lure_channel_hook",
      label: "Scam Lure & Channel Hook",
      maxDimensionScore: 7,
      signals: [
        {
          id: "cloned_voice",
          label: "Cloned Voice / Fake Family Emergency",
          weight: 4,
          redFlag:
            "Matches an emergency relative-in-trouble or AI voice-clone pattern — scammers clone voices from social media videos and play crying/station audio.",
          patterns: [
            /\bai\s+voice\b/,
            /\bvoice\s+clone\b/,
            /\bcloned\s+voice\b/,
            /\bcrying\b/,
            /\baccident\b/,
            /\bkidnap(?:ped|ping)?\b/,
            /\b(?:my\s+son|my\s+daughter|grandson|granddaughter|mom|dad|mother|father|brother|sister)\b.*\b(?:trouble|jail|custody|station|accident|hospital|arrest|bail|help)\b/
          ]
        },
        {
          id: "parcel_courier",
          label: "Courier / Customs Parcel Trap",
          weight: 3,
          redFlag:
            "Uses a courier/customs parcel story (FedEx, DHL, drugs, fake passport) — a mass-produced scam script to frighten you into paying or staying on call.",
          patterns: [
            /\bfedex\b/,
            /\bdhl\b/,
            /\bblue\s*dart\b/,
            /\b(?:parcel|courier|package)\b.*\b(?:drugs|mdma|illegal|passport|seized|held|customs|arrest|police|cbi|duty|fee|clearance|aadhaa?r)\b/,
            /\b(?:seized|held|illegal|caught)\b.*\b(?:parcel|courier|package)\b/,
            /\b(?:drugs|mdma|contraband)\b/
          ]
        },
        {
          id: "job_lure",
          label: "Fake Job / Work-From-Home Offer",
          weight: 3,
          redFlag:
            "Promotes easy work-from-home, daily-payout, or task-based jobs — legitimate employers never recruit via sudden WhatsApp/Telegram tasks or charge fees.",
          patterns: [
            /\bwork\s+from\s+home\b/,
            /\bpart[-\s]?time\s+job\b/,
            /\bearn\s+(?:daily|per\s+day|from\s+home)\b/,
            /\b(?:daily\s+income|per\s+day\s+income|guaranteed\s+salary)\b/,
            /\b(?:job\s+offer|hiring\s+immediately|remote\s+task)\b/,
            /\b(?:like|review|rating|telegram|whatsapp)\s+tasks?\b/
          ]
        },
        {
          id: "investment_prize",
          label: "Fake Investment / Lottery / Refund Lure",
          weight: 3,
          redFlag:
            "Promises guaranteed investment returns, stock/crypto tips, or surprise lottery/refund payouts — real markets never guarantee risk-free profits.",
          patterns: [
            /\bguaranteed\s+(?:return|returns|profit|profits|income)\b/,
            /\bdouble\s+your\s+money\b/,
            /\b100%\s+(?:profit|return|guaranteed)\b/,
            /\b(?:trading\s+group|stock\s+tip|crypto\s+profit|vip\s+trading)\b/,
            /\b(?:lottery|jackpot|lucky\s+winner|lucky\s+draw)\b/,
            /\b(?:won\s+a\s+prize|prize\s+money|claim\s+(?:your\s+)?(?:prize|reward|refund))\b/,
            /\b(?:pending\s+refund|tax\s+refund|refund\s+link)\b/
          ]
        },
        {
          id: "fake_link_channel",
          label: "Suspicious Link / Ad / Unverified App",
          weight: 2,
          redFlag:
            "Directs you to click a link, open a shortened URL, install an APK, or move to an unverified ad/chat channel — a primary path for phishing and malware.",
          patterns: [
            /\b(?:click|tap|open)\s+(?:this|the|below)?\s*link\b/,
            /\bverify\s+(?:via|through|at)\s+(?:this\s+)?link\b/,
            /https?:\/\/\S+/,
            /\b(?:bit\.ly|tinyurl\.com|t\.co|rb\.gy|cutt\.ly)\b/,
            /\bdownload\s+(?:this\s+)?(?:app|apk)\b/,
            /\.apk\b/,
            /\b(?:sponsored\s+ad|fake\s+website)\b/,
            /\b(?:whatsapp\s+group|telegram\s+(?:channel|group))\b/
          ]
        },
        {
          id: "video_call_channel",
          label: "Unverified Video-Call Demand",
          weight: 1,
          redFlag:
            "Pushes you onto WhatsApp video or Skype — unknown callers use video calls to stage fake uniforms or pressure you visually.",
          patterns: [
            /\bwhatsapp\s+video\b/,
            /\bvideo\s+call\b/,
            /\bskype\b/
          ]
        }
      ]
    },
    {
      key: "manipulation_tone",
      label: "Emotional Manipulation Tone",
      maxDimensionScore: 4,
      signals: [
        {
          id: "fear_panic",
          label: "Fear & Consequence Escalation",
          weight: 2,
          redFlag:
            "Uses fear-inducing threats (ruining your reputation, leaking content, serious legal trouble) to override calm judgment.",
          patterns: [
            /\bin\s+(?:serious|big|legal|deep)\s+trouble\b/,
            /\bget\s+into\s+trouble\b/,
            /\bdestroy\s+your\s+(?:life|career|reputation)\b/,
            /\bruin\s+your\s+reputation\b/,
            /\bleak\s+(?:your\s+)?(?:video|photos|data)\b/,
            /\bserious\s+consequences\b/,
            /\bpanic\b/,
            /\bscam(?:mer|s)?\b/,
            /\bfraud\b/
          ]
        },
        {
          id: "guilt_pressure",
          label: "Guilt / \"Prove Your Innocence\" Trap",
          weight: 2,
          redFlag:
            "Tries to make you feel guilty or demands that you \"prove your innocence\" — in real law, you never pay or share codes to prove innocence.",
          patterns: [
            /\bprove\s+(?:your|you\s+are)\s+innocen(?:ce|t)\b/,
            /\bcooperate\s+or\s+else\b/,
            /\bif\s+you\s+don['’]t\s+(?:pay|comply|cooperate|send)\b/,
            /\bor\s+they\s+will\b/,
            /\bsave\s+(?:me|yourself)\s+from\b/,
            /\btrust\s+me\b/
          ]
        },
        {
          id: "flattery_too_good",
          label: "Flattery / Too-Good-To-Be-True Hook",
          weight: 2,
          redFlag:
            "Uses flattery or \"risk-free / exclusively selected\" promises — classic bait to lower your guard before requesting money or details.",
          patterns: [
            /\bcongratulations\b/,
            /\bexclusively\s+selected\b/,
            /\bchosen\s+winner\b/,
            /\b(?:risk[-\s]?free|zero\s+risk)\b/,
            /\blimited\s+(?:slots|spots|offer)\b/,
            /\bonce\s+in\s+a\s+lifetime\b/,
            /\bvip\s+offer\b/
          ]
        }
      ]
    }
  ];

  const SCENARIOS = [
    {
      id: "scenario_parcel",
      tag: "Scenario 1 · Fake CBI & Parcel",
      title: "The \"Customs Parcel & Digital Arrest\" Call",
      callerQuote:
        "This is Inspector Sharma from Mumbai CBI. A FedEx parcel in your name with drugs and fake passports was caught. You are under digital arrest — stay on WhatsApp video right now.",
      question: "What is \"The Hook\" trying to make you do?",
      options: [
        {
          text: "Panic over fake CBI charges and stay trapped on a video call",
          correct: true,
          feedback:
            "Spot on! \"Digital arrest\" does not exist in law. Scammers use fake CBI titles and video calls to keep you scared and obedient."
        },
        {
          text: "Verify your parcel at the local post office tomorrow",
          correct: false,
          feedback:
            "Not quite — the caller wants you trapped on video right now in panic, not checking safely on your own."
        }
      ]
    },
    {
      id: "scenario_secrecy",
      tag: "Scenario 2 · Forced Secrecy",
      title: "The \"Do Not Tell Your Family\" Trap",
      callerQuote:
        "Your bank account is linked to money laundering. This is a national security case. Do not hang up and do not tell your spouse or children, or they will be arrested too.",
      question: "Why does the caller forbid you from telling your family?",
      options: [
        {
          text: "Because real police cases are always kept secret from family",
          correct: false,
          feedback:
            "Watch out — that is the exact lie scammers tell! Real police never forbid you from contacting family or a lawyer."
        },
        {
          text: "To isolate you so nobody nearby can point out it is a scam",
          correct: true,
          feedback:
            "Exactly right! Secrecy is the scammer's shield. The moment you talk to family or a neighbor, the spell breaks."
        }
      ]
    },
    {
      id: "scenario_ai_bail",
      tag: "Scenario 3 · AI Voice + Urgent Pay",
      title: "The \"AI Voice Clone & Instant Bail\" Call",
      callerQuote:
        "Mom, please help, I am crying at the police station after an accident! The officer says you must send ₹45,000 by UPI and share the bank OTP in 5 minutes or they will lock me up.",
      question: "What is the smartest first move on this call?",
      options: [
        {
          text: "Send half the money quickly so they do not lock them up",
          correct: false,
          feedback:
            "Careful! AI can clone voices from short social media videos, and real police never take UPI bail or OTPs."
        },
        {
          text: "Hang up and call your family member's real saved phone number",
          correct: true,
          feedback:
            "Yes! Hanging up and calling their real saved number breaks the panic loop in seconds — without paying a rupee."
        }
      ]
    }
  ];

  // DOM references
  const textSizeToggle = document.getElementById("text-size-toggle");
  const textSizeLabel = document.getElementById("text-size-label");
  const breathBtn = document.getElementById("breath-btn");
  const breathTitle = document.getElementById("breath-title");
  const breathStatus = document.getElementById("breath-status");

  const resetDrawerToggle = document.getElementById("reset-drawer-toggle");
  const resetDrawerBody = document.getElementById("reset-drawer-body");
  const tabSigh = document.getElementById("tab-sigh");
  const tabGrounding = document.getElementById("tab-grounding");
  const panelSigh = document.getElementById("panel-sigh");
  const panelGrounding = document.getElementById("panel-grounding");
  const sighOrb = document.getElementById("sigh-orb");
  const sighRoundBadge = document.getElementById("sigh-round-badge");
  const sighLiveCue = document.getElementById("sigh-live-cue");
  const sighStartBtn = document.getElementById("sigh-start-btn");
  const sighStopBtn = document.getElementById("sigh-stop-btn");
  const groundingButtons = Array.from(document.querySelectorAll(".grounding-item-btn"));
  const groundingStatus = document.getElementById("grounding-status");
  const groundingResetBtn = document.getElementById("grounding-reset-btn");

  const quickButtons = Array.from(document.querySelectorAll(".quick-btn"));
  const customForm = document.getElementById("custom-check-form");
  const callerTextarea = document.getElementById("caller-text");
  const clearInputBtn = document.getElementById("clear-input-btn");
  const inputError = document.getElementById("input-error");

  const responseSection = document.getElementById("response-section");
  const responseCard = document.getElementById("response-card");
  const responseBadge = document.getElementById("response-badge");
  const responseHeading = document.getElementById("response-heading");
  const responseSummary = document.getElementById("response-summary");
  const detectedHooksWrap = document.getElementById("detected-hooks-wrap");
  const detectedHooksList = document.getElementById("detected-hooks-list");
  const flagPanelTitle = document.getElementById("flag-panel-title");
  const redFlagsList = document.getElementById("red-flags-list");
  const actionStepsList = document.getElementById("action-steps-list");
  const calmScriptQuote = document.getElementById("calm-script-quote");
  const nearbyCardText = document.getElementById("nearby-card-text");
  const scriptFeedback = document.getElementById("script-feedback");

  const speakScriptBtn = document.getElementById("speak-script-btn");
  const copyScriptBtn = document.getElementById("copy-script-btn");
  const fullscreenScriptBtn = document.getElementById("fullscreen-script-btn");
  const resetResponseBtn = document.getElementById("reset-response-btn");

  const scenariosGrid = document.getElementById("scenarios-grid");

  const scriptModal = document.getElementById("script-modal");
  const modalScriptText = document.getElementById("modal-script-text");
  const modalNearbyText = document.getElementById("modal-nearby-text");
  const closeModalBtn = document.getElementById("close-modal-btn");
  const modalDoneBtn = document.getElementById("modal-done-btn");
  const modalSpeakBtn = document.getElementById("modal-speak-btn");

  let activeScript = "";
  let activeNearbyText = "";
  let breathTimerIds = [];
  let isBreathing = false;
  let sighTimerIds = [];
  let isSighing = false;
  let lastTriggerEl = null;

  // 1. Text Size Accessibility Toggle
  function applyTextSize(isLarge) {
    document.body.classList.toggle("large-text", isLarge);
    textSizeToggle.setAttribute("aria-pressed", String(isLarge));
    textSizeLabel.textContent = isLarge ? "Normal Text" : "Larger Text";
    try {
      window.localStorage.setItem("vaguspause_large_text", isLarge ? "1" : "0");
    } catch (_) {
      // Ignore storage failures in private browsing or restricted contexts
    }
  }

  try {
    if (window.localStorage.getItem("vaguspause_large_text") === "1") {
      applyTextSize(true);
    }
  } catch (_) {
    // Ignore storage errors
  }

  textSizeToggle.addEventListener("click", () => {
    const isCurrentlyLarge = document.body.classList.contains("large-text");
    applyTextSize(!isCurrentlyLarge);
  });

  // 2. Optional 5-Second Calm Breathing Pacer
  function stopBreathing() {
    breathTimerIds.forEach((id) => window.clearTimeout(id));
    breathTimerIds = [];
    isBreathing = false;
    breathBtn.classList.remove("breathing-in", "breathing-out");
    breathBtn.setAttribute("aria-pressed", "false");
    breathTitle.textContent = "Take a 5-Second Breath";
    breathStatus.textContent = "Tap for a slow, calm count";
  }

  function startBreathing() {
    if (isBreathing) {
      stopBreathing();
      return;
    }

    stopPhysiologicalSigh();
    isBreathing = true;
    breathBtn.setAttribute("aria-pressed", "true");
    breathBtn.classList.remove("breathing-out");
    breathBtn.classList.add("breathing-in");
    breathTitle.textContent = "Breathe in slowly... (1, 2)";
    breathStatus.textContent = "Drop your shoulders";

    breathTimerIds.push(
      window.setTimeout(() => {
        breathBtn.classList.remove("breathing-in");
        breathBtn.classList.add("breathing-out");
        breathTitle.textContent = "Breathe out slowly... (3, 4, 5)";
        breathStatus.textContent = "You are safe to pause";
      }, 2200)
    );

    breathTimerIds.push(
      window.setTimeout(() => {
        breathBtn.classList.remove("breathing-out");
        breathTitle.textContent = "Good. Take your time.";
        breathStatus.textContent = "Tap anytime to breathe again";
        isBreathing = false;
        breathBtn.setAttribute("aria-pressed", "false");
      }, 5200)
    );
  }

  breathBtn.addEventListener("click", startBreathing);

  // 2b. 15-Second Nervous-System Reset Drawer (Physiological Sigh + Quick Grounding Check)
  function stopPhysiologicalSigh(resetCue = true) {
    sighTimerIds.forEach((id) => window.clearTimeout(id));
    sighTimerIds = [];
    isSighing = false;
    sighOrb.classList.remove("is-inhale-1", "is-inhale-2", "is-exhale");
    sighRoundBadge.textContent = "15s";
    sighStartBtn.hidden = false;
    sighStopBtn.hidden = true;
    if (resetCue) {
      sighLiveCue.classList.remove("is-done");
      sighLiveCue.textContent =
        "Ready when you are — tap below for a gentle 15-second guide.";
    }
  }

  function startPhysiologicalSigh() {
    if (isSighing) {
      stopPhysiologicalSigh();
      return;
    }

    stopBreathing();
    isSighing = true;
    sighStartBtn.hidden = true;
    sighStopBtn.hidden = false;
    sighLiveCue.classList.remove("is-done");

    const rounds = 3;
    const roundMs = 5000;

    for (let i = 0; i < rounds; i += 1) {
      const base = i * roundMs;
      const roundLabel = `${i + 1}/3`;

      sighTimerIds.push(
        window.setTimeout(() => {
          sighOrb.classList.remove("is-inhale-2", "is-exhale");
          sighOrb.classList.add("is-inhale-1");
          sighRoundBadge.textContent = roundLabel;
          sighLiveCue.textContent = `Round ${i + 1} of 3: Short inhale through your nose…`;
        }, base)
      );

      sighTimerIds.push(
        window.setTimeout(() => {
          sighOrb.classList.remove("is-inhale-1");
          sighOrb.classList.add("is-inhale-2");
          sighLiveCue.textContent = `Round ${i + 1} of 3: Quick second top-up inhale through your nose…`;
        }, base + 1300)
      );

      sighTimerIds.push(
        window.setTimeout(() => {
          sighOrb.classList.remove("is-inhale-2");
          sighOrb.classList.add("is-exhale");
          sighLiveCue.textContent = `Round ${i + 1} of 3: Long, slow exhale through your mouth…`;
        }, base + 2200)
      );
    }

    sighTimerIds.push(
      window.setTimeout(() => {
        stopPhysiologicalSigh(false);
        sighRoundBadge.textContent = "Done";
        sighLiveCue.classList.add("is-done");
        sighLiveCue.textContent =
          "Reset complete. Your fight-or-flight tension is steadier — take your time.";
      }, rounds * roundMs + 100)
    );
  }

  function selectResetTab(mode) {
    const isSigh = mode === "sigh";
    tabSigh.setAttribute("aria-selected", String(isSigh));
    tabGrounding.setAttribute("aria-selected", String(!isSigh));
    panelSigh.hidden = !isSigh;
    panelGrounding.hidden = isSigh;
    if (!isSigh && isSighing) {
      stopPhysiologicalSigh();
    }
  }

  function updateGroundingProgress() {
    const doneCount = groundingButtons.filter(
      (btn) => btn.getAttribute("aria-pressed") === "true"
    ).length;

    if (doneCount === groundingButtons.length) {
      groundingStatus.classList.add("is-done");
      groundingStatus.textContent =
        "All 3 grounding checks complete. You are steady and in control before acting.";
    } else {
      groundingStatus.classList.remove("is-done");
      groundingStatus.textContent = `Tap each anchor as you complete it (${doneCount} of ${groundingButtons.length} done).`;
    }
  }

  resetDrawerToggle.addEventListener("click", () => {
    const isOpen = resetDrawerToggle.getAttribute("aria-expanded") === "true";
    const nextOpen = !isOpen;
    resetDrawerToggle.setAttribute("aria-expanded", String(nextOpen));
    resetDrawerToggle.textContent = nextOpen ? "Hide Reset" : "Open 15s Reset";
    resetDrawerBody.hidden = !nextOpen;
    if (!nextOpen && isSighing) {
      stopPhysiologicalSigh();
    }
  });

  tabSigh.addEventListener("click", () => selectResetTab("sigh"));
  tabGrounding.addEventListener("click", () => selectResetTab("grounding"));
  sighStartBtn.addEventListener("click", startPhysiologicalSigh);
  sighStopBtn.addEventListener("click", () => stopPhysiologicalSigh(true));

  groundingButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pressed = btn.getAttribute("aria-pressed") === "true";
      btn.setAttribute("aria-pressed", String(!pressed));
      updateGroundingProgress();
    });
  });

  groundingResetBtn.addEventListener("click", () => {
    groundingButtons.forEach((btn) => btn.setAttribute("aria-pressed", "false"));
    updateGroundingProgress();
  });

  // 3. Dynamic Multi-Signal Fraud Analyzer & Response Builder (100% Client-Side)
  function joinList(items) {
    if (items.length === 0) return "";
    if (items.length === 1) return items[0];
    if (items.length === 2) return `${items[0]} and ${items[1]}`;
    return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
  }

  function buildDynamicRedFlags(subIds, dimKeys, signals, riskTier) {
    if (riskTier === "safe") {
      return [
        "No fake police, CBI, customs, bank, or \"digital arrest\" authority claims were found.",
        "No forced secrecy (\"do not tell family\") or urgent countdown pressure appeared.",
        "No requests for OTPs, PINs, UPI transfers, upfront fees, or suspicious links were detected."
      ];
    }

    const flags = [];

    // Highlight specific high-risk combinations first when multiple signals interact
    if (subIds.has("job_lure") && subIds.has("upfront_fee")) {
      flags.push(
        "Combines a work-from-home / job offer with an upfront fee — real employers pay you; they never ask for registration, training, or task deposits."
      );
    }
    if (subIds.has("investment_prize") && (subIds.has("upfront_fee") || subIds.has("payment_transfer"))) {
      flags.push(
        "Combines a prize, refund, or guaranteed-return promise with a payment or fee — legitimate payouts never require you to send money first."
      );
    }
    if (subIds.has("cloned_voice") && (subIds.has("payment_transfer") || subIds.has("forced_secrecy") || dimKeys.has("urgency_pressure"))) {
      flags.push(
        "Pairs a family emergency or possible AI-cloned voice with secrecy or instant money pressure — always verify by calling your relative's real saved number."
      );
    }
    if ((subIds.has("law_enforcement") || subIds.has("gov_regulator")) && (subIds.has("forced_secrecy") || subIds.has("digital_arrest"))) {
      flags.push(
        "Pairs government or police authority with secrecy or video-call detention — real Indian law enforcement never isolates you from family or conducts \"digital arrest\"."
      );
    }
    if ((subIds.has("kyc_bank_hook") || subIds.has("bank_support")) && (subIds.has("otp_credentials") || subIds.has("fake_link_channel"))) {
      flags.push(
        "Combines a bank/KYC warning with an OTP request or link — banks never verify KYC through forwarded links or ask for your OTP."
      );
    }

    // Add individual signal explanations from detected hooks
    signals
      .slice()
      .sort((a, b) => b.weight - a.weight)
      .forEach((sig) => {
        if (flags.length < 5 && !flags.includes(sig.redFlag)) {
          flags.push(sig.redFlag);
        }
      });

    return flags.slice(0, 5);
  }

  function buildDynamicSteps(subIds, dimKeys, riskTier) {
    if (riskTier === "safe") {
      return [
        "<strong>Stay relaxed and use normal judgment.</strong> If you know the sender or expected this message, you can reply normally.",
        "<strong>Check again if anything changes.</strong> If a follow-up later asks for money, OTPs, secrecy, or urgent links, test that message here.",
        "<strong>Keep private codes private.</strong> Never share OTPs, banking PINs, or remote screen access on any call or message."
      ];
    }

    const steps = [];
    const hasAuthorityOrArrest =
      dimKeys.has("authority_impersonation") ||
      subIds.has("digital_arrest") ||
      subIds.has("forced_secrecy") ||
      subIds.has("legal_threat");
    const hasFinancial = dimKeys.has("financial_credential_hook");
    const hasVoiceClone = subIds.has("cloned_voice");
    const hasLureOffer = subIds.has("job_lure") || subIds.has("investment_prize");
    const hasLink = subIds.has("fake_link_channel");
    const hasParcel = subIds.has("parcel_courier");

    if (riskTier === "caution") {
      steps.push(
        "<strong>Pause before replying or tapping anything.</strong> Take 10 seconds to check who actually sent this."
      );
      if (hasLink) {
        steps.push(
          "<strong>Do not tap the link directly.</strong> Open the official website or app by typing its address yourself."
        );
      }
      if (hasLureOffer) {
        steps.push(
          "<strong>Verify the offer independently.</strong> Search the company's official careers or announcements page instead of trusting a chat message."
        );
      }
      steps.push(
        "<strong>Never share OTPs, PINs, or money if asked next.</strong> If a follow-up pushes secrecy, urgency, or payment, test it here or check with family."
      );
      return steps;
    }

    if (hasVoiceClone) {
      steps.push(
        "<strong>Hang up and call your relative's real saved number right now.</strong> Do not trust the incoming caller ID or crying voice alone."
      );
    } else if (hasAuthorityOrArrest) {
      steps.push(
        "<strong>Hang up or close the video call right now.</strong> You are not breaking any law by disconnecting from an unverified call."
      );
    } else {
      steps.push(
        "<strong>Stop replying and do not follow the message's instructions.</strong> Close the chat, call, or ad window."
      );
    }

    if (hasFinancial) {
      steps.push(
        "<strong>Do not send money or share any OTP, PIN, CVV, KYC, or screen-sharing code.</strong> Never pay an upfront fee or transfer to a \"safe account\"."
      );
    }

    if (hasLink) {
      steps.push(
        "<strong>Do not click the link or install any APK/app.</strong> Always navigate to official bank, courier, or company sites yourself."
      );
    }

    if (hasParcel) {
      steps.push(
        "<strong>Verify courier deliveries only on the official tracking website.</strong> Ignore claims that your Aadhaar or parcel is tied to illegal items."
      );
    } else if (hasLureOffer) {
      steps.push(
        "<strong>Walk away from \"pay-to-earn\" jobs or guaranteed-profit groups.</strong> Legitimate employers and investments never require upfront deposits via chat."
      );
    }

    if (subIds.has("kyc_bank_hook") || subIds.has("bank_support")) {
      steps.push(
        "<strong>Check your bank account directly</strong> using the official phone number on the back of your card or your official banking app."
      );
    }

    steps.push(
      "<strong>Talk to a trusted family member or friend</strong> before taking any step — scammers rely on keeping you rushed and isolated."
    );

    if (riskTier === "high" || hasAuthorityOrArrest || hasFinancial) {
      steps.push(
        "<strong>Verify or report only through official channels.</strong> If you shared details or money, call <strong>1930</strong> (India Cyber Crime Helpline) or report at <strong>cybercrime.gov.in</strong> right away."
      );
    }

    return steps.slice(0, 5);
  }

  function buildDynamicScript(subIds, dimKeys, riskTier) {
    if (riskTier === "safe") {
      return {
        script:
          "Thank you for the update. I will review this calmly and reply in a moment.",
        nearbyText:
          "VagusPause found no scam hooks in this message. I can always check with family or official numbers if anything later feels unusual."
      };
    }

    if (riskTier === "caution") {
      return {
        script:
          "I do not act quickly on unexpected requests or links. I will verify this directly through an official website or contact first.",
        nearbyText:
          "This message had a mild warning cue. Please help me verify it through an official number or website before I reply."
      };
    }

    if (subIds.has("cloned_voice")) {
      return {
        script:
          "I am hanging up right now and calling my family member directly on their saved phone number before sending any money or codes.",
        nearbyText:
          "Someone called claiming a family emergency and asking for urgent money or secrecy. Please help me call our relative's real saved number first."
      };
    }

    if (subIds.has("digital_arrest") || subIds.has("forced_secrecy") || dimKeys.has("authority_impersonation")) {
      if (subIds.has("kyc_bank_hook") || subIds.has("bank_support")) {
        return {
          script:
            "I never share OTPs, PINs, or KYC details or move money on incoming calls or links. I am hanging up and calling the number on the back of my bank card.",
          nearbyText:
            "Someone claiming to be from a bank or government office is pressuring me about KYC, OTPs, or my account. Please help me verify with my bank directly."
        };
      }
      return {
        script:
          "There is no digital arrest or secret phone inquiry in law. I am hanging up now to speak with my family and verify only through official numbers.",
        nearbyText:
          "Someone on the phone is using fake police, CBI, or legal threats to scare me. Please help me hang up and call a family member."
      };
    }

    if (subIds.has("kyc_bank_hook") || subIds.has("otp_credentials") || subIds.has("payment_transfer")) {
      return {
        script:
          "I never share OTPs, PINs, or remote screen access or send money under urgency. I am ending this now and checking my official bank app directly.",
        nearbyText:
          "This caller or message is pushing for an OTP, payment, or bank update. Please help me ignore it and check my official bank contact."
      };
    }

    if (subIds.has("job_lure") || subIds.has("investment_prize") || subIds.has("upfront_fee")) {
      return {
        script:
          "I do not pay upfront fees, join unverified trading tasks, or click links for jobs, prizes, or returns. Please do not contact me again.",
        nearbyText:
          "Someone is offering a job, prize, or guaranteed profit that asks for an upfront fee or link click. That is a scam trap."
      };
    }

    if (subIds.has("parcel_courier")) {
      return {
        script:
          "If there is a real courier or customs issue, send an official written notice to my address. I will not pay or share ID details over a call or link.",
        nearbyText:
          "Someone is threatening me about a fake courier or customs parcel. Please help me hang up and ignore it."
      };
    }

    return {
      script:
        "I do not handle urgent requests, unknown links, or pressure over calls and messages. I am pausing to verify this independently.",
      nearbyText:
        "An unknown caller or message is pressuring me to act fast. Please help me pause and verify if this is real."
    };
  }

  function analyzeCallerText(rawText) {
    const normalized = rawText.toLowerCase().trim();
    const activeDimensions = [];
    const matchedSignals = [];
    const subIds = new Set();
    const dimKeys = new Set();
    let rawScore = 0;

    FRAUD_DIMENSIONS.forEach((dim) => {
      const dimHits = [];
      let dimScore = 0;

      dim.signals.forEach((sig) => {
        const isMatched = sig.patterns.some((pattern) => pattern.test(normalized));
        if (isMatched) {
          dimHits.push(sig);
          matchedSignals.push(sig);
          subIds.add(sig.id);
          dimScore += sig.weight;
        }
      });

      if (dimHits.length > 0) {
        const cappedScore = Math.min(dim.maxDimensionScore, dimScore);
        rawScore += cappedScore;
        dimKeys.add(dim.key);
        activeDimensions.push({
          key: dim.key,
          label: dim.label,
          score: cappedScore,
          signals: dimHits
        });
      }
    });

    // Ordinary everyday message: zero fraud/pressure signals matched
    if (activeDimensions.length === 0) {
      return {
        riskTier: "safe",
        riskScore: 0,
        badge: "NO SCAM HOOK DETECTED · CALM MESSAGE",
        title: "No Scam Hook Detected. This looks like an everyday message.",
        summary:
          "No scam, authority impersonation, secrecy, urgency, lure, or payment/OTP pressure signals were spotted in this message.",
        matchedHooks: [],
        redFlags: buildDynamicRedFlags(subIds, dimKeys, matchedSignals, "safe"),
        steps: buildDynamicSteps(subIds, dimKeys, "safe"),
        ...buildDynamicScript(subIds, dimKeys, "safe")
      };
    }

    // Cross-dimension synergy bonus when multiple manipulation tactics combine
    if (activeDimensions.length >= 2) {
      rawScore += (activeDimensions.length - 1) * 2;
    }

    // Severe pattern escalation rules
    const hasSevereCombo =
      subIds.has("digital_arrest") ||
      (subIds.has("forced_secrecy") && (dimKeys.has("authority_impersonation") || dimKeys.has("financial_credential_hook"))) ||
      (subIds.has("cloned_voice") && (dimKeys.has("financial_credential_hook") || subIds.has("forced_secrecy") || dimKeys.has("urgency_pressure"))) ||
      ((subIds.has("job_lure") || subIds.has("investment_prize")) && (subIds.has("upfront_fee") || subIds.has("payment_transfer"))) ||
      (subIds.has("otp_credentials") && (dimKeys.has("urgency_pressure") || subIds.has("kyc_bank_hook") || subIds.has("fake_link_channel")));

    let riskTier = "caution";
    if (hasSevereCombo || rawScore >= 8 || activeDimensions.length >= 3) {
      riskTier = "high";
    } else if (rawScore >= 4 || activeDimensions.length === 2) {
      riskTier = "moderate_high";
    }

    // Scale rawScore to an intuitive 0-100 risk score
    const riskScore = Math.min(99, Math.max(18, Math.round(rawScore * 5.2)));
    const signalLabels = matchedSignals.map((s) => s.label);
    const dimLabels = activeDimensions.map((d) => d.label);
    const pillLabels = Array.from(new Set([...signalLabels])).slice(0, 6);
    const summaryList = joinList(signalLabels.slice(0, 4));

    let badge = "";
    let title = "";
    let summary = "";

    if (riskTier === "caution") {
      badge = `LOW RISK · WORTH DOUBLE-CHECKING (${riskScore}/100)`;
      title = "Pause and double-check before you tap or reply.";
      summary = `Detected a mild or ambiguous cue (${summaryList}). By itself this is not proof of a scam, so verify independently before sharing details or acting.`;
    } else if (riskTier === "moderate_high") {
      badge = `MODERATE-HIGH SCAM RISK · PAUSE & VERIFY (${riskScore}/100)`;
      title = "Stop and verify. Multiple scam warning signs appeared together.";
      summary = `Spotted ${joinList(dimLabels)} (${summaryList}). Scammers combine these cues to rush you past your normal checks.`;
    } else {
      badge = `HIGH-RISK SCAM HOOK · DO NOT COMPLY (${riskScore}/100)`;
      title = "Stop and breathe. Strong multi-signal scam hook detected.";
      summary = `Combined ${activeDimensions.length} fraud dimensions (${joinList(dimLabels)}) including ${summaryList}. This matches active Fraud Shield scam patterns.`;
    }

    return {
      riskTier,
      riskScore,
      badge,
      title,
      summary,
      matchedHooks: pillLabels,
      redFlags: buildDynamicRedFlags(subIds, dimKeys, matchedSignals, riskTier),
      steps: buildDynamicSteps(subIds, dimKeys, riskTier),
      ...buildDynamicScript(subIds, dimKeys, riskTier)
    };
  }

  // 4. Render Response Card
  function stopSpeech() {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
  }

  function setQuickButtonActive(presetKey) {
    quickButtons.forEach((btn) => {
      const isMatch = btn.dataset.preset === presetKey;
      btn.setAttribute("aria-pressed", String(isMatch));
    });
  }

  function scrollBehavior() {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return prefersReduced ? "auto" : "smooth";
  }

  function renderResponse(data, activePresetKey = null) {
    const riskTier = data.riskTier || "high";
    const isSafe = riskTier === "safe";
    const isCaution = riskTier === "caution";
    const matchedHooks = data.matchedHooks || [];

    stopSpeech();
    scriptFeedback.textContent = "";
    inputError.hidden = true;
    setQuickButtonActive(activePresetKey);

    responseCard.classList.toggle("is-safe", isSafe);
    responseCard.classList.toggle("is-caution", isCaution);

    responseBadge.textContent = data.badge;
    responseHeading.textContent = data.title;
    responseSummary.textContent = data.summary;

    if (isSafe) {
      flagPanelTitle.innerHTML = '<span aria-hidden="true">🛡️</span> Why this looks calm &amp; everyday';
    } else if (isCaution) {
      flagPanelTitle.innerHTML = '<span aria-hidden="true">🔎</span> Why this is worth double-checking';
    } else {
      flagPanelTitle.innerHTML = '<span aria-hidden="true">⚠️</span> Why this is a red flag';
    }

    // Spotted hook pills (shown when user pasted/tested text)
    detectedHooksList.innerHTML = "";
    if (matchedHooks.length > 0) {
      matchedHooks.forEach((label) => {
        const li = document.createElement("li");
        li.textContent = label;
        detectedHooksList.appendChild(li);
      });
      detectedHooksWrap.hidden = false;
    } else {
      detectedHooksWrap.hidden = true;
    }

    // Red flags / safe checks
    redFlagsList.innerHTML = "";
    data.redFlags.forEach((flagText) => {
      const li = document.createElement("li");
      li.textContent = flagText;
      redFlagsList.appendChild(li);
    });

    // What to do right now (numbered steps)
    actionStepsList.innerHTML = "";
    data.steps.forEach((stepHtml) => {
      const li = document.createElement("li");
      li.innerHTML = stepHtml;
      actionStepsList.appendChild(li);
    });

    // Calm script
    activeScript = data.script;
    activeNearbyText = data.nearbyText;
    calmScriptQuote.textContent = `"${data.script}"`;
    nearbyCardText.textContent = `"${data.nearbyText}"`;

    responseSection.hidden = false;
    responseCard.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
    responseCard.focus({ preventScroll: true });
  }

  // Quick-tap button handlers
  quickButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.preset;
      const presetData = PRESET_RESPONSES[preset];
      if (presetData) {
        renderResponse(presetData, preset);
      }
    });
  });

  // Custom text form handler
  customForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = callerTextarea.value.trim();

    if (!text) {
      inputError.textContent =
        "Please type or paste a few words the caller said, or tap one of the 3 big buttons above.";
      inputError.hidden = false;
      callerTextarea.focus();
      return;
    }

    const result = analyzeCallerText(text);
    renderResponse(result, null);
  });

  clearInputBtn.addEventListener("click", () => {
    callerTextarea.value = "";
    inputError.hidden = true;
    callerTextarea.focus();
  });

  resetResponseBtn.addEventListener("click", () => {
    stopSpeech();
    setQuickButtonActive(null);
    responseSection.hidden = true;
    window.scrollTo({ top: 0, behavior: scrollBehavior() });
  });

  // 5. Script Read-Aloud, Copy, and Full-Screen Modal
  const supportsSpeech =
    "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";

  function speakText(text) {
    if (!supportsSpeech) {
      scriptFeedback.textContent =
        "Voice reading is not supported in this browser, so you can read or copy the box above.";
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = 0.92;
    utterance.pitch = 1.0;
    window.speechSynthesis.speak(utterance);
    scriptFeedback.textContent = "Reading calm script aloud...";
  }

  if (!supportsSpeech) {
    speakScriptBtn.hidden = true;
    modalSpeakBtn.hidden = true;
  }

  speakScriptBtn.addEventListener("click", () => {
    if (activeScript) {
      speakText(activeScript);
    }
  });

  modalSpeakBtn.addEventListener("click", () => {
    if (activeScript) {
      speakText(activeScript);
    }
  });

  copyScriptBtn.addEventListener("click", async () => {
    if (!activeScript) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(activeScript);
      } else {
        const helper = document.createElement("textarea");
        helper.value = activeScript;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      scriptFeedback.textContent = "Calm script copied.";
    } catch (_) {
      scriptFeedback.textContent =
        "Could not copy automatically. You can read or show the box directly.";
    }
  });

  function openScriptModal() {
    if (!activeScript) return;
    lastTriggerEl = document.activeElement;
    modalScriptText.textContent = `"${activeScript}"`;
    modalNearbyText.textContent = `"${activeNearbyText}"`;
    scriptModal.hidden = false;
    closeModalBtn.focus();
  }

  function closeScriptModal() {
    stopSpeech();
    scriptModal.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  fullscreenScriptBtn.addEventListener("click", openScriptModal);
  closeModalBtn.addEventListener("click", closeScriptModal);
  modalDoneBtn.addEventListener("click", closeScriptModal);

  scriptModal.addEventListener("click", (event) => {
    if (event.target === scriptModal) {
      closeScriptModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !scriptModal.hidden) {
      closeScriptModal();
    }
  });

  // 6. Practice & Spot the Hook (3 Sample Scenarios)
  function renderScenarios() {
    scenariosGrid.innerHTML = "";

    SCENARIOS.forEach((scenario) => {
      const card = document.createElement("article");
      card.className = "scenario-card";

      const tag = document.createElement("span");
      tag.className = "scenario-tag";
      tag.textContent = scenario.tag;

      const title = document.createElement("h3");
      title.className = "scenario-title";
      title.textContent = scenario.title;

      const quote = document.createElement("p");
      quote.className = "scenario-quote";
      quote.textContent = `"${scenario.callerQuote}"`;

      const question = document.createElement("p");
      question.className = "spot-question";
      question.textContent = scenario.question;

      const optionsWrap = document.createElement("div");
      optionsWrap.className = "spot-options";

      const feedbackEl = document.createElement("p");
      feedbackEl.className = "spot-feedback";
      feedbackEl.hidden = true;
      feedbackEl.setAttribute("aria-live", "polite");

      scenario.options.forEach((opt) => {
        const optBtn = document.createElement("button");
        optBtn.type = "button";
        optBtn.className = "spot-option-btn";
        optBtn.textContent = opt.text;

        optBtn.addEventListener("click", () => {
          Array.from(optionsWrap.children).forEach((child) => {
            child.classList.remove("is-correct", "is-try-again");
          });
          feedbackEl.classList.remove("is-correct", "is-try-again");

          if (opt.correct) {
            optBtn.classList.add("is-correct");
            feedbackEl.classList.add("is-correct");
          } else {
            optBtn.classList.add("is-try-again");
            feedbackEl.classList.add("is-try-again");
          }

          feedbackEl.textContent = opt.feedback;
          feedbackEl.hidden = false;
        });

        optionsWrap.appendChild(optBtn);
      });

      const runBtn = document.createElement("button");
      runBtn.type = "button";
      runBtn.className = "btn-lime-pill scenario-run-btn";
      runBtn.textContent = "Test This Call in VagusPause";
      runBtn.addEventListener("click", () => {
        callerTextarea.value = scenario.callerQuote;
        const result = analyzeCallerText(scenario.callerQuote);
        renderResponse(result, null);
      });

      card.append(tag, title, quote, question, optionsWrap, feedbackEl, runBtn);
      scenariosGrid.appendChild(card);
    });
  }

  renderScenarios();
})();
