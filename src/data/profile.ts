// Typed site data. Text, order and links are rendered as-is by the pages.

export interface Role {
  org: string;
  title: string;
  dates: string;
  location: string;
  headline: string;
  bullets: string[];
  domain?: string;
  /** Logo file under /img/logos, without extension. */
  logo?: string;
}

export interface Lab {
  lab: string;
  full?: string;
  abbr: string;
  inst: string;
  pi: string;
  href: string;
  logo?: string;
}

export interface Paper {
  title: string;
  venue: string;
  venueShort: string;
  year: number;
  badge: string;
  href: string;
  authors: string;
}

export interface Award {
  icon: string;
  title: string;
  year: string;
  note: string;
  logo?: string;
}

export interface NavLink {
  label: string;
  /** Path appended to the site base, e.g. '/#experience'. */
  path: string;
}

export interface ExternalLink {
  label: string;
  /** Absolute URL, used as-is. */
  href: string;
  external: boolean;
}

export interface ContactLink extends ExternalLink {
  primary: boolean;
}

export interface Chip {
  label: string;
  className: string;
}

export interface ProofStat {
  num: string;
  label: string;
}

export interface PillarProof {
  label: string;
  /** Path appended to the site base. */
  path: string;
}

export interface Pillar {
  icon: string;
  heading: string;
  text: string;
  proofs: PillarProof[];
}

export interface TeachingItem {
  org: string;
  role: string;
  dates: string;
  note: string;
  logo?: string;
}

export interface EducationItem {
  degree: string;
  school: string;
  meta: string;
  logo?: string;
}

export const experience: Role[] = [
  { org: 'Qualcomm Technologies', title: 'AIML Engineering Intern', dates: 'May - Aug 2026', location: 'San Diego, CA', headline: '−42.69 dB NMSE at 8,448 params, ~18 dB over Parallel Hammerstein baseline', bullets: ['Engineered a PyTorch behavioral model of a GaAs RF power amplifier (AM-AM/AM-PM distortion, memory effects) with millisecond inference, checked against Keysight ADS reference data, replacing simulations that took minutes to hours.', 'Benchmarked four parameter-matched baselines (GRU, LSTM, 2D CNN, GMP) to select a dilated causal TCN achieving −42.69 dB NMSE at 8,448 parameters, ~18 dB better than Parallel Hammerstein.', 'Eliminated retraining with a shared backbone and per-condition linear heads, giving sub-second calibration and zero-shot generalization.'], logo: 'qualcomm' },
  { org: 'STAR Lab · SDSU Research Foundation', title: 'Computer Vision Project Lead', dates: 'Dec 2025 - present', location: 'San Diego, CA', headline: '10,000+ multimodal interactions tracked from FAA-certified drone video', bullets: ['Lead data collection and analysis for a campus traffic safety study using FAA TRUST-certified drone-captured video, applying YOLOv8 object detection and Deep SORT tracking.', 'Designed an end-to-end CV pipeline from data collection through CVAT AI annotation, model training and statistical analysis to identify near-miss events.', 'Manage terabyte-scale video datasets to extract behavioral insights, speed distributions and conflict frequencies.'], logo: 'sdsu-star' },
  { org: 'DICE Lab · SDSU Research Foundation', title: 'Machine Learning Research Assistant', dates: 'Apr - Aug 2026', location: 'San Diego, CA', headline: 'ML pipeline for Caltrans-funded driver distraction study', bullets: ['Engineered automated multi-source data pipelines integrating statewide geospatial, traffic and roadway network data (Caltrans ArcGIS, HPMS, AADT, SWITRS).', 'Developed geometric feature engineering algorithms using Shapely and Pyproj to derive road curvature metrics across the California highway network.', 'Contributed to experimental design for a multimodal sensor study (eye-tracking, EEG, driving simulator).'], logo: 'dice' },
  { org: 'MVP Lab · SDSU', title: 'Robotics Software Developer', dates: 'Aug 2025 - Jan 2026', location: 'San Diego, CA', headline: 'Autonomous pick-and-place for a 6-DOF arm in Gazebo simulation with ROS 2', bullets: ['Developed an autonomous pick-and-place system for a 6-DOF Lebai robotic arm using ROS 2 Humble and Gazebo.', 'Configured ros2_control hardware abstraction layer with JointTrajectoryController and ForwardCommandController.', 'Built a containerized robotics development environment with Docker.'], logo: 'sdsu' },
  { org: 'IIT Patna · AI-NLP-ML Lab', title: 'NLP Research Intern', dates: 'Jan 2024 - Jul 2025', location: 'Remote', headline: 'ROUGE-1 +19% on QMSum; RCMS published at ICDAR 2025 (Core A)', bullets: ['Built RCMS: a BERT-encoder/GPT-2-decoder summarizer with cross-attention ablations on two novel multimodal datasets (7,130 threads each, including Hinglish), gaining ~6% ROUGE; published at ICDAR 2025.', 'Raised ROUGE-1 +19% on QMSum by building a timeline knowledge graph (REBEL, Neo4j) over 1,800+ transcripts.', 'Isolated +21% accuracy gain from Chain-of-Thought prompting by benchmarking six LLMs; served open weights via vLLM and TensorRT-LLM.'], logo: 'iitp-ainlpml' },
  { org: 'Hum1AI', title: 'Machine Learning Engineer Intern', dates: 'Dec 2024 - May 2025', location: 'Remote', headline: 'Saved analysts 8+ hours/week; 99.5% uptime with K-S drift detection', bullets: ['Saved analysts 8+ hours/week by LoRA fine-tuning Mistral 7B on 5K domain documents for reliable dashboard function-calling, with a RAG layer grounding answers.', 'Sustained 99.5% uptime with a production MLOps pipeline (DVC, pytest, AWS Lambda, Kubernetes) whose K-S drift detection caught 20+ data-quality issues and triggered 12 automated retraining cycles.', 'Shipped a real-time 3D avatar (STT, LLM, lip-synced TTS) on NVIDIA A10G via AWS SageMaker; Nsight Systems profiling cut deployment time 40%.'], logo: 'hum1ai' },
  { org: 'Apps Magnet', title: 'AI/ML Engineer Intern', dates: 'Jul - Dec 2023', location: 'Remote', headline: 'Ad-processing latency −65% (2.3 s to 0.8 s) over 100K+ daily records', bullets: ['Cut ad-processing latency 65% (2.3 s to 0.8 s) over 100K+ daily records by parallelizing API calls and adding a Redis cache.', 'Lifted summary quality +25% ROUGE for 10K+ daily articles via sentence-transformers ranking and spaCy NER.'], logo: 'apps-magnet' },
];

