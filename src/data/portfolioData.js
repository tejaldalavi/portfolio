// =====================================================================
// CENTRALIZED PORTFOLIO CONFIGURATION
// Edit everything about your portfolio content from this single file.
// =====================================================================

export const personalInfo = {
  name: 'Tejal Dalavi',
  title: 'Full-Stack MERN Developer',
  experience: '3 Years',
  location: 'Pune, Maharashtra, India',
  email: 'tejaldalavi12@gmail.com',
  phone: '+91 8828572032',

  // CHANGE THIS to your real GitHub profile URL.
  // Every GitHub link/icon across the entire site reads from this one value.
  githubUrl: 'https://github.com/tejaldalavi',

  linkedinUrl: 'https://www.linkedin.com/in/tejal-dalavi-a70573247/',

  // Place your actual resume PDF at public/resume/Tejal_Dalavi.pdf
  // (see public/resume/README_ADD_RESUME_HERE.txt for instructions)
  resumeUrl: '/resume/Tejal_Dalavi.pdf',

  // A placeholder avatar is included at public/images/profile.png.
  // Replace that file with your real photo (same name), or change this
  // path to point at a different file — every photo on the site reads
  // from this one value.
  profileImage: '/images/profile.png',
}

export const aboutMe = {
  heading: 'Building reliable, scalable web products end to end',
  paragraphs: [
    `I'm a Full-Stack MERN Developer with 3 years of professional experience designing, developing, and maintaining scalable web applications using React.js, Redux Toolkit, Node.js, Express.js, MySQL, and MongoDB.`,
    `I specialize in modular UI architecture, secure RESTful APIs, JWT authentication, role-based access control (RBAC), database optimization, and frontend performance tuning — building products that are both robust on the backend and smooth to use on the frontend.`,
    `Alongside full-stack development, I work in Python, Machine Learning, and Natural Language Processing, and I actively use AI-assisted development workflows (GitHub Copilot, Claude, Gemini) to build and ship higher-quality code faster.`,
  ],
  highlights: [
    {
      title: 'Full-Stack Expertise',
      text: 'End-to-end MERN development — from database schema to polished UI.',
    },
    {
      title: 'Secure by Design',
      text: 'JWT authentication, RBAC, and API security built in from the start.',
    },
    {
      title: 'AI & ML Capable',
      text: 'Hands-on experience with NLP, SBERT, and predictive modeling.',
    },
  ],
}

export const skillCategories = [
  {
    category: 'Frontend',
    skills: [
      'React.js',
      'JavaScript ES6+',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'Tailwind CSS',
      'Ant Design',
      'TypeScript (Basic)',
      'Next.js (Basic)',
    ],
  },
  {
    category: 'Backend',
    skills: [
      'Node.js',
      'Express.js',
      'RESTful APIs',
      'JWT Authentication',
      'RBAC',
      'MVC Architecture',
      'Axios',
    ],
  },
  {
    category: 'Databases',
    skills: ['MySQL', 'MongoDB', 'SQL Query Optimization'],
  },
  {
    category: 'AI, ML & Data Science',
    skills: [
      'Python',
      'Machine Learning',
      'Natural Language Processing (NLP)',
      'Sentence-BERT (SBERT)',
      'XGBoost',
      'Feature Engineering',
      'Predictive Modeling',
      'Semantic Similarity',
    ],
  },
  {
    category: 'Developer Tools',
    skills: ['Git', 'GitHub', 'Postman', 'Vite', 'VS Code', 'npm'],
  },
  {
    category: 'AI-Assisted Development',
    skills: ['GitHub Copilot', 'Claude', 'Google Gemini', 'ChatGPT', 'Google Flow'],
  },
]

export const experienceData = [
  {
    role: 'MERN Stack Developer',
    company: 'Brainverse Learning, Pune',
    duration: 'May 2024 — Present',
    points: [
      'Developed and maintained responsive, scalable full-stack web applications using React.js, Node.js, Express.js, and MySQL.',
      'Built reusable and modular UI components using React Hooks, Redux Toolkit, Vite, and Ant Design.',
      'Designed and integrated RESTful APIs with JWT-based authentication and RBAC.',
      'Implemented dashboards and tables with server-side pagination, filtering, sorting, and search functionality.',
      'Optimized MySQL queries, API payloads, and React rendering performance.',
      'Used GitHub Copilot, Claude, and Gemini for development, debugging, and code refactoring.',
    ],
  },
  {
    role: 'MERN Stack Intern',
    company: 'Brainverse Learning, Pune',
    duration: 'November 2023 — April 2024',
    points: [
      'Developed full-stack applications, including a student registration portal, task manager, and notes application.',
      'Built RESTful CRUD APIs using Node.js, Express.js, and MongoDB.',
      'Implemented JWT-based authentication.',
      'Developed responsive React.js interfaces.',
      'Tested APIs using Postman.',
    ],
  },
]

