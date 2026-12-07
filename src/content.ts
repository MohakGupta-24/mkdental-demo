export const mainPhone = '+91 88011 90777';
export const officialSite = 'https://www.mkdental.in/';
export const practoUrl = 'https://www.practo.com/hyderabad/doctor/mohan-krishna-badisa-dentist';
export const implantProfile = 'https://www.mkdental.in/best-implantologist-in-hyderabad/';
export const recognitions = [
  { title: 'Implant Fellowship', detail: 'Nobel Biocare implants', year: 2015 },
  { title: 'BPS Denture', detail: 'Professional recognition listed on Practo', year: 2014 },
  { title: 'Simpladent Implantology', detail: 'Professional recognition listed on Practo', year: 2018 },
];

export const branches = [
  {
    id: 'kphb', name: 'KPHB', area: 'KPHB Colony',
    address: 'Plot No. 1205, Venkata Ramana Colony, Gokul Plots, Hyderabad 500085',
    landmark: 'Opposite Prajay Megapolis',
    phone: '+91 97013 05601', map: 'https://maps.app.goo.gl/NXnqX8HBj6CLzqHM7',
    original: 'https://www.mkdental.in/best-dental-clinic-in-kphb-colony/',
  },
  {
    id: 'miyapur', name: 'Miyapur', area: 'Miyapur',
    address: '1-41/7/8, Friends Colony, Indira Nagar Colony, NH65, Miyapur, Hyderabad 500049',
    landmark: 'Friends Colony, off NH65',
    phone: '+91 81258 05601', map: 'https://maps.app.goo.gl/rw5UvrPyfEq4beAt7',
    original: 'https://www.mkdental.in/best-dental-clinic-in-miyapur/',
  },
  {
    id: 'nallagandla', name: 'Nallagandla', area: 'Nallagandla',
    address: '3rd Floor, Krishna Arcade, opposite Aparna Sarovar Grande, Nallagandla, Hyderabad 500019',
    landmark: 'Opposite Aparna Sarovar Grande',
    phone: '+91 93918 48057', map: 'https://maps.app.goo.gl/hsihHp79XYj1XC82A',
    original: 'https://www.mkdental.in/best-dental-clinic-in-nallagandla/',
  },
  {
    id: 'pragathi-nagar', name: 'Pragathi Nagar', area: 'Pragathi Nagar',
    address: '1st Floor, Vijayalakshmi Nilayam, Plot No. 176, opposite Vijetha Supermarket, Pragathi Nagar, Hyderabad 500090',
    landmark: 'Opposite Vijetha Supermarket',
    phone: '+91 90300 76060', map: 'https://maps.app.goo.gl/JEtfnS8bHYkp98Xy5',
    original: 'https://www.mkdental.in/best-dental-clinic-in-pragathi-nagar/',
  },
] as const;

export const groups = [
  { id: 'repair', name: 'Tooth pain & repairs' },
  { id: 'replace', name: 'Missing teeth' },
  { id: 'smile', name: 'Straightening & smile care' },
  { id: 'family', name: 'Gum & family care' },
] as const;

export type Treatment = {
  id: string;
  name: string;
  group: typeof groups[number]['id'];
  icon: string;
  summary: string;
  firstVisit: string;
  cost: string;
  question: string;
  answer: string;
};

