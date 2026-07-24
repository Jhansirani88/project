import { PortfolioData } from '@/types/portfolio';

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: 'Ande Jhansi Rani',
    title: 'Data Analyst & AI/ML Engineer',
    tagline: 'Transforming complex data into actionable insights through Machine Learning, SQL, Power BI, and Deep Computer Vision.',
    location: 'Telangana, India',
    email: 'jhansirani100803@gmail.com',
    phone: '+91 89782 84739',
    github: 'https://github.com/Jhansirani88',
    linkedin: 'https://www.linkedin.com/in/jhansi-3480bb380',
    aboutSummary: 'Results-driven Data Analyst and AI/ML Engineer with strong expertise in Python, SQL, Power BI, and Deep Learning. Experienced in data cleaning, exploratory data analysis (EDA), automated dashboard development, computer vision models, and mentoring aspiring data professionals. Passionate about leveraging data-driven decision making and state-of-the-art neural network architectures to solve complex real-world challenges.',
    careerObjective: 'Data Analyst with strong expertise in Python, SQL, Power BI, and data visualization. Experienced in data cleaning, exploratory data analysis (EDA), dashboard development, and training aspiring data professionals. Passionate about delivering actionable insights through data-driven decision-making.',
    yearsExperience: '2+ Years',
    projectsCompleted: '10+',
    accuracyAchievement: '92% OCR & CV Accuracy',
    avatarUrl: '/avatar.jpg',
    resumeUrl: '#contact',
    softSkills: [
      'Communication & Collaboration',
      'Adaptability & Flexibility',
      'Time Management & Organization',
      'Leadership & Teamwork',
      'Ethical & Responsible AI'
    ]
  },

  skills: [
    // Data Analysis & Visualization
    { name: 'Power BI', category: 'Data Analysis', icon: 'BarChart3', level: 92 },
    { name: 'Exploratory Data Analysis (EDA)', category: 'Data Analysis', icon: 'LineChart', level: 90 },
    { name: 'MS Excel / Advanced Spreadsheets', category: 'Data Analysis', icon: 'FileSpreadsheet', level: 88 },
    { name: 'Data Visualization & Storytelling', category: 'Data Analysis', icon: 'PieChart', level: 92 },
    
    // AI/ML
    { name: 'Python', category: 'AI/ML', icon: 'Code', level: 95 },
    { name: 'Generative AI & LLMs', category: 'AI/ML', icon: 'Sparkles', level: 85 },
    { name: 'OpenCV & Computer Vision', category: 'AI/ML', icon: 'Eye', level: 90 },
    { name: 'TensorFlow & PyTorch', category: 'AI/ML', icon: 'Brain', level: 86 },
    { name: 'YOLO & Vision Transformers', category: 'AI/ML', icon: 'Target', level: 85 },
    { name: 'OCR (Tesseract)', category: 'AI/ML', icon: 'FileText', level: 88 },
    { name: 'NumPy & Pandas', category: 'AI/ML', icon: 'Binary', level: 92 },

    // Databases
    { name: 'MySQL', category: 'Databases', icon: 'Database', level: 90 },
    { name: 'SQL Query Optimization', category: 'Databases', icon: 'TableProperties', level: 88 },
    { name: 'Relational Database Design', category: 'Databases', icon: 'Layers', level: 85 },

    // Web & Development
    { name: 'HTML5', category: 'Frontend', icon: 'FileCode', level: 88 },
    { name: 'CSS3', category: 'Frontend', icon: 'Palette', level: 85 },
    
    // Tools & Platforms
    { name: 'Visual Studio / VS Code', category: 'Tools & Platforms', icon: 'Laptop', level: 92 },
    { name: 'PowerPoint', category: 'Tools & Platforms', icon: 'Presentation', level: 90 },
    { name: 'Git & GitHub', category: 'Tools & Platforms', icon: 'GitBranch', level: 88 },
    { name: 'Jupyter Notebooks', category: 'Tools & Platforms', icon: 'Terminal', level: 95 }
  ],

  projects: [
    {
      id: 'morphological-text-extraction',
      title: 'Morphological Approach for Text String Extraction',
      subtitle: 'Major Project - Advanced Computer Vision & Document OCR',
      description: 'Implemented morphological operations (dilation, erosion) and thresholding pre-filters to extract text strings from scanned and noisy document images with 92% benchmark accuracy.',
      longDescription: 'Developed a high-precision computer vision pipeline using Python, OpenCV, and NumPy designed to extract text strings from severely degraded or noisy scanned images. Leveraged mathematical morphological operations, edge detection, and connected component analysis to clean background noise and isolate character boundaries. Integrated Tesseract OCR to achieve an 85% recognition rate even on low-quality input document datasets like ICDAR and MNIST, while optimizing processing speed by 1.5x compared to baseline filtering techniques.',
      image: '/projects/text-extraction.jpg',
      techStack: ['Python', 'OpenCV', 'Image Processing', 'Morphological Operations', 'OCR (Tesseract)', 'NumPy', 'Computer Vision'],
      githubUrl: 'https://github.com/Jhansirani88',
      liveUrl: 'https://github.com/Jhansirani88',
      featured: true,
      category: 'AI/ML & CV',
      highlights: [
        'Achieved 92% text extraction accuracy on benchmark datasets (ICDAR, MNIST)',
        '1.5x performance speedup over baseline document processing methods',
        '85% OCR recognition rate on low-quality scanned inputs',
        'Combined edge detection with connected component analysis'
      ],
      metrics: [
        { label: 'Extraction Accuracy', value: '92%' },
        { label: 'OCR Recognition', value: '85%' },
        { label: 'Speed Boost', value: '1.5x Faster' }
      ]
    },
    {
      id: 'deep-cnn-object-detection',
      title: 'Deep Convolutional Neural Networks for Robust Object Detection',
      subtitle: 'Minor Project - Deep Learning & Multi-Scale Feature Fusion',
      description: 'Designed and evaluated Deep CNN architectures (YOLO, Faster R-CNN, Vision Transformers) for precise localization and object classification in cluttered scenes.',
      longDescription: 'Explored state-of-the-art object detection methodologies including YOLO, Faster R-CNN, and Vision Transformers (ViT). Implemented transfer learning, deformable convolutions, and multi-scale feature fusion to effectively handle extreme variations in object size, orientation, and lighting conditions. Evaluated model robustness across key metrics such as mAP (mean Average Precision), IoU (Intersection over Union), and F1-score using PyTorch and TensorFlow.',
      image: '/projects/object-detection.jpg',
      techStack: ['Python', 'TensorFlow', 'PyTorch', 'YOLO', 'Faster R-CNN', 'Vision Transformers', 'OpenCV'],
      githubUrl: 'https://github.com/Jhansirani88',
      liveUrl: 'https://github.com/Jhansirani88',
      featured: true,
      category: 'AI/ML & CV',
      highlights: [
        'Real-time object detection in complex cluttered environments',
        'Multi-scale feature fusion for small & large object localization',
        'Evaluated metrics across mAP, IoU, and F1-Score',
        'Model training & deployment in PyTorch and TensorFlow'
      ],
      metrics: [
        { label: 'Models Evaluated', value: 'YOLO, ViT, R-CNN' },
        { label: 'Metric Focus', value: 'mAP & IoU' },
        { label: 'Inference Mode', value: 'Real-Time' }
      ]
    },
    {
      id: 'powerbi-analytics-dashboard',
      title: 'Interactive Power BI Business Intelligence Dashboard',
      subtitle: 'Data Analytics - EDA & Automated KPI Tracking',
      description: 'Built dynamic Power BI dashboards for exploratory data analysis, data cleaning, automated trend detection, and executive decision-making support.',
      longDescription: 'Created end-to-end data analytics solutions involving data modeling in MySQL, cleaning raw unstructured datasets using Python Pandas, and building interactive Power BI visualization dashboards. Designed intuitive KPI cards, drill-down charts, and slicers to empower stakeholders to derive immediate, actionable business insights.',
      image: '/projects/powerbi-dashboard.jpg',
      techStack: ['Power BI', 'SQL', 'MySQL', 'Python', 'Excel', 'DAX', 'Data Visualization'],
      githubUrl: 'https://github.com/Jhansirani88',
      liveUrl: 'https://github.com/Jhansirani88',
      featured: true,
      category: 'Data Analysis',
      highlights: [
        'Automated multi-source data ingestion and cleaning pipeline',
        'Interactive drill-down reports with custom DAX calculations',
        'Designed for high executive decision-making speed'
      ],
      metrics: [
        { label: 'Data Processing', value: '100% Automated' },
        { label: 'Core Tech', value: 'Power BI & SQL' }
      ]
    }
  ],

  experiences: [
    {
      id: 'exp-1',
      company: 'Vijaya Engineering College / Tech Projects',
      role: 'Data Analyst & AI Researcher',
      duration: '2023 - 2025',
      location: 'Telangana, India',
      type: 'Project / Academic',
      responsibilities: [
        'Spearheaded exploratory data analysis (EDA) and computer vision model development for major degree projects.',
        'Preprocessed and cleaned large image datasets using OpenCV, NumPy, and thresholding algorithms.',
        'Mentored and trained junior students and aspiring data professionals in Python, SQL, and Power BI basics.',
        'Presented analytical findings and performance metrics (mAP, IoU, extraction accuracy) to academic panels.'
      ],
      achievements: [
        'Achieved 92% benchmark accuracy in morphological text string extraction.',
        'Optimized computer vision pre-processing pipeline to run 1.5x faster than conventional methods.',
        'Successfully trained 20+ peers on fundamentals of Data Analysis and Python programming.'
      ],
      techStack: ['Python', 'SQL', 'Power BI', 'OpenCV', 'TensorFlow', 'PyTorch', 'MySQL']
    }
  ],

  certifications: [
    {
      id: 'cert-1',
      title: 'HackerRank Basic Python Certification',
      issuer: 'HackerRank',
      date: '2024',
      skills: ['Python', 'Algorithms', 'Data Structures'],
      icon: 'Award'
    },
    {
      id: 'cert-2',
      title: 'Data Analyst 101 Certification',
      issuer: 'Simplilearn',
      date: '2024',
      skills: ['Data Analysis', 'Power BI', 'SQL', 'Excel'],
      icon: 'BarChart2'
    },
    {
      id: 'cert-3',
      title: 'Python Fullstack Developer',
      issuer: 'Certified Professional Course',
      date: '2024',
      skills: ['Python', 'HTML', 'CSS', 'MySQL', 'Web Dev'],
      icon: 'Code2'
    }
  ],

  education: [
    {
      id: 'edu-1',
      institution: 'Vijaya Engineering College',
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      field: 'CSE (Artificial Intelligence & Machine Learning)',
      duration: '2021 - 2025',
      score: 'CGPA: 7.22 / 10',
      highlights: [
        'Specialization in Artificial Intelligence, Machine Learning, and Computer Vision.',
        'Published Major & Minor technical research projects on Morphological OCR and Deep CNN Object Detection.',
        'Active participant in technical symposiums, workshops, and coding challenges.'
      ]
    }
  ],

  testimonials: [
    {
      id: 'test-1',
      name: 'Project Mentor',
      role: 'Department Head (CSE-AIML)',
      organization: 'Vijaya Engineering College',
      avatar: '/testimonials/mentor.jpg',
      content: 'Jhansi demonstrates an exceptional analytical mind and deep dedication to data precision. Her major project on OCR text extraction showcased incredible problem-solving capabilities in computer vision.',
      rating: 5
    },
    {
      id: 'test-2',
      name: 'Peer & Project Teammate',
      role: 'AI Researcher',
      organization: 'Tech Community',
      avatar: '/testimonials/peer.jpg',
      content: 'Working with Jhansi on deep CNN object detection was inspiring. Her ability to translate complex formulas into clean PyTorch code and clear Power BI visual dashboards made our team deliver top-quality results.',
      rating: 5
    }
  ]
};
