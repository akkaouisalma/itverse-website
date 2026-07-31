/* ==========================================================================
   ITVerse Academy — Data Layer
   Courses, lessons, search index, and content for the learning platform
   ========================================================================== */

const ITV_DATA = {
  courses: [
    {
      id: "networking",
      title: "Networking Fundamentals",
      icon: "assets/icons/networking.svg",
      desc: "Understand how data travels across networks. Master IP addressing, routing, switching, and network security fundamentals from the ground up.",
      difficulty: "Beginner",
      duration: "12 Lessons",
      color: "#00BFFF",
      topics: ["TCP/IP", "OSI Model", "Subnetting", "Routing", "Switching", "DNS", "DHCP", "Firewalls"],
      lessons: [
        { title: "Introduction to Networking", duration: "25 min", desc: "What is a network and why it matters." },
        { title: "The OSI Model", duration: "20 min", desc: "Understanding the 7-layer model." },
        { title: "TCP/IP Protocol Suite", duration: "30 min", desc: "Core protocols of the internet." },
        { title: "IP Addressing & Subnetting", duration: "35 min", desc: "Binary, CIDR, and subnet masks." },
        { title: "Network Devices", duration: "22 min", desc: "Routers, switches, hubs, and modems." },
        { title: "Routing Fundamentals", duration: "28 min", desc: "Static and dynamic routing." },
        { title: "Switching & VLANs", duration: "32 min", desc: "Layer 2 switching and segmentation." },
        { title: "DNS & DHCP", duration: "24 min", desc: "Name resolution and IP assignment." },
        { title: "Network Troubleshooting", duration: "30 min", desc: "Tools and methodology." },
        { title: "Network Security Basics", duration: "26 min", desc: "Firewalls, ACLs, and VPNs." },
        { title: "Wireless Networking", duration: "22 min", desc: "WiFi standards and configuration." },
        { title: "Final Project", duration: "45 min", desc: "Design a small office network." }
      ]
    },
    {
      id: "linux",
      title: "Linux Mastery",
      icon: "assets/icons/linux.svg",
      desc: "Conquer the operating system that powers the internet. From bash basics to system administration and automation.",
      difficulty: "Beginner",
      duration: "10 Lessons",
      color: "#00BFFF",
      topics: ["Bash", "File System", "Permissions", "Processes", "Package Management", "Shell Scripting"],
      lessons: [
        { title: "Introduction to Linux", duration: "20 min", desc: "History, distributions, and philosophy." },
        { title: "Linux File System", duration: "25 min", desc: "Navigating directories and important paths." },
        { title: "File Operations", duration: "22 min", desc: "Create, copy, move, and delete files." },
        { title: "User & Permission Management", duration: "30 min", desc: "Users, groups, chmod, chown." },
        { title: "Process Management", duration: "24 min", desc: "ps, top, kill, and background jobs." },
        { title: "Package Management", duration: "20 min", desc: "APT, YUM, and installing software." },
        { title: "Shell Scripting Basics", duration: "35 min", desc: "Variables, loops, and conditions." },
        { title: "Text Processing", duration: "28 min", desc: "grep, sed, awk, and pipes." },
        { title: "Networking on Linux", duration: "26 min", desc: "ifconfig, ip, ssh, and netstat." },
        { title: "System Administration", duration: "40 min", desc: "Services, logs, cron, and monitoring." }
      ]
    },
    {
      id: "cybersecurity",
      title: "Cybersecurity Essentials",
      icon: "assets/icons/cybersecurity.svg",
      desc: "Defend the digital frontier. Learn ethical hacking, cryptography, threat analysis, and incident response.",
      difficulty: "Intermediate",
      duration: "14 Lessons",
      color: "#00BFFF",
      topics: ["Ethical Hacking", "Cryptography", "Threats", "SIEM", "PenTesting", "Compliance"],
      lessons: [
        { title: "Security Mindset", duration: "20 min", desc: "Thinking like an attacker." },
        { title: "Cryptography Basics", duration: "30 min", desc: "Encryption, hashing, and digital signatures." },
        { title: "Network Security", duration: "28 min", desc: "Firewalls, IDS/IPS, and segmentation." },
        { title: "Web Application Security", duration: "35 min", desc: "OWASP Top 10 and common vulnerabilities." },
        { title: "Malware Analysis", duration: "32 min", desc: "Types of malware and analysis techniques." },
        { title: "Social Engineering", duration: "22 min", desc: "Phishing, pretexting, and defense." },
        { title: "Penetration Testing", duration: "40 min", desc: "Methodology and tools." },
        { title: "Incident Response", duration: "30 min", desc: "Detection, containment, and recovery." },
        { title: "Digital Forensics", duration: "35 min", desc: "Evidence collection and analysis." },
        { title: "Compliance & Standards", duration: "24 min", desc: "GDPR, HIPAA, PCI-DSS." },
        { title: "Cloud Security", duration: "28 min", desc: "Shared responsibility and best practices." },
        { title: "SIEM & Log Management", duration: "26 min", desc: "Splunk and ELK basics." },
        { title: "Capture The Flag Lab", duration: "50 min", desc: "Hands-on CTF challenge." },
        { title: "Final Assessment", duration: "30 min", desc: "Practical security evaluation." }
      ]
    },
    {
      id: "programming",
      title: "Programming for IT",
      icon: "assets/icons/programming.svg",
      desc: "Build real-world software. From Python fundamentals to APIs, automation, and full-stack development.",
      difficulty: "Beginner",
      duration: "16 Lessons",
      color: "#00BFFF",
      topics: ["Python", "JavaScript", "APIs", "Automation", "Git", "Full-Stack"],
      lessons: [
        { title: "Python: Hello World", duration: "15 min", desc: "Your first program." },
        { title: "Variables & Data Types", duration: "20 min", desc: "Strings, numbers, booleans." },
        { title: "Control Flow", duration: "25 min", desc: "If/else, loops, and logic." },
        { title: "Functions & Modules", duration: "28 min", desc: "Writing reusable code." },
        { title: "Data Structures", duration: "30 min", desc: "Lists, dicts, sets, tuples." },
        { title: "File I/O", duration: "22 min", desc: "Reading and writing files." },
        { title: "Error Handling", duration: "18 min", desc: "Try, except, and debugging." },
        { title: "Introduction to Git", duration: "35 min", desc: "Version control essentials." },
        { title: "HTML & CSS Basics", duration: "30 min", desc: "Building web pages." },
        { title: "JavaScript Fundamentals", duration: "32 min", desc: "DOM events and interactivity." },
        { title: "Building APIs with Python", duration: "40 min", desc: "Flask REST API." },
        { title: "Automation Scripts", duration: "28 min", desc: "Automating IT tasks." },
        { title: "Databases & SQL", duration: "35 min", desc: "Querying and managing data." },
        { title: "Deployment Basics", duration: "30 min", desc: "Deploying apps to cloud." },
        { title: "Final Project: CLI Tool", duration: "60 min", desc: "Build a command-line utility." },
        { title: "Review & Next Steps", duration: "20 min", desc: "Learning paths beyond." }
      ]
    },
    {
      id: "cloud",
      title: "Cloud Computing",
      icon: "assets/icons/cloud-computing.svg",
      desc: "Deploy, scale and manage applications on AWS, Azure, and GCP from the ground up.",
      difficulty: "Intermediate",
      duration: "12 Lessons",
      color: "#00BFFF",
      topics: ["AWS", "Azure", "GCP", "VMs", "Containers", "Serverless"],
      lessons: [
        { title: "Cloud Concepts", duration: "20 min", desc: "IaaS, PaaS, SaaS explained." },
        { title: "AWS: Getting Started", duration: "30 min", desc: "Account setup and core services." },
        { title: "EC2 & Virtual Machines", duration: "35 min", desc: "Launching and managing instances." },
        { title: "Storage Services", duration: "28 min", desc: "S3, EBS, and Glacier." },
        { title: "Networking in the Cloud", duration: "32 min", desc: "VPC, subnets, and security groups." },
        { title: "Azure Fundamentals", duration: "30 min", desc: "Azure portal and core services." },
        { title: "Google Cloud Platform", duration: "28 min", desc: "GCP products and pricing." },
        { title: "Containers & Docker", duration: "40 min", desc: "Building and running containers." },
        { title: "Kubernetes Basics", duration: "45 min", desc: "Orchestrating containers." },
        { title: "Serverless Computing", duration: "30 min", desc: "Lambda, Functions, and more." },
        { title: "Cloud Security Best Practices", duration: "35 min", desc: "IAM, encryption, compliance." },
        { title: "Final Project: Deploy an App", duration: "60 min", desc: "Full cloud deployment." }
      ]
    },
    {
      id: "database",
      title: "Database Engineering",
      icon: "assets/icons/database.svg",
      desc: "Design, query and optimize databases with SQL, NoSQL, and modern data modeling techniques.",
      difficulty: "Beginner",
      duration: "10 Lessons",
      color: "#00BFFF",
      topics: ["SQL", "NoSQL", "PostgreSQL", "MongoDB", "Indexing", "Normalization"],
      lessons: [
        { title: "What is a Database?", duration: "15 min", desc: "Relational vs NoSQL overview." },
        { title: "SQL: SELECT & WHERE", duration: "25 min", desc: "Querying data." },
        { title: "JOINs & Relationships", duration: "30 min", desc: "Combining tables." },
        { title: "Normalization", duration: "22 min", desc: "Reducing redundancy." },
        { title: "Indexing & Performance", duration: "28 min", desc: "Speeding up queries." },
        { title: "PostgreSQL in Depth", duration: "35 min", desc: "Advanced features." },
        { title: "MongoDB & NoSQL", duration: "30 min", desc: "Document databases." },
        { title: "Transactions & ACID", duration: "24 min", desc: "Data integrity." },
        { title: "Backup & Recovery", duration: "20 min", desc: "Protecting your data." },
        { title: "Final Project: Schema Design", duration: "45 min", desc: "Design a database from scratch." }
      ]
    }
  ],

  searchIndex: [],

  buildSearchIndex() {
    this.searchIndex = [];
    this.courses.forEach(course => {
      // Add course itself
      this.searchIndex.push({
        type: "course",
        id: course.id,
        title: course.title,
        desc: course.desc,
        icon: course.icon,
        url: `course.html#${course.id}`
      });
      // Add lessons
      course.lessons.forEach((lesson, idx) => {
        this.searchIndex.push({
          type: "lesson",
          courseId: course.id,
          courseTitle: course.title,
          title: lesson.title,
          desc: lesson.desc,
          icon: course.icon,
          url: `lesson.html?course=${course.id}&lesson=${idx}`
        });
      });
    });
  },

  search(query) {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    return this.searchIndex.filter(item =>
      item.title.toLowerCase().includes(q) ||
      item.desc.toLowerCase().includes(q) ||
      (item.courseTitle && item.courseTitle.toLowerCase().includes(q))
    ).slice(0, 10);
  },

  getCourse(id) {
    return this.courses.find(c => c.id === id);
  },

  getLesson(courseId, lessonIndex) {
    const course = this.getCourse(courseId);
    if (!course) return null;
    const idx = parseInt(lessonIndex);
    if (isNaN(idx) || idx < 0 || idx >= course.lessons.length) return null;
    return { ...course.lessons[idx], index: idx, course: course };
  },

  getNextLesson(courseId, lessonIndex) {
    const course = this.getCourse(courseId);
    if (!course) return null;
    const idx = parseInt(lessonIndex);
    const next = idx + 1;
    if (next >= course.lessons.length) return null;
    return { ...course.lessons[next], index: next, course: course };
  },

  getPrevLesson(courseId, lessonIndex) {
    const course = this.getCourse(courseId);
    if (!course) return null;
    const idx = parseInt(lessonIndex);
    const prev = idx - 1;
    if (prev < 0) return null;
    return { ...course.lessons[prev], index: prev, course: course };
  }
};

// Build index immediately
ITV_DATA.buildSearchIndex();

