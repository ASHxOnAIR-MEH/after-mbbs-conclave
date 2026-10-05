// ============================================================
// IMA PARIPPALLY — PROGRAMS DATA
// Add new programs here. No UI changes needed.
// ============================================================

const programs = [
  {
    id: 'career-after-mbbs',
    slug: 'career-after-mbbs',
    title: 'Career After MBBS',
    subtitle: 'Exploring Hidden Treasures',
    shortDescription:
      'A comprehensive career exploration program for MBBS graduates covering diverse pathways and global opportunities beyond the conventional medical career route.',
    description: `Career After MBBS – Exploring Hidden Treasures is a flagship program by IMA Parippally designed for MBBS graduates seeking to navigate the wide landscape of medical careers beyond conventional clinical practice.

The program explores alternative, emerging and global medical career pathways — equipping doctors with the knowledge, networks and confidence to make informed career decisions.`,
    category: 'Career & Professional Development',
    categorySlug: 'career',
    date: '', // Update when confirmed
    venue: '', // Update when confirmed
    image: '/images/career-poster.png',
    status: 'featured',
    featured: true,
    // The destination URL for the dedicated program website.
    // Update this single field — it propagates everywhere automatically.
    externalUrl: '',
    themes: [
      'Postgraduate Pathways',
      'Research & Academia',
      'Innovation & Entrepreneurship',
      'Clinic / Hospital Setup',
      'GCC Career Opportunities',
      'United Kingdom Pathways',
      'United States Pathways',
      'Australia Pathways',
      'Global Healthcare Opportunities',
      'Civil Services',
      'Healthcare Management',
      'Alternative Medical Career Pathways',
    ],
    organizer: 'IMA Parippally',
    highlights: [
      {
        icon: '🌍',
        title: 'Global Pathways',
        description: 'Explore career opportunities across GCC, UK, USA, Australia and beyond.',
      },
      {
        icon: '🎓',
        title: 'Postgraduate Routes',
        description: 'Navigate PG entrance, speciality selection and academic career pathways.',
      },
      {
        icon: '💡',
        title: 'Innovation & Entrepreneurship',
        description: 'Learn about medtech, health startups and entrepreneurship in medicine.',
      },
      {
        icon: '🏥',
        title: 'Healthcare Management',
        description: 'Discover leadership, management and administration roles in healthcare.',
      },
      {
        icon: '⚖️',
        title: 'Civil Services',
        description: 'Understand opportunities in civil services and government health systems.',
      },
      {
        icon: '🔬',
        title: 'Research & Academia',
        description: 'Explore research careers, fellowships and academic medicine pathways.',
      },
    ],
  },
];

export default programs;