export const labs: Lab[] = [
  { lab: 'STAR Lab', full: 'Smart Transportation Analytics Research', abbr: 'STAR', inst: 'San Diego State University', pi: 'Dr. Arash Jahangiri', href: 'https://ccee.sdsu.edu/people/arash-jahangiri', logo: 'sdsu-star' },
  { lab: 'DiCE Lab', full: 'Data-informed Construction Engineering', abbr: 'DiCE', inst: 'San Diego State University', pi: 'Dr. Reza Akhavian', href: 'https://dice.sdsu.edu/reza-akhavian/', logo: 'dice' },
  { lab: 'MVP Lab', full: 'Multimedia, Vision, and Perception', abbr: 'MVP', inst: 'San Diego State University', pi: 'Dr. Xiaobai Liu', href: 'https://cs.sdsu.edu/people/xiaobai-liu/', logo: 'sdsu' },
  { lab: 'Wireless Research Lab', abbr: 'WRL', inst: 'San Diego State University', pi: 'Dr. Tharm Ratnarajah', href: 'https://electrical.sdsu.edu/people/tharm-ratnarajah', logo: 'sdsu' },
  { lab: 'AI-NLP-ML Lab', abbr: 'AI', inst: 'IIT Patna', pi: 'Dr. Sriparna Saha', href: 'https://www.iitp.ac.in/~sriparna/', logo: 'iitp-ainlpml' },
];

