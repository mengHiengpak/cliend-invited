// ─── Translations ─────────────────────────────────────────────────────────────
// To add another language: add a new object that satisfies `Dict`, register it
// in `translations` and in `LANGUAGES` below. TypeScript will tell you about any
// missing key.

const en = {
  meta: { title: "EverAfter — Digital Wedding Invitations" },
  langSwitcher: { label: "Language" },

  nav: {
    features: "Features",
    templates: "Templates",
    rsvp: "RSVP",
    pricing: "Pricing",
    signIn: "Telegram",
    getStarted: "Get Started",
  },

  units: {
    days: "days",
    hours: "hrs",
    minutes: "min",
    seconds: "sec",
    d: "D",
    h: "H",
    m: "M",
    s: "S",
  },

  styles: {
    midnight: "Midnight Celestial",
    royal: "Royal Khmer Heritage",
    garden: "Garden Reverie",
  },

  hero: {
    badge: "Digital Wedding Invitations",
    titlePre: "Your Love Story,",
    titleEm: "Beautifully",
    titlePost: "Shared",
    desc: "Create stunning, interactive digital wedding invitations with live countdowns, RSVP management, photo galleries, and digital gift registry — all in one elegant link.",
    ctaPrimary: "Create Yours Now",
    ctaSecondary: "View Live Demos",
    social: "Loved by 2,400+ couples across Southeast Asia",
    prev: "Previous invitation style",
    next: "Next invitation style",
    previews: "Invitation style previews",
    show: "Show",
    swipe: "Swipe or use the arrows to explore styles",
  },

  dark: {
    couple: "Sokha & Narin",
    date: "December 20, 2025",
    countdown: "Counting Down to Forever",
    rsvpNow: "RSVP Now",
    venue: "Venue",
    music: "Music",
    saveDate: "Save Date",
    venueName: "Angkor Ballroom, Siem Reap",
    tapNav: "Tap to open navigation",
    altCover: "Couple portrait",
  },

  royal: {
    couple: "Vanna & Rathana",
    date: "January 10, 2026",
    together: "Together with their families",
    ceremony: "Wedding Ceremony",
    when: "Saturday, 10 January · 5:30 PM",
    where: "The Royal Palace Ballroom, Phnom Penh",
    confirm: "Confirm Attendance",
    registry: "Digital Gift Registry",
    acct1: "Vanna S.",
    acct2: "Rathana K.",
    altCover: "Elegant wedding couple",
  },

  floral: {
    couple: "Mei & Daniel",
    date: "March 15, 2026",
    countdown: 'Days Until We Say "I Do"',
    replyBy: "Kindly reply by February 15, 2026",
    accept: "✓ Accept",
    decline: "✗ Decline",
    seeYou: "🌸 See you on our big day!",
    venue: "Venue",
    music: "Music",
    gift: "Gift",
    wishFrom: "💌 A Wish from Chanthou",
    wish: "\"Wishing you a lifetime of love, laughter, and happily ever after!\"",
    altCover: "Wedding floral arrangement",
  },

  features: {
    label: "Everything You Need",
    titlePre: "Features That",
    titleEm: "Delight",
    titlePost: "Your Guests",
    sub: "Every feature is designed to make your invitation unforgettable — and planning effortless.",
    items: {
      countdown: {
        title: "Live Countdown Timer",
        desc: "A ticking real-time countdown builds excitement as the big day approaches. Guests feel the anticipation every time they open the invitation.",
      },
      map: {
        title: "One-Tap Navigation",
        desc: "Guests tap once to open Google Maps or Apple Maps, navigating directly to your venue — no copy-pasting addresses.",
      },
      music: {
        title: "Romantic Background Music",
        desc: "Set the mood with a custom song that plays softly while guests browse your invitation. Easy play/pause toggle included.",
      },
      calendar: {
        title: "Add to Calendar",
        desc: "One click syncs the wedding date to Google Calendar, Apple Calendar, or Outlook — so no one forgets your special day.",
      },
      gallery: {
        title: "Pre-Wedding Gallery",
        desc: "A gorgeous masonry grid or swipeable carousel showcases your love story through high-resolution photos and embedded videos.",
      },
      wishes: {
        title: "Wishes Wall",
        desc: "Guests leave heartfelt digital cards — with messages and photos — that you keep forever as a beautiful online guest book.",
      },
    },
    musicSub: "Custom wedding song",
    mapName: "Angkor Ballroom",
    mapFull: "Angkor Ballroom, Siem Reap",
    mapTap: "Tap to open navigation",
    navigate: "Navigate",
    altPre: "Pre-wedding photo",
    altCouple: "Couple portrait",
    altPrep: "Wedding preparation",
  },

  wishes: [
    { name: "Chanthou Ros", msg: "Wishing you both a lifetime of laughter and love. Congratulations!", avatar: "CR" },
    { name: "Dara Pich", msg: "May your love story be the most beautiful one ever written. 🌸", avatar: "DP" },
    { name: "Lily Mao", msg: "So happy for you both! Can't wait to celebrate with you on the big day!", avatar: "LM" },
    { name: "Visna Keo", msg: "Two souls, one heart. Congratulations to a wonderful couple!", avatar: "VK" },
  ],

  rsvp: {
    thanks: "Thank you, Sophea!",
    recorded: "Your RSVP has been recorded. We look forward to celebrating with you.",
    edit: "Edit response",
    guestName: "Guest Name",
    sampleGuest: "Sophea Chanda",
    attend: "Will you attend?",
    yes: "✓ Joyfully Accept",
    no: "✗ Regretfully Decline",
    guests: "Number of Guests",
    meal: "Meal Preference",
    meals: { standard: "Standard Menu", vegetarian: "Vegetarian", halal: "Halal" },
    confirm: "Confirm RSVP",
  },

  rsvpSection: {
    label: "RSVP Management",
    titlePre: "Your Guest List,",
    titleEm: "Effortlessly Managed",
    desc: "Say goodbye to spreadsheets. Every guest response flows into a beautiful dashboard where you can track attendance, dietary needs, and seating — in real time.",
    stats: { invited: "Guests Invited", accepted: "Accepted", declined: "Declined", awaiting: "Awaiting" },
    bullets: [
      "Guests enter name, attendance & meal preference",
      "You see all responses in a real-time dashboard",
      "Export guest list as CSV with one click",
      "Built-in table seating helper",
    ],
    cardCouple: "Sokha & Narin — Dec 20, 2025",
    formTitle: "RSVP Form",
  },

  gift: {
    cardTitle: "Digital Gift Registry",
    aba: "ABA Bank",
    acleda: "Acleda Bank",
    scan: "Scan to send your blessing",
    secure: "Secure digital transfers — perfect for overseas guests",
    badge: "Popular in Cambodia",
    label: "Digital Gift Registry",
    titlePre: "Receive Blessings",
    titleEm: "Digitally",
    desc: "In many Southeast Asian cultures, cash gifts are a cherished tradition. Make it simple and secure — guests scan a QR code and send their blessing directly to your bank account, whether they are in the room or on the other side of the world.",
    items: [
      { title: "ABA & Acleda Support", desc: "Pre-integrated with Cambodia's most popular banks" },
      { title: "QR Code Generation", desc: "Auto-generated QR codes for each payment method" },
      { title: "No transaction fees", desc: "Guests pay directly — you receive 100%" },
      { title: "Overseas-friendly", desc: "Perfect for diaspora guests unable to attend in person" },
    ],
  },

  catalog: {
    label: "Theme Catalog",
    titlePre: "Find Your",
    titleEm: "Perfect Aesthetic",
    titlePost: "",
    sub: "Every theme is fully customizable with your names, photos, and personal details.",
    preview: "Preview Live",
    tags: { all: "All", traditional: "Traditional", modern: "Modern", floral: "Floral", celestial: "Celestial" },
    themes: {
      classical: { name: "Royal Heritage", tag: "Traditional", desc: "Gold filigree, deep crimson, ceremonial grandeur" },
      modern: { name: "Quiet Luxury", tag: "Modern", desc: "Stark white, geometric type, refined minimalism" },
      floral: { name: "Garden Reverie", tag: "Floral", desc: "Watercolour florals, blush and sage, whimsical script" },
      celestial: { name: "Midnight Stars", tag: "Celestial", desc: "Deep navy cosmos, starlight gold, ethereal glow" },
    },
  },

  pricing: {
    label: "Simple Pricing",
    titlePre: "One Payment,",
    titleEm: "Lifetime Memories",
    sub: "No subscriptions. No surprises. Pay once and your invitation is live.",
    popular: "Most Popular",
    oneTime: "one-time",
    choose: "Choose",
    plans: {
      blossom: {
        name: "Blossom",
        features: ["1 invitation design", "RSVP collection (up to 50)", "Google Maps link", "Countdown timer", "Valid 3 months"],
      },
      bloom: {
        name: "Bloom",
        features: ["3 design themes", "Unlimited RSVPs + dashboard", "Photo & video gallery", "Wishes wall", "Background music", "Digital gift registry", "Valid 12 months"],
      },
      radiance: {
        name: "Radiance",
        features: ["All Bloom features", "Custom domain link", "Animated entrance effects", "Priority support", "Printed QR card set", "Lifetime access"],
      },
    },
  },

  cta: {
    titlePre: "Ready to Create Your",
    titleEm: "Dream Invitation?",
    desc: "Join over 2,400 couples who chose EverAfter to share their biggest day. Setup takes less than 10 minutes.",
    primary: "Start Creating — It's Free",
    secondary: "Book a Demo",
  },

  footer: {
    tagline: "Beautiful digital wedding invitations for modern couples across Southeast Asia.",
    columns: [
      { title: "Product", links: ["Features", "Templates", "Pricing", "Demo"] },
      { title: "Company", links: ["About", "Blog", "Careers", "Press"] },
      { title: "Support", links: ["Help Center", "Contact", "WhatsApp", "Telegram"] },
    ],
    copyright: "© 2025 EverAfter. All rights reserved. Made with love in Phnom Penh.",
    legal: ["Privacy", "Terms", "Cookies"],
  },
};

