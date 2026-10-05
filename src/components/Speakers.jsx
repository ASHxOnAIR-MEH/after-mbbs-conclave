import React, { useState, useEffect, useRef } from 'react';
import './Speakers.css';
import { X, ChevronRight, Award, Briefcase, Globe, GraduationCap, User } from 'lucide-react';

/* ── Speaker data ── */
const speakers = [
  {
    id: 'e-sreekumar',
    name: 'Dr. E. Sreekumar, MVSc., PhD',
    alt: 'Dr. E. Sreekumar, MVSc., PhD – Director, Institute of Advanced Virology (IAV), Thonnakkal, Thiruvananthapuram',
    title: 'Director, Institute of Advanced Virology (IAV), Thonnakkal, Thiruvananthapuram',
    category: 'Molecular Virology',
    photo: '/images/speaker-e-sreekumar.jpg',
    badge: 'Director, IAV',
    specializations: [
      'Molecular Virology',
      'Emerging Viral Infections',
      'Antivirals',
      'Vaccines',
      'Dengue & Chikungunya',
    ],
    profile: [
      { icon: Award,       text: 'Director — Institute of Advanced Virology (IAV), Thonnakkal, Thiruvananthapuram' },
      { icon: Briefcase,   text: 'Former Faculty Scientist & Head of Molecular Virology Laboratory — Rajiv Gandhi Centre for Biotechnology (RGCB)' },
      { icon: Award,       text: 'Fulbright-Nehru (FNAPE) Fellow & Visiting Faculty — Johns Hopkins Bloomberg School of Public Health, USA' },
      { icon: Globe,       text: 'Member — State Expert Group on COVID-19, Kerala' },
      { icon: Award,       text: "Master's in Immunology (IVRI Gold Medalist) & PhD in Biotechnology (RGCB)" },
    ],
    bio: [
      'Dr. Sreekumar is currently the Director of the Institute of Advanced Virology, Thiruvananthapuram.',
      "He holds a Master's degree in Immunology from the Indian Veterinary Research Institute (IVRI) with a gold medal and a PhD in Biotechnology from Rajiv Gandhi Centre for Biotechnology (RGCB).",
      'He started his career as a Veterinary Surgeon in the Department of Animal Husbandry, Government of Kerala. Later, he joined RGCB as a faculty scientist in 2004.',
      'The molecular virology laboratory headed by him played a key role in initiating molecular diagnostic services in Kerala during the explosive viral epidemics in 2016.',
      'Research conducted by his laboratory over the last 18 years identified mutant strains of dengue and chikungunya viruses, trans-ovarian transmission of chikungunya virus in mosquitoes, multiple serotype co-infections in dengue patients, and a vaccine strain for Chikungunya virus.',
      'He established virological assays and animal models to test antiviral compounds and vaccines against chikungunya and dengue.',
      'He received the Fulbright-Nehru Professional and Academic Excellence (FNAPE) Fellowship in 2015 and worked as a visiting faculty during 2015-2016 at the Johns Hopkins Bloomberg School of Public Health, Baltimore, USA, where he elucidated virulence-associated mutations in chikungunya virus.',
      "He has mentored ten PhD students and more than fifty Master's students, completed 12 externally funded projects, and authored and published more than 50 manuscripts in journals of repute.",
      'He is a regular speaker at conferences and radio talks and appears in visual media for creating awareness about emerging viral infections.',
      'He served on various committees, including the state expert group on COVID-19.',
      'He currently focuses on developing the Institute of Advanced Virology into an international institute of repute and on research to identify broad-spectrum antivirals against emerging viruses using host-targeted approaches, a new paradigm in antiviral therapy.',
    ],
  },
  {
    id: 'joseph-benaven',
    name: 'Dr. Joseph Benaven',
    alt: 'Dr. Joseph Benaven – Chairman, IMA Innovation and Entrepreneurship Committee | Prominent Physician | Former State President, IMA Kerala',
    title: 'Chairman, IMA Innovation and Entrepreneurship Committee · Prominent Physician · Medical Administrator · Former State President, IMA Kerala',
    category: 'Healthcare Leadership',
    photo: '/images/speaker-joseph-benaven.png',
    badge: 'Chairman, IMA Innovation',
    specializations: [
      'Healthcare Leadership',
      'Medical Innovation',
      'Entrepreneurship',
      'Medical Administration',
    ],
    profile: [
      { icon: Award,    text: 'Chairman — IMA Innovation and Entrepreneurship Committee' },
      { icon: Award,    text: 'Former State President — IMA Kerala' },
      { icon: Briefcase,text: 'Prominent Physician & Medical Administrator' },
      { icon: Globe,    text: 'Healthcare Innovation, MedTech & Medical Entrepreneurship' },
    ],
    bio: "Dr. Joseph Benaven is one of Kerala's most respected physician-leaders. As Chairman of the IMA Innovation and Entrepreneurship Committee and Former State President of IMA Kerala, he has played a defining role in shaping healthcare policy and medical community leadership in the state. He champions the intersection of clinical practice, healthcare technology, and entrepreneurship — offering rare insights into how doctors can build impactful careers beyond traditional clinical settings.",
  },
  {
    id: 'binny-krishnankutty',
    name: 'Dr. Binny Krishnankutty',
    qualification: 'MBBS, MD Pharmacology',
    alt: 'Dr. Binny Krishnankutty, MBBS, MD Pharmacology – Director, Aggregate Reports Team Lead, Pfizer Healthcare India Pvt Ltd',
    title: 'Director, Aggregate Reports Team Lead · Pfizer Healthcare India Pvt Ltd',
    category: 'Pharmacovigilance',
    photo: '/images/speaker-binny-krishnankutty.jpg',
    badge: 'Director, Pfizer',
    specializations: [
      'Pharmacovigilance',
      'Clinical Development',
      'Clinical Trials',
      'Regulatory Strategy',
    ],
    cardSpecs: [
      'Pharmacovigilance',
      'Clinical Development',
      'Clinical Trials',
      'Regulatory Strategy',
    ],
    profile: [
      { icon: Award,         text: 'Director, Aggregate Reports Team Lead — Pfizer Healthcare India Pvt Ltd' },
      { icon: Briefcase,     text: "Former Clinical Operations & Clinical Quality Lead (Global Medical Affairs) — Dr. Reddy's Laboratories Ltd." },
      { icon: Briefcase,     text: 'Former Global Clinical Development of Biosimilars Lead — USV Ltd.' },
      { icon: GraduationCap, text: 'MBBS & MD Pharmacology — University of Kerala' },
      { icon: Globe,         text: '20+ Years Professional Experience in Pharmacovigilance, Clinical Trials & Regulatory Strategy' },
      { icon: Award,         text: 'Nearly 20 Research Publications in National & International Journals' },
    ],
    bio: [
      'Dr. Binny Krishnankutty is Director, Aggregate Reports Team Lead at Pfizer Healthcare India Pvt Ltd. In his current role, he provides strategic direction and oversight for processes, colleagues, and vendors responsible for preparing safety data documents supporting product development, license applications, and post-marketing maintenance.',
      'His work includes integrated analyses of safety data supporting aggregate reports and responses to regulatory queries on safety topics.',
      'Dr. Binny Krishnankutty is a senior pharmaceutical and clinical development professional with over two decades of experience spanning pharmacovigilance, clinical development, clinical operations, data management, biometrics, clinical trials, regulatory strategy, and medical writing.',
      "Previously, at Dr. Reddy's Laboratories Ltd., he managed clinical operations and clinical quality within Global Medical Affairs, led data management, biostatistics, and medical writing functions, and oversaw Phase II/III clinical trials across various therapeutic areas.",
      'At USV Ltd., he led global clinical development of biosimilars, coordinated with global CROs for clinical trials, developed regulatory strategies, and provided technical support for bioanalytical activities.',
      'He completed his MBBS and MD in Pharmacology from the University of Kerala, and has published nearly 20 research papers in national and international journals, including publications related to data management and clinical trials.',
    ],
  },
  {
    id: 'pankaj-chhatrala',
    name: 'Dr. Pankaj Chhatrala',
    alt: 'Dr. Pankaj Chhatrala — CEO, OrthoHeal | Inventor of FlexiOH | MBBS to IIT to MedTech Entrepreneur',
    title: 'CEO, OrthoHeal · Inventor of FlexiOH · MBBS to IIT to MedTech Entrepreneur',
    category: 'MedTech Entrepreneurship',
    photo: '/images/speaker-pankaj-chhatrala.jpg',
    badge: 'CEO, OrthoHeal',
    specializations: [
      'MedTech Entrepreneurship',
      'Orthopedic Innovation',
      'Regulatory Pathways',
      'Global Healthcare',
    ],
    cardSpecs: [
      'MedTech Entrepreneurship',
      'Orthopedic Innovation',
      'Regulatory Pathways',
      'Global Healthcare',
    ],
    profile: [
      { icon: Award,         text: 'CEO — OrthoHeal' },
      { icon: Award,         text: 'Inventor — FlexiOH (Washable Orthopedic Immobilizer)' },
      { icon: Globe,         text: 'Regulatory Clearances: FDA · EU MDR · AU TGA' },
      { icon: Briefcase,     text: 'Scaling from India to 50+ Countries' },
      { icon: GraduationCap, text: 'MBBS to IIT to MedTech Entrepreneur' },
    ],
    bio: [
      "Dr. Pankaj Chhatrala's journey — from MBBS to IIT to MedTech Entrepreneur — is a compelling story of how medical doctors can drive transformative innovation beyond clinical practice.",
      'As CEO of OrthoHeal, he invented FlexiOH, a washable orthopedic immobilizer that has earned regulatory clearances across FDA, EU MDR, and AU TGA frameworks, and is being scaled from India to 50+ countries.',
      'He brings rare firsthand insight into MedTech entrepreneurship, orthopedic device innovation, regulatory strategy, and global healthcare market entry — offering medical students a practical roadmap for building impactful ventures at the intersection of medicine and technology.',
    ],
  },
  {
    id: 'sreekanth-pj',
    name: 'Sreekanth P. J.',
    alt: 'Sreekanth P. J. — Managing Director, Medisol Placements Private Limited',
    title: 'Managing Director · Medisol Placements Private Limited',
    category: 'International Healthcare Recruitment',
    photo: '/images/speaker-sreekanth-pj.jpg',
    badge: 'MD, Medisol',
    specializations: [
      'International Healthcare Recruitment',
      'Healthcare Licensing',
      'GCC Careers',
      'Business Leadership',
    ],
    cardSpecs: [
      'International Healthcare Recruitment',
      'Healthcare Licensing',
      'GCC Careers',
      'Business Leadership',
    ],
    profile: [
      { icon: Award,         text: 'Managing Director — Medisol Placements Private Limited (since 2018)' },
      { icon: Award,         text: 'Managing Partner — Medisol Healthcare (since 2012)' },
      { icon: Globe,         text: 'Ministry of External Affairs (Govt. of India) Approved Overseas Consultancy' },
      { icon: Briefcase,     text: 'Healthcare Recruitment: UAE · Saudi Arabia · Qatar · Kuwait · Oman · Bahrain · GCC' },
      { icon: Briefcase,     text: 'Healthcare Licensing: DataFlow · Prometric · CORU · HCPC · NMC' },
      { icon: Award,         text: 'Thomas Edison Award for Excellence in Research (2014)' },
      { icon: GraduationCap, text: 'MBA (Finance & Marketing) · M.Sc. Chemistry · B.Sc. Chemistry — University of Kerala' },
      { icon: Briefcase,     text: 'Former Researcher — SCTIMST, Thiruvananthapuram (Biomaterials, Nanotechnology, Drug Delivery)' },
    ],
    bio: [
      'Sreekanth P. J. is a dynamic healthcare business leader with more than two decades of professional experience spanning scientific research, international healthcare recruitment, healthcare licensing, business development and strategic leadership.',
      'He has served as Managing Director of Medisol Placements Private Limited since 2018 and as Managing Partner of Medisol Healthcare since 2012. Medisol Placements is a Ministry of External Affairs (Government of India) Approved Overseas Consultancy.',
      "Under his leadership, Medisol's 18-member professional team facilitates healthcare recruitment across the UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain and other GCC countries.",
      'His healthcare licensing and credentialing expertise covers DataFlow, Prometric, CORU, HCPC, NMC, and documentation support for professional registration in multiple jurisdictions.',
      'Before building Medisol, Sreekanth was a researcher at Sree Chitra Tirunal Institute for Medical Sciences and Technology (SCTIMST), Thiruvananthapuram, working in the areas of Biomaterials, Bioceramics, Nanotechnology, Toxicology, Polymer Science, Calcium Phosphate Bone Cements, Drug Delivery Systems, Glucose Biosensors and Advanced Medical Materials.',
      'His academic foundation includes an MBA in Finance & Marketing, an M.Sc. in Chemistry, and a B.Sc. in Chemistry — all from the University of Kerala. He is a recipient of the Thomas Edison Award for Excellence in Research (2014).',
    ],
  },
  {
    id: 'nicy-binu',
    name: 'Ms. Nicy Binu',
    alt: 'Ms. Nicy Binu — Director, Santamonica Study Abroad Pvt. Ltd.',
    title: 'Director · Santamonica Study Abroad Pvt. Ltd.',
    category: 'Overseas Education',
    photo: null,
    badge: 'Director, Santamonica',
    specializations: [
      'Overseas Education',
      'International University Partnerships',
      'Global Career Pathways',
      'International Student Recruitment',
      'UK Migration',
      'USA Migration',
    ],
    cardSpecs: [
      'Overseas Education',
      'International University Partnerships',
      'UK & USA Migration',
      'Global Career Pathways',
    ],
    profile: [
      { icon: Award,    text: 'Director — Santamonica Study Abroad Pvt. Ltd.' },
      { icon: Globe,    text: '22+ Years in Overseas Education' },
      { icon: Briefcase,text: 'Expertise: Overseas Education · International University Partnerships · Global Career Pathways' },
      { icon: Globe,    text: 'International Student Recruitment · UK Migration · USA Migration' },
    ],
    bio: [
      "Ms. Nicy Binu is Director of Santamonica Study Abroad Pvt. Ltd., one of India's established overseas education consultancies, with over 22 years of experience in international education.",
      'Her expertise spans Overseas Education, International University Partnerships, Global Career Pathways, International Student Recruitment, UK Migration, and USA Migration.',
      'She brings deep practical knowledge to assist medical graduates and healthcare professionals in understanding international study and career pathways across the globe.',
    ],
  },
  {
    id: 'alan-siby-irs',
    name: 'Dr. Alan Siby IRS',
    alt: 'Dr. Alan Siby IRS — Customs | MBBS, Chandigarh Government Medical College | All India Rank 289, Civil Services Examination 2025',
    title: 'Customs (IRS) · MBBS, Chandigarh Government Medical College · All India Rank 289, Civil Services Examination 2025',
    category: 'Civil Services',
    photo: null,
    badge: 'IRS | AIR 289, CSE 2025',
    specializations: [
      'Civil Services (UPSC)',
      'Indian Revenue Service',
      'MBBS to Civil Services',
      'Medical Science Optional',
    ],
    cardSpecs: [
      'Civil Services (UPSC)',
      'Indian Revenue Service (IRS)',
      'MBBS to Civil Services',
      'Medical Science Optional',
    ],
    profile: [
      { icon: Award,         text: 'Indian Revenue Service (IRS) — Customs' },
      { icon: Award,         text: 'All India Rank 289 — Civil Services Examination 2025' },
      { icon: GraduationCap, text: 'MBBS — Chandigarh Government Medical College' },
    ],
    bio: [
      'Dr. Alan Siby IRS secured All India Rank 289 in the Civil Services Examination 2025, joining the Indian Revenue Service (Customs).',
      "He completed his MBBS from Chandigarh Government Medical College, and subsequently cracked one of India's most competitive examinations — the UPSC Civil Services Examination.",
      "His journey from MBBS to IRS is a real-world testament to the immense advantage that medical graduates hold in the Civil Services Examination, both through the Medical Science optional and through the analytical and problem-solving skills developed in medical education.",
      'At the After MBBS Conclave, Dr. Alan Siby will share his firsthand preparation strategy, the unique advantages of a medical background in UPSC preparation, and a practical roadmap for doctors aspiring to join the civil services.',
    ],
  },
  {
    id: 'anuroop-sunny',
    name: 'Dr. Anuroop Sunny',
    alt: 'Dr. Anuroop Sunny — Director, Lead IAS Academy | Mentored 200+ UPSC Toppers',
    title: 'Director · Lead IAS Academy · Mentored 200+ UPSC Toppers in the last five years',
    category: 'UPSC Mentorship',
    photo: null,
    badge: 'Director, Lead IAS',
    specializations: [
      'UPSC Civil Services Coaching',
      'IAS/IPS Mentorship',
      'Medical Science Optional',
      'MBBS to UPSC Strategy',
    ],
    cardSpecs: [
      'UPSC Civil Services Coaching',
      'IAS/IPS Mentorship',
      'Medical Science Optional',
      'MBBS to UPSC Strategy',
    ],
    profile: [
      { icon: Award,    text: 'Director — Lead IAS Academy' },
      { icon: Briefcase,text: 'Mentored 200+ UPSC Toppers in the last five years' },
      { icon: Globe,    text: 'Expert in UPSC Civil Services Examination preparation for medical graduates' },
    ],
    bio: [
      "Dr. Anuroop Sunny is the Director of Lead IAS Academy, one of India's leading institutions for UPSC Civil Services preparation.",
      'Over the last five years, he has personally mentored more than 200 UPSC toppers, helping doctors and other graduates successfully navigate the Civil Services Examination.',
      'He brings practical, strategic insights on how medical graduates can leverage their MBBS background as a distinct advantage in the UPSC examination — covering optional subject selection, preparation timelines, and the pathway from medical education to public administration.',
    ],
  },
  {
    id: 'akhil-v-mohanan',
    name: 'Dr. Akhil V Mohanan',
    alt: 'Dr. Akhil V Mohanan — Head Mentor, Lead IAS | MBBS, Government Medical College Thiruvananthapuram',
    title: 'Head Mentor · Lead IAS · MBBS, Government Medical College, Thiruvananthapuram',
    category: 'UPSC Mentorship',
    photo: null,
    badge: 'Head Mentor, Lead IAS',
    specializations: [
      'UPSC Civil Services',
      'IAS Preparation Strategy',
      'Medical Science Optional',
      'MBBS to Civil Services',
    ],
    cardSpecs: [
      'UPSC Civil Services',
      'IAS Preparation Strategy',
      'Medical Science Optional',
      'MBBS to Civil Services',
    ],
    profile: [
      { icon: Award,         text: 'Head Mentor — Lead IAS' },
      { icon: GraduationCap, text: 'MBBS — Government Medical College, Thiruvananthapuram' },
      { icon: Globe,         text: 'Expert UPSC mentor for medical graduates aspiring to civil services' },
    ],
    bio: [
      'Dr. Akhil V Mohanan is the Head Mentor at Lead IAS, working closely with Dr. Anuroop Sunny to guide medical graduates through the UPSC Civil Services Examination.',
      "He holds an MBBS from Government Medical College, Thiruvananthapuram — one of Kerala's premier medical institutions — and brings firsthand experience of the MBBS-to-civil-services transition.",
      'His mentorship focuses on building a structured, realistic preparation strategy for medical graduates, covering the Medical Science optional paper, general studies, interview preparation, and time management while balancing internship and clinical commitments.',
    ],
  },
  {
    id: 'urvi-parikh',
    name: 'Urvi Parikh',
    alt: 'Urvi Parikh — Co-Founder & Director, AU Education & Migration Consultants, Australia | Founder & Director, AYS Career Pathways, Australia',
    title: 'Co-Founder & Director · AU Education & Migration Consultants, Australia · Founder & Director · AYS Career Pathways, Australia',
    category: 'Australian Medical Pathways',
    photo: null,
    badge: 'Australia Expert',
    specializations: [
      'Australian Medical Pathways',
      'AHPRA / AMC',
      'Migration Strategy',
      'International Education',
      'Australian PR Pathways',
    ],
    cardSpecs: [
      'Australian Medical Pathways',
      'AHPRA / AMC',
      'Migration Strategy',
      'International Education',
    ],
    profile: [
      { icon: Award,    text: 'Co-Founder & Director — AU Education & Migration Consultants, Australia' },
      { icon: Award,    text: 'Founder & Director — AYS Career Pathways, Australia' },
      { icon: Globe,    text: '21+ Years in International Education' },
      { icon: Briefcase,text: 'AHPRA / AMC Pathway Consultation & Australian PR/Skilled Migration Strategies' },
    ],
    bio: [
      'Urvi Parikh is Co-Founder & Director of AU Education & Migration Consultants (Australia) and Founder & Director of AYS Career Pathways (Australia), with over 21 years of experience in international education and migration.',
      'She specialises in guiding international medical graduates through the complexities of Australian medical registration (AHPRA/AMC pathways), skilled migration, and building sustainable careers in Australia.',
      'Her deep expertise covers AHPRA/AMC pathway consultation, PR and skilled migration strategies, international student recruitment, and supporting healthcare professionals in making a successful transition to working and settling in Australia.',
    ],
  },
  {
    id: 'gangaraj-cs',
    name: 'Dr. Gangaraj C S',
    alt: 'Dr. Gangaraj C S — Event Moderator, After MBBS Conclave 2026',
    title: 'Event Moderator · After MBBS Conclave 2026',
    category: 'Event Moderator',
    photo: '/images/team-gangaraj.jpg',
    badge: 'Event Moderator',
    specializations: [
      'Event Moderation',
      'Medical Career Guidance',
    ],
    cardSpecs: [
      'Event Moderation',
      'Medical Career Guidance',
    ],
    profile: [
      { icon: User,     text: 'Event Moderator — After MBBS Conclave 2026' },
    ],
    bio: [
      'Dr. Gangaraj C S serves as the Event Moderator for the After MBBS Conclave 2026, guiding delegates through three days of sessions, panel discussions, and interactive segments.',
    ],
  },
];

