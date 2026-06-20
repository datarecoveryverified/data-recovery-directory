export type BusinessType = 'lab' | 'repair' | 'it'

export interface Review {
  platform: 'google' | 'yelp'
  author: string
  rating: number
  date: string
  text: string
}

export interface Listing {
  id: string
  slug: string
  name: string
  type: BusinessType
  isPremium: boolean
  isVerified: boolean
  city: string
  state: string
  stateCode: string
  zip: string
  address: string
  phone: string
  website: string
  email: string
  description: string
  yearsInBusiness: number
  rating: number
  reviewCount: number
  googleRating: number
  googleReviewCount: number
  yelpRating: number
  yelpReviewCount: number
  googleReviews: Review[]
  yelpReviews: Review[]
  devices: string[]
  certifications: string[]
  turnaround: string
  priceRange: string
  has247Support: boolean
  cleanroomClass: string | null
  logo: string | null
  photos: string[]
  moderatorAdvisory: string | null
  reportCount: number
  metaTitle: string
  metaDescription: string
}

export const mockListings: Listing[] = [
  {
    id: '1',
    slug: 'five-star-data-recovery-glendale-ca',
    name: 'Five Star Data Recovery',
    type: 'lab',
    isPremium: true,
    isVerified: true,
    city: 'Glendale',
    state: 'California',
    stateCode: 'CA',
    zip: '91203',
    address: '123 Brand Blvd, Glendale, CA 91203',
    phone: '818-272-8866',
    website: 'https://fivestardatarecovery.com',
    email: 'info@fivestardatarecovery.com',
    description: 'Five Star Data Recovery is a dedicated data recovery laboratory based in Glendale, CA. Specializing exclusively in data recovery from hard drives, SSDs, RAID arrays, flash drives, and mobile devices. ISO Class 5 cleanroom. No data, no charge.',
    yearsInBusiness: 12,
    rating: 4.9,
    reviewCount: 312,
    googleRating: 4.9,
    googleReviewCount: 218,
    yelpRating: 4.8,
    yelpReviewCount: 94,
    googleReviews: [
      { platform: 'google', author: 'Michael T.', rating: 5, date: '2024-05-10', text: 'Recovered every single photo from my crashed drive. These guys are the real deal — actual lab, not a repair shop. Worth every penny.' },
      { platform: 'google', author: 'Sarah K.', rating: 5, date: '2024-04-22', text: 'I was quoted $3,000 elsewhere. Five Star recovered my RAID array for less and got it back in 4 days. Unreal service.' },
      { platform: 'google', author: 'James R.', rating: 5, date: '2024-03-15', text: 'Professional, transparent, and genuinely knowledgeable. They walked me through the entire process.' }
    ],
    yelpReviews: [
      { platform: 'yelp', author: 'Dana L.', rating: 5, date: '2024-05-01', text: 'Brought in a water-damaged laptop. They pulled every file off the SSD. I was amazed.' },
      { platform: 'yelp', author: 'Chris M.', rating: 4, date: '2024-02-28', text: 'Great results. Took a couple extra days but they kept me updated throughout.' }
    ],
    devices: ['Hard Drive (HDD)', 'SSD', 'RAID / NAS', 'Flash Drive / USB', 'SD Card', 'Mobile / Smartphone', 'Laptop'],
    certifications: ['ISO 9001', 'CDRE Certified', 'SOC 2 Type II', 'HIPAA Compliant'],
    turnaround: '3–7 business days',
    priceRange: '$300–$2,500',
    has247Support: true,
    cleanroomClass: 'ISO Class 5 (Class 100)',
    logo: null,
    photos: [],
    moderatorAdvisory: null,
    reportCount: 0,
    metaTitle: 'Five Star Data Recovery — Glendale, CA | Certified Data Recovery Lab',
    metaDescription: 'Five Star Data Recovery in Glendale, CA. Dedicated data recovery lab — HDD, SSD, RAID, mobile. ISO Class 5 cleanroom. No data, no charge. Call 818-272-8866.'
  },
  {
    id: '2',
    slug: 'techfix-data-services-phoenix-az',
    name: 'TechFix Data Services',
    type: 'repair',
    isPremium: false,
    isVerified: false,
    city: 'Phoenix',
    state: 'Arizona',
    stateCode: 'AZ',
    zip: '85001',
    address: '456 Central Ave, Phoenix, AZ 85001',
    phone: '602-555-0192',
    website: 'https://techfixphoenix.com',
    email: 'service@techfixphoenix.com',
    description: 'Full-service computer repair shop in Phoenix offering data recovery alongside laptop and desktop repairs. Data recovery available for HDD and common flash drives.',
    yearsInBusiness: 6,
    rating: 3.9,
    reviewCount: 87,
    googleRating: 4.0,
    googleReviewCount: 65,
    yelpRating: 3.7,
    yelpReviewCount: 22,
    googleReviews: [
      { platform: 'google', author: 'Tom B.', rating: 4, date: '2024-04-01', text: 'Got my files back from a dead hard drive. Took about a week but happy with the result.' },
      { platform: 'google', author: 'Linda S.', rating: 3, date: '2024-03-10', text: 'They recovered some files but lost a portion of my photos. Disappointed.' }
    ],
    yelpReviews: [
      { platform: 'yelp', author: 'Gary N.', rating: 4, date: '2024-01-20', text: 'Affordable and got most of my data back. Good for basic recovery needs.' }
    ],
    devices: ['Hard Drive (HDD)', 'Flash Drive / USB', 'Laptop'],
    certifications: [],
    turnaround: '5–14 business days',
    priceRange: '$100–$800',
    has247Support: false,
    cleanroomClass: null,
    logo: null,
    photos: [],
    moderatorAdvisory: null,
    reportCount: 1,
    metaTitle: 'TechFix Data Services — Phoenix, AZ | Computer Repair & Data Recovery',
    metaDescription: 'TechFix Data Services in Phoenix, AZ. Computer repair shop offering data recovery for HDD and flash drives. Call 602-555-0192.'
  },
  {
    id: '3',
    slug: 'datarescue-pros-chicago-il',
    name: 'DataRescue Pros',
    type: 'lab',
    isPremium: true,
    isVerified: true,
    city: 'Chicago',
    state: 'Illinois',
    stateCode: 'IL',
    zip: '60601',
    address: '789 Michigan Ave, Chicago, IL 60601',
    phone: '312-555-0247',
    website: 'https://datarescuepros.com',
    email: 'help@datarescuepros.com',
    description: 'DataRescue Pros is a specialized data recovery laboratory in Chicago serving businesses and individuals across the Midwest. Dedicated exclusively to data recovery — no computer repair, no IT services. Just data recovery done right.',
    yearsInBusiness: 18,
    rating: 4.8,
    reviewCount: 504,
    googleRating: 4.8,
    googleReviewCount: 378,
    yelpRating: 4.7,
    yelpReviewCount: 126,
    googleReviews: [
      { platform: 'google', author: 'Amanda P.', rating: 5, date: '2024-05-18', text: 'Recovered 8 years of business records from a failed RAID 5. Other labs said it was impossible. DataRescue delivered.' },
      { platform: 'google', author: 'Robert W.', rating: 5, date: '2024-04-30', text: '18 years in business and you can tell. Professional, fast, kept us updated the whole time.' }
    ],
    yelpReviews: [
      { platform: 'yelp', author: 'Priya M.', rating: 5, date: '2024-05-05', text: 'They saved my startup. A flooded server room destroyed our NAS. They got 95% of the data back. Heroes.' }
    ],
    devices: ['Hard Drive (HDD)', 'SSD', 'RAID / NAS', 'Flash Drive / USB', 'SD Card', 'Mobile / Smartphone', 'Tape Media', 'Server'],
    certifications: ['ISO 9001', 'CDRE Certified', 'SOC 2 Type II', 'HIPAA Compliant', 'GSA Approved'],
    turnaround: '2–5 business days',
    priceRange: '$400–$3,500',
    has247Support: true,
    cleanroomClass: 'ISO Class 5 (Class 100)',
    logo: null,
    photos: [],
    moderatorAdvisory: null,
    reportCount: 0,
    metaTitle: 'DataRescue Pros — Chicago, IL | Certified Data Recovery Laboratory',
    metaDescription: 'DataRescue Pros in Chicago, IL. Dedicated data recovery lab — HDD, SSD, RAID, NAS, mobile. ISO Class 5 cleanroom. 18+ years experience. Call 312-555-0247.'
  },
  {
    id: '4',
    slug: 'quick-tech-it-solutions-dallas-tx',
    name: 'Quick Tech IT Solutions',
    type: 'it',
    isPremium: false,
    isVerified: false,
    city: 'Dallas',
    state: 'Texas',
    stateCode: 'TX',
    zip: '75201',
    address: '321 Commerce St, Dallas, TX 75201',
    phone: '214-555-0381',
    website: 'https://quicktechit.com',
    email: 'support@quicktechit.com',
    description: 'Managed IT services provider in Dallas offering network support, cybersecurity, and data recovery services for small and mid-size businesses.',
    yearsInBusiness: 9,
    rating: 4.1,
    reviewCount: 143,
    googleRating: 4.2,
    googleReviewCount: 112,
    yelpRating: 3.9,
    yelpReviewCount: 31,
    googleReviews: [
      { platform: 'google', author: 'Marcus J.', rating: 4, date: '2024-03-22', text: 'Good IT support overall. Data recovery took longer than expected but they got it done.' }
    ],
    yelpReviews: [
      { platform: 'yelp', author: 'Carol F.', rating: 4, date: '2024-02-14', text: 'Responsive team. Recovered files from a corrupted drive. Happy customer.' }
    ],
    devices: ['Hard Drive (HDD)', 'SSD', 'Flash Drive / USB', 'Server'],
    certifications: ['CompTIA A+', 'Microsoft Certified'],
    turnaround: '7–14 business days',
    priceRange: '$150–$1,200',
    has247Support: true,
    cleanroomClass: null,
    logo: null,
    photos: [],
    moderatorAdvisory: 'Our platform has received 3 unresolved consumer complaints regarding this business. Two complaints cite extended delays beyond quoted timelines without communication. One complaint involves a billing dispute. We are actively working with the business to resolve these concerns. Proceed with caution and request a written quote before authorizing any work.',
    reportCount: 3,
    metaTitle: 'Quick Tech IT Solutions — Dallas, TX | IT Services & Data Recovery',
    metaDescription: 'Quick Tech IT Solutions in Dallas, TX. Managed IT services provider offering data recovery for businesses. Call 214-555-0381.'
  }
]

export function getListingBySlug(slug: string): Listing | undefined {
  return mockListings.find(l => l.slug === slug)
}

export function getBusinessTypeLabel(type: BusinessType): string {
  const labels = {
    lab: 'Data Recovery Lab',
    repair: 'Computer Repair + Data Recovery',
    it: 'IT Professional + Data Recovery'
  }
  return labels[type]
}

export function getBusinessTypeBadgeClass(type: BusinessType): string {
  const classes = { lab: 'badge-lab', repair: 'badge-repair', it: 'badge-it' }
  return classes[type]
}
