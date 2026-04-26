import { ResumeData, INITIAL_SERVICES } from "./types";

export const DEFAULT_RESUME_DATA: ResumeData = {
  fullName: "Ajaysinh Dodiya",
  role: "Full Stack Developer",
  about: "I am a passionate software engineer with a strong foundation in computer engineering and a focus on building scalable web applications. My expertise lies in the MERNN stack (MongoDB, Express, React, Node.js) and I enjoy solving complex backend problems and creating intuitive frontend experiences.",
  email: "ajaydodiya375@gmail.com",
  phone: "+91-7624012997",
  location: "Ahmedabad, India",
  socialLinks: {
    github: "https://github.com/ajaydodiya375",
    linkedin: "https://linkedin.com/in/ajaydodiya375",
    leetcode: "https://leetcode.com/ajaydodiya375"
  },
  skills: [
    {
      category: "Languages",
      items: ["C++", "JavaScript", "Java", "TypeScript", "SQL"]
    },
    {
      category: "Frontend",
      items: ["React", "HTML5", "CSS3", "Tailwind CSS", "Redux"]
    },
    {
      category: "Backend",
      items: ["Node.js", "Express.js", "NestJS", "PostgreSQL", "MongoDB", "MySQL"]
    },
    {
      category: "Dev Tools",
      items: ["VS Code", "Git", "GitHub", "Postman", "Swagger", "Docker"]
    }
  ],
  techStack: ["React", "Node.js", "Express.js", "MongoDB", "PostgreSQL", "TypeScript"],
  experience: [
    {
      company: "Wappnet Systems Pvt. Ltd.",
      role: "Associate Software Engineer",
      duration: "Jan 2025 – Present (1 Year+)",
      responsibilities: [
        "Contributed to backend development and supported frontend tasks in live projects utilizing Node.js, NestJS, and React.",
        "Utilized PostgreSQL and MySQL databases for designing and managing relational data storage.",
        "Collaborated in a distributed team for daily stand-ups and task tracking.",
        "Handled real-time bug fixing and feature implementations.",
        "Managed code versioning using Git and GitHub, performing unit testing to ensure functionality."
      ]
    }
  ],
  projects: [
    {
      title: "OMS System for Malaysia base client",
      techStack: ["Node.js", "NestJS", "PostgreSQL", "EJS"],
      description: "Worked on a production-level Operating Management System with a strong focus on backend development. Implemented role-based access control and business logic workflows.",
      links: {
        github: "#"
      }
    },
    {
      title: "Digital Mart",
      techStack: ["React", "Node.js", "MongoDB"],
      description: "A platform for sellers to list items and for buyers to browse and contact sellers. Features secure user authentication and product listings with detailed descriptions.",
      links: {
        github: "#"
      }
    },
    {
      title: "Job-Portal (Backend)",
      techStack: ["Node.js", "MongoDB", "AWS S3"],
      description: "Built a backend for a job portal enabling secure resume upload, storage, and retrieval with MongoDB. Integrated automated AI-based resume analysis.",
      links: {
        github: "#"
      }
    }
  ],
  education: [
    {
      institution: "L.D. College of Engineering, Ahmedabad",
      degree: "B.Tech - Computer Engineering",
      duration: "2021 – 2025",
      details: "CGPA - 7.6"
    },
    {
      institution: "Alpha Vidhya Sankul, Junagadh",
      degree: "Higher Secondary School",
      duration: "2019 – 2021",
      details: "Percentage - 92.30"
    }
  ],
  achievements: [
    {
      title: "Secured 99 percentile in GUJCET examination",
      description: "Achieved a rank of 400 in ACPC."
    },
    {
      title: "Cleared NMMS scholarship test in 2017"
    }
  ],
  certifications: [],
  services: INITIAL_SERVICES
};
