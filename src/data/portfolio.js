import { Briefcase, GraduationCap, Code2, Github, Linkedin, Mail } from 'lucide-react';

export const portfolioData = {
    personal: {
        name: "Aziz Pithawala",
        title: "Full-Stack Developer",
        subtitle: "Building scalable solutions with modern technologies",
        bio: "Software Engineer at nxtPioneer with expertise in full-stack development, AI integration, and DevOps. Passionate about creating efficient, user-centric applications that solve real-world problems. Experienced in building production-ready solutions with modern frameworks and cloud technologies.",
        location: "Indore, India",
        email: "azizpithawala53@gmail.com",
        github: "azizpithawala",
        linkedin: "aziz-pithawala",
        currentRole: "Software Engineer",
        company: "nxtPioneer",
        yearsOfExperience: "1+",
        projectsCompleted: "6+"
    },

    skills: {
        primary: [
            { name: "Python", level: 90, category: "backend" },
            { name: "React", level: 85, category: "frontend" },
            { name: "Node.js", level: 85, category: "backend" },
            { name: "Laravel", level: 80, category: "backend" },
            { name: "PHP", level: 80, category: "backend" },
            { name: "JavaScript", level: 88, category: "frontend" }
        ],
        secondary: [
            { name: "HTML/CSS", level: 90, category: "frontend" },
            { name: "Docker", level: 75, category: "devops" },
            { name: "MongoDB", level: 80, category: "database" },
            { name: "MySQL", level: 85, category: "database" },
            { name: "Express", level: 82, category: "backend" },
            { name: "Tailwind CSS", level: 85, category: "frontend" }
        ],
        additional: [
            "Android Studio", "C++", "C", "JWT", "Git", "REST APIs",
            "Cloudinary", "WebSockets", "Linux", "Bash Scripting"
        ]
    },

    experience: [
        {
            role: "Software Engineer",
            company: "nxtPioneer",
            duration: "2024 - Present",
            location: "Indore, India",
            type: "Full-time",
            description: "Working on production applications using Docker, contributing to full-stack development projects.",
            technologies: ["Docker", "React", "Node.js", "PHP", "MySQL"],
            highlights: [
                "Implemented Docker containerization for development and production environments",
                "Collaborated on full-stack web applications serving multiple clients",
                "Optimized application performance and deployment workflows"
            ]
        }
    ],

    education: [
        {
            degree: "Bachelor of Computer Applications (BCA)",
            institution: "Medicaps University",
            duration: "2022 - 2025",
            grade: "8.9 CGPA",
            location: "Indore, India"
        },
        {
            degree: "Higher Secondary (12th)",
            institution: "Hind Junior College",
            duration: "2019",
            grade: "75%",
            location: "Indore, India"
        },
        {
            degree: "Secondary (10th)",
            institution: "Hind Junior College",
            duration: "2017",
            grade: "9.8 CGPA",
            location: "Indore, India"
        }
    ],

    projects: [
        {
            title: "Online Food Ordering Platform",
            description: "A comprehensive food ordering system with real-time order tracking, secure authentication, and cloud-based image management.",
            detailedDescription: "Full-featured food delivery platform with user authentication, restaurant management, real-time order tracking, and integrated payment processing.",
            category: "Full-Stack",
            featured: true,
            status: "Live",
            image: "🍔",
            technologies: ["Node.js", "Express", "MongoDB", "React", "Tailwind CSS", "JWT", "Cloudinary"],
            features: [
                "JWT-based authentication and authorization",
                "Real-time order tracking and notifications",
                "Cloud image storage with Cloudinary",
                "Responsive design with Tailwind CSS",
                "RESTful API architecture",
                "Admin dashboard for order management"
            ],
            github: "",
            demo: "",
            stats: { users: "100+", orders: "500+" }
        },
        {
            title: "AI-Powered Code Review Assistant",
            description: "An intelligent code analysis tool that leverages AI to detect bugs, suggest improvements, and enforce best practices.",
            detailedDescription: "Advanced code review system using AI APIs to analyze code quality, detect security vulnerabilities, and provide intelligent suggestions.",
            category: "AI/ML",
            featured: true,
            status: "In Development",
            image: "🤖",
            technologies: ["Python", "OpenAI API", "FastAPI", "Static Analysis Tools"],
            features: [
                "AI-powered code analysis and suggestions",
                "Multi-language support for code review",
                "Automated bug detection and security checks",
                "Integration with popular AI APIs",
                "Custom rule engine for team standards",
                "Detailed reports with improvement suggestions"
            ],
            github: "",
            demo: ""
        },
        {
            title: "Resume Parser & Job Matcher",
            description: "Smart resume parsing system with NLP-powered skill extraction and intelligent job matching algorithms.",
            detailedDescription: "Automated recruitment tool that extracts information from resumes, analyzes skills using NLP, and matches candidates with job requirements.",
            category: "AI/ML",
            featured: true,
            status: "In Development",
            image: "📄",
            technologies: ["Python", "NLP", "spaCy", "PDF Processing", "Machine Learning"],
            features: [
                "PDF resume parsing and data extraction",
                "NLP-based skill and experience analysis",
                "Intelligent job matching algorithm",
                "Automated candidate ranking system",
                "Skills gap analysis",
                "Export functionality for ATS systems"
            ],
            github: "",
            demo: ""
        },
        {
            title: "QuickPoll - Real-time Polling Platform",
            description: "Interactive polling platform with real-time results, analytics dashboard, and seamless sharing capabilities.",
            detailedDescription: "Modern polling application with instant vote updates, comprehensive analytics, and social sharing features for engagement.",
            category: "Full-Stack",
            featured: false,
            status: "In Development",
            image: "📊",
            technologies: ["React", "Laravel", "PHP", "MySQL", "WebSockets"],
            features: [
                "Create and share polls instantly",
                "Real-time voting and results",
                "Analytics dashboard with insights",
                "User authentication and poll management",
                "Custom poll templates",
                "Export results in multiple formats"
            ],
            github: "",
            demo: ""
        },
        {
            title: "Focus Flow - Habit & Productivity Tracker",
            description: "Feature-rich Android productivity app combining Pomodoro technique, habit tracking, and daily reflections.",
            detailedDescription: "Comprehensive productivity suite for Android with timer functionality, habit streaks, goal setting, and motivational features.",
            category: "Mobile",
            featured: false,
            status: "In Development",
            image: "⏱️",
            technologies: ["Android Studio", "Java", "SQLite", "Material Design"],
            features: [
                "Pomodoro timer with customizable intervals",
                "Habit tracking with streak monitoring",
                "Daily reflection and goal setting",
                "Beautiful, intuitive Material Design UI",
                "Progress visualization and statistics",
                "Reminder notifications"
            ],
            github: "",
            demo: ""
        },
        {
            title: "Deploy-Easy - Docker Automation Suite",
            description: "Production-tested deployment automation toolkit with Docker configurations and shell scripts for rapid deployment.",
            detailedDescription: "Complete DevOps toolkit with pre-configured Docker setups, deployment scripts, and CI/CD helpers for streamlined workflows.",
            category: "DevOps",
            featured: false,
            status: "In Development",
            image: "🐳",
            technologies: ["Docker", "Shell Script", "Docker Compose", "Linux", "Bash"],
            features: [
                "One-command deployment scripts",
                "Docker Compose configurations",
                "Environment management automation",
                "CI/CD integration helpers",
                "Multi-environment support",
                "Automated backup and restore scripts"
            ],
            github: "",
            demo: ""
        }
    ],

    achievements: [
        {
            title: "Production Docker Implementation",
            description: "Successfully implemented Docker containerization at nxtPioneer",
            icon: "🐳",
            date: "2024"
        },
        {
            title: "Academic Excellence",
            description: "Graduated with 8.9 CGPA from Medicaps University",
            icon: "🎓",
            date: "2025"
        },
        {
            title: "Full-Stack Development",
            description: "Built and deployed multiple production-ready applications",
            icon: "💻",
            date: "2024"
        }
    ]
};
