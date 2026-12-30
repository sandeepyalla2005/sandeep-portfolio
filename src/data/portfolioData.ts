/**
 * Centralized portfolio data for Sai Sandeep Yalla.
 *
 * Strictly synced word-for-word with the uploaded resume PDF:
 *  - Name: Sai Sandeep Yalla
 *  - Contact: +91 9390424821 | sandeep.yalla506@gmail.com | LinkedIn | GitHub | LeetCode
 *  - Projects: Skill Sense AI, AI-Based Visa Approval Prediction System, MetroFlowNet
 *  - Technical Skills: exact 6 resume categories
 *  - Education: Parul University (CGPA 7.13), Narayana Junior College (79.2%), Narayana School (80%)
 *  - Certifications: Deloitte (Forage) April 2026 + 3 Infosys Springboard certifications
 *
 * Leave optional URLs empty rather than inventing fake links.
 */

export interface SocialLink {
  id: 'linkedin' | 'github' | 'leetcode' | 'email' | 'phone';
  label: string;
  url: string;
  handle: string;
  placeholderHint: string;
}

export interface ProjectScreenshot {
  src: string;
  label: string;
  caption: string;
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface ProjectItem {
  id: 'skill-sense-ai' | 'visa-ai' | 'metroflownet';
  index: string;
  shortTitle: string;
  workspaceLabel: string;
  category: string;
  title: string;
  shortIntro: string;
  problem: string;
  objective: string;
  architectureSummary: string;
  contribution: string;
  metrics: ProjectMetric[];
  features: string[];
  technologies: string[];
  accent: 'electric' | 'lavender';
  thumbnailType: 'skill-sense' | 'visa' | 'metroflow';
  screenshots: ProjectScreenshot[];
  githubUrl: string; // Add verified GitHub repository URL here
  liveUrl: string; // Add verified live deployment URL here
  note?: string;
}

export type ArchStageId =
  | 'input'
  | 'frontend'
  | 'backend'
  | 'ai'
  | 'database'
  | 'output';

export interface ArchLayerNode {
  stageId: ArchStageId;
  stageLabel: string;
  componentName: string;
  purpose: string;
  technology: string;
  detail: string;
}

export interface ProjectArchitecture {
  projectId: ProjectItem['id'];
  projectName: string;
  summary: string;
  layers: ArchLayerNode[];
}

export type SkillCategoryId =
  | 'programming-web'
  | 'ai-ml'
  | 'data-science'
  | 'core-cs'
  | 'cloud-devops';

export interface SkillCategory {
  id: SkillCategoryId;
  label: string;
  accent: 'electric' | 'lavender' | 'ink';
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategoryId;
  description: string;
  projectIds: ProjectItem['id'][];
}

export interface JourneyNode {
  id: string;
  step: string;
  type: 'education' | 'learning' | 'project' | 'certification' | 'opportunity';
  period: string;
  title: string;
  organization: string;
  description: string;
  tags: string[];
  isEditablePlaceholder?: boolean;
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  scoreLabel?: string;
  scoreValue?: string;
  logo?: string;
  isPrimary?: boolean;
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialUrl?: string;
  image?: string;
}

export const SITE_META = {
  monogram: 'SY',
  brandName: 'Sai Sandeep Yalla',
  studioName: 'The Editorial Engineer',
  roleLine: 'AI/ML Engineer | Software Developer',
  heroGreeting: "HEY, I'M SAI SANDEEP YALLA",
  heroSubline: 'Final-year B.Tech AI & ML Student · Building Intelligent Data Solutions.',
  heroIntro:
    'Final-year B.Tech student specializing in Artificial Intelligence and Machine Learning with experience in designing and deploying AI-powered applications, predictive models, and intelligent data solutions.',
  profileImage: '/assets/sandeep-portrait.jpg',
  githubUsername: 'sandeepyalla2005', // Connected GitHub profile
  resumeUrl: '/assets/Sandeep_Yalla_Resume.pdf',
  resumeFileName: 'Sandeep_Yalla_Resume.pdf',
  location: 'Vadodara, Gujarat, India',
  email: 'sandeep.yalla506@gmail.com',
  phone: '+91 9390424821',
  copyright: '© 2026 Sai Sandeep Yalla.',
};

export const CONTACT_CONFIG = {
  /**
   * Optional: Set a live Formspree / Web3Forms / custom backend POST endpoint
   * (e.g. 'https://formspree.io/f/your-id') to enable direct API submission.
   * When empty, submitting opens a pre-filled mailto compose window.
   */
  formEndpoint: '',
  directEmail: 'sandeep.yalla506@gmail.com',
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/yalla-sai-sandeep-a166a3425',
    handle: 'linkedin.com/in/yalla-sai-sandeep-a166a3425',
    placeholderHint: '',
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/sandeepyalla2005',
    handle: 'github.com/sandeepyalla2005',
    placeholderHint: '',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    url: 'https://leetcode.com/u/rE3jxSrscJ/',
    handle: 'leetcode.com/u/rE3jxSrscJ',
    placeholderHint: '',
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:sandeep.yalla506@gmail.com',
    handle: 'sandeep.yalla506@gmail.com',
    placeholderHint: '',
  },
  {
    id: 'phone',
    label: 'Phone',
    url: 'tel:+919390424821',
    handle: '+91 9390424821',
    placeholderHint: '',
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
] as const;

export const INTRO_STATEMENT = {
  eyebrow: 'Summary',
  lead: 'Designing and deploying AI-powered applications, predictive models, and intelligent data solutions.',
  body:
    'Skilled in Python, Machine Learning, Deep Learning, NLP, SQL, data engineering, and software development. Hands-on experience in data preprocessing, feature engineering, model training, and end-to-end ML project development using real-world datasets.',
  pillars: [
    {
      index: '01',
      label: 'Data & Feature Pipelines',
      detail: 'Data preprocessing, structured validation, feature engineering, and automated OD matrices.',
    },
    {
      index: '02',
      label: 'Applied AI & Modeling',
      detail: 'Machine Learning, Deep Learning, NLP, RAG, and LLMs trained on real-world datasets.',
    },
    {
      index: '03',
      label: 'End-to-End Engineering',
      detail: 'RESTful APIs, React/Angular UIs, SQL databases, Docker, AWS (EC2, S3), and CI/CD.',
    },
  ],
};

export const THINGS_I_LOVE = [
  {
    id: 'designing',
    index: '01',
    title: 'Data Pipelines & Features',
    subtitle: 'Clean data first',
    description:
      'Transforming raw, real-world datasets with structured preprocessing, feature engineering, and validation pipelines.',
    accent: 'electric' as const,
  },
  {
    id: 'developing',
    index: '02',
    title: 'End-to-End Applications',
    subtitle: 'Models to products',
    description:
      'Integrating ML models with React frontends, RESTful APIs, and workflow automation for scalable real-world use.',
    accent: 'lavender' as const,
  },
  {
    id: 'exploring-ai',
    index: '03',
    title: 'Predictive AI & Deep Learning',
    subtitle: 'Models with impact',
    description:
      'Building intelligent systems across Machine Learning, Deep Learning, NLP, RAG, and LLMs to optimize decision-making.',
    accent: 'electric' as const,
  },
];

export const TOOLS = [
  { id: 'git', name: 'Git', role: 'Version Control', accent: 'electric' as const },
  { id: 'github', name: 'GitHub', role: 'Code & CI/CD', accent: 'ink' as const },
  { id: 'notebook', name: 'Notebook', role: 'ML Experiments', accent: 'lavender' as const },
  { id: 'vscode', name: 'VS Code', role: 'Primary IDE', accent: 'electric' as const },
  { id: 'postman', name: 'Postman', role: 'API Testing', accent: 'lavender' as const },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'skill-sense-ai',
    index: '01',
    shortTitle: 'Skill Sense AI',
    workspaceLabel: '01. SKILL SENSE AI',
    category: 'AI-Powered Skill Analysis',
    title: 'Skill Sense AI – AI-Powered Skill Analysis Platform',
    shortIntro:
      'Developed an AI-powered skill analysis platform using Python and Machine Learning, improving recommendations by 25% across 100+ processed test cases.',
    problem:
      'Raw user skill inputs are difficult to evaluate consistently and convert into relevant, personalized recommendations without structured pipelines.',
    objective:
      'Build an end-to-end ML skill analysis platform combining structured preprocessing, feature engineering, and an interactive React frontend.',
    architectureSummary:
      'User skill inputs → React frontend UI → Structured data pipeline (100+ test cases) → Feature engineering & Python ML model (+15% performance) → Recommendation output (+25% quality).',
    contribution:
      'Developed the Python ML pipeline, built structured data processing handling 100+ test cases, engineered features improving model performance by 15%, and integrated a React-based frontend interface.',
    metrics: [
      { value: '+25%', label: 'Recommendations' },
      { value: '100+', label: 'Test Cases' },
      { value: '+15%', label: 'Model Lift' },
    ],
    features: [
      'Improved recommendations by 25% using Python & ML',
      'Structured data pipelines handling 100+ test cases',
      'Feature engineering boosting model performance by 15%',
      'Integrated React-based frontend interface',
    ],
    technologies: ['Python', 'Machine Learning', 'Scikit-learn', 'Pandas', 'Feature Engineering', 'React'],
    accent: 'electric',
    thumbnailType: 'skill-sense',
    screenshots: [],
    githubUrl: 'https://github.com/sandeepyalla2005/skillsense',
    liveUrl: '',
    note: 'Add verified live demo link and screenshots inside src/data/portfolioData.ts.',
  },
  {
    id: 'visa-ai',
    index: '02',
    shortTitle: 'Visa Approval Prediction',
    workspaceLabel: '02. VISA PREDICTION SYSTEM',
    category: 'Applied ML & Workflow Automation',
    title: 'AI-Based Visa Approval Prediction System',
    shortIntro:
      'Designed and optimized a Machine Learning-based Visa Approval Prediction and Management System handling 10,000+ applications—improving data accuracy by 30% and reducing processing time by 50–60%.',
    problem:
      'High-volume visa processing suffers from slow manual document verification, validation inconsistencies, and limited real-time application visibility.',
    objective:
      'Focus on end-to-end application development and workflow automation to validate, track, and evaluate visa applications accurately at scale.',
    architectureSummary:
      'Application submissions (10,000+) → Management & tracking UI → Automated document verification & validation → ML prediction pipeline → Relational SQL store → Real-time status & outcome.',
    contribution:
      'Worked on end-to-end application development and workflow automation, implementing automated document verification, real-time status tracking, and streamlined data validation.',
    metrics: [
      { value: '10,000+', label: 'Applications' },
      { value: '+30%', label: 'Data Accuracy' },
      { value: '50–60%', label: 'Time Reduced' },
    ],
    features: [
      'Handles 10,000+ visa applications efficiently',
      'Improved data accuracy by 30% via validation',
      'Reduced overall processing time by 50–60%',
      'Automated document verification & real-time tracking',
    ],
    technologies: ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'SQL', 'Workflow Automation'],
    accent: 'lavender',
    thumbnailType: 'visa',
    screenshots: [],
    githubUrl: 'https://github.com/sandeepyalla2005/AI-Enabled-Visa-Status-Prediction-and-Processing-Time-Estimator',
    liveUrl: 'https://ai-enabled-visa-status-prediction-and-tw03.onrender.com',
    note: 'Live deployment hosted on Render (cold-start may take a few seconds).',
  },
  {
    id: 'metroflownet',
    index: '03',
    shortTitle: 'MetroFlowNet',
    workspaceLabel: '03. METROFLOWNET',
    category: 'Deep Learning & Transit AI',
    title: 'MetroFlowNet - Adaptive Multi-Feature Fusion for OD Passenger Flow Prediction',
    shortIntro:
      'AI-powered Origin–Destination (OD) passenger flow prediction system for metro transportation networks using historical smart-card transaction data and an Adaptive Feature Fusion Network.',
    problem:
      'Predicting metro Origin–Destination passenger flow accurately requires modeling shifting temporal, spatial, and contextual patterns across large-scale smart-card datasets.',
    objective:
      'Build an automated OD Matrix Generation pipeline paired with an Adaptive Feature Fusion Network to integrate multi-domain features dynamically.',
    architectureSummary:
      'Historical smart-card transactions → Automated OD Matrix Generation pipeline → Temporal, spatial & contextual extractors → Adaptive Feature Fusion Network → OD passenger flow forecast.',
    contribution:
      'Developed the OD passenger flow prediction system, designed the Adaptive Feature Fusion Network integrating temporal, spatial, and contextual features, and built the automated OD Matrix Generation pipeline.',
    metrics: [
      { value: 'OD Matrix', label: 'Auto Pipeline' },
      { value: '3-Signal', label: 'Feature Fusion' },
      { value: 'Smart-Card', label: 'Transit Data' },
    ],
    features: [
      'OD passenger flow prediction for metro networks',
      'Adaptive Feature Fusion (temporal, spatial, contextual)',
      'Automated OD Matrix Generation pipeline',
      'Processes large-scale smart-card datasets efficiently',
    ],
    technologies: ['Python', 'Deep Learning', 'Pandas', 'NumPy', 'Data Preprocessing', 'Feature Engineering'],
    accent: 'electric',
    thumbnailType: 'metroflow',
    screenshots: [],
    githubUrl: 'https://github.com/sandeepyalla2005/MetroFlow-Predictor_OD',
    liveUrl: '',
    note: 'Add verified live demo link and screenshots inside src/data/portfolioData.ts.',
  },
];

