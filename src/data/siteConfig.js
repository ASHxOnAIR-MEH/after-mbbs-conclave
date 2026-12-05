// ============================================================
// IMA PARIPPALLY — SITE CONFIGURATION
// Update this file to change global site settings.
// ============================================================

const siteConfig = {
  // Organization
  name: 'IMA Parippally',
  fullName: 'Indian Medical Association',
  branch: 'Parippally Branch, Kerala',
  tagline: 'Empowering future doctors in the new era.',
  description:
    'Our programmes bridge the gap between medical education and practice, helping future doctors navigate the new era of healthcare thoughtfully in their work.',

  // Domain
  domain: 'https://imaparippally.org',
  canonical: 'https://imaparippally.org/',

  // Contact
  phone: '+91 82819 80653',
  phoneLink: 'tel:+918281980653',
  whatsappNumber: '918281980653',
  whatsappLink: 'https://wa.me/918281980653',
  email: 'imaparippally@gmail.com',
  address: '', // Leave empty until officially provided
  officeTimings: '', // Leave empty until officially provided
  googleMapsEmbed: '', // Leave empty until officially provided

  // Social
  social: {
    instagram: 'https://www.instagram.com/imaparippally/',
    facebook: 'https://www.facebook.com/profile.php?id=100093085315612',
    facebookLabel: 'IMA Kerala (Facebook)',
    youtube: 'https://www.youtube.com/@IMAKeralaofficial',
    youtubeLabel: 'IMA Kerala (Official Channel)',
    linkedin: '',
  },

  // IMA Kerala State Branch Links
  keralaState: {
    homeUrl: 'https://www.imakerala.com/',
    schemesUrl: 'https://www.imakerala.com/scheme',
    galleryUrl: 'https://www.imakerala.com/photo-galleries',
    employmentNoticePdf: 'https://www.imakerala.com/uploads/employementdoc/1796385763.pdf',
    pepsPdf: 'https://imakerala.com/uploads/schemesdoc1/1639466431.pdf',
    privacyPolicyUrl: 'https://www.imakerala.com/privacy-policy',
    termsUrl: 'https://www.imakerala.com/terms-and-condition',
    refundPolicyUrl: 'https://www.imakerala.com/refundcancellation',
    imaConnectUrl: 'https://imakerala.biz',
    membershipEnrollUrl: 'https://imakerala.biz/registration',
  },

  // Membership — Official IMA Kerala Connect registration portal
  membershipUrl: 'https://imakerala.biz/registration',

  // Logo
  logo: '/images/ima-logo.png',

  // SEO
  seo: {
    defaultTitle: 'Indian Medical Association (IMA) Parippally Branch, Kerala | Official Website',
    defaultDescription:
      'Official website of the Indian Medical Association (IMA) Parippally Branch, Kerala. Explore medical programs, IMA Kerala schemes, doctor welfare activities, job portal, quick links, and updates.',
    ogImage: '/images/ima-logo.png',
    twitterCard: 'summary_large_image',
  },
};

export default siteConfig;
