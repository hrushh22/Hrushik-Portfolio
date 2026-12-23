// Typed profile data. Content is unchanged from the original page; only the home is new.

export interface ExperienceRole {
  org: string; title: string; dates: string; location: string;
  headline: string; bullets: string[];
}

export const experience: ExperienceRole[] = [
  { org: 'Qualcomm Technologies', title: 'AIML Engineering Intern', dates: 'May - Aug 2026', location: 'San Diego, CA', headline: '−42.69 dB NMSE at 8,448 params, ~18 dB over Parallel Hammerstein baseline', bullets: ['Engineered a PyTorch behavioral model of a GaAs RF power amplifier (AM-AM/AM-PM distortion, memory effects) with millisecond inference, checked against Keysight ADS reference data, replacing simulations that took minutes to hours.', 'Benchmarked four parameter-matched baselines (GRU, LSTM, 2D CNN, GMP) to select a dilated causal TCN achieving −42.69 dB NMSE at 8,448 parameters, ~18 dB better than Parallel Hammerstein.', 'Eliminated retraining with a shared backbone and per-condition linear heads, giving sub-second calibration and zero-shot generalization.'] },
  { org: 'STAR Lab · SDSU Research Foundation', title: 'Computer Vision Project Lead', dates: 'Dec 2025 - present', location: 'San Diego, CA', headline: '10,000+ multimodal interactions tracked from FAA-certified drone video', bullets: ['Lead data collection and analysis for a campus traffic safety study using FAA TRUST-certified drone-captured video, applying YOLOv8 object detection and Deep SORT tracking.', 'Designed an end-to-end CV pipeline from data collection through CVAT AI annotation, model training and statistical analysis to identify near-miss events.', 'Manage terabyte-scale video datasets to extract behavioral insights, speed distributions and conflict frequencies.'] },
  { org: 'DICE Lab · SDSU Research Foundation', title: 'Machine Learning Research Assistant', dates: 'Apr - Aug 2026', location: 'San Diego, CA', headline: 'ML pipeline for Caltrans-funded driver distraction study', bullets: ['Engineered automated multi-source data pipelines integrating statewide geospatial, traffic and roadway network data (Caltrans ArcGIS, HPMS, AADT, SWITRS).', 'Developed geometric feature engineering algorithms using Shapely and Pyproj to derive road curvature metrics across the California highway network.', 'Contributed to experimental design for a multimodal sensor study (eye-tracking, EEG, driving simulator).'] },
  { org: 'MVP Lab · SDSU', title: 'Robotics Software Developer', dates: 'Aug 2025 - Jan 2026', location: 'San Diego, CA', headline: 'Autonomous pick-and-place for a 6-DOF arm in Gazebo simulation with ROS 2', bullets: ['Developed an autonomous pick-and-place system for a 6-DOF Lebai robotic arm using ROS 2 Humble and Gazebo.', 'Configured ros2_control hardware abstraction layer with JointTrajectoryController and ForwardCommandController.', 'Built a containerized robotics development environment with Docker.'] },
  { org: 'IIT Patna · AI-NLP-ML Lab', title: 'NLP Research Intern', dates: 'Jan 2024 - Jul 2025', location: 'Remote', headline: 'ROUGE-1 +19% on QMSum; RCMS published at ICDAR 2025 (Core A)', bullets: ['Built RCMS: a BERT-encoder/GPT-2-decoder summarizer with cross-attention ablations on two novel multimodal datasets (7,130 threads each, including Hinglish), gaining ~6% ROUGE; published at ICDAR 2025.', 'Raised ROUGE-1 +19% on QMSum by building a timeline knowledge graph (REBEL, Neo4j) over 1,800+ transcripts.', 'Isolated +21% accuracy gain from Chain-of-Thought prompting by benchmarking six LLMs; served open weights via vLLM and TensorRT-LLM.'] },
  { org: 'Hum1AI', title: 'Machine Learning Engineer Intern', dates: 'Dec 2024 - May 2025', location: 'Remote', headline: 'Saved analysts 8+ hours/week; 99.5% uptime with K-S drift detection', bullets: ['Saved analysts 8+ hours/week by LoRA fine-tuning Mistral 7B on 5K domain documents for reliable dashboard function-calling, with a RAG layer grounding answers.', 'Sustained 99.5% uptime with a production MLOps pipeline (DVC, pytest, AWS Lambda, Kubernetes) whose K-S drift detection caught 20+ data-quality issues and triggered 12 automated retraining cycles.', 'Shipped a real-time 3D avatar (STT, LLM, lip-synced TTS) on NVIDIA A10G via AWS SageMaker; Nsight Systems profiling cut deployment time 40%.'] },
  { org: 'Apps Magnet', title: 'AI/ML Engineer Intern', dates: 'Jul - Dec 2023', location: 'Remote', headline: 'Ad-processing latency −65% (2.3 s to 0.8 s) over 100K+ daily records', bullets: ['Cut ad-processing latency 65% (2.3 s to 0.8 s) over 100K+ daily records by parallelizing API calls and adding a Redis cache.', 'Lifted summary quality +25% ROUGE for 10K+ daily articles via sentence-transformers ranking and spaCy NER.'] },
];

