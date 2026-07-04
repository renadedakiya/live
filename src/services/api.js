// Mock Data
const jobsData = [
  {
    id: '1',
    title: 'Senior Frontend Engineer',
    company: 'TechCorp',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120k - $150k',
    description: 'We are looking for a Senior Frontend Engineer with deep expertise in React and modern CSS. You will be building premium user interfaces and leading a team of developers.',
    requirements: ['5+ years React', 'Expertise in CSS/SCSS', 'Experience with performance optimization'],
    postedAt: '2026-06-20',
  },
  {
    id: '2',
    title: 'Backend Developer (Node.js)',
    company: 'CloudSystems',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$110k - $140k',
    description: 'Join our backend team to build scalable microservices using Node.js, Express, and PostgreSQL.',
    requirements: ['3+ years Node.js', 'Experience with SQL databases', 'AWS knowledge'],
    postedAt: '2026-06-22',
  },
  {
    id: '3',
    title: 'UX/UI Designer',
    company: 'DesignStudio',
    location: 'San Francisco, CA',
    type: 'Contract',
    salary: '$60 - $80 / hr',
    description: 'Seeking a talented UX/UI designer to create beautiful, accessible web applications. Must have a strong portfolio demonstrating premium aesthetics.',
    requirements: ['Figma expertise', 'Portfolio required', 'Knowledge of HTML/CSS is a plus'],
    postedAt: '2026-06-25',
  },
  {
    id: '4',
    title: 'Product Manager',
    company: 'InnovateInc',
    location: 'Remote',
    type: 'Full-time',
    salary: '$130k - $160k',
    description: 'Lead product strategy and execution for our flagship SaaS product.',
    requirements: ['4+ years PM experience', 'Agile methodology', 'Strong communication skills'],
    postedAt: '2026-06-26',
  },
  {
    id: '5',
    title: 'Data Scientist',
    company: 'DataWorks',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$140k - $170k',
    description: 'Looking for a Data Scientist to build predictive models and analyze large datasets.',
    requirements: ['Python, R', 'Machine Learning', 'Statistical Modeling'],
    postedAt: '2026-06-27',
  },
  {
    id: '6',
    title: 'DevOps Engineer',
    company: 'CloudSystems',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$115k - $145k',
    description: 'Manage and optimize our CI/CD pipelines and cloud infrastructure.',
    requirements: ['Docker, Kubernetes', 'AWS/GCP', 'Terraform'],
    postedAt: '2026-06-28',
  },
  {
    id: '7',
    title: 'Machine Learning Engineer',
    company: 'AI Forward',
    location: 'Remote',
    type: 'Full-time',
    salary: '$150k - $190k',
    description: 'Develop and deploy cutting-edge AI models for computer vision applications.',
    requirements: ['PyTorch/TensorFlow', 'Python', 'Computer Vision'],
    postedAt: '2026-06-29',
  },
  {
    id: '8',
    title: 'Full Stack Developer',
    company: 'WebSolutions',
    location: 'Chicago, IL',
    type: 'Full-time',
    salary: '$100k - $130k',
    description: 'Build robust end-to-end web applications using React and Node.js.',
    requirements: ['React', 'Node.js', 'MongoDB'],
    postedAt: '2026-06-30',
  },
  {
    id: '9',
    title: 'Cybersecurity Analyst',
    company: 'SecureNet',
    location: 'Washington, D.C.',
    type: 'Contract',
    salary: '$70 - $90 / hr',
    description: 'Identify vulnerabilities and implement security measures across our networks.',
    requirements: ['CEH or CISSP', 'Network Security', 'Penetration Testing'],
    postedAt: '2026-07-01',
  },
  {
    id: '10',
    title: 'Cloud Architect',
    company: 'EnterpriseTech',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$160k - $200k',
    description: 'Design and oversee the implementation of enterprise cloud solutions.',
    requirements: ['AWS Certified Solutions Architect', 'Microservices', 'Enterprise Architecture'],
    postedAt: '2026-07-02',
  },
  {
    id: '11',
    title: 'Mobile App Developer (iOS)',
    company: 'AppMakers',
    location: 'Remote',
    type: 'Full-time',
    salary: '$110k - $140k',
    description: 'Create engaging and high-performance native iOS applications.',
    requirements: ['Swift', 'UIKit/SwiftUI', 'CoreData'],
    postedAt: '2026-07-03',
  },
  {
    id: '12',
    title: 'Mobile App Developer (Android)',
    company: 'AppMakers',
    location: 'Remote',
    type: 'Full-time',
    salary: '$110k - $140k',
    description: 'Develop feature-rich native Android applications for a global audience.',
    requirements: ['Kotlin', 'Android SDK', 'Jetpack Compose'],
    postedAt: '2026-07-03',
  },
  {
    id: '13',
    title: 'QA Engineer',
    company: 'QualityFirst',
    location: 'Denver, CO',
    type: 'Full-time',
    salary: '$80k - $100k',
    description: 'Ensure software quality through automated and manual testing methodologies.',
    requirements: ['Selenium/Cypress', 'Test Automation', 'Agile'],
    postedAt: '2026-07-04',
  },
  {
    id: '14',
    title: 'System Administrator',
    company: 'TechOps',
    location: 'Atlanta, GA',
    type: 'Full-time',
    salary: '$75k - $95k',
    description: 'Maintain internal IT infrastructure and support company operations.',
    requirements: ['Linux/Windows Server', 'Active Directory', 'Networking Basics'],
    postedAt: '2026-07-04',
  },
  {
    id: '15',
    title: 'IT Support Specialist',
    company: 'HelpDesk Inc',
    location: 'Miami, FL',
    type: 'Part-time',
    salary: '$25 - $35 / hr',
    description: 'Provide technical assistance and support to end-users.',
    requirements: ['Troubleshooting', 'Customer Service', 'Hardware/Software setup'],
    postedAt: '2026-07-04',
  },
  {
    id: '16',
    title: 'Technical Writer',
    company: 'DocuTech',
    location: 'Remote',
    type: 'Contract',
    salary: '$50 - $70 / hr',
    description: 'Create clear and comprehensive technical documentation and API guides.',
    requirements: ['Excellent writing skills', 'API Documentation', 'Markdown'],
    postedAt: '2026-07-04',
  },
  {
    id: '17',
    title: 'Database Administrator',
    company: 'DataCore',
    location: 'Dallas, TX',
    type: 'Full-time',
    salary: '$105k - $135k',
    description: 'Manage, monitor, and optimize database performance and security.',
    requirements: ['PostgreSQL/MySQL', 'Performance Tuning', 'Backup Strategies'],
    postedAt: '2026-07-04',
  }
];

