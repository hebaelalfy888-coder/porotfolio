/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION — HEBA ELALFY
 * ============================================================================
 * This is the single place to customize every section of your portfolio.
 *
 * HOW TO EDIT THIS FILE:
 * - Change text inside single quotes ('...'). Keep the quotes intact!
 * - For lists like `items: [...]`, `technologies: [...]`, or `skillsCovered: [...]`,
 *   put each entry inside quotes separated by commas, e.g. ['Python', 'C++'].
 *
 * HOW TO REPLACE IMAGES:
 * 1. Put your image file inside the `public/images/` folder:
 *    - Profile photo:       `public/images/profile.jpg`
 *    - Project screenshot:  `public/images/project-1.jpg`
 *    - Certificate image:   `public/images/cisco-certificate.jpg`
 * 2. Set the matching `profilePhotoUrl` or `imageUrl` field below to:
 *    `'/images/your-file-name.jpg'` (or paste any `https://...` image URL).
 * 3. Leave `''` if you have not uploaded an image yet.
 * ============================================================================
 */

export interface SkillChamberGroup {
  id: string;
  roman: string;
  title: string;
  subtitle: string;
  artifactShape: 'octahedron' | 'torus' | 'icosahedron' | 'prism';
  items: string[];
}

export interface ProjectPortalItem {
  id: string;
  roman: string;
  title: string;
  category: string;
  statusNote: string;
  summary: string;
  details: string;
  technologies: string[];
  /** Path in public/images/ (e.g. '/images/project-1.jpg') or image URL */
  imageUrl: string;
  /** GitHub repository URL */
  repositoryUrl: string;
  /** Live demo URL */
  liveUrl: string;
  accentHue: number;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  courseDetails: string;
  skillsCovered: string[];
  credentialUrl: string;
  /** Path in public/images/ (e.g. '/images/cisco-certificate.jpg') or image URL */
  imageUrl: string;
}

export interface ContactLinkItem {
  id: string;
  label: string;
  value: string;
  href: string;
}

export interface PortfolioProfile {
  /** 1. PERSONAL PROFILE */
  name: string;
  role: string;
  tagline: string;
  email: string;
  /** Path in public/images/ (e.g. '/images/profile.jpg') or image URL */
  profilePhotoUrl: string;
  location: string;

  /** 2. EDUCATION */
  university: string;
  department: string;
  academicFocus: string;

  /** 3. ABOUT ME */
  bioHeading: string;
  bioParagraphs: string[];

  /** 4. SKILLS (ONLY ADD SKILLS YOU HAVE ENTERED YOURSELF) */
  skillGroups: SkillChamberGroup[];

  /** 5. PROJECTS (ADD UNLIMITED PROJECTS, EDIT, OR REMOVE ANY TIME) */
  projects: ProjectPortalItem[];

  /** 6. CERTIFICATES & COURSES */
  certificates: CertificateItem[];

  /** 7. CONTACT & SOCIAL MEDIA LINKS */
  contactLinks: ContactLinkItem[];
}

