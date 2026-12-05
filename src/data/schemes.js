// ============================================================
// IMA PARIPPALLY — IMA KERALA STATE SCHEMES DIRECTORY
// Sourced from official IMA Kerala State Branch: https://www.imakerala.com/scheme
// ============================================================

export const IMA_KERALA_SCHEMES_URL = 'https://www.imakerala.com/scheme';

const schemes = [
  {
    id: 'ima-membership',
    title: 'IMA Membership',
    category: 'Membership',
    shortBrief:
      'Official IMA Kerala State & National membership for registered modern medicine doctors (New Life Single, New Life Couple, and Life conversion).',
    description:
      'Any person registered with a Medical Council in India on the basis of a medical qualification defined under the Indian Medical Degrees Act 1916 and included in the schedules to the Indian Medical Council Act is eligible for IMA Membership through the local branch.',
    eligibility:
      'Registered medical practitioners of modern scientific medicine in India.',
    fees: [
      'New Life Single (NLS): Rs. 25,061/- (including addition fees)',
      'New Life Couple (NLC): Rs. 38,192/- (including addition fees)',
      'Life Single to Life Couple (LSLC): Rs. 13,125/- (including addition fees)',
    ],
    benefits: [
      'Official Membership Application (M.A.) forwarded via Branch Secretary to State Secretary',
      'Access to IMA Kerala State & National welfare schemes',
      'IMA Connect digital portal access (imakerala.biz)',
    ],
    contact: 'Payments via DD in favour of "The State Secretary, IMA Kerala State Branch", payable at Thiruvananthapuram.',
    documents: [
      { label: 'Membership Documents (PDF 1)', url: 'https://imakerala.com/uploads/schemesdoc1/1705301660.pdf' },
      { label: 'Membership Documents (PDF 2)', url: 'https://imakerala.com/uploads/schemedoc2/1736161320.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'social-security-scheme-1',
    title: 'Social Security Scheme I',
    category: 'Social Security',
    shortBrief:
      'Launched on 1st July 1987 to provide financial assistance to families in the event of death, total disability, or critical treatment needs.',
    description:
      'A flagship social security venture of IMA Kerala State Branch launched on 1st July 1987 to provide fraternity financial assistance to the nominee/family of a deceased member, support for totally disabled members, and treatment aid on local branch recommendation.',
    eligibility:
      'Any Life Member of IMA Kerala State Branch below 55 years of age on the day of joining.',
    fees: [
      'Life Membership (one-time lump sum): Rs. 3,60,000/- (non-refundable)',
      'Ordinary Membership Joining Fee: Admission fee Rs. 1,200/- (<30 yrs) to Rs. 3,600/- (50–55 yrs) + Annual Subscription Rs. 360/-',
      'Yearly Renewal (20 years): Annual Subscription Rs. 360/- + Fraternity Contribution (Rs. 100/- to Rs. 200/- per death based on membership duration)',
    ],
    benefits: [
      'Financial assistance to family/nominees in the event of demise based on net active membership',
      'Support for certified total permanent disability',
      'Lock-in period: 1 year (below 50 yrs) / 2 years (above 50 yrs)',
    ],
    contact: 'Intimation sent during 3rd week of January; payment without fine due by 28th February.',
    documents: [
      { label: 'SSS I Scheme Details (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1765177484.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'social-security-scheme-2',
    title: 'Social Security Scheme II',
    category: 'Social Security',
    shortBrief:
      '25-year fraternity social security scheme providing financial protection to nominees and families, payable at Pandalam.',
    description:
      'The second phase of IMA Kerala State Branch Social Security Scheme with a 25-year contribution period, after which members continue as Honorary Members enjoying all scheme benefits without further payment.',
    eligibility:
      'Life members of IMA Kerala State Branch meeting age and enrolment norms.',
    fees: [
      'Annual Subscription: Rs. 400/- per year for 25 years',
      'Fraternity Contribution per death: Rs. 150/- (up to 5 yrs), Rs. 225/- (5–10 yrs), Rs. 300/- (>10 yrs or <45 yrs/accident)',
      'Last date for yearly payment: 31st August (fine Rs. 100/- per month thereafter)',
    ],
    benefits: [
      'Fraternity benefit paid to nominee/legal heirs based on net active membership',
      'Honorary Member status after 25 years of continuous contribution',
    ],
    contact: 'Dedicated portal: www.imakeralassstwo.com (payable at Pandalam)',
    documents: [
      { label: 'SSS II Official Website', url: 'http://www.imakeralassstwo.com/' },
      { label: 'SSS II Document 1 (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1736316680.pdf' },
      { label: 'SSS II Document 2 (PDF)', url: 'https://imakerala.com/uploads/schemedoc2/1736316696.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'social-security-scheme-3',
    title: 'Social Security Scheme III',
    category: 'Social Security',
    shortBrief:
      'Operative since December 2010 for life members up to 65 years, offering death & permanent disability assistance and supporting pension/charity initiatives.',
    description:
      'Social Security Scheme III (SSS III) of IMA Kerala State Branch provides financial assistance to families upon demise, support for permanent disability rendering a member unfit to practice, and supports philanthropic palliative care, old age homes, and pension schemes.',
    eligibility:
      'Any Life Member of IMA Kerala State Branch below 65 years of age on the day of joining.',
    fees: [
      'Below 45 years: Rs. 7,200/- (Admission 5,000 + Annual 1,000 + Additional 1,200)',
      '45 to below 55 years: Rs. 13,200/- (Admission 10,000 + Annual 1,000 + Additional 2,200)',
      '55 to below 65 years: Rs. 25,200/- (Admission 20,000 + Annual 1,000 + Additional 4,200)',
      'Annual Subscription: Rs. 1,000/- per year for 25 years + Fraternity Contribution (Rs. 250 / Rs. 375 / Rs. 500)',
    ],
    benefits: [
      'Death benefit to nominee/family and permanent disability financial assistance',
      'Supports philanthropic clinics, old-age homes, and IMA KSB pension initiatives',
    ],
    contact: 'Policy certificate issued under Chairman & Hon. Secretary of SSS III.',
    documents: [
      { label: 'SSS III Details (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1765177398.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'professional-protection-scheme',
    title: 'Professional Protection Scheme (PPS)',
    category: 'Professional Protection',
    shortBrief:
      'Legal aid and indemnity protection for doctors against harassment, civil, criminal, or consumer litigations arising from medical practice.',
    description:
      'Designed to protect IMA members in case of harassment or litigation arising during professional medical practice, contesting civil, criminal, or consumer cases up to the Supreme Court with full medico-legal support.',
    eligibility:
      'Life Members of the Indian Medical Association.',
    fees: [
      'Advocate notice drafting (non-PP IMA members): Rs. 2,000/-; court reply Rs. 2,500/-',
      'Non-IMA/non-PP doctors: Rs. 3,000/-; Institutions & out-of-state: Rs. 3,500/-',
    ],
    benefits: [
      'Dedicated medico-legal defence and case-sheet review before replying to notices',
      'Litigations contested up to the Supreme Court',
      'Vast medico-legal data bank & support from Scheme Office bearers',
    ],
    contact:
      'Dr. Syam D. Gopal, Hon. Secretary, PP Scheme of IMA KSB, IMA Periyar House, East Desom, Aluva, Ernakulam 683102. Mob: 8111916263 · Office: 9287274922, 9287274896 · Email: ppsimaksb@gmail.com',
    documents: [
      { label: 'PP Scheme Details (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1736317218.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'hospital-protection-scheme',
    title: 'Hospital Protection Scheme (HPS)',
    category: 'Professional Protection',
    shortBrief:
      'Institutional protection covering member hospitals up to Rs. 5 Lakhs per single case and Rs. 10 Lakhs per year.',
    description:
      'Hospital Protection Scheme protects member hospitals against professional liability claims, paying up to Rs. 5 Lakhs as damages for a single case and up to Rs. 10 Lakhs for multiple cases in a year.',
    eligibility:
      'Hospitals where all doctors are members of the PP Scheme.',
    fees: [
      'Category A (0–10 beds): Rs. 6,000/- total',
      'Category B (11–25 beds): Rs. 12,000/- total',
      'Category C (26–50 beds): Rs. 18,000/- total',
      'Category D (51–100 beds): Rs. 30,000/- total',
      'Categories E–I (101 to 500+ beds): Rs. 36,000/- to Rs. 90,000/- total',
    ],
    benefits: [
      'Damage coverage up to Rs. 5 Lakhs (single case) / Rs. 10 Lakhs (annual)',
      'Promoted through District Representative of PP Scheme',
    ],
    contact:
      'IMA Periyar House, East Desom, Aluva, Ernakulam 683102 · Mob: 8111916263 · Email: ppsimaksb@gmail.com',
    documents: [
      { label: 'HPS Details (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1736317378.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'national-professional-protection-scheme',
    title: 'National Professional Protection Scheme (NPPS)',
    category: 'Professional Protection',
    shortBrief:
      'National-level legal protection across India with claim coverage up to Rs. 10 Lakhs (Rs. 20 Lakhs/yr) and Enhanced Protection up to Rs. 50 Lakhs.',
    description:
      'National Professional Protection Scheme provides legal aid and indemnity coverage across the Republic of India for civil, criminal, and consumer cases arising out of medical practice, including an Enhanced Protection Scheme up to Rs. 50 Lakhs.',
    eligibility:
      'Only Life Members of the Indian Medical Association.',
    fees: [
      '1st Year: Rs. 3,000/- (reduces by Rs. 100/yr if no claim, down to Rs. 2,500/- fixed from 6th year)',
      'Enhanced Protection Scheme (up to Rs. 50 Lakhs): Rs. 10,000/-',
    ],
    benefits: [
      'Claim support up to Rs. 10 Lakhs per single case / Rs. 20 Lakhs per year',
      'Litigations fought up to Supreme Court; dedicated portal www.nimapps.com',
    ],
    contact:
      'Dr. Srikumar Vasudevan, Hony. Secretary, IMA State HQ, Anayara P.O., Thiruvananthapuram 695029 · Tel: 0471-2741144 · Mob: 9847004064 · Web: www.nimapps.com',
    documents: [
      { label: 'NPPS Details (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1736317036.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'peps-employment-bureau',
    title: 'Professional Equipment & Employment Protection Scheme (PEPS)',
    category: 'Employment & Equipment',
    shortBrief:
      'Protects doctors/hospitals in medical equipment procurement & AMC disputes and operates the IMA Kerala Employment Bureau for doctor placements.',
    description:
      'Registered under the Travancore Cochin Literary, Scientific and Charitable Societies Act, PEPS protects doctors and hospitals from unfair medical equipment pricing/AMC breaches and runs the IMA Employment Bureau connecting Junior Doctors, Retired Doctors, Specialists, and Super Specialists with hospital vacancies.',
    eligibility:
      'IMA members and modern-medicine healthcare institutions in Kerala.',
    fees: ['Details available via PEPS official prospectus and quarterly newsletter "PEPS VOICE".'],
    benefits: [
      'Employment Bureau for doctor placement and hospital vacancy database',
      'Salary standardization and equipment manufacturer/dealer verification',
      'Quality-assured biomedical waste collection bags & needle burners',
    ],
    contact: 'Managed through IMA Kerala State Branch PEPS Office.',
    documents: [
      { label: 'PEPS Scheme Document (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1639466431.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'image-biomedical-waste',
    title: 'IMAGE (IMA Goes Eco-friendly)',
    category: 'Healthcare Infrastructure',
    shortBrief:
      'Kerala’s flagship common biomedical waste management initiative (CBWTF at Kanjikode, Palakkad) treating over 40 tons of waste daily.',
    description:
      'Launched on 21st October 2001 by IMA Kerala State Branch, IMAGE collects, transports, and scientifically treats biomedical waste across Kerala in compliance with Biomedical Waste Management Rules 2016 (amended 2018) at its 23-acre facility in Kanjikode, Palakkad.',
    eligibility:
      'Clinics, hospitals, laboratories, and healthcare facilities across Kerala.',
    fees: ['Regulated by IMAGE Administrative Office based on facility category.'],
    benefits: [
      'Largest Biomedical Waste Treatment Plant in India (40+ tons/day capacity)',
      '5 incinerators with O-CEMS, 5 autoclaves, 4 shredders, and 4.5 lakh L/day ETP',
      '24/7 surveillance and Kerala State Pollution Control Board compliance',
    ],
    contact: 'IMAGE Administrative Office, IMA Head Quarters, Thiruvananthapuram.',
    documents: [],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'mutual-benefit-scheme',
    title: 'Mutual Benefit Scheme',
    category: 'Financial Welfare',
    shortBrief:
      'Introduced in 2001 to promote thrift, financial planning, and mutual financial support through 20-member monthly draw projects (Rs. 1L–5L).',
    description:
      'Introduced in March 2001, the Mutual Benefit Scheme enables members to contribute monthly instalments across 20-member projects (Project A: Rs. 5,000/mo, Project B: Rs. 10,000/mo, Project C: Rs. 25,000/mo) with monthly beneficiaries selected by draw on the 25th of every month.',
    eligibility:
      'Any member of IMA Kerala State Branch or an institution run by IMA members.',
    fees: [
      'Project A: Rs. 5,000/month (Total Rs. 1,00,000; 19 instalments)',
      'Project B: Rs. 10,000/month (Total Rs. 2,00,000; 19 instalments)',
      'Project C: Rs. 25,000/month (Total Rs. 5,00,000; 19 instalments)',
    ],
    benefits: [
      'Prompt financial liquidity and structured savings for doctors',
      'Supports IMA Kerala State Branch activities',
    ],
    contact: 'Office of the Secretary, Mutual Benefit Scheme, IMA State Headquarters.',
    documents: [],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'ima-kerala-health-scheme',
    title: 'IMA Kerala Health Scheme (KHS)',
    category: 'Health Scheme',
    shortBrief:
      'Started 1st July 2006 to reimburse hospitalization and major surgery costs up to Rs. 5 Lakhs for IMA members, spouses, children, and parents.',
    description:
      'IMA Kerala Health Scheme provides mutual-benefit financial assistance to members and their families (spouse, parents, children under 65) for hospitalization and major surgeries with no prior health check-up required.',
    eligibility:
      'IMA members, their spouse, parents, and children below 65 years of age (no health screening required).',
    fees: [
      'New Enrolment (by age): <25 yrs Rs. 5,640/- | 25–35 yrs Rs. 7,200/- | 35–45 yrs Rs. 8,400/- | 45–55 yrs Rs. 9,600/- | 55–60 yrs Rs. 14,400/- | 60–65 yrs Rs. 19,800/-',
      'Yearly Renewal: Rs. 4,680/- to Rs. 12,600/- depending on age bracket',
    ],
    benefits: [
      'Up to Rs. 5 Lakhs reimbursement for major transplant surgeries (heart, liver, lung, kidney)',
      'Up to Rs. 4 Lakhs for heart & brain surgeries; up to Rs. 3 Lakhs/year for other covered illnesses',
    ],
    contact: 'Annual renewal required to keep beneficiary coverage active.',
    documents: [
      { label: 'KHS Document 1 (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1765348165.pdf' },
      { label: 'KHS Document 2 (PDF)', url: 'https://imakerala.com/uploads/schemedoc2/1765348025.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'professional-disability-support-scheme',
    title: 'Professional Disability Support Scheme (PDSS)',
    category: 'Disability Support',
    shortBrief:
      'Commenced in 2017 to provide financial support to members who become temporarily or permanently disabled and unfit to practice.',
    description:
      'PDSS provides financial assistance from a fraternity support fund when a member suffers temporary or permanent disability rendering them unfit to practice modern medicine, alongside a fixed Rs. 50,000/- death benefit and philanthropic palliative care support.',
    eligibility:
      'Any Life Member of IMA KSB up to age 65 (Group 1: 60–65 yrs with min 5 yrs life membership; Group 2: 40–59 yrs; Group 3: <40 yrs).',
    fees: [
      'Admission Fee: Group 1 Rs. 15,000/- | Group 2 Rs. 10,000/- | Group 3 Rs. 5,000/-',
      'Annual Fee: Rs. 1,000/- per year + unit disability contributions on demand',
    ],
    benefits: [
      'Substantial support fund payout on certified permanent disability',
      'Temporary disability assistance & Rs. 50,000/- death benefit',
    ],
    contact: 'Disability assessment based on report and recommendation of the Medical Board.',
    documents: [
      { label: 'PDSS Document 1 (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1736157822.pdf' },
      { label: 'PDSS Document 2 (PDF)', url: 'https://imakerala.com/uploads/schemedoc2/1670992714.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'pension-scheme',
    title: 'IMA KSB Pension Scheme',
    category: 'Financial Welfare',
    shortBrief:
      'Long-term retirement corpus & lifelong pension scheme for IMA members starting from age 60 after a 5-year lock-in period.',
    description:
      'Enables IMA Kerala members to build a retirement corpus with flexible yearly deposits (minimum Rs. 12,000/yr), offering lifelong pension after age 60 (with optional 30% lump-sum corpus payout) and full capital + accrued interest protection for nominees.',
    eligibility:
      'Members of IMA Kerala State Branch; pension availed after age 60 and 5-year lock-in.',
    fees: [
      'Admission Fee: <45 yrs Rs. 3,000/- | 45–60 yrs Rs. 5,000/- | >60 yrs Rs. 7,500/-',
      'Annual Membership Fee: Rs. 500/-; Minimum Contribution: Rs. 12,000/- per year (payable before 31st March)',
    ],
    benefits: [
      'Lifelong pension based on corpus and Nationalized Bank interest rates',
      '30% lump-sum option at retirement; full capital + interest paid to nominee on demise',
    ],
    contact:
      'Dr. Bibin P Mathew, Hon. Secretary, IMA Periyar House, East Desom, Aluva 683102 · Mob: 9447279634, 9846166565 · Email: imapensionscheme@gmail.com',
    documents: [
      { label: 'Pension Scheme Document (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1736157162.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'patient-care-scheme',
    title: 'Patient Care Scheme',
    category: 'Community & Charity',
    shortBrief:
      'Comprehensive charity initiative by IMA KSB providing information, healthcare access, and financial assistance to needy patients.',
    description:
      'Patient Care Fund Scheme is a comprehensive charity initiative from IMA Kerala State Branch providing information, access, and financial assistance to patients of modern medical care while documenting patient welfare activities across local branches.',
    eligibility: 'Needy patients recommended across IMA KSB local branches and healthcare institutions.',
    fees: ['Supported through voluntary corpus contributions from practitioners, HCOs, and corporate/public donors.'],
    benefits: [
      'Financial assistance and healthcare access for deserving patients',
      'Statewide coordination across local IMA branches',
    ],
    contact: 'Managed through IMA Kerala State Branch.',
    documents: [
      { label: 'Patient Care Scheme Document (DOCX)', url: 'https://imakerala.com/uploads/schemesdoc1/1649741909.docx' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'ima-national-family-welfare-scheme',
    title: 'IMA National Family Welfare Scheme (NFWS)',
    category: 'Social Security',
    shortBrief:
      'National IMA family welfare support scheme administered with headquarters in Thiruvananthapuram, Kerala.',
    description:
      'IMA National Family Welfare Scheme provides national-level family welfare security for enrolled IMA members across India.',
    eligibility: 'Eligible IMA members enrolling through official NFWS forms.',
    fees: ['As prescribed in official IMA NFWS prospectus.'],
    benefits: ['National-level family welfare financial security for member families.'],
    contact:
      'Dr. Mohan Roy T (Hon. Secretary, IMA NFWS), IMA House, Nedumangad, Thiruvananthapuram 695561 · Mob: 9447988992 · Email: mohanroyt@gmail.com',
    documents: [
      { label: 'IMA NFWS Document (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1653366408.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'nammude-arogyam-and-publications',
    title: 'Nammude Arogyam & Kerala Medical Journal',
    category: 'Publications & Academic',
    shortBrief:
      'Official public health magazine (Nammude Arogyam), scientific journal (KMJ), and monthly IMA News connecting doctors and the public.',
    description:
      'IMA Kerala publishes Nammude Arogyam magazine to educate the general public on health, the Kerala Medical Journal (KMJ) to disseminate scientific research from GPs to Super Specialists, and IMA News as the official monthly organ of IMA KSB.',
    eligibility: 'All IMA members can contribute articles and scientific papers; Nammude Arogyam is open for public subscription.',
    fees: ['Included for PP Scheme members (Nammude Arogyam); open subscription available.'],
    benefits: [
      'Peer-reviewed medical scientific publishing via Kerala Medical Journal',
      'Public health awareness outreach via Nammude Arogyam',
    ],
    contact: 'Submit branch reports and articles through IMA KSB Editorial Office.',
    documents: [],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'hospital-board-of-india-kerala',
    title: 'Hospital Board of India – Kerala Chapter',
    category: 'Healthcare Infrastructure',
    shortBrief:
      'Supports hospital accreditation, quality improvement, and patient safety for modern-medicine inpatient institutions.',
    description:
      'HBI Kerala Chapter assists healthcare institutions in achieving quality accreditation, playing an effective role in public health, and representing institutional interests.',
    eligibility: 'Modern medicine inpatient healthcare institutions sponsored by an IMA Life Member.',
    fees: [
      '<20 beds: Rs. 1,500/3 yrs (+ Rs. 500 entry) | 20–50 beds: Rs. 3,000/3 yrs (+ Rs. 1,000 entry)',
      '50–100 beds: Rs. 6,000/3 yrs | 100+ beds: Rs. 9,000/3 yrs | 300+ beds: Rs. 15,000/3 yrs',
    ],
    benefits: [
      'Accreditation readiness and patient safety guidance',
      'Representation for healthcare institutions across Kerala',
    ],
    contact: 'Affiliated through IMA Kerala State Chapter.',
    documents: [],
    externalLink: 'https://www.imakerala.com/scheme',
  },
  {
    id: 'ima-women-doctors-and-wings',
    title: "IMA Women Doctors' Wing, MSN & Doctors' Club",
    category: 'Wings & Committees',
    shortBrief:
      'Dedicated wings for Women Doctors (WIMA), Medical Students Network (MSN), IMA Institute of Medical Sciences, Ethics, Anti-Quackery & Doctors’ Club.',
    description:
      'IMA Kerala operates specialized wings including IMA Women Doctors’ Wing (47 branches in Kerala), Medical Students Network (MSN), IMA Institute of Medical Sciences (training doctors & hospital staff), IMA Kerala Doctors’ Club, Ethics Committee, Research Cell, Blood Bank & HIV/AIDS Cell, and Anti-Quackery Committee.',
    eligibility: 'IMA members (plus honorary membership for non-doctor spouses in WIMA; medical students in MSN).',
    fees: ['WIMA Life Membership: Rs. 150/- + Admission Rs. 30/-; Doctors’ Club temporary stay from Rs. 25/-.'],
    benefits: [
      'Specialized professional, academic, cultural, and student networking platforms',
      'Aluva IMA Periyar House residential & leisure project (52 apartments, 3 km from Kochi airport)',
    ],
    contact: 'Coordinated via IMA Kerala State Headquarters & Local Branches.',
    documents: [
      { label: 'Aluva Project Document (PDF)', url: 'https://imakerala.com/uploads/schemesdoc1/1575972245.pdf' },
    ],
    externalLink: 'https://www.imakerala.com/scheme',
  },
];

export default schemes;
