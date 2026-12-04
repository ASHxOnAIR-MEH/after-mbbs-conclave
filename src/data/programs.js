// ============================================================
// IMA PARIPPALLY — PROGRAMS DATA
// Add new programs here. No UI changes needed.
//
// Supported `lifecycle` values:
//   - 'ongoing'  : Currently active / running programs
//   - 'upcoming' : Scheduled future programs
//   - 'past'     : Completed programs & institutional archive
// ============================================================

const programs = [
  {
    id: 'linkedin-for-doctors',
    slug: 'linkedin-for-doctors',
    lifecycle: 'upcoming', // 'ongoing' | 'upcoming' | 'past'
    title: 'LinkedIn for Doctors',
    subtitle: 'LinkedIn profile optimisation and job hunting for doctors and medical students',
    shortDescription:
      'Learn how to turn your clinical training and experience into a clear LinkedIn profile, find medical roles in Kerala and abroad, connect with colleagues and health-tech startups, and prepare targeted applications.',
    description:
      'Learn how to turn your clinical training and experience into a clear LinkedIn profile. Practise finding medical roles in Kerala and abroad, connecting with colleagues and health-tech startups, and tailoring an application to a role that fits your qualifications.',
    category: 'Professional Development',
    categorySlug: 'professional',
    date: 'Starts 10 December 2026',
    venue: 'Online Programme',
    mode: '5 PDF modules • 5 recorded sessions • 1 live masterclass',
    image: '/images/linkedin-for-doctors.jpg',
    status: 'Upcoming',
    featured: false,
    externalUrl: 'https://forms.gle/dKouuXcN2HS5cJKTA',
    externalCtaLabel: 'Book Now',
    organizer: 'IMA Parippally',
    themes: [
      'Profile Optimisation',
      'Medical Networking',
      'Kerala & Global Medical Roles',
      'Targeted Applications',
    ],
  },
  {
    id: 'career-after-mbbs',
    slug: 'career-after-mbbs',
    lifecycle: 'past', // 'ongoing' | 'upcoming' | 'past'
    title: 'Career After MBBS',
    subtitle: 'Exploring Hidden Treasures',
    shortDescription:
      'A three-day national medical career conclave for MBBS students, interns, house surgeons, PG aspirants, and young doctors covering clinical & specialty careers, global medical pathways, healthcare entrepreneurship, research, and one-to-one guidance.',
    description: `Career After MBBS – Exploring Hidden Treasures is a flagship national medical career conclave organized by IMA Parippally Branch in association with HOSPEX Healthcare Expo at Chakolas Pavilion Events Center, Kochi, Kerala.

Designed as a three-day career-focused platform for MBBS students, interns & house surgeons, PG aspirants, and young doctors & healthcare professionals, the conclave explores clinical and specialty careers, PG pathways, global medical careers, hospital administration, healthcare entrepreneurship, research & innovation, non-clinical opportunities, and one-to-one career guidance.`,
    category: 'Career & Professional Development',
    categorySlug: 'career',
    date: '24–26 September 2026',
    venue: 'Chakolas Pavilion Events Center, Kochi, Kerala',
    mode: 'Hybrid Event · Offline + Live Online via Zoom',
    image: '/images/career-after-mbbs-poster.jpg',
    bannerImage: '/images/career-after-mbbs-banner.png',
    status: 'Completed',
    featured: true,
    registrationPath: '/programs/career-after-mbbs#register',
    // Dedicated internal route hosts the full interactive Career After MBBS Conclave archive
    externalUrl: '',
    themes: [
      'Clinical & Specialty Careers',
      'PG Pathways',
      'Global Medical Careers',
      'Hospital Administration',
      'Healthcare Entrepreneurship',
      'Research & Innovation',
      'Non-Clinical Career Opportunities',
      'One-to-One Career Guidance',
      'Clinic Setup & Ownership',
      'GCC, UK PLAB & USA Pathways',
    ],
    organizer: 'IMA Parippally Branch in association with HOSPEX Healthcare Expo',
    sponsor: 'DAMS α (Trivandrum | Ernakulam)',
    highlights: [
      {
        icon: '🏥',
        title: 'How to Set Up a Clinic',
        description: 'Masterclass on private clinic setup, statutory licenses, capital planning, and sustainable practice.',
      },
      {
        icon: '🌆',
        title: 'GCC Career Pathways',
        description: 'Comprehensive licensing overview for UAE, Saudi Arabia, Qatar, Oman & Kuwait medical practice.',
      },
      {
        icon: '🗽',
        title: 'USA Opportunities & USMLE',
        description: 'Match strategies, clinical electives, research fellowships, and residency navigation in the United States.',
      },
      {
        icon: '🇬🇧',
        title: 'UK PLAB & NHS Pathways',
        description: 'Step-by-step guidance on PLAB / UKMLA, GMC registration, foundation training, and NHS career ladder.',
      },
      {
        icon: '🌍',
        title: 'Global Healthcare Opportunities',
        description: 'Explore international medical careers across Australia, Singapore, Europe, and humanitarian missions.',
      },
      {
        icon: '💡',
        title: 'Innovation & Entrepreneurship',
        description: 'Doctor-led startups, MedTech ventures, health innovation, and medical business models.',
      },
    ],
  },
];

export default programs;