export const treatments: Treatment[] = [
  {
    id: 'root-canal', name: 'Root canal', group: 'repair', icon: 'tooth',
    summary: 'A treatment that can save a tooth when the soft tissue inside it is damaged or infected.',
    firstVisit: 'Tell the dentist what you’re feeling and when it started. They’ll examine the tooth and may take an X-ray to explain what’s causing the symptoms and what your options are.',
    cost: 'The tooth, the complexity of treatment, and whether a crown or another restoration is needed can affect the total. Ask what each part of the estimate includes.',
    question: 'Will I need a crown afterwards?',
    answer: 'It depends on the tooth and how much healthy structure remains. Ask your dentist what will protect the tooth after treatment.',
  },
  {
    id: 'teeth-filling', name: 'Teeth fillings', group: 'repair', icon: 'tooth',
    summary: 'A filling repairs a damaged area of a tooth, such as a cavity.',
    firstVisit: 'The dentist will check the tooth and explain whether a filling is suitable. You can discuss available materials and what to expect at the visit.',
    cost: 'The size and location of the cavity, the material, and the number of teeth being treated affect the estimate.',
    question: 'Can I ask for a tooth-coloured filling?',
    answer: 'Yes. Ask whether a tooth-coloured material is suitable for the location and size of your filling.',
  },
  {
    id: 'tooth-extraction', name: 'Tooth extraction', group: 'repair', icon: 'tooth',
    summary: 'A dentist may discuss removing a tooth when it cannot be restored or is causing other problems.',
    firstVisit: 'The dentist will examine the tooth and review any X-rays needed. They’ll talk through the options, anaesthesia, and what recovery may involve.',
    cost: 'The type of extraction and whether imaging or a surgical approach is needed can affect the estimate.',
    question: 'Can I ask about replacing the tooth?',
    answer: 'Yes. If replacing the tooth is relevant, discuss the options and when they would be appropriate.',
  },
  {
    id: 'crowns-and-bridges', name: 'Crowns & bridges', group: 'repair', icon: 'tooth',
    summary: 'A crown covers a damaged tooth. A bridge can fill a gap left by one or more missing teeth.',
    firstVisit: 'The dentist will check the tooth or gap, the nearby teeth, and your bite. You can discuss how different materials and designs might look and feel.',
    cost: 'Materials, the number of teeth involved, and any preparation or temporary restoration can affect the estimate.',
    question: 'What’s the difference between a bridge and an implant?',
    answer: 'A bridge spans a gap. An implant is placed in the jaw and can support a replacement tooth. Your dentist can explain which options suit the area.',
  },
  {
    id: 'dental-implants', name: 'Dental implants', group: 'replace', icon: 'implant',
    summary: 'An implant is a support placed in the jaw for a replacement tooth, bridge, or denture.',
    firstVisit: 'Discuss your goals, medical and dental history, and the teeth you’d like to replace. The dentist will assess your gums and bone and explain what imaging, alternatives, and treatment stages may be relevant.',
    cost: 'The number of teeth, the type of restoration, and whether any preparatory work is needed can affect cost and timing. Ask for an estimate that separates the stages.',
    question: 'How many visits will an implant take?',
    answer: 'The number of visits varies with your treatment plan and healing. Your dentist can outline the stages and timing after an assessment.',
  },
  {
    id: 'dentures', name: 'Dentures', group: 'replace', icon: 'implant',
    summary: 'Dentures are removable replacements for some or all missing teeth.',
    firstVisit: 'Tell the dentist about your current denture, if you have one, and any difficulties with fit, chewing, or speech. They’ll examine your mouth and explain the options.',
    cost: 'The design, materials, and whether you need a partial or full denture affect the estimate. Ask which fittings and adjustments are included.',
    question: 'Can I bring my current dentures?',
    answer: 'Yes. Bringing them gives the dentist a chance to see the fit and discuss what you would like to improve.',
  },
  {
    id: 'braces-and-aligners', name: 'Braces & aligners', group: 'smile', icon: 'braces',
    summary: 'Fixed braces and removable clear aligners are options for moving teeth and addressing some bite concerns.',
    firstVisit: 'The dentist will examine your teeth and bite, ask about your goals, and explain whether you need records such as photos, scans, or X-rays before comparing options.',
    cost: 'The complexity of tooth movement, the appliance, and follow-up or retainers affect the estimate. Ask what’s included after active treatment.',
    question: 'How do I choose between braces and clear aligners?',
    answer: 'Your bite, the movements needed, and your daily routine all matter. Ask how each suitable option would work for you.',
  },
  {
    id: 'smile-designing', name: 'Smile designing', group: 'smile', icon: 'sparkle',
    summary: 'A consultation about changes you would like to make to the appearance of your smile.',
    firstVisit: 'Tell the dentist what you would like to change. The visit can cover your oral health, bite, and options such as whitening, alignment, bonding, or veneers.',
    cost: 'The procedures chosen, number of teeth, and materials can change the estimate. Ask about upkeep and how much tooth preparation each option involves.',
    question: 'Can we discuss several options before I decide?',
    answer: 'Yes. Use the consultation to compare likely results, treatment steps, and future maintenance before making a decision.',
  },
  {
    id: 'scaling-and-whitening', name: 'Scaling & whitening', group: 'family', icon: 'sparkle',
    summary: 'Scaling removes deposits from teeth. Whitening is a separate option for changing tooth shade.',
    firstVisit: 'The dentist will check your teeth and gums and ask about sensitivity, fillings, or crowns. They’ll explain whether cleaning, whitening, or another treatment suits your concern.',
    cost: 'The kind of cleaning or whitening and the number of sessions affect the estimate. Ask for the two services to be explained separately.',
    question: 'Does cleaning change tooth colour?',
    answer: 'Cleaning can remove some surface stains. A whitening consultation can explain the options if your goal is a lighter shade.',
  },
  {
    id: 'gum-care', name: 'Gum care & surgery', group: 'family', icon: 'shield',
    summary: 'Assessment and treatment options for concerns such as bleeding, swollen, or receding gums.',
    firstVisit: 'The dentist will ask what you’ve noticed, check your gums, and may take measurements or X-rays. They’ll explain the findings and which options are appropriate.',
    cost: 'The areas involved, the treatment approach, and any maintenance visits affect the estimate.',
    question: 'Does a gum assessment mean I’ll need surgery?',
    answer: 'Gum assessments can lead to different options, including non-surgical care. The findings guide the discussion.',
  },
  {
    id: 'kids-dentistry', name: 'Kids’ dentistry', group: 'family', icon: 'heart',
    summary: 'Dental check-ups and treatment discussions tailored to children.',
    firstVisit: 'Tell reception your child’s age and the reason for the visit. At the appointment, you can ask about brushing, prevention, and any concerns your child has.',
    cost: 'A check-up and any recommended investigations or treatment may be priced separately. Ask the branch what the consultation includes.',
    question: 'Can I ask who sees children at my preferred branch?',
    answer: 'Yes. Contact that branch so reception can tell you who is available and help arrange a suitable visit.',
  },
];

export const commonQuestions = [
  { question: 'Can I walk in?', answer: 'Call your preferred clinic to check that it can see you and confirm the hours before you travel.' },
  { question: 'How much is a first consultation?', answer: 'Ask the branch to confirm the current consultation fee and whether any scans are priced separately.' },
  { question: 'Can I ask for a consultation in Telugu?', answer: 'Tell reception which language you prefer when you call or when they return your request.' },
  { question: 'Does requesting a callback reserve an appointment?', answer: 'Reception needs to confirm the date and time with you before a visit is booked.' },
];

export function callbackHref(options: { branch?: string; treatment?: string } = {}) {
  const params = new URLSearchParams();
  if (options.branch) params.set('branch', options.branch);
  if (options.treatment) params.set('treatment', options.treatment);
  return params.size ? `/book/?${params}` : '/book/';
}

// WhatsApp chat: add the clinic's WhatsApp number (country code + digits, e.g. '91XXXXXXXXXX') to switch on real chats.
// While it is empty, the WhatsApp buttons open a preview dialog (or the callback form on a launch build).
export const whatsappNumber = '';
export const whatsappMessage = 'Hi MK Dental, I would like to book a consultation.';