export const papers: Paper[] = [
  { title: 'From Conversations to Insights: A Multimodal Approach to Discussion Summarization', venue: 'ICDAR 2025, pp. 373-391', venueShort: 'ICDAR', year: 2025, badge: 'Core A', href: 'https://link.springer.com/chapter/10.1007/978-3-032-04614-7_21', authors: 'P.K. Singh, N. Kumar, H. Mehta, S. Saha' },
  { title: 'Zero-Knowledge Enhanced Adaptation Learning (ZEAL): A Framework for Verifiable Model Adaptation', venue: 'IEEE ICICCT 2025', venueShort: 'IEEE ICICCT', year: 2025, badge: 'IEEE', href: 'https://link.springer.com/chapter/10.1007/978-3-032-04312-2_31', authors: 'D. Panchal, H. Mehta, P. Shetty, P. Kanani, D. Sankhe, R. Kumar' },
  { title: 'Smart Bins, Smarter Cities: IoT-Driven Waste Collection with Real-Time Sensing and Methane Mapping', venue: 'Mathematical Modelling of Engineering Problems, Vol. 12(6)', venueShort: 'MMEP', year: 2025, badge: '', href: 'https://www.iieta.org/journals/mmep/paper/10.18280/mmep.120626', authors: 'H. Mehta et al.' },
  { title: 'BotLand: Tailoring LLaMA Language Model for Customised Chat', venue: 'Grenze International Journal of Engineering & Technology, Vol. 11', venueShort: 'GIJET', year: 2025, badge: '', href: 'https://search.ebscohost.com/login.aspx?direct=true&profile=ehost&scope=site&authtype=crawler&jrnl=23955287&AN=186855820&h=E0%2Fl%2Fj5jFm0jWaE1uFN1fse9oTKVCjPFxSoG45lwcE2N2%2F2uifeR1VyEP4fXzHvcDpMcpsXj7ZFPb7syViqTng%3D%3D&crl=c', authors: 'A. Shah, Y. Shah, H. Mehta, D. Panchal et al.' },
  { title: 'Benchmarking Large Language Models: A Comprehensive Comparison of Architectures and Their Implications', venue: 'Congress on Smart Computing Technologies, pp. 615-634', venueShort: 'CSCT', year: 2024, badge: '', href: 'https://link.springer.com/chapter/10.1007/978-981-96-6250-0_42', authors: 'A. Shah, Y. Shah, H. Mehta, D. Panchal et al.' },
];

export const awards: Award[] = [
  { icon: '🏆', title: 'Best Proposal · Qualcomm Snapdragon Multiverse Hackathon', year: 'Aug 2026', note: 'LabMate', logo: 'qualcomm' },
  { icon: '🥇', title: '1st Place · AWS x Cal Poly AI Hackathon', year: 'Oct 2025', note: 'PrepPal', logo: 'aws' },
  { icon: '💡', title: 'Most Innovative · Big Data Hackathon San Diego', year: 'Nov 2025', note: '', logo: 'sdsu' },
  { icon: '🎖️', title: 'Top 10 · TSEC HACKS', year: '2024', note: '', logo: 'tsec-hacks' },
  { icon: '🚀', title: "Local People's Choice · NASA SpaceApps", year: 'Oct 2023', note: 'Thane', logo: 'nasa-space-apps' },
];

export const navLinks: NavLink[] = [
  { label: 'Experience', path: '/#experience' },
  { label: 'Projects', path: '/projects/' },
  { label: 'Research', path: '/#research' },
  { label: 'Contact', path: '/#contact' },
];

/** Extra item shown only in the mobile menu. */
export const mobileResumeLink: NavLink = { label: 'Resume ↗', path: '/resume.pdf' };

export const footerLinks: ExternalLink[] = [
  { label: 'Email', href: 'mailto:mehtahrushik1@gmail.com', external: false },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/hrushik-mehta-668a9221b/', external: true },
  { label: 'GitHub', href: 'https://github.com/hrushh22', external: true },
  { label: 'Scholar', href: 'https://scholar.google.com/citations?user=kSepaYwAAAAJ', external: true },
];

export const heroChips: Chip[] = [
  { label: 'RF & Signal', className: 'domain-chip chip--signal' },
  { label: 'Computer Vision', className: 'domain-chip chip--vision' },
  { label: 'LLMs', className: 'domain-chip chip--language' },
  { label: 'Systems', className: 'domain-chip chip--systems' },
];

export const proofStats: ProofStat[] = [
  { num: '5', label: 'Publications' },
  { num: '5', label: 'Hackathon Awards' },
  { num: '7', label: 'Internships' },
  { num: '5', label: 'Research Labs' },
];

