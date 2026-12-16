const env = (v) => (v || '').trim();

export const site = {
  name: 'Reserved Route',
  url: env(process.env.NEXT_PUBLIC_SITE_URL),
  email: env(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone: env(process.env.NEXT_PUBLIC_CONTACT_PHONE),
  address: env(process.env.NEXT_PUBLIC_OFFICE_ADDRESS),
  yTunnus: env(process.env.NEXT_PUBLIC_Y_TUNNUS),
  hiringEmail: env(process.env.NEXT_PUBLIC_HIRING_EMAIL),
  hubspotPortal: env(process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID),
  hubspotForm: env(process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID),
  bookingUrl: env(process.env.NEXT_PUBLIC_BOOKING_URL),
  gtmId: env(process.env.NEXT_PUBLIC_GTM_ID),
};

export const USD_PER_EUR = 1.08;

export const plans = [
  { name: 'Starter', usd: 599, from: false, color: 'var(--color-5)', spend: 'Ad spend up to', max: 2500, platforms: 'Google or Meta', extra: null, contract: '3 months, then rolling 30 days' },
  { name: 'Growth', usd: 1099, from: false, color: 'var(--color-4)', spend: 'Ad spend', min: 2500, max: 10000, platforms: 'Google and Meta', extra: null, contract: '3 months, then rolling 30 days' },
  { name: 'Scale', usd: 1799, from: false, color: 'var(--color-3)', spend: 'Ad spend', min: 10000, max: 30000, platforms: 'Google, Meta and more', extra: 'or 12% of spend, whichever is higher', contract: '6 months, then rolling' },
  { name: 'Enterprise', usd: 3499, from: true, color: 'var(--color-5)', spend: 'Ad spend', min: 30000, max: 60000, platforms: 'Google, Meta and more, several countries', extra: 'or 10% of spend, whichever is higher', contract: '6 months, then rolling' },
];

export const core = [
  'Tracking set up properly first: GA4, Tag Manager, Meta pixel and Conversions API, call tracking',
  'Campaign build or rebuild, then weekly optimisation',
  'New ad creative and copy tested every month',
  'A plain-English monthly report and a 30-minute review call',
];

export const services = [
  {
    slug: 'google-ads', name: 'Google Ads', color: 'var(--color-3)', tint: 'var(--color-4)',
    lead: 'Be there when people are already looking.',
    text: 'Search, Shopping, Performance Max and local service ads, built around the enquiries and sales you want and checked every week.',
    list: ['Search campaigns and keywords', 'Shopping and Performance Max', 'Local service ads', 'Search-term and budget checks every week', 'New ad copy tested every month'],
    img: 'photo-1615774925655-a0e97fc85c14', alt: 'An electrician in a hard hat testing a fuse board',
  },
  {
    slug: 'meta-ads', name: 'Meta Ads', color: 'var(--color-5)', tint: 'var(--color-3)',
    lead: 'Reach the right people nearby.',
    text: 'Facebook and Instagram campaigns for leads and sales, with fresh creative tested every month so you learn which offer and hook work.',
    list: ['Lead and sales campaigns', 'Meta pixel and Conversions API', 'Creative with different hooks', 'Local and audience targeting', 'A test-and-review plan each month'],
    img: 'photo-1675034741473-afed58a142e8', alt: "A hairdresser cutting a client's hair in a salon",
  },
  {
    slug: 'tracking', name: 'Tracking', color: 'var(--color-4)', tint: 'var(--color-5)',
    lead: 'Know which ad brought the customer.',
    text: 'Tracking comes first. We set up measurement properly, as part of management or as a standalone service, so decisions rest on leads and sales and not on clicks.',
    list: ['Google Analytics 4', 'Google Tag Manager', 'Meta pixel and Conversions API', 'Form and call tracking', 'Cookie consent that meets EU rules'],
    img: 'photo-1739117441029-9f2a8e59e8b2', alt: 'A tailor guiding fabric through a sewing machine',
  },
];

export const faqs = [
  ['Who pays for the ads?', 'You do. Google and Meta charge your own card directly. You pay us only the management fee, so we never hold your ad budget.'],
  ['Who owns the ad accounts?', 'You do. We work inside your accounts through a Google Ads manager account and Meta Business Manager partner access. If you leave, the accounts stay with you.'],
  ['How long before I see results?', 'Allow 60 to 90 days. Tracking and structure come first, then we test and improve. That is why the smaller plans start with a 3-month term.'],
  ['What is the difference between the two audits?', 'The free ad audit is a 20-minute call covering the three biggest problems we can see, with no written report. The $249 Ad Account Audit is a full written review of your ad accounts and tracking with a prioritised fix plan, credited against the setup fee if you sign.'],
  ['Do you work outside Finland?', 'Yes. We are based in Helsinki and book calls in your time zone. Helsinki hours cover the Nordics, Europe, the UK and the Middle East, with afternoon overlap for the US East Coast.'],
  ['Do prices include VAT?', 'Prices exclude VAT. Finnish VAT of 25.5% applies to clients in Finland and to consumers. Business clients elsewhere in the EU are usually invoiced under the reverse charge, and clients outside the EU usually pay no Finnish VAT.'],
];

export const industries = [
  {
    slug: 'home-services', name: 'Home services', title: 'Google and Meta ads for home service businesses',
    lead: 'Electricians, plumbers, builders and other trades live on the next phone call. We run ads to bring those calls in and track which ones came from where.',
    points: [
      ['Search first', 'People with a fault or a job to book search for it. Google Search and local service ads put you in front of them.'],
      ['Calls counted', 'Call tracking and form tracking show which campaign produced the enquiry, not only the click.'],
      ['Your area only', 'Targeting follows the places you are willing to drive to.'],
    ],
  },
  {
    slug: 'beauty-clinics', name: 'Beauty and aesthetics clinics', title: 'Google and Meta ads for beauty and aesthetics clinics',
    lead: 'Clinics need bookings, not likes. We set up the tracking, pick one clear offer per campaign and test creative every month.',
    points: [
      ['A booking goal', 'Campaigns are built around appointments, with pixel and Conversions API set up first.'],
      ['Creative that gets tested', 'Several ads with different hooks, reviewed against cost per booking.'],
      ['Within the rules', 'Health and appearance ads are restricted on Meta and Google. We write copy with those policies in mind.'],
    ],
  },
];