export const aimlExperience = {
  organization: 'Nowrosjee Wadia College, Pune',
  duration: 'November 2025 — April 2026',
  type: 'Statistical Analysis & Power BI Dashboard',
  stat: {
    value: '90,000+',
    label: 'MTSE Examination Student Records Analyzed',
  },
  points: [
    'Analyzed approximately 90,000 MTSE student records from 2021, 2023, and 2024 to identify academic performance trends, regional variations, and demographic patterns.',

    'Performed data cleaning, preprocessing, exploratory data analysis (EDA), and descriptive statistical analysis using Python.',

    'Applied Cronbach’s Alpha and McDonald’s Omega for reliability assessment, along with correlation analysis and statistical hypothesis testing.',

    'Developed interactive Power BI dashboards to analyze student performance across districts, talukas, schools, academic years, standards, and subjects.',

    'Created visual reports for pass/fail distribution, performance categories, rural–urban comparisons, and subject-wise performance analysis.',

    'Analyzed geographical and demographic performance variations to identify academic strengths, weaknesses, and regional trends.',
  ],
}

export const aimlExperience2 = {
  organization: 'Nowrosjee Wadia College, Pune',
  duration: 'November 2025 — April 2026',
  type: 'Hybrid ML Framework',
  stat: {
    value: '70,000+',
    label: 'MTSE records analyzed',
  },
  points: [
    'Developed a hybrid machine learning framework using 70,000+ MTSE examination records to analyze question difficulty and student response patterns.',
    'Generated semantic embeddings using Sentence-BERT (SBERT) and combined them with statistical features such as attempt rate, correctness ratio, question length, and numerical density.',
    'Implemented an XGBoost classification model to categorize examination questions into Low, Medium, and High difficulty levels.',
    'Applied cosine similarity and clustering techniques to identify recurring question patterns, semantic relationships, student answering behavior, and distractor effectiveness.',
    'Conducted text feature engineering and rigorous model evaluation.',
  ],
}

// Project links are intentionally left as clearly-editable placeholders.
// Replace '#' with your real GitHub repo / live demo URLs.
export const projectsData = [
  {
    title: 'Enterprise Management & Operations System (EMOS)',
    description:
      'Developed a full-stack enterprise application for Departments, Employees, Payroll, and Project Management. Built reusable React components, responsive dashboards, and secure REST APIs with JWT & RBAC. Implemented server-side pagination, filtering, sorting, search, and optimized MySQL queries for improved performance. ',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Vite', 'Redux Toolkit', 'Ant Design', 'JWT', 'RBAC'],
    // github: '#',
    // live: '#',
  },
  {
    title: 'Samples Portal System',
    description:
      'Developed a secure portal for managing and reviewing client project samples. Built responsive dashboards with search, filtering, tags, and role-based access control (RBAC).  Designed REST APIs and optimized backend/database performance for faster data retrieval. ',
    tech: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Vite', 'Redux Toolkit', 'Ant Design'],
    // github: '#',
    // live: '#',
  },
  // {
  //   title: 'Task Management Application',
  //   description:
  //     'A collaborative task manager with CRUD operations, status tracking, and a clean, responsive React interface.',
  //   tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  //   // github: '#',
  //   // live: '#',
  // },
  // {
  //   title: 'Notes Application',
  //   description:
  //     'A full-stack notes app with create, edit, delete and search functionality, backed by a RESTful API and MongoDB.',
  //   tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
  //   github: '#',
  //   live: '#',
  // },
  // {
  //   title: 'Question Difficulty Prediction System',
  //   description:
  //     'An AI/ML system that predicts examination question difficulty using Sentence-BERT embeddings and an XGBoost classifier trained on 70,000+ records.',
  //   tech: ['Python', 'NLP', 'Sentence-BERT', 'XGBoost', 'Machine Learning'],
  //   github: '#',
  //   live: '#',
  // },
]

export const educationData = [
  {
    degree: 'Master of Science — Computer Science',
    institution: 'Nowrosjee Wadia College, Arts, Science, Pune',
    duration: 'April 2026',
    detail: 'CGPA: 8.27',
  },
  {
    degree: 'Bachelor of Science — Computer Science',
    institution: 'B. K. Birla College, Kalyan',
    duration: 'April 2024',
    detail: 'CGPA: 9.57',
  },
]
