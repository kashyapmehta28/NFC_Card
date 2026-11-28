export const CARD_CONFIG = {
  fullName: 'Kashyap Mehta',
  firstName: 'Kashyap',
  lastName: 'Mehta',
  title: 'Founder',
  professionalBadge: 'Insurance Consultant',
  vcardTitle: 'Principal Insurance Consultant & Founder | 40+ Years Experience',
  company: 'Secure With Mehta',
  formerName: 'Formerly Mehta Associates',
  quote: 'Protection for What Matters. Guidance You Can Trust.',
  phoneDisplay: '+91 98925 79563',
  phoneClean: '9892579563',
  phoneInternational: '+919892579563',
  secondaryPhoneDisplay: '+91 81696 59127',
  secondaryPhoneInternational: '+918169659127',
  whatsappClean: '919892579563',
  email: 'info@securewithmehta.com',
  addressDisplay: 'Mumbai, Maharashtra, India',
  workingHours: 'Mon – Sat: 10:00 AM – 7:30 PM IST',
  companyWebsite: 'https://securewithmehta.com/',
  cardWebsite: typeof window !== 'undefined' ? window.location.origin + '/' : 'https://securewithmehta.com/',
  instagramUrl: 'https://www.instagram.com/securewithmehta/',
  instagramHandle: '@securewithmehta',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596577298378',
  photoUrl: '/assets/kashyap-mehta.jpg',
  logoUrl: '/assets/logo.png',
  vcfFileName: 'Kashyap_Mehta_Secure_With_Mehta.vcf',
  cardFileName: 'Kashyap_Mehta_Visiting_Card.png',
  qrFileName: 'Kashyap_Mehta_QR.png',
};

export const TABS = [
  { id: 'tab-consult', label: 'Consult', icon: 'ri-mail-send-line' },
  { id: 'tab-qr', label: 'QR Code', icon: 'ri-qr-code-line' },
  { id: 'tab-about', label: 'About', icon: 'ri-user-star-line' },
  { id: 'tab-services', label: 'Services', icon: 'ri-briefcase-line' },
  { id: 'tab-coverage', label: 'Coverage', icon: 'ri-map-pin-line' },
  { id: 'tab-impact', label: 'Impact', icon: 'ri-line-chart-line' },
  { id: 'tab-trust', label: 'Trust', icon: 'ri-award-line' },
];

export const CONSULT_AREAS = [
  'Health & Family Insurance',
  'Motor / Car / Fleet Insurance',
  'Commercial, Fire & Factory Insurance',
  'Marine, Engineering & Liability',
  'Complimentary Policy Review / Audit',
  'Claim Support & Guidance',
];

export const ABOUT_HIGHLIGHTS = [
  '40+ years of trusted insurance advisory heritage (formerly Mehta Associates).',
  'Pure, conflict-free Insurance guidance — covering Life, Health, Motor, Commercial & all protection needs.',
  'Independent policy audit of fine print, sub-limits, exclusions, and sum insured adequacy.',
  'End-to-end claim support with surveyor coordination, cashless garage/hospital networks, and insurer follow-ups.',
];