export interface Lab {
  lab: string; full?: string; abbr: string; inst: string; pi: string; href: string;
}

export const labs: Lab[] = [
  { lab: 'STAR Lab', full: 'Smart Transportation Analytics Research', abbr: 'STAR', inst: 'San Diego State University', pi: 'Dr. Arash Jahangiri', href: 'https://ccee.sdsu.edu/people/arash-jahangiri' },
  { lab: 'DiCE Lab', full: 'Data-informed Construction Engineering', abbr: 'DiCE', inst: 'San Diego State University', pi: 'Dr. Reza Akhavian', href: 'https://dice.sdsu.edu/reza-akhavian/' },
  { lab: 'MVP Lab', full: 'Multimedia, Vision, and Perception', abbr: 'MVP', inst: 'San Diego State University', pi: 'Dr. Xiaobai Liu', href: 'https://cs.sdsu.edu/people/xiaobai-liu/' },
  { lab: 'Wireless Research Lab', abbr: 'WRL', inst: 'San Diego State University', pi: 'Dr. Tharm Ratnarajah', href: 'https://electrical.sdsu.edu/people/tharm-ratnarajah' },
  { lab: 'AI-NLP-ML Lab', abbr: 'AI', inst: 'IIT Patna', pi: 'Dr. Sriparna Saha', href: 'https://www.iitp.ac.in/~sriparna/' },
];

export interface Paper {
  title: string; venue: string; venueShort: string; year: number;
  badge: string; href: string; authors: string;
}

export const papers: Paper[] = [
  { title: 'From Conversations to Insights: A Multimodal Approach to Discussion Summarization', venue: 'ICDAR 2025, pp. 373-391', venueShort: 'ICDAR', year: 2025, badge: 'Core A', href: 'https://link.springer.com/chapter/10.1007/978-3-032-04614-7_21', authors: 'P.K. Singh, N. Kumar, H. Mehta, S. Saha' },
  { title: 'Zero-Knowledge Enhanced Adaptation Learning (ZEAL): A Framework for Verifiable Model Adaptation', venue: 'IEEE ICICCT 2025', venueShort: 'IEEE ICICCT', year: 2025, badge: 'IEEE', href: 'https://link.springer.com/chapter/10.1007/978-3-032-04312-2_31', authors: 'D. Panchal, H. Mehta, P. Shetty, P. Kanani, D. Sankhe, R. Kumar' },
  { title: 'Smart Bins, Smarter Cities: IoT-Driven Waste Collection with Real-Time Sensing and Methane Mapping', venue: 'Mathematical Modelling of Engineering Problems, Vol. 12(6)', venueShort: 'MMEP', year: 2025, badge: '', href: 'https://www.iieta.org/journals/mmep/paper/10.18280/mmep.120626', authors: 'H. Mehta et al.' },
  { title: 'BotLand: Tailoring LLaMA Language Model for Customised Chat', venue: 'Grenze International Journal of Engineering & Technology, Vol. 11', venueShort: 'GIJET', year: 2025, badge: '', href: 'https://search.ebscohost.com/login.aspx?direct=true&profile=ehost&scope=site&authtype=crawler&jrnl=23955287&AN=186855820&h=E0%2Fl%2Fj5jFm0jWaE1uFN1fse9oTKVCjPFxSoG45lwcE2N2%2F2uifeR1VyEP4fXzHvcDpMcpsXj7ZFPb7syViqTng%3D%3D&crl=c', authors: 'A. Shah, Y. Shah, H. Mehta, D. Panchal et al.' },
  { title: 'Benchmarking Large Language Models: A Comprehensive Comparison of Architectures and Their Implications', venue: 'Congress on Smart Computing Technologies, pp. 615-634', venueShort: 'CSCT', year: 2024, badge: '', href: 'https://link.springer.com/chapter/10.1007/978-981-96-6250-0_42', authors: 'A. Shah, Y. Shah, H. Mehta, D. Panchal et al.' },
];

export interface Award {
  icon: string; title: string; year: string; note: string;
}

export const awards: Award[] = [
  { icon: '🏆', title: 'Best Proposal · Qualcomm Snapdragon Multiverse Hackathon', year: 'Aug 2026', note: 'LabMate' },
  { icon: '🥇', title: '1st Place · AWS x Cal Poly AI Hackathon', year: 'Oct 2025', note: 'PrepPal' },
  { icon: '💡', title: 'Most Innovative · Big Data Hackathon San Diego', year: 'Nov 2025', note: '' },
  { icon: '🎖️', title: 'Top 10 · TSEC HACKS', year: '2024', note: '' },
  { icon: '🚀', title: "Local People's Choice · NASA SpaceApps", year: 'Oct 2023', note: 'Thane' },
];