// Mock API Service
export const api = {
  // Get all jobs
  getJobs: async (searchTerm = '', filterType = '') => {
    return new Promise((resolve) => {
      setTimeout(() => {
        let results = [...jobsData];
        if (searchTerm) {
          results = results.filter(job => 
            job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            job.company.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        if (filterType) {
          results = results.filter(job => job.type === filterType);
        }
        resolve(results);
      }, 500); // Simulate network latency
    });
  },

  // Get job by ID
  getJobById: async (id) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const job = jobsData.find(j => j.id === id);
        if (job) resolve(job);
        else reject(new Error('Job not found'));
      }, 300);
    });
  },

  // Apply to job (mock + email notification)
  applyToJob: async (job, user) => {
    try {
      // Send email notification via Web3Forms
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "32cb2eb3-e3e8-4491-8dc4-e687518f3cb3",
          subject: `New Job Application: ${job.title}`,
          from_name: "Job Board Notifications",
          name: user.name,
          email: user.email,
          message: `User ${user.name} (${user.email}) has just applied for the position of ${job.title} at ${job.company}.`
        }),
      });

      const result = await response.json();
      if (!result.success) {
        console.error("Failed to send email notification", result);
      }

      // Return mock application success
      return { success: true, jobId: job.id, userId: user.id, status: 'Applied' };
    } catch (error) {
      console.error("Error applying to job:", error);
      throw error;
    }
  },

  // Login (mock)
  login: async (email, password, role) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password) {
          resolve({
            id: 'u1',
            email,
            name: email.split('@')[0],
            role // 'employer' or 'seeker'
          });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 600);
    });
  }
};