/* ── Modal component ── */
function SpeakerModal({ speaker, onClose }) {
  const overlayRef = useRef(null);

  /* Close on Escape */
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  /* Close on overlay click */
  const handleOverlayClick = e => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    <div className="spk-modal-overlay" ref={overlayRef} onClick={handleOverlayClick} role="dialog" aria-modal="true">
      <div className="spk-modal">
        <button className="spk-modal-close" onClick={onClose} aria-label="Close">
          <X size={20} strokeWidth={2.5} />
        </button>

        <div className="spk-modal-inner">
          {/* Photo + identity */}
          <div className="spk-modal-header">
            <div className="spk-modal-photo-wrap">
              {speaker.photo ? (
                <img src={speaker.photo} alt={speaker.alt || speaker.name} className="spk-modal-photo" />
              ) : (
                <div className="spk-photo-placeholder spk-modal-photo-placeholder" aria-label={`${speaker.name} — photo coming soon`}>
                  <div className="spk-placeholder-avatar">
                    <User size={52} strokeWidth={1.5} className="spk-placeholder-icon" />
                  </div>
                  <span className="spk-placeholder-text">PHOTO COMING SOON</span>
                </div>
              )}
            </div>
            <div className="spk-modal-identity">
              <span className="spk-modal-category">{speaker.category}</span>
              <h2 className="spk-modal-name">{speaker.name}</h2>
              {speaker.qualification && (
                <div className="spk-modal-qualification">{speaker.qualification}</div>
              )}
              <p className="spk-modal-title">{speaker.title}</p>
              {/* Specializations */}
              <div className="spk-modal-specs">
                {speaker.specializations.map(s => (
                  <span key={s} className="spk-spec-pill">{s}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="spk-modal-bio">
            {Array.isArray(speaker.bio) ? (
              speaker.bio.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))
            ) : (
              <p>{speaker.bio}</p>
            )}
          </div>

          {/* Key positions */}
          <div className="spk-modal-positions">
            <div className="spk-positions-label">Key Positions &amp; Experience</div>
            <ul className="spk-positions-list">
              {speaker.profile.map((p, i) => (
                <li key={i} className="spk-position-item">
                  <p.icon size={15} strokeWidth={2} className="spk-pos-icon" />
                  <span>{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Speaker card ── */
function SpeakerCard({ speaker, onView }) {
  return (
    <div className="spk-card">
      <div className="spk-photo-wrap">
        {speaker.photo ? (
          <img src={speaker.photo} alt={speaker.alt || speaker.name} className="spk-photo" />
        ) : (
          <div className="spk-photo-placeholder" aria-label={`${speaker.name} — photo coming soon`}>
            <div className="spk-placeholder-avatar">
              <User size={44} strokeWidth={1.5} className="spk-placeholder-icon" />
            </div>
            <span className="spk-placeholder-text">PHOTO COMING SOON</span>
          </div>
        )}
        {speaker.badge && <span className="spk-photo-badge">{speaker.badge}</span>}
      </div>
      <div className="spk-info">
        <span className="spk-category">{speaker.category}</span>
        <h3 className="spk-name">{speaker.name}</h3>
        {speaker.qualification && (
          <div className="spk-qualification">{speaker.qualification}</div>
        )}
        <p className="spk-title">{speaker.title}</p>
        <div className="spk-specs">
          {(speaker.cardSpecs || speaker.specializations.slice(0, 2)).map(s => (
            <span key={s} className="spk-spec-tag">{s}</span>
          ))}
        </div>
        <button className="spk-view-btn" onClick={() => onView(speaker)}>
          View Profile <ChevronRight size={14} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

/* ── Main section ── */
export default function Speakers() {
  const [activeModal, setActiveModal] = useState(null);

  return (
    <section id="speakers" className="section speakers-section">
      <div className="container">
        {/* Header */}
        <p className="eyebrow">Expert Faculty</p>
        <h2 className="display-xl">
          20+ Expert Speakers<br />
          <span className="text-emerald">Across Diverse Medical Career Pathways</span>
        </h2>
        <p className="sub">
          Learn from experienced physicians, healthcare leaders, public health experts,
          innovators and professionals across diverse medical career pathways.
        </p>

        {/* Confirmed speakers grid */}
        <div className="spk-grid">
          {speakers.map(s => (
            <SpeakerCard key={s.id} speaker={s} onView={setActiveModal} />
          ))}
        </div>

        {/* More speakers note */}
        <p className="speakers-note">
          More speaker announcements coming soon — stay tuned!
        </p>
      </div>

      {/* Modal */}
      {activeModal && (
        <SpeakerModal speaker={activeModal} onClose={() => setActiveModal(null)} />
      )}
    </section>
  );
}