export const ARCHITECTURE_PROJECTS: ProjectArchitecture[] = [
  {
    projectId: 'skill-sense-ai',
    projectName: 'Skill Sense AI',
    summary: 'Structured data pipeline and ML feature engineering powering interactive React recommendations.',
    layers: [
      {
        stageId: 'input',
        stageLabel: 'USER INPUT',
        componentName: 'Skill Profile Inputs',
        purpose: 'Collects structured user skill profiles across 100+ test scenarios.',
        technology: 'Validated JSON / Form Inputs',
        detail: 'Handles diverse skill inputs uniformly before preprocessing.',
      },
      {
        stageId: 'frontend',
        stageLabel: 'FRONTEND INTERFACE',
        componentName: 'React Skill Analysis UI',
        purpose: 'Displays interactive input flows and tailored skill recommendations.',
        technology: 'React',
        detail: 'Built to enhance user experience and smooth interaction.',
      },
      {
        stageId: 'backend',
        stageLabel: 'API / BACKEND',
        componentName: 'Structured Data Pipeline',
        purpose: 'Cleans, validates, and routes user inputs reliably into the model layer.',
        technology: 'Python · RESTful APIs',
        detail: 'Processes user inputs cleanly across 100+ test cases.',
      },
      {
        stageId: 'ai',
        stageLabel: 'AI / ML PROCESSING',
        componentName: 'Feature Eng. & ML Engine',
        purpose: 'Applies engineered features (+15% model performance) to rank recommendations.',
        technology: 'Python · Scikit-learn · Pandas',
        detail: 'Delivers a 25% improvement in recommendation quality.',
      },
      {
        stageId: 'database',
        stageLabel: 'DATABASE',
        componentName: 'Skill & Test Case Store',
        purpose: 'Maintains structured datasets and evaluation benchmarks for repeatability.',
        technology: 'Structured Datasets · SQL',
        detail: 'Supports consistent model retraining and regression testing.',
      },
      {
        stageId: 'output',
        stageLabel: 'OUTPUT',
        componentName: 'Skill Recommendations',
        purpose: 'Presents prioritized skill insights and actionable guidance to users.',
        technology: 'Interactive React View',
        detail: 'Closes the feedback loop cleanly in the browser.',
      },
    ],
  },
  {
    projectId: 'visa-ai',
    projectName: 'AI-Based Visa Approval Prediction',
    summary: 'End-to-end ML prediction and workflow automation system optimized for 10,000+ applications.',
    layers: [
      {
        stageId: 'input',
        stageLabel: 'USER INPUT',
        componentName: 'Visa Application Records',
        purpose: 'Captures applicant data and supporting documents across 10,000+ applications.',
        technology: 'Structured Application Schema',
        detail: 'Streamlined data validation checks fields at entry.',
      },
      {
        stageId: 'frontend',
        stageLabel: 'FRONTEND INTERFACE',
        componentName: 'Management & Tracking UI',
        purpose: 'Provides real-time status tracking and automated verification visibility.',
        technology: 'Web Application Interface',
        detail: 'Reduces manual lookup friction for reviewers and applicants.',
      },
      {
        stageId: 'backend',
        stageLabel: 'API / BACKEND',
        componentName: 'Workflow Automation Service',
        purpose: 'Orchestrates automated document verification and status updates.',
        technology: 'Python · RESTful APIs',
        detail: 'Helps cut overall processing time by 50–60%.',
      },
      {
        stageId: 'ai',
        stageLabel: 'AI / ML PROCESSING',
        componentName: 'ML Prediction & Validation',
        purpose: 'Runs data preprocessing, validation, and approval prediction modeling.',
        technology: 'Python · Machine Learning',
        detail: 'Improves data accuracy by 30% through streamlined validation.',
      },
      {
        stageId: 'database',
        stageLabel: 'DATABASE',
        componentName: 'Application Record Store',
        purpose: 'Stores structured records, verification results, and tracking timestamps.',
        technology: 'SQL · DBMS',
        detail: 'Built to scale reliably across 10,000+ application records.',
      },
      {
        stageId: 'output',
        stageLabel: 'OUTPUT',
        componentName: 'Prediction & Live Status',
        purpose: 'Outputs prediction insights, verified document states, and live tracking.',
        technology: 'Dashboard & Status Feed',
        detail: 'Accelerates review decisions with clean audit visibility.',
      },
    ],
  },
  {
    projectId: 'metroflownet',
    projectName: 'MetroFlowNet',
    summary: 'Automated OD Matrix Generation pipeline feeding an Adaptive Multi-Feature Fusion Network.',
    layers: [
      {
        stageId: 'input',
        stageLabel: 'USER INPUT',
        componentName: 'Smart-Card Transactions',
        purpose: 'Ingests large-scale historical metro smart-card tap-in/tap-out datasets.',
        technology: 'Batch Transaction Datasets',
        detail: 'Captures station origin, destination, and timestamp entries.',
      },
      {
        stageId: 'frontend',
        stageLabel: 'FRONTEND INTERFACE',
        componentName: 'Transit Flow Analytics View',
        purpose: 'Visualizes Origin–Destination matrices and station demand patterns.',
        technology: 'Analytics & Notebook Views',
        detail: 'Clarifies peak flow corridors across the metro network.',
      },
      {
        stageId: 'backend',
        stageLabel: 'API / BACKEND',
        componentName: 'OD Matrix Pipeline',
        purpose: 'Automates cleaning, aggregation, and OD Matrix Generation at scale.',
        technology: 'Python · Pandas · NumPy',
        detail: 'Processes large smart-card datasets efficiently before modeling.',
      },
      {
        stageId: 'ai',
        stageLabel: 'AI / ML PROCESSING',
        componentName: 'Adaptive Feature Fusion Net',
        purpose: 'Dynamically integrates temporal, spatial, and contextual feature signals.',
        technology: 'Deep Learning · Fusion Net',
        detail: 'Improves Origin–Destination passenger flow prediction accuracy.',
      },
      {
        stageId: 'database',
        stageLabel: 'DATABASE',
        componentName: 'Processed OD Matrix Store',
        purpose: 'Stores structured Origin–Destination tensors and extracted features.',
        technology: 'Tabular / Matrix Storage',
        detail: 'Ready for iterative training and historical comparison.',
      },
      {
        stageId: 'output',
        stageLabel: 'OUTPUT',
        componentName: 'OD Passenger Flow Forecast',
        purpose: 'Delivers predicted passenger flows across metro origin–destination pairs.',
        technology: 'Forecast Matrices & Charts',
        detail: 'Supports data-driven transit planning and crowd management.',
      },
    ],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  { id: 'programming-web', label: 'Programming & Web', accent: 'electric' },
  { id: 'ai-ml', label: 'AI & Machine Learning', accent: 'lavender' },
  { id: 'data-science', label: 'Data Science', accent: 'ink' },
  { id: 'core-cs', label: 'Core CS', accent: 'electric' },
  { id: 'cloud-devops', label: 'Cloud & DevOps', accent: 'lavender' },
];

export const SKILLS: SkillItem[] = [
  // PROGRAMMING & WEB
  {
    id: 'python',
    name: 'Python',
    category: 'programming-web',
    description: 'Core language powering ML pipelines, data preprocessing, and all three featured projects.',
    projectIds: ['skill-sense-ai', 'visa-ai', 'metroflownet'],
  },
  {
    id: 'java',
    name: 'Java',
    category: 'programming-web',
    description: 'Object-oriented programming, Data Structures & Algorithms, and problem solving.',
    projectIds: [],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'programming-web',
    description: 'Relational querying, data validation, and structured record extraction.',
    projectIds: ['visa-ai'],
  },
  {
    id: 'bash',
    name: 'Bash',
    category: 'programming-web',
    description: 'Shell scripting and workflow automation in Linux environments.',
    projectIds: [],
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    category: 'programming-web',
    description: 'JavaScript backend runtime for scalable web services and MEAN Stack apps.',
    projectIds: [],
  },
  {
    id: 'angular',
    name: 'Angular',
    category: 'programming-web',
    description: 'Structured frontend framework for modular web applications.',
    projectIds: [],
  },
  {
    id: 'react',
    name: 'React',
    category: 'programming-web',
    description: 'Frontend UI integrated with Skill Sense AI for interactive skill analysis.',
    projectIds: ['skill-sense-ai'],
  },
  {
    id: 'rest-apis',
    name: 'RESTful APIs',
    category: 'programming-web',
    description: 'Designing clean API interfaces connecting ML models and web frontends.',
    projectIds: ['skill-sense-ai', 'visa-ai'],
  },
  {
    id: 'mean-stack',
    name: 'MEAN Stack',
    category: 'programming-web',
    description: 'Full-stack development across MongoDB, Express, Angular, and Node.js.',
    projectIds: [],
  },

  // AI & MACHINE LEARNING
  {
    id: 'scikit-learn',
    name: 'Scikit-learn',
    category: 'ai-ml',
    description: 'Model training, feature transformation pipelines, and predictive evaluation.',
    projectIds: ['skill-sense-ai', 'visa-ai'],
  },
  {
    id: 'pandas',
    name: 'Pandas',
    category: 'ai-ml',
    description: 'Structured data cleaning, validation, and automated OD matrix generation.',
    projectIds: ['skill-sense-ai', 'visa-ai', 'metroflownet'],
  },
  {
    id: 'numpy',
    name: 'NumPy',
    category: 'ai-ml',
    description: 'Vectorized numerical arrays and matrix computations for ML/DL pipelines.',
    projectIds: ['visa-ai', 'metroflownet'],
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    category: 'ai-ml',
    description: 'End-to-end predictive modeling, classification, and recommendation systems.',
    projectIds: ['skill-sense-ai', 'visa-ai', 'metroflownet'],
  },
  {
    id: 'dl',
    name: 'Deep Learning',
    category: 'ai-ml',
    description: 'Adaptive Feature Fusion Network integrating temporal, spatial, and contextual signals.',
    projectIds: ['metroflownet'],
  },
  {
    id: 'rag',
    name: 'RAG',
    category: 'ai-ml',
    description: 'Retrieval-Augmented Generation pipelines grounding LLM outputs in data.',
    projectIds: [],
  },
  {
    id: 'llms',
    name: 'LLMs',
    category: 'ai-ml',
    description: 'Large Language Model workflows and generative AI systems.',
    projectIds: [],
  },

  // DATA SCIENCE
  {
    id: 'data-preprocessing',
    name: 'Data Preprocessing',
    category: 'data-science',
    description: 'Structured pipelines cleaning and validating real-world input datasets.',
    projectIds: ['skill-sense-ai', 'visa-ai', 'metroflownet'],
  },
  {
    id: 'feature-engineering',
    name: 'Feature Engineering',
    category: 'data-science',
    description: 'Crafting domain features (+15% model performance lift in Skill Sense AI) and multi-domain transit features.',
    projectIds: ['skill-sense-ai', 'visa-ai', 'metroflownet'],
  },
  {
    id: 'data-analysis',
    name: 'Data Analysis',
    category: 'data-science',
    description: 'Exploratory analysis on smart-card transactions, visa records, and skill inputs.',
    projectIds: ['skill-sense-ai', 'visa-ai', 'metroflownet'],
  },
  {
    id: 'model-training',
    name: 'Model Training',
    category: 'data-science',
    description: 'Iterative training, validation, and evaluation on real-world datasets.',
    projectIds: ['skill-sense-ai', 'visa-ai', 'metroflownet'],
  },

  // CORE CS
  {
    id: 'dsa',
    name: 'Data Structures & Algorithms',
    category: 'core-cs',
    description: 'Core algorithmic problem-solving and coding practice (LeetCode).',
    projectIds: [],
  },
  {
    id: 'oop',
    name: 'OOP',
    category: 'core-cs',
    description: 'Clean, modular object-oriented software engineering.',
    projectIds: [],
  },
  {
    id: 'dbms',
    name: 'DBMS',
    category: 'core-cs',
    description: 'Relational database design, normalization, and transactional queries.',
    projectIds: ['visa-ai'],
  },
  {
    id: 'os',
    name: 'Operating Systems',
    category: 'core-cs',
    description: 'Processes, memory management, scheduling, and system fundamentals.',
    projectIds: [],
  },

  // CLOUD & DEVOPS
  {
    id: 'aws',
    name: 'AWS (EC2, S3)',
    category: 'cloud-devops',
    description: 'Cloud compute hosting and object storage for applications and datasets.',
    projectIds: [],
  },
  {
    id: 'docker',
    name: 'Docker',
    category: 'cloud-devops',
    description: 'Containerized environments for reproducible ML and web deployments.',
    projectIds: [],
  },
  {
    id: 'github-actions',
    name: 'GitHub Actions (CI/CD)',
    category: 'cloud-devops',
    description: 'Automated build, test, and deployment pipelines integrated with GitHub.',
    projectIds: [],
  },
  {
    id: 'linux',
    name: 'Linux',
    category: 'cloud-devops',
    description: 'Command-line workflows, shell scripting, and environment management.',
    projectIds: [],
  },
];

export const ABOUT_DATA = {
  heading: 'MORE THAN JUST CODE.',
  paragraphs: [
    'Final-year B.Tech student specializing in Artificial Intelligence and Machine Learning at Parul University, Vadodara.',
    'Experienced in designing and deploying AI-powered applications, predictive models, and intelligent data solutions using Python, Machine Learning, Deep Learning, NLP, SQL, and modern software development.',
    'Hands-on with data preprocessing, feature engineering, model training, and end-to-end ML project development on real-world datasets—passionate about building scalable, high-impact intelligent systems.',
  ],
  technicalInterests: [
    'Machine Learning & Deep Learning',
    'NLP, RAG & LLMs',
    'Data Engineering & Pipelines',
    'Feature Engineering',
    'AWS (EC2, S3) & Docker',
    'RESTful APIs & MEAN Stack',
  ],
  careerGoals:
    'Seeking an AI/ML Engineer role where I can contribute technical expertise while continuously learning and innovating.',
  personalInterests: [
    'Solving algorithmic problems (LeetCode)',
    'Building end-to-end ML projects with real-world datasets',
    'Continuous learning across AI & Cloud/DevOps',
  ],
  educationSummary: {
    degree: 'Bachelor of Technology (AI & ML)',
    institution: 'Parul University, Vadodara, Gujarat',
    period: '2023 – 2027 · CGPA: 7.13',
  },
};

export const EDUCATION: EducationEntry[] = [
  {
    id: 'parul-btech',
    degree: 'Bachelor of Technology',
    institution: 'Parul University',
    location: 'Vadodara, Gujarat',
    period: '2023 – 2027',
    scoreLabel: 'CGPA',
    scoreValue: '7.13',
    logo: '/assets/parul-logo.png',
    isPrimary: true,
  },
  {
    id: 'narayana-inter',
    degree: 'Intermediate Education',
    institution: 'Narayana Junior College',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: '2021 – 2023',
    scoreLabel: 'XII Board',
    scoreValue: '79.2%',
  },
  {
    id: 'narayana-ssc',
    degree: 'Secondary Education',
    institution: 'Narayana School',
    location: 'Visakhapatnam, Andhra Pradesh',
    period: '2021',
    scoreLabel: 'X Board',
    scoreValue: '80%',
  },
];

export const CERTIFICATIONS: CertificateEntry[] = [
  {
    id: 'deloitte-forage',
    title: 'Technology Job Simulation',
    issuer: 'Deloitte (Forage)',
    date: 'April 2026',
  },
  {
    id: 'infosys-genai',
    title: 'Generative AI for All',
    issuer: 'Infosys Springboard',
  },
  {
    id: 'infosys-ml',
    title: 'Machine Learning',
    issuer: 'Infosys Springboard',
  },
  {
    id: 'infosys-data-analyst',
    title: 'Data Analyst Certification',
    issuer: 'Infosys Springboard',
  },
];

export const JOURNEY_NODES: JourneyNode[] = [
  {
    id: 'edu-ssc',
    step: '01',
    type: 'education',
    period: '2021',
    title: 'Secondary Education (X Board)',
    organization: 'Narayana School, Visakhapatnam, Andhra Pradesh',
    description: 'Completed Secondary Education with 80% in the X Board examination.',
    tags: ['X Board: 80%'],
  },
  {
    id: 'edu-inter',
    step: '02',
    type: 'education',
    period: '2021 – 2023',
    title: 'Intermediate Education (XII Board)',
    organization: 'Narayana Junior College, Visakhapatnam, Andhra Pradesh',
    description: 'Completed Intermediate Education with 79.2% in the XII Board examination.',
    tags: ['XII Board: 79.2%'],
  },
  {
    id: 'edu-parul',
    step: '03',
    type: 'education',
    period: '2023 – 2027',
    title: 'Bachelor of Technology (AI & ML)',
    organization: 'Parul University, Vadodara, Gujarat',
    description:
      'Final-year B.Tech specializing in Artificial Intelligence & Machine Learning, covering Machine Learning, Deep Learning, NLP, DSA, OOP, DBMS, Operating Systems, Cloud & DevOps. CGPA: 7.13.',
    tags: ['Parul University', 'CGPA: 7.13'],
  },
  {
    id: 'milestone-projects',
    step: '04',
    type: 'project',
    period: 'Key Projects',
    title: 'Built Three End-to-End AI & ML Projects',
    organization: 'Applied AI & Data Science',
    description:
      'Developed Skill Sense AI (+25% recommendation improvement, 100+ test cases), AI-Based Visa Approval Prediction System (10,000+ applications, +30% accuracy, 50–60% faster processing), and MetroFlowNet (Adaptive Feature Fusion OD prediction).',
    tags: ['Skill Sense AI', 'Visa Approval AI', 'MetroFlowNet'],
  },
  {
    id: 'milestone-certs',
    step: '05',
    type: 'certification',
    period: 'April 2026',
    title: 'Job Simulation & Certifications',
    organization: 'Deloitte (Forage) · Infosys Springboard',
    description:
      'Completed Technology Job Simulation at Deloitte (Forage) in April 2026, plus Generative AI for All, Machine Learning, and Data Analyst Certification from Infosys Springboard.',
    tags: ['Deloitte (Forage)', 'Infosys Springboard'],
  },
  {
    id: 'milestone-goal',
    step: '06',
    type: 'opportunity',
    period: 'Seeking Role',
    title: 'AI/ML Engineer Opportunities',
    organization: 'Open to Full-Time & Internship Roles',
    description:
      'Seeking an AI/ML Engineer role where I can contribute technical expertise while continuously learning and innovating.',
    tags: ['AI/ML Engineer', 'Open to Roles'],
    isEditablePlaceholder: true,
  },
];