export const SERVICE_CATEGORIES = [
  {
    id: 'personal',
    title: '1. Health, Life & Personal',
    icon: 'ri-heart-pulse-line',
    subtitle: 'Family & Individual Protection',
    items: [
      'Health Insurance (Individual & Family)',
      'Senior Citizens Health Insurance',
      'Critical Illness Insurance',
      'Personal Accident Insurance',
      'Hospital Cash Insurance',
      'Life Insurance (Individual & Group)',
    ],
  },
  {
    id: 'motor',
    title: '2. Motor & Fleet Insurance',
    icon: 'ri-car-line',
    subtitle: 'Private & Commercial Vehicles',
    items: [
      'Motor Insurance Solutions in Mumbai',
      'Car Insurance (Zero Dep & Comprehensive)',
      'Two Wheeler Insurance Solutions',
      'Commercial Vehicle (Tempo, Truck, Trailer, Taxi)',
    ],
  },
  {
    id: 'commercial',
    title: '3. Commercial, Fire & Property',
    icon: 'ri-building-2-line',
    subtitle: 'Business & Asset Protection',
    items: [
      'Commercial Insurance for Businesses',
      'Fire & Special Perils Insurance',
      'Burglary & Housebreaking Policy',
      'Factory Insurance (Industrial All Risk)',
      'Godown / Warehouse Insurance',
      'Office Insurance Package',
      'Shop & Retail Store Insurance',
      'Flat & Apartment Home Insurance',
      'Housing Society Insurance',
      'Hotel & Hospitality Insurance',
      'Cloud Kitchen & Restaurant Insurance',
    ],
  },
  {
    id: 'engineering',
    title: '4. Marine, Transit & Engineering',
    icon: 'ri-ship-line',
    subtitle: 'Cargo, Projects & Bonds',
    items: [
      'Marine / Transit Insurance (Export, Import & Domestic)',
      'Cash in Transit Insurance',
      'Contractor All Risk Policy (CAR)',
      'Erection All Risk Policy (EAR)',
      'Boiler & Pressure Plant Insurance',
      'Security Bond / Surety Bond Insurance',
    ],
  },
  {
    id: 'liability',
    title: '5. Liability & Corporate Cover',
    icon: 'ri-shield-check-line',
    subtitle: 'Professional & Enterprise Risk',
    items: [
      'Doctor Indemnity (Medical Malpractice)',
      'Lawyer & Legal Firm Indemnity',
      'Chartered Accountant (CA) Indemnity',
      'Comprehensive Liability (Public, Product & D&O)',
      "Workmen's Compensation Policy",
      'Group Health Insurance (Corporate / Employee)',
      'Group Personal Accident Insurance',
      'Trade Credit Insurance',
      'Cyber Crime Insurance (Individual & Corporate)',
    ],
  },
  {
    id: 'specialty',
    title: '6. Travel & Specialty Cover',
    icon: 'ri-plane-line',
    subtitle: 'Global Travel, Pets & Gadgets',
    items: [
      'Travel Insurance (Single Trip Overseas & Domestic)',
      'Annual Multi-Trip Travel Insurance',
      'Pet Insurance (Dog & Cat)',
      'Mobile & Electronic Gadget Insurance',
    ],
  },
];

export const COVERAGE_AREAS = [
  { name: 'South Mumbai', icon: 'ri-building-4-line' },
  { name: 'Masjid Bunder', icon: 'ri-store-2-line' },
  { name: 'Andheri & Goregaon', icon: 'ri-community-line' },
  { name: 'Malad & Kandivali', icon: 'ri-home-office-line' },
  { name: 'Borivali & Suburbs', icon: 'ri-map-pin-2-line' },
  { name: 'Greater Maharashtra', icon: 'ri-road-map-line' },
  { name: 'Pan-India Service', icon: 'ri-earth-line' },
  { name: 'Global NRI Advisory', icon: 'ri-flight-takeoff-line' },
];

export const IMPACT_STATS = [
  { value: '40+', label: 'Years of Industry Experience (Since Mehta Associates)' },
  { value: '2,000+', label: 'Happy Clients & Families Protected' },
  { value: '99%', label: 'Claim Settlement Track Record' },
  { value: '38+', label: 'Specialized Insurance Lines (Life, Health & More)' },
  { value: '4.9 ★', label: 'Client Satisfaction Rating (2,000+ Reviews)' },
];

export const TRUST_RECOGNITIONS = [
  {
    title: 'Niva Bupa & Max Bupa Honours',
    detail: 'Recognized at Max Bupa Premier League, Heroes of Health & Niva Bupa Stage Awards.',
    icon: 'ri-medal-line',
  },
  {
    title: 'LIC Branch Managers Club',
    detail: 'Consistent leadership and policyholder service excellence.',
    icon: 'ri-trophy-line',
  },
  {
    title: 'BNI Premier Leadership & GBS Glory',
    detail: 'Trusted business networking & ethical referral leadership.',
    icon: 'ri-vip-crown-line',
  },
  {
    title: 'Conflict-Free Advisory',
    detail: 'Comprehensive Insurance consultancy — Life, Health, Motor, Commercial & zero non-insurance cross-selling.',
    icon: 'ri-shield-star-line',
  },
];