export type Dict = typeof en;

const km: Dict = {
  meta: { title: "EverAfter — ការអញ្ជើញអាពាហ៍ពិពាហ៍ឌីជីថល" },
  langSwitcher: { label: "ភាសា" },

  nav: {
    features: "មុខងារ",
    templates: "គំរូ",
    rsvp: "ការឆ្លើយតប",
    pricing: "តម្លៃ",
    signIn: "តេឡេក្រាម",
    getStarted: "ចាប់ផ្តើម",
  },

  units: {
    days: "ថ្ងៃ",
    hours: "ម៉ោង",
    minutes: "នាទី",
    seconds: "វិនាទី",
    d: "ថ្ងៃ",
    h: "ម៉ោង",
    m: "នាទី",
    s: "វិនាទី",
  },

  styles: {
    midnight: "ផ្កាយពាក់កណ្តាលអធ្រាត្រ",
    royal: "បេតិកភណ្ឌខ្មែរព្រះរាជា",
    garden: "សួនផ្កាស្រមើស្រមៃ",
  },

  hero: {
    badge: "ការអញ្ជើញអាពាហ៍ពិពាហ៍ឌីជីថល",
    titlePre: "រឿងស្នេហារបស់អ្នក ត្រូវបានចែករំលែក",
    titleEm: "យ៉ាងស្រស់ស្អាត",
    titlePost: "",
    desc: "បង្កើតការអញ្ជើញអាពាហ៍ពិពាហ៍ឌីជីថលដ៏ទាក់ទាញ និងអន្តរកម្ម ជាមួយនាឡិការាប់ថយក្រោយផ្ទាល់ ការគ្រប់គ្រងការឆ្លើយតប វិចិត្រសាលរូបថត និងបញ្ជីអំណោយឌីជីថល — ទាំងអស់ក្នុងតំណតែមួយ។",
    ctaPrimary: "បង្កើតរបស់អ្នកឥឡូវនេះ",
    ctaSecondary: "មើលគំរូផ្ទាល់",
    social: "ជាទីស្រឡាញ់ពីគូស្វាមីភរិយាជាង ២,៤០០ គូ នៅទូទាំងអាស៊ីអាគ្នេយ៍",
    prev: "រចនាបថការអញ្ជើញមុន",
    next: "រចនាបថការអញ្ជើញបន្ទាប់",
    previews: "ការមើលជាមុននៃរចនាបថការអញ្ជើញ",
    show: "បង្ហាញ",
    swipe: "អូស ឬប្រើព្រួញដើម្បីរកមើលរចនាបថ",
  },

  dark: {
    couple: "សុខា & ណារិន",
    date: "២០ ធ្នូ ២០២៥",
    countdown: "រាប់ថយក្រោយទៅកាន់ភាពអស់កល្ប",
    rsvpNow: "ឆ្លើយតបឥឡូវនេះ",
    venue: "ទីកន្លែង",
    music: "តន្ត្រី",
    saveDate: "រក្សាទុកថ្ងៃ",
    venueName: "សាលប្រណីតអង្គរ ខេត្តសៀមរាប",
    tapNav: "ចុចដើម្បីបើកការណែនាំផ្លូវ",
    altCover: "រូបថតគូស្វាមីភរិយា",
  },

  royal: {
    couple: "វណ្ណា & រតនា",
    date: "១០ មករា ២០២៦",
    together: "រួមជាមួយក្រុមគ្រួសារ",
    ceremony: "ពិធីមង្គលការ",
    when: "ថ្ងៃសៅរ៍ ១០ មករា · ម៉ោង ៥:៣០ ល្ងាច",
    where: "សាលប្រណីតរាជវាំង រាជធានីភ្នំពេញ",
    confirm: "បញ្ជាក់ការចូលរួម",
    registry: "បញ្ជីអំណោយឌីជីថល",
    acct1: "វណ្ណា ស.",
    acct2: "រតនា ក.",
    altCover: "គូស្វាមីភរិយាដ៏ឆើតឆាយ",
  },

  floral: {
    couple: "មីយ & ដានីយ៉ែល",
    date: "១៥ មីនា ២០២៦",
    countdown: "ចំនួនថ្ងៃរហូតដល់យើងនិយាយថា «យល់ព្រម»",
    replyBy: "សូមឆ្លើយតបមុនថ្ងៃទី ១៥ កុម្ភៈ ២០២៦",
    accept: "✓ ទទួលយក",
    decline: "✗ បដិសេធ",
    seeYou: "🌸 ជួបគ្នាក្នុងថ្ងៃដ៏ពិសេសរបស់យើង!",
    venue: "ទីកន្លែង",
    music: "តន្ត្រី",
    gift: "អំណោយ",
    wishFrom: "💌 ពាក្យជូនពរពី ចន្ទូ",
    wish: "«សូមជូនពរឱ្យអ្នកទាំងពីរមានក្តីស្រឡាញ់ សំណើច និងសុភមង្គលអស់មួយជីវិត!»",
    altCover: "ការរៀបចំផ្កាសម្រាប់មង្គលការ",
  },

  features: {
    label: "អ្វីៗដែលអ្នកត្រូវការ",
    titlePre: "មុខងារដែលធ្វើឱ្យ",
    titleEm: "ភ្ញៀវរបស់អ្នក",
    titlePost: "រីករាយ",
    sub: "មុខងារនីមួយៗត្រូវបានរចនាឡើងដើម្បីធ្វើឱ្យការអញ្ជើញរបស់អ្នកមិនអាចបំភ្លេចបាន — និងធ្វើឱ្យការរៀបចំកាន់តែងាយស្រួល។",
    items: {
      countdown: {
        title: "នាឡិការាប់ថយក្រោយផ្ទាល់",
        desc: "នាឡិការាប់ថយក្រោយតាមពេលវេលាជាក់ស្តែង បង្កើតភាពរំភើបនៅពេលថ្ងៃដ៏ធំជិតមកដល់។ ភ្ញៀវនឹងមានអារម្មណ៍រង់ចាំរាល់ពេលដែលពួកគេបើកការអញ្ជើញ។",
      },
      map: {
        title: "ការណែនាំផ្លូវដោយចុចតែម្តង",
        desc: "ភ្ញៀវចុចតែម្តងដើម្បីបើក Google Maps ឬ Apple Maps ហើយធ្វើដំណើរទៅកាន់ទីកន្លែងរបស់អ្នកដោយផ្ទាល់ — មិនចាំបាច់ចម្លងអាសយដ្ឋានទេ។",
      },
      music: {
        title: "តន្ត្រីផ្ទៃខាងក្រោយរ៉ូមែនទិក",
        desc: "បង្កើតបរិយាកាសជាមួយបទចម្រៀងផ្ទាល់ខ្លួនដែលចាក់ស្រទន់ៗ ខណៈភ្ញៀវកំពុងមើលការអញ្ជើញរបស់អ្នក។ មានប៊ូតុងចាក់/ផ្អាកងាយស្រួល។",
      },
      calendar: {
        title: "បន្ថែមទៅប្រតិទិន",
        desc: "ចុចតែម្តងដើម្បីបញ្ចូលថ្ងៃមង្គលការទៅ Google Calendar, Apple Calendar ឬ Outlook — ដើម្បីកុំឱ្យនរណាម្នាក់ភ្លេចថ្ងៃពិសេសរបស់អ្នក។",
      },
      gallery: {
        title: "វិចិត្រសាលរូបថតមុនមង្គលការ",
        desc: "ក្រឡាតារាង ឬកាឡាហ្សែលដែលអាចអូសបានយ៉ាងស្រស់ស្អាត បង្ហាញរឿងស្នេហារបស់អ្នកតាមរយៈរូបថតគុណភាពខ្ពស់ និងវីដេអូ។",
      },
      wishes: {
        title: "ជញ្ជាំងពាក្យជូនពរ",
        desc: "ភ្ញៀវសរសេរកាតឌីជីថលដ៏កក់ក្តៅ — ជាមួយសារ និងរូបថត — ដែលអ្នករក្សាទុកជារៀងរហូតជាសៀវភៅភ្ញៀវអនឡាញដ៏ស្រស់ស្អាត។",
      },
    },
    musicSub: "បទចម្រៀងមង្គលការផ្ទាល់ខ្លួន",
    mapName: "សាលប្រណីតអង្គរ",
    mapFull: "សាលប្រណីតអង្គរ ខេត្តសៀមរាប",
    mapTap: "ចុចដើម្បីបើកការណែនាំផ្លូវ",
    navigate: "ណែនាំផ្លូវ",
    altPre: "រូបថតមុនមង្គលការ",
    altCouple: "រូបថតគូស្វាមីភរិយា",
    altPrep: "ការរៀបចំមង្គលការ",
  },

  wishes: [
    { name: "ចន្ទូ រស់", msg: "សូមជូនពរឱ្យអ្នកទាំងពីរមានសំណើច និងក្តីស្រឡាញ់អស់មួយជីវិត។ អបអរសាទរ!", avatar: "ច" },
    { name: "តារា ពេជ្រ", msg: "សូមឱ្យរឿងស្នេហារបស់អ្នកក្លាយជារឿងដ៏ស្រស់ស្អាតបំផុតដែលធ្លាប់មានគេសរសេរ។ 🌸", avatar: "ត" },
    { name: "លីលី មៅ", msg: "សប្បាយចិត្តជំនួសអ្នកទាំងពីរណាស់! រង់ចាំអបអរជាមួយអ្នកនៅថ្ងៃដ៏ធំនេះ!", avatar: "ល" },
    { name: "វិស្ណា កែវ", msg: "ព្រលឹងពីរ ដួងចិត្តតែមួយ។ អបអរសាទរចំពោះគូស្វាមីភរិយាដ៏អស្ចារ្យ!", avatar: "វ" },
  ],

  rsvp: {
    thanks: "អរគុណ សុភា!",
    recorded: "ការឆ្លើយតបរបស់អ្នកត្រូវបានកត់ត្រា។ យើងរង់ចាំអបអរជាមួយអ្នក។",
    edit: "កែប្រែការឆ្លើយតប",
    guestName: "ឈ្មោះភ្ញៀវ",
    sampleGuest: "សុភា ចន្ទា",
    attend: "តើអ្នកនឹងចូលរួមទេ?",
    yes: "✓ ទទួលយកដោយរីករាយ",
    no: "✗ សូមអភ័យទោស មិនអាចចូលរួម",
    guests: "ចំនួនភ្ញៀវ",
    meal: "ជម្រើសម្ហូប",
    meals: { standard: "ម៉ឺនុយធម្មតា", vegetarian: "អាហារបួស", halal: "ហាឡាល់" },
    confirm: "បញ្ជាក់ការឆ្លើយតប",
  },

  rsvpSection: {
    label: "ការគ្រប់គ្រងការឆ្លើយតប",
    titlePre: "បញ្ជីភ្ញៀវរបស់អ្នក",
    titleEm: "គ្រប់គ្រងបានយ៉ាងងាយស្រួល",
    desc: "លាហើយតារាងកុំព្យូទ័រ។ ការឆ្លើយតបរបស់ភ្ញៀវនីមួយៗហូរចូលទៅក្នុងផ្ទាំងគ្រប់គ្រងដ៏ស្រស់ស្អាត ដែលអ្នកអាចតាមដានការចូលរួម តម្រូវការអាហារ និងការរៀបចំកៅអី — ក្នុងពេលវេលាជាក់ស្តែង។",
    stats: { invited: "ភ្ញៀវអញ្ជើញ", accepted: "បានទទួលយក", declined: "បានបដិសេធ", awaiting: "កំពុងរង់ចាំ" },
    bullets: [
      "ភ្ញៀវបញ្ចូលឈ្មោះ ការចូលរួម និងជម្រើសម្ហូប",
      "អ្នកមើលឃើញការឆ្លើយតបទាំងអស់ក្នុងផ្ទាំងគ្រប់គ្រងពេលវេលាជាក់ស្តែង",
      "នាំចេញបញ្ជីភ្ញៀវជា CSV ដោយចុចតែម្តង",
      "ឧបករណ៍ជំនួយរៀបចំតុអង្គុយភ្ជាប់មកជាមួយ",
    ],
    cardCouple: "សុខា & ណារិន — ២០ ធ្នូ ២០២៥",
    formTitle: "ទម្រង់ឆ្លើយតប",
  },

  gift: {
    cardTitle: "បញ្ជីអំណោយឌីជីថល",
    aba: "ធនាគារ ABA",
    acleda: "ធនាគារ អេស៊ីលីដា",
    scan: "ស្កេនដើម្បីផ្ញើពរជ័យរបស់អ្នក",
    secure: "ការផ្ទេរប្រាក់ឌីជីថលដែលមានសុវត្ថិភាព — ស័ក្តិសមសម្រាប់ភ្ញៀវនៅបរទេស",
    badge: "ពេញនិយមនៅកម្ពុជា",
    label: "បញ្ជីអំណោយឌីជីថល",
    titlePre: "ទទួលពរជ័យ",
    titleEm: "តាមប្រព័ន្ធឌីជីថល",
    desc: "នៅក្នុងវប្បធម៌អាស៊ីអាគ្នេយ៍ជាច្រើន ការជូនអំណោយជាសាច់ប្រាក់គឺជាប្រពៃណីដ៏ជាទីគោរព។ ធ្វើឱ្យវាងាយស្រួល និងមានសុវត្ថិភាព — ភ្ញៀវស្កេនកូដ QR ហើយផ្ញើពរជ័យរបស់ពួកគេដោយផ្ទាល់ទៅគណនីធនាគាររបស់អ្នក ទោះបីពួកគេនៅក្នុងសាល ឬនៅម្ខាងទៀតនៃពិភពលោកក៏ដោយ។",
    items: [
      { title: "ការគាំទ្រ ABA & Acleda", desc: "ភ្ជាប់ជាមួយធនាគារដែលពេញនិយមបំផុតរបស់កម្ពុជាជាស្រេច" },
      { title: "ការបង្កើតកូដ QR", desc: "កូដ QR ត្រូវបានបង្កើតដោយស្វ័យប្រវត្តិសម្រាប់វិធីបង់ប្រាក់នីមួយៗ" },
      { title: "គ្មានកម្រៃសេវាប្រតិបត្តិការ", desc: "ភ្ញៀវបង់ដោយផ្ទាល់ — អ្នកទទួលបាន ១០០%" },
      { title: "ងាយស្រួលសម្រាប់ភ្ញៀវនៅបរទេស", desc: "ល្អឥតខ្ចោះសម្រាប់ភ្ញៀវនៅក្រៅប្រទេសដែលមិនអាចចូលរួមដោយផ្ទាល់បាន" },
    ],
  },

  catalog: {
    label: "កាតាឡុកគំរូ",
    titlePre: "ស្វែងរក",
    titleEm: "សោភ័ណភាពដ៏ល្អឥតខ្ចោះ",
    titlePost: "របស់អ្នក",
    sub: "គំរូនីមួយៗអាចកែសម្រួលបានទាំងស្រុងជាមួយឈ្មោះ រូបថត និងព័ត៌មានផ្ទាល់ខ្លួនរបស់អ្នក។",
    preview: "មើលគំរូផ្ទាល់",
    tags: { all: "ទាំងអស់", traditional: "ប្រពៃណី", modern: "ទំនើប", floral: "ផ្កា", celestial: "ផ្កាយ" },
    themes: {
      classical: { name: "បេតិកភណ្ឌរាជវង្ស", tag: "ប្រពៃណី", desc: "ក្បាច់មាស ពណ៌ក្រហមចាស់ និងភាពរុងរឿងនៃពិធីសម្ពោធ" },
      modern: { name: "ភាពប្រណីតស្ងប់ស្ងាត់", tag: "ទំនើប", desc: "ពណ៌សស្អាត អក្សរធរណីមាត្រ និងភាពសាមញ្ញដ៏ម៉ត់ចត់" },
      floral: { name: "សួនផ្កាស្រមើស្រមៃ", tag: "ផ្កា", desc: "ផ្កាទឹកពណ៌ ពណ៌ផ្កាឈូកខ្ចី និងបៃតងស្រាល អក្សរសរសេរដៃដ៏រស់រវើក" },
      celestial: { name: "ផ្កាយពាក់កណ្តាលអធ្រាត្រ", tag: "ផ្កាយ", desc: "ចក្រវាឡពណ៌ខៀវចាស់ ពន្លឺផ្កាយពណ៌មាស និងរស្មីអាថ៌កំបាំង" },
    },
  },

  pricing: {
    label: "តម្លៃសាមញ្ញ",
    titlePre: "បង់ម្តង",
    titleEm: "ការចងចាំអស់មួយជីវិត",
    sub: "គ្មានការជាវប្រចាំ។ គ្មានការភ្ញាក់ផ្អើល។ បង់តែម្តង ការអញ្ជើញរបស់អ្នកដំណើរការភ្លាមៗ។",
    popular: "ពេញនិយមបំផុត",
    oneTime: "បង់ម្តង",
    choose: "ជ្រើសរើស",
    plans: {
      blossom: {
        name: "បុប្ផា",
        features: ["ម៉ូដរចនាការអញ្ជើញ ១", "ការប្រមូលការឆ្លើយតប (រហូតដល់ ៥០)", "តំណ Google Maps", "នាឡិការាប់ថយក្រោយ", "មានសុពលភាព ៣ ខែ"],
      },
      bloom: {
        name: "ផ្កាស្គុះស្គាយ",
        features: ["ម៉ូដរចនា ៣", "ការឆ្លើយតបគ្មានដែនកំណត់ + ផ្ទាំងគ្រប់គ្រង", "វិចិត្រសាលរូបថត និងវីដេអូ", "ជញ្ជាំងពាក្យជូនពរ", "តន្ត្រីផ្ទៃខាងក្រោយ", "បញ្ជីអំណោយឌីជីថល", "មានសុពលភាព ១២ ខែ"],
      },
      radiance: {
        name: "រស្មី",
        features: ["រាល់មុខងារក្នុងកញ្ចប់ផ្កាស្គុះស្គាយ", "តំណដែនផ្ទាល់ខ្លួន", "ឥទ្ធិពលចូលដោយចលនា", "ជំនួយអាទិភាព", "សំណុំកាតកូដ QR បោះពុម្ព", "ប្រើបានអស់មួយជីវិត"],
      },
    },
  },

  cta: {
    titlePre: "ត្រៀមខ្លួនបង្កើត",
    titleEm: "ការអញ្ជើញក្នុងក្តីស្រមៃ",
    desc: "ចូលរួមជាមួយគូស្វាមីភរិយាជាង ២,៤០០ គូ ដែលជ្រើសរើស EverAfter ដើម្បីចែករំលែកថ្ងៃដ៏ធំបំផុតរបស់ពួកគេ។ ការរៀបចំចំណាយពេលតិចជាង ១០ នាទី។",
    primary: "ចាប់ផ្តើមបង្កើត — ឥតគិតថ្លៃ",
    secondary: "កក់ការបង្ហាញគំរូ",
  },

  footer: {
    tagline: "ការអញ្ជើញអាពាហ៍ពិពាហ៍ឌីជីថលដ៏ស្រស់ស្អាតសម្រាប់គូស្វាមីភរិយាទំនើបទូទាំងអាស៊ីអាគ្នេយ៍។",
    columns: [
      { title: "ផលិតផល", links: ["មុខងារ", "គំរូ", "តម្លៃ", "គំរូផ្ទាល់"] },
      { title: "ក្រុមហ៊ុន", links: ["អំពីយើង", "ប្លុក", "ការងារ", "សារព័ត៌មាន"] },
      { title: "ជំនួយ", links: ["មជ្ឈមណ្ឌលជំនួយ", "ទំនាក់ទំនង", "WhatsApp", "Telegram"] },
    ],
    copyright: "© ២០២៥ EverAfter។ រក្សាសិទ្ធិគ្រប់យ៉ាង។ បង្កើតដោយក្តីស្រឡាញ់នៅភ្នំពេញ។",
    legal: ["ឯកជនភាព", "លក្ខខណ្ឌ", "ខូគី"],
  },
};

export type Lang = "en" | "km";

export const translations: Record<Lang, Dict> = { en, km };

export const LANGUAGES: { code: Lang; label: string; short: string }[] = [
  { code: "en", label: "English", short: "EN" },
  { code: "km", label: "ភាសាខ្មែរ", short: "ខ្មែរ" },
];

export const DEFAULT_LANG: Lang = "en";