export const pillars: Pillar[] = [
  {
    icon: 'Model',
    heading: 'Train models with a hard target',
    text: 'Neural RF behavioral models checked against ADS waveforms. CV pipelines evaluated on annotated field data. LLMs fine-tuned with verifiable rewards. If there is no ground truth, I build one before training starts.',
    proofs: [
      { label: 'Qualcomm TCN · −42.69 dB NMSE', path: '/projects/qualcomm-rf-model/' },
      { label: 'CaseTune · 0.860 grounded F1', path: '/projects/casetune/' },
    ],
  },
  {
    icon: 'Ship',
    heading: 'Build retrieval-to-serving pipelines',
    text: 'Two-tower retrieval + FAISS HNSW + DCN-v2 ranker. ONNX Runtime Web for in-browser inference. vLLM throughput benchmarking. FastAPI services, Docker, AWS, a robot arm on a bench.',
    proofs: [
      { label: 'nextplay · ONNX in-browser, FAISS 1.6M items', path: '/projects/nextplay/' },
      { label: 'ClearCase · MCP server, Ed25519 signed links', path: '/projects/clearcase/' },
    ],
  },
  {
    icon: 'Prove',
    heading: 'Evaluate in a way that holds',
    text: 'Pre-registered three-window protocols. Locked holdout A/B replay. Bootstrap confidence intervals. Verifiable rewards with human-validated scorers. Ablations that isolate what actually worked.',
    proofs: [
      { label: 'nextplay · SRM check, CUPED, 3 tests agree', path: '/projects/nextplay/' },
      { label: 'CaseTune · scorer validated on 65 human pairs', path: '/projects/casetune/' },
    ],
  },
];

export const nowItems: string[] = [
  'Computer Vision Project Lead, STAR Lab, tracking multimodal road-user interactions from FAA-certified drone video',
  'Graduate Teaching Assistant, CS559 Machine Learning at SDSU, 60+ graduate students',
  'MS Big Data Analytics at SDSU, graduating Spring 2027, open to full-time roles in ML engineering and applied AI',
];

export const teaching: TeachingItem[] = [
  { org: 'SDSU', role: 'Graduate TA · CS559: Machine Learning', dates: 'Aug 2026 - present', note: '60+ graduate students; supervised/unsupervised learning, model evaluation, neural networks', logo: 'sdsu' },
  { org: 'SDSU', role: 'Graduate TA · CS210: Data Structures & Algorithms', dates: 'Aug - Jan 2026', note: '50+ students; trees, graphs, dynamic programming, Big-O in Python', logo: 'sdsu' },
  { org: 'SDSU', role: 'Graduate TA · CS653: Data Mining', dates: 'Aug - Dec 2025', note: '60+ graduate students; K-means, random forests, neural network capstone projects', logo: 'sdsu' },
  { org: 'IIT Patna', role: 'Research Mentor', dates: '2024 - 2025', note: 'Mentored undergraduate researchers in NLP and multimodal AI', logo: 'iitp' },
];

export const education: EducationItem[] = [
  { degree: 'Master of Science, Big Data Analytics', school: 'San Diego State University · San Diego, CA', meta: 'Aug 2025 - May 2027 (Expected) · Advisor: Dr. Ming-Hsiang Tsou', logo: 'sdsu' },
  { degree: 'B.Tech, Artificial Intelligence & Data Science', school: "SVKM's Dwarkadas J. Sanghvi College of Engineering · University of Mumbai · Mumbai, India", meta: 'Dec 2021 - May 2025 · Minors: IoT & Industry 4.0 · Advisor: Dr. Pratik Kanani', logo: 'djsce' },
];

export const contactLinks: ContactLink[] = [
  { label: 'mehtahrushik1@gmail.com', href: 'mailto:mehtahrushik1@gmail.com', primary: true, external: false },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/hrushik-mehta-668a9221b/', primary: false, external: true },
  { label: 'GitHub', href: 'https://github.com/hrushh22', primary: false, external: true },
  { label: 'Scholar', href: 'https://scholar.google.com/citations?user=kSepaYwAAAAJ', primary: false, external: true },
];
