export const team = [
  { name: 'Dr. Mohan Krishna Badisa', role: 'Founder and prosthodontist', qualifications: 'BDS, MDS · Prosthodontics and Crown & Bridge', image: '/assets/dr-mohan-krishna.jpeg' },
  { name: 'Dr. Sravani', role: 'Dental surgeon', qualifications: 'BDS', image: null },
  { name: 'Dr. Ajay', role: 'Endodontist', qualifications: 'MDS', image: null },
];

export const articles = [
  {
    title: 'Dental implants and dentures',
    summary: 'MK Dental compares two ways to replace missing teeth.',
    slug: 'why-choose-dental-implants-over-dentures',
    treatment: 'dental-implants',
    keyPoints: [
      'The article compares dentures and implants for people replacing one or more teeth. It discusses how oral health and budget can affect the choice.',
      'It also distinguishes between implant care that can happen in fewer visits and care that needs to be planned in stages. At a consultation, ask which options suit you and what each would involve.',
    ],
  },
  {
    title: 'What happens during a root canal?',
    summary: 'A guide to the main stages of root canal treatment and restoring the tooth afterward.',
    slug: 'root-canal-treatment-causes',
    treatment: 'root-canal',
    keyPoints: [
      'MK Dental outlines three parts of treatment: cleaning inside the tooth, preparing and sealing the canals, and restoring the tooth afterward.',
      'The article describes how a crown may be used to protect the tooth. Ask your dentist what restoration is appropriate and how many appointments to expect.',
    ],
  },
  {
    title: 'An introduction to laser dentistry',
    summary: 'An overview of the uses MK Dental describes for dental lasers.',
    slug: 'laser-dentistry-a-modern-way-to-improve-your-smile',
    treatment: null,
    keyPoints: [
      'MK Dental describes how dentists may use lasers in some procedures involving teeth or gums.',
      'If laser treatment is suggested, ask what part of the procedure it would be used for, whether there are alternatives, and how it would affect your visit.',
    ],
  },
];

export const educationVideos = [
  { id: 'oRiNq7OEBfY', title: 'Removable full dentures and costs', treatment: 'dentures' },
  { id: 'WJkgzb_RbjM', title: 'Does age matter for dental implants?', treatment: 'dental-implants' },
  { id: 'GNN9PZH0__0', title: 'How a root canal is done', treatment: 'root-canal' },
  { id: 'hKBssoaPsDU', title: 'Types of dental crowns', treatment: 'crowns-and-bridges' },
  { id: 'aQP6cXqPMPc', title: 'Cleaning and whitening explained', treatment: 'scaling-and-whitening' },
  { id: 'GVT8eIDGtNc', title: 'Myths about milk teeth · Telugu', treatment: 'kids-dentistry' },
  { id: 'zS_ouiB5bog', title: 'Common brushing mistakes' },
  { id: 'A5M9KeKfnLg', title: 'What to do if a permanent tooth is knocked out' },
  { id: 'T3ZjbGWPEpk', title: 'Smile design · Telugu', treatment: 'smile-designing' },
  { id: 'ZuRbO-sy-ig', title: 'Wisdom tooth extraction aftercare', treatment: 'tooth-extraction' },
  { id: '7aWHq4pwczM', title: 'Ways to replace a missing tooth' },
  { id: 'UXwUGGq9kpk', title: 'What can cause bleeding gums?', treatment: 'gum-care' },
  { id: 'YMlvtOVKjlc', title: 'Bad breath and its causes' },
];

export const patientVideoIds = ['j9lBKpD49x0', 'aEmVJbnsR3g', 'VLPzeaga7GA', 'be_oCNjx0zw', 'mgsavq1bQpE', 'V6V6P2oE7Yw'];

export const testimonials = [
  { name: 'Rajesh B', summary: 'Described how Dr. Badisa helped his uncle feel comfortable at each stage of treatment.' },
  { name: 'Shyam Prasad', summary: 'Appreciated that the team explained the treatment in detail and took time to care for him.' },
  { name: 'Kiran Reddy', summary: 'Highlighted the clinic atmosphere and Dr. Badisa’s hospitality during treatment.' },
];

const googlePlaceIds = {
  kphb: 'c469d45d688746ca',
  miyapur: 'aaa40f49658899db',
  nallagandla: '42563417cd25aa14',
  'pragathi-nagar': '9cb5c4170de45715',
} as const;

export function googleReviews(branch: keyof typeof googlePlaceIds) {
  return `https://www.google.com/maps?cid=${BigInt(`0x${googlePlaceIds[branch]}`)}`;
}

export const branchReviewSnapshots = {
  kphb: { rating: 4.9, count: 426 },
  miyapur: { rating: 4.9, count: 338 },
  nallagandla: { rating: 4.9, count: 251 },
  'pragathi-nagar': { rating: 4.9, count: 141 },
} as const;

export const reviewsCheckedOn = '4 Dec 2026';
export const totalGoogleReviews = Object.values(branchReviewSnapshots).reduce((total, branch) => total + branch.count, 0);
export const formatReviewCount = (count: number) => new Intl.NumberFormat('en-IN').format(count);