export const PORTFOLIO_CONFIG: PortfolioProfile = {
  /* ------------------------------------------------------------------------
     1. PERSONAL PROFILE
     ------------------------------------------------------------------------ */
  name: 'Heba Elalfy',
  role: 'Computer Science Student',
  tagline: 'Exploring the space between logic and imagination.',
  email: 'hebaelalfy888@gmail.com',
  profilePhotoUrl: '', // Example: '/images/profile.jpg'
  location: 'Innovation University · Computer Science Student',

  /* ------------------------------------------------------------------------
     2. EDUCATION
     ------------------------------------------------------------------------ */
  university: 'Innovation University',
  department: 'Not Decided Yet',
  academicFocus: 'Computer Science · Problem Solving · Digital Systems',

  /* ------------------------------------------------------------------------
     3. ABOUT ME
     ------------------------------------------------------------------------ */
  bioHeading: 'Curiosity, Logic & Continuous Growth',
  bioParagraphs: [
    'I’m Heba Elalfy, a Computer Science student at Innovation University, driven by curiosity, ambition, and a passion for technology.',
    'I see Computer Science as more than just programming — it’s a way of thinking, solving problems, and turning ideas into meaningful digital experiences. I’m passionate about exploring new technologies, strengthening my technical foundation, and continuously challenging myself to grow.',
    'I believe that real progress comes from curiosity, consistency, and the courage to think differently. As I continue my journey, I’m focused on building my skills, creating meaningful projects, and developing into a professional who brings both creativity and logic to every challenge.',
    'I’m not just learning how technology works; I’m preparing to be part of what comes next.',
  ],

  /* ------------------------------------------------------------------------
     4. SKILLS (ADD YOUR OWN LANGUAGES, TOOLS & TECHNICAL SKILLS)
     ------------------------------------------------------------------------ */
  skillGroups: [
    {
      id: 'programming-languages',
      roman: '01',
      title: 'Programming Languages',
      subtitle: 'Languages you have studied or practiced',
      artifactShape: 'octahedron',
      items: [],
    },
    {
      id: 'tools-technologies',
      roman: '02',
      title: 'Tools & Technologies',
      subtitle: 'Software, editors, and development tools you use',
      artifactShape: 'icosahedron',
      items: [],
    },
    {
      id: 'technical-skills',
      roman: '03',
      title: 'Technical Skills',
      subtitle: 'Core computer science and problem-solving skills',
      artifactShape: 'torus',
      items: [],
    },
    {
      id: 'currently-exploring',
      roman: '04',
      title: 'Currently Learning',
      subtitle: 'Topics and areas you are actively exploring',
      artifactShape: 'prism',
      items: [],
    },
  ],

  /* ------------------------------------------------------------------------
     5. PROJECTS (EMPTY EDITABLE PLACEHOLDERS — ADD UNLIMITED PROJECTS)
     ------------------------------------------------------------------------ */
  projects: [
    {
      id: 'project-slot-1',
      roman: 'Project 01',
      title: 'Project Slot 01 (Empty)',
      category: 'Editable Placeholder',
      statusNote: 'Ready for your first project',
      summary:
        'Empty placeholder reserved for your real project. Click Edit to add your project title, description, screenshot, technologies used, GitHub link, and live demo.',
      details:
        'Once you complete a coursework build or personal project, replace this slot with what you built, how it works, and links to try or inspect it.',
      technologies: [],
      imageUrl: '', // Example: '/images/project-1.jpg'
      repositoryUrl: '',
      liveUrl: '',
      accentHue: 272,
    },
    {
      id: 'project-slot-2',
      roman: 'Project 02',
      title: 'Project Slot 02 (Empty)',
      category: 'Editable Placeholder',
      statusNote: 'Ready for your project',
      summary:
        'Empty placeholder waiting for your real work. Customize all details, upload a screenshot, or remove unused slots anytime.',
      details:
        'Add your project goals, technologies learned, GitHub repository URL, and live demo link when ready.',
      technologies: [],
      imageUrl: '', // Example: '/images/project-2.jpg'
      repositoryUrl: '',
      liveUrl: '',
      accentHue: 262,
    },
    {
      id: 'project-slot-3',
      roman: 'Project 03',
      title: 'Project Slot 03 (Empty)',
      category: 'Editable Placeholder',
      statusNote: 'Ready for your project',
      summary:
        'Empty placeholder for a future software build, university assignment, or creative experiment.',
      details:
        'Replace this text with your real project overview, architecture highlights, and links.',
      technologies: [],
      imageUrl: '', // Example: '/images/project-3.jpg'
      repositoryUrl: '',
      liveUrl: '',
      accentHue: 280,
    },
    {
      id: 'project-slot-4',
      roman: 'Project 04',
      title: 'Project Slot 04 (Empty)',
      category: 'Editable Placeholder',
      statusNote: 'Ready for your project',
      summary:
        'Empty placeholder ready for your next build. You can also add unlimited additional projects from the Customize Content editor.',
      details:
        'Click Edit to customize this slot or open Customize Content -> Projects to add more.',
      technologies: [],
      imageUrl: '', // Example: '/images/project-4.jpg'
      repositoryUrl: '',
      liveUrl: '',
      accentHue: 255,
    },
  ],

  /* ------------------------------------------------------------------------
     6. CERTIFICATES & COURSES (CISCO SLOT PREPARED — LEFT EMPTY FOR UPLOAD)
     ------------------------------------------------------------------------ */
  certificates: [
    {
      id: 'cert-cisco',
      title: 'Cisco Certificate (Upload Pending)',
      issuer: 'Cisco',
      date: 'Pending Upload',
      courseDetails:
        'Prepared placeholder for your Cisco certificate. Click Edit to upload your certificate image and enter the official course name, completion date, and description.',
      skillsCovered: [],
      credentialUrl: '',
      imageUrl: '', // Example: '/images/cisco-certificate.jpg'
    },
    {
      id: 'cert-slot-2',
      title: 'Additional Certificate Slot (Empty)',
      issuer: 'Issuing Organization (Customize)',
      date: 'Pending Upload',
      courseDetails:
        'Empty slot for your next course or certificate. You can edit this slot, upload a certificate image, add more certificates, or remove unused slots anytime.',
      skillsCovered: [],
      credentialUrl: '',
      imageUrl: '', // Example: '/images/certificate-2.jpg'
    },
  ],

  /* ------------------------------------------------------------------------
     7. CONTACT & SOCIAL MEDIA LINKS
     ------------------------------------------------------------------------ */
  contactLinks: [
    {
      id: 'email',
      label: 'Email',
      value: 'hebaelalfy888@gmail.com',
      href: 'mailto:hebaelalfy888@gmail.com',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Add LinkedIn Profile',
      href: '', // Example: 'https://www.linkedin.com/in/your-username'
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'Add GitHub Profile',
      href: '', // Example: 'https://github.com/your-username'
    },
  ],
};
