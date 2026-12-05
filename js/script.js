/* =========================================================
   Esha Israr – Portfolio script (vanilla JS, no dependencies)
   ========================================================= */

/* ---------------------------------------------------------
   1) EDIT ME – personal settings
   --------------------------------------------------------- */
const SETTINGS = {
  // Paste your real LinkedIn profile URL between the quotes, e.g. "https://www.linkedin.com/in/your-name"
  linkedinUrl: "https://www.linkedin.com/in/eshaisrar08",
  email: "eesha.israr08@gmail.com",
  // Set to true AFTER you have added your CV as assets/documents/resume.pdf.
  // (While false, the Download CV button shows a friendly message instead of a 404 page.)
  cvAvailable: true
};

/* ---------------------------------------------------------
   2) EDIT ME – CERTIFICATES (course certificates)
   1. Put the image in the matching folder under assets/images/certificates/
      (10pearls, internship, university, coursera or other).
   2. Add one entry below. Supported: .jpg .jpeg .png .webp
   Entries whose image file is missing are skipped automatically
   (no broken images, no empty cards).
   "category" becomes a filter button once you have 2+ categories.
   (The internship completion certificate is NOT listed here – it appears inside
   the Experience section, see EXPERIENCE_CERTIFICATE below.)

   Templates to copy (remove the // in front of each line):
   --------------------------------------------------------- */
/* HOMEPAGE CAROUSEL: shows only the certificates whose "category" equals this text. */
const CERT_HOME_CATEGORY = "Software Quality Assurance & Testing";

/* CERTIFICATIONS PAGE (certifications.html): the headings, in order, and which "category" values
   (exactly as written in the entries below) belong under each heading. A category that is not
   listed here still appears, in an extra section named after the category. */
const CERT_GROUPS = [
  { title: "Software Quality Assurance & Testing",       categories: ["Software Quality Assurance & Testing"] },
  { title: "AI & Productivity",                          categories: ["Google Certifications & AI Productivity"] },
  { title: "Software Development & Technical Skills",    categories: ["Software Development & Technical Skills", "GDSC", "MLSA"] },
  { title: "Cybersecurity & Professional Development",   categories: ["Cyber Security", "Workshops, Competitions & Event Achievements"] }
];

const CERTIFICATES = [
  // ---- 10Pearls QA training certificates ----
  {
    title: "QA Fundamentals",
    issuer: "10Pearls University",
    category: "Software Quality Assurance & Testing",
    date: "27 Dec 2024",                                   // optional: any text, e.g. "2025" or "Jan – Mar 2025"
    description: "Developed foundational knowledge of Software Quality Assurance, including SDLC, STLC, testing methodologies, test planning, test case design, defect management, and test documentation.",
    image: "assets/images/certificates/10pearls/QA Fundamentals Certificate.jpg"
  },
  {
    title: "Introduction to API Testing with Postman",
    issuer: "10Pearls University",
    category: "Software Quality Assurance & Testing",
    date: "28 Dec 2024",                                   // optional: any text, e.g. "2025" or "Jan – Mar 2025"
    description: "Learned API testing fundamentals using Postman, including HTTP methods, request configuration, response validation, status codes, and testing REST API functionality.", 
    image: "assets/images/certificates/10pearls/API Testing with postman completion certificate_page-0001.jpg"
  },
  {
    title: "API Testing and Basic Overview of JMeter",
    issuer: "10Pearls University",
    category: "Software Quality Assurance & Testing",
    date: "29 Dec 2024",                                   // optional: any text, e.g. "2025" or "Jan – Mar 2025"
    description: "Gained introductory knowledge of API and performance testing using Apache JMeter, including test plan creation, request configuration, and understanding performance testing concepts.", 
    image: "assets/images/certificates/10pearls/API Testing and basic overview of JMeter Completion Certificate_pages-to-jpg-0001.jpg"
  },
  {
    title: "Test Case Management with Testworthy",
    issuer: "10Pearls University",
    category: "Software Quality Assurance & Testing",
    date: "27 Dec 2024",                                   
    description: "Learned to organize and manage software testing activities using Testworthy, including test case creation, test suite organization, test execution tracking, and test documentation.", 
    image: "assets/images/certificates/10pearls/Testworthy software course completion certificate_page-0001.jpg"
  },
  {
    title: "Test Automation with Cypress Part 1",
    issuer: "10Pearls University",
    category: "Software Quality Assurance & Testing",
    date: "27 July 2025",                                   
    description: "Acquired practical knowledge of end-to-end web automation using Cypress, including writing automated test scripts, interacting with web elements, implementing assertions, and validating application behavior.", 
    image: "assets/images/certificates/10pearls/Test Automation with Cypress – Part I_Course Completion Certificate_page-0001.jpg"
  },
  {
    title: "Automation with Selenium WebDriver and TestNG",
    issuer: "10Pearls University",
    category: "Software Quality Assurance & Testing",
    date: "3 August 2025",                                   
    description: "Developed foundational skills in browser automation using Selenium WebDriver and TestNG, including web element interaction, test case automation, assertions, test execution, and automation framework concepts.", 
    image: "assets/images/certificates/10pearls/Automation With Selenium Web Driver and TestNg_page-0001.jpg"
  },
  {
    title: "Google Prompting Essentials",
    issuer: "Google",
    category: "Google Certifications & AI Productivity",
    date: "September 2025",                                   
    description: "Learned the fundamentals of effective prompt writing, including structuring instructions, refining prompts, and using generative AI to support everyday tasks and improve productivity.", 
    image: "assets/images/certificates/coursera/GooglePromptingEssentials.jpg"
  },
  {
    title: "Speed Up Data Analysis and Presentation Building",
    issuer: "Google",
    category: "Google Certifications & AI Productivity",
    date: "September 2025",                                   
    description: "Explored how AI prompting techniques can support data analysis, organize information, extract insights, and streamline the creation of presentations.", 
    image: "assets/images/certificates/coursera/SpeedUpDataAnalysisAndPresentationBuilding.jpg"
  },
  {
    title: "Design Prompts for Everyday Work Tasks",
    issuer: "Google",
    category: "Google Certifications & AI Productivity",
    date: "September 2025",                                   
    description: "Learned to design practical prompts for everyday professional tasks, using clear instructions and structured approaches to improve AI-assisted workflows.", 
    image: "assets/images/certificates/coursera/DesignPromptsForEverydayWorkTasks.jpg"
  },
  {
    title: "Start Writing Prompts Like a Pro",
    issuer: "Google",
    category: "Google Certifications & AI Productivity",
    date: "September 2025",                                   
    description: "Developed prompt-writing skills by learning how to create clear, specific, and structured prompts to generate more relevant and useful AI responses.", 
    image: "assets/images/certificates/coursera/StartWritingPromptslikeaPro.jpg"
  },
  {
    title: "Front-End Web Development Using JavaScript and React.js",
    issuer: "DevTown",
    category: "Software Development & Technical Skills",
    date: "2023",                                   
    description: "Gained introductory experience in frontend web development, exploring JavaScript and React.js alongside HTML and CSS to understand interactive and component-based web development.", 
    image: "assets/images/certificates/other/Googlecertificate(front end with js).jpg"
  },
  {
    title: "7 Days HTML & CSS BootCamp",
    issuer: "DevTown",
    category: "Software Development & Technical Skills",
    date: "2023",                                   
    description: "Built foundational knowledge of frontend development through practical learning of HTML structure, CSS styling, webpage layouts, and basic web design principles.", 
    image: "assets/images/certificates/other/GoogleCertificate(in google drive clone by devtown).jpg"
  },
  {
    title: "Getting Started with Microsoft Excel",
    issuer: "Coursera",
    category: "Software Development & Technical Skills",
    date: "19 September 2023",                                   
    description: "Learned the fundamentals of Microsoft Excel, including spreadsheet organization, data entry, basic formulas, formatting, and working with structured data.", 
    image: "assets/images/certificates/coursera/MicrosoftExcel.jpg"
  },
  {
    title: "Command Line Basics in Linux",
    issuer: "Coursera",
    category: "Software Development & Technical Skills",
    date: "20 September 2023",                                   
    description: "Developed introductory Linux command-line skills, including navigating directories, managing files, executing basic commands, and understanding terminal-based workflows.", 
    image: "assets/images/certificates/coursera/CommandLineBasicsInLinux.jpg"
  },
  {
    title: "Web Security Bootcamp",
    issuer: "Google Developer Student Clubs, Sindh Agriculture University Tandojam",
    category: "Cyber Security",
    date: "16 April 2023",   
    description:"Gained introductory exposure to web security concepts, common web vulnerabilities, and the importance of secure web application development.",                                
    image: "assets/images/certificates/other/WEB SECURITY.png"
  },
  {
    title: "Cyber Security Skills Workshop",
    issuer: "JUW",
    category: "Cyber Security",
    date: "11 May 2024",                                   
    image: "assets/images/certificates/university/CyberSecurity.jpg"
  },
  {
    title: "Women Cyber Warrior Challenge",
    issuer: "JUW",
    category: "Workshops, Competitions & Event Achievements",
    date: "22 November 2024",   
    description:"Participated in the Women Cyber Warrior Challenge at ICYDD 2024 and advanced to the finalist stage, demonstrating interest and engagement in cybersecurity challenges.",                                
    image: "assets/images/certificates/university/Hackathon.png"
  },
  {
    title: "JTECH 2026 – Project Idea Presentation",
    issuer: "JUW",
    category: "Workshops, Competitions & Event Achievements",
    date: "8 January 2026",   
    description:"Presented the project idea for Masar-Al-Shifa, an AI-powered health and fitness platform, and received a Certificate of Appreciation in recognition of the presentation.",                                
    image: "assets/images/certificates/university/EshaIsrar_Certificates_page-0003.png"
  },
  {
    title: "JTECH 2022 – Event Volunteer",
    issuer: "JUW",
    category: "Workshops, Competitions & Event Achievements",
    date: "11 February 2023",   
    description:"Volunteered at JTECH, contributing to the university's technical event and gaining experience in event participation and teamwork.",                                
    image: "assets/images/certificates/university/Certificate of JTECH2022.jpg"
  },
  {
    title: "Front-End Web Development Using HTML and CSS",
    issuer: "devTown",
    category: "GDSC",
    date: "2022",                                   
    image: "assets/images/certificates/other/GoogleCertificate(in google drive clone by devtown).jpg"
  },
  {
    title: "Front-End Web Development Using React and javascript",
    issuer: "devTown",
    category: "GDSC",
    date: "2022",                                   
    image: "assets/images/certificates/other/Googlecertificate(front end with js).jpg"
  },
  {
    title: "Front-End Web Development Using React and javascript",
    issuer: "devTown",
    category: "MLSA",
    date: "2022",                                   
    image: "assets/images/certificates/other/Microsoft Certificate(in google drive clone by devtown).jpg"
  },
  {
    title: "Front-End Web Development Using HTML and CSS",
    issuer: "devTown",
    category: "MLSA",
    date: "2022",                                   
    image: "assets/images/certificates/other/MicrosoftstudentAmbessedorcertificate(front end with js).jpg"
  },

  
];

/* The 10Pearls internship completion certificate, shown inside the Experience card.
   Change "image" if you rename/replace the file. Hidden automatically if the file is missing. */
const EXPERIENCE_CERTIFICATE = {
  title: "10Pearls Shine Internship Program – Certificate of Completion",
  issuer: "10Pearls",
  image: "assets/images/certificates/internship/10p-shine-qa-certificate.webp"
};

/* ---------------------------------------------------------
   3) EDIT ME – ACHIEVEMENTS & AWARDS PHOTOS
   1. Put the photo in the matching folder under assets/images/achievements/
      (awards, presentations, hackathons, leadership, university-events).
   2. Add one entry below. Keep titles/descriptions factual.
   - "image": one photo.   - "images": [ "a.jpg", "b.jpg" ] for several photos of the same event.
   Entries whose image file is missing are skipped automatically.
   --------------------------------------------------------- */
const ACHIEVEMENTS = [
  {
    title: "Award of Appreciation – Team Masar-Al-Shifa",
    organization: "JTECH 2026 · Jinnah University for Women",
    category: "FYP",
    description: "Presented to Team Masar-Al-Shifa by the Department of Computer Science and Software Engineering (February 6–7, 2026).",
    image: "assets/images/achievements/awards/jtech-2026-award-masar-al-shifa.webp"
  },
  {
    title: "Oral Presenter",
    organization: "International Conference on Cybersecurity and Digital Defense",
    category: "Presentations",
    description: "Oral Presenter award, November 22–23, 2024, Department of Computer Science and Software Engineering, Jinnah University for Women.",
    image: "assets/images/achievements/presentations/icydd-2024-oral-presenter.webp"
  },
  {
    title: "Poster Presenter",
    organization: "6th International Conference on Biological Research and Applied Science (IBRAS)",
    category: "Presentations",
    description: "Poster presenter at IBRAS, Faculty of Science, Jinnah University for Women (January 20–22, 2026).",
    image: "assets/images/achievements/presentations/ibras-2026-poster-presenter.webp"
  },
  {
    title: "Senior Head Videography – Award of Appreciation",
    organization: "JTECH 2025 · JTECH Video Team",
    category: "Leadership",
    description: "Award of Appreciation from the Department of Computer Science and Software Engineering (February 7–8, 2025).",
    image: "assets/images/achievements/leadership/jtech-2025-senior-head-videography.webp"
  },
  {
    title: "Videography Team – Award of Appreciation",
    organization: "JTECH 2024 · JTECH Video Team",
    category: "Leadership",
    description: "Award of Appreciation from the Department of Computer Science and Software Engineering (February 16–17, 2024).",
    image: "assets/images/achievements/leadership/jtech-2024-videography-team.png"
  },

  // ---- Template: add ITCN ASIA, hackathon and research photos here ----
  // {
  //   title: "Final Year Project Presentation",
  //   organization: "ITCN ASIA",
  //   category: "Presentations",
  //   description: "Presented the Masar-Al-Shifa final year project at ITCN ASIA.",
  //   images: ["assets/images/achievements/presentations/itcn-1.jpg", "assets/images/achievements/presentations/itcn-2.jpg"]
  // },
];

/* ---------------------------------------------------------
   4) EDIT ME – THINGS I'VE BUILT (academic projects)
   Text lives here; images go in assets/images/projects/<project-folder>/,
   reports go in assets/documents/projects/.

   IMAGES – as many as you like per project (0, 1 or many):
     images: [
       "assets/images/projects/car-rental/home.png",                                   // short form
       { src: "assets/images/projects/car-rental/er.png", caption: "ER diagram", fit: "contain" }
     ]
     fit: "contain" (default) shows the whole image uncropped – best for diagrams and screenshots.
          "cover"   fills the frame (crops edges) – only for photos where that looks better.
     Images that don't exist are skipped; with 2+ images the card gets arrows + thumbnails.

   DOCUMENTS – optional PDF / Word reports (links appear ONLY if the file exists):
     documents: [
       { type: "pdf",  label: "View Project Report",        src: "assets/documents/projects/car-rental-report.pdf" },
       { type: "docx", label: "Download Documentation",     src: "assets/documents/projects/car-rental-report.docx" }
     ]
     PDFs open in a new browser tab; Word files download.
   --------------------------------------------------------- */
const BUILT_PROJECTS = [
  {
    title: "Masar-Al-Shifa – AI-Powered Healthcare & Fitness Platform",
    category: "Final Year Project",
    period: "2025–2026",
    role: "Project Lead | Frontend Developer | Backend Developer | UI/UX Designer | Tester",
    featured: true,
    description: [
      "Masar-Al-Shifa is an AI-powered healthcare and fitness platform developed to bring allopathic and homeopathic treatment perspectives together while combining healthcare information and fitness management tools in one application.",
      "Its features include AI-assisted symptom analysis, risk classification, different treatment perspectives, a health chatbot, food interaction checking, and health and fitness tracking.",
      "As project lead, I coordinated team activities and contributed to frontend and backend development, UI/UX design, and testing. The project was developed collaboratively and presented at JTECH 2026."
    ],
    technologies: ["React", "React Native", "Node.js", "Express.js", "Firebase", "Gemini 2.5 Flash", "LangChain", "RAG"],
    lists: [
      { title: "Key features", items: ["AI-assisted symptom analysis and risk classification", "Allopathic and homeopathic treatment perspectives", "AI health chatbot with Retrieval-Augmented Generation (RAG)", "Food interaction checking", "Personalized health profiles considering medical history and allergies", "Health and fitness dashboard and tracking", "Appointment management", "User authentication and profile management"] }
    ],
    images: [
      // Add app screenshots, UI designs, diagrams and team photos in assets/images/projects/masar-al-shifa/
      { src: "assets/images/projects/masar-al-shifa/web/Login Page.png", caption: "LoginPage for web"},
      { src: "assets/images/projects/masar-al-shifa/web/Registration.png", caption: "Registration Page for web"},
      { src: "assets/images/projects/masar-al-shifa/web/Dashboard.png", caption: "User Dashboard for web", fit:"contan" },
      { src: "assets/images/projects/masar-al-shifa/web/Setting Page.png", caption: "Settings Page for web" },
      { src: "assets/images/projects/masar-al-shifa/mobile/WhatsApp Image 2026-01-14 at 9.33.44 PM.jpeg", caption: "Registration Page for mobile",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/WhatsApp Image 2026-01-14 at 9.33.45 PM (1).jpeg", caption: "Registration Page for mobile",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/home.jpg", caption: "Home Page for mobile",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/chatbot.jpg", caption: "Chatbot",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/Screenshot_20251231_154120_Expo Go.jpg", caption: "Admin View",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/Screenshot_20251220_125339_Expo Go.jpg", caption: "Food food interaction",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/Screenshot_20251223_120534_Expo Go.jpg", caption: "Water intake",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/Screenshot_20251231_144033_Expo Go.jpg", caption: "Feedback",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/Screenshot_20260105_143536_Expo Go.jpg", caption: "Statistics",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/WhatsApp Image 2026-01-14 at 9.33.37 PM.jpeg", caption: "Statistics",  },
      { src: "assets/images/projects/masar-al-shifa/mobile/stepcounter.jpg", caption: "Step Counter",  },
    ],
    documents: [
      // { type: "pdf", label: "View Project Report", src: "assets/documents/projects/masar-al-shifa-report.pdf" },
    ]
  },
  {
    title: "Masar-Al-Shifa – Relational Database Design & SQL Migration",
    category: "Advanced Database Systems",
    role: "Database Design | Development | Testing",
    description: [
      "As part of our Advanced Database Systems course, our team worked on converting the original Masar-Al-Shifa database from Firebase to a relational SQL database.",
      "The project involved reviewing the existing data structure, designing relational schemas, establishing table relationships, and adapting the web application to work with the new database. It gave me practical experience with relational database design, foreign keys, and data integrity."
    ],
    technologies: ["React", "PHP 8.2", "MariaDB", "SQL", "Apache", "phpMyAdmin"],
    lists: [
      { title: "Key contributions", items: ["Analyzed the existing Firebase data structure", "Designed relational database schemas and tables", "Established primary and foreign key relationships", "Implemented referential integrity and cascading operations", "Worked with SQL and MariaDB", "Adapted the web application to use the new relational database", "Worked with user profiles, appointments, chatbot history, messages, and prediction records"] },
      { title: "Key concepts", items: ["Relational database design and data integrity", "Three-tier architecture"] }
    ],
    images: [
      { src: "assets/images/projects/sql-migration/16.png", caption: "Database"},
      { src: "assets/images/projects/sql-migration/Sequence_Diagram.png", caption: "Sequence diagram"},
      { src: "assets/images/projects/sql-migration/ClassDiagram.png", caption: "Class diagram"},
    ],
    documents: [
     { type: "pdf", label: "View Project Report", src: "assets/documents/projects/Masar-al-Shifa_ADBMS_ProjectReport.pdf" },
    ]
  },
  {
    title: "Car Rental Management System",
    category: "Database Systems",
    period: "November 2023 – December 2024",
    description: [
      "A dynamic web-based car rental system developed to manage vehicles, customer reservations, and administrative operations.",
      "Users could browse luxury and regular vehicles, view car details, and make reservations with drivers. The administrative side supported the management of vehicles, users, and bookings.",
      "The project developed from a static database structure into a dynamic application, allowing vehicle availability, reservations, and user information to be updated through the system."
    ],
    technologies: ["HTML5", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    lists: [
      { title: "Key features", items: ["Vehicle browsing and category selection", "Car details and booking functionality", "Add-to-cart functionality", "Administrative management of vehicles and reservations", "User and booking data management", "Dynamic database updates"] },
      { title: "Key concepts", items: ["Database planning and design", "ER diagrams and flowcharts", "Frontend and backend integration", "Dynamic data management", "CRUD operations"] }
    ],
    images: [
      { src: "assets/images/projects/car-rental/login.jpg", caption: "login page"},
      { src: "assets/images/projects/car-rental/index.jpg", caption: "home page"},
      { src: "assets/images/projects/car-rental/crcollection.jpg", caption: "collection"},
      { src: "assets/images/projects/car-rental/luxury.jpg", caption: "gallery"},
      { src: "assets/images/projects/car-rental/cart.jpg", caption: "add to cart page"},
      { src: "assets/images/projects/car-rental/adminpanel.jpg", caption: "admin panel"},
      { src: "assets/images/projects/car-rental/availabledrivers.jpg", caption: "available drivers"},
      { src: "assets/images/projects/car-rental/aboutus.jpg", caption: "about us page"},
    ],
    documents: [
      { type: "pdf", label: "View Project Report", src: "assets/documents/projects/Xplore - Section-B_DB Project Report.pdf" },
    ]
  },
  {
    title: "Hospital Management System",
    category: "Object-Oriented Programming",
    period: "November–December 2022",
    description: [
      "A Java application developed to apply object-oriented programming concepts to a hospital management scenario.",
      "The system included three modules: Admin, Doctor, and Patient. These provided different functions for managing staff and appointments, accessing prescriptions, viewing patient records, and handling billing information."
    ],
    technologies: ["Java", "Object-Oriented Programming"],
    lists: [
      { title: "Key features", items: ["Admin module for managing doctors, staff, appointments, and records", "Doctor module for accessing personal records and managing prescriptions", "Patient module for viewing medical records, personal information, prescriptions, and billing details", "Organized storage and retrieval of hospital-related records"] }
    ],
    images: [
      { src: "assets/images/projects/hospital-management/HMS.jpg", caption: "HMS", fit:"content"},
    ],
    documents: [
      { type: "pdf", label: "View Project Report", src: "assets/documents/projects/HOSPITAL MANAGEMENT SYSTEM_Project_Report.pdf" },
    ]
  },
  {
    title: "Smart Wheelchair",
    category: "Digital Logic Design",
    period: "2022",
    description: [
      "A hardware-based academic project exploring how sensors and electronic components can support wheelchair mobility and safety.",
      "The prototype included obstacle detection that automatically stopped the wheelchair when an object was detected, Bluetooth-based mobile control, and an integrated torch. It provided practical experience with sensors, electronic components, and hardware integration."
    ],
    techLabel: "Components",
    technologies: ["Arduino UNO", "Obstacle Sensors", "Bluetooth Module", "Electronic Circuits"],
    lists: [
      { title: "Key features", items: ["Obstacle detection and automatic stopping", "Bluetooth connectivity for mobile application control", "Integrated torch for low-light conditions", "Arduino-based hardware integration"] }
    ],
    images: [
      { src: "assets/images/projects/smart-wheelchair/wheelchair.jpg", caption: "Wheel Chair", fit:"content"},
    ],
    documents: [
      { type: "pdf", label: "View Project Report", src: "assets/documents/projects/DLD_Project Report.pdf" },
    ]
  },
  // {
  //   title: "Movies, TV Shows & Dramas Dashboard",
  //   category: "Business Intelligence",
  //   description: [
  //     "A Tableau dashboard developed as part of university coursework to explore and present entertainment-related data.",
  //     "Through visualizations and interactive filters, the dashboard explored content genres, ratings, and release trends. The project introduced me to data exploration, visual storytelling, and presenting information through an interactive dashboard."
  //   ],
  //   techLabel: "Tools",
  //   technologies: ["Tableau", "Data Visualization", "Dashboard Design"],
  //   images: [
  //     // Add dashboard screenshots in assets/images/projects/tableau-dashboard/
  //   ],
  //   documents: []
  // }
];

/* =========================================================
   Everything below this line normally does not need editing
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const html = document.documentElement;

  /* ---------- Theme ---------- */
  const themeBtn = $("#theme-toggle");
  function applyTheme(t) {
    html.setAttribute("data-theme", t);
    themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light theme" : "Switch to dark theme");
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === "dark" ? "#1c0a22" : "#f7c2ca";
  }
  applyTheme(html.getAttribute("data-theme") === "dark" ? "dark" : "light");
  themeBtn.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try { localStorage.setItem("theme", next); } catch (e) { /* storage unavailable */ }
  });

  /* ---------- Navigation ---------- */
  const nav = $("#nav");
  const menu = $("#nav-menu");
  const burger = $("#nav-burger");
  const toTop = $("#to-top");

  function onScroll() {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 24);
    toTop.hidden = y < 700;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  function setMenu(open) {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) nav.classList.add("is-scrolled"); else onScroll();
  }
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  $$(".nav__link").forEach(a => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("click", e => {
    if (menu.classList.contains("is-open") && !menu.contains(e.target) && !burger.contains(e.target)) setMenu(false);
  });
  window.addEventListener("resize", () => { if (window.innerWidth > 960) setMenu(false); });

  // Highlight current section in the nav
  const links = $$(".nav__link");
  if ("IntersectionObserver" in window) {
    const secObs = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) {
          const id = en.target.id === "built" ? "projects" : en.target.id; // "Things I've Built" sits under the Projects tab
          links.forEach(l => l.classList.toggle("is-active", l.getAttribute("href") === "#" + id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(s => secObs.observe(s));
  }

  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  /* ---------- Scroll reveal (with stagger) ---------- */
  function setupReveal(root = document) {
    const items = $$(".reveal:not(.is-visible)", root);
    if (!("IntersectionObserver" in window) || reduceMotion) { items.forEach(i => i.classList.add("is-visible")); return; }
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach(en => {
        if (en.isIntersecting) { const t = en.target; t.classList.add("is-visible"); o.unobserve(t); setTimeout(() => t.style.setProperty("--d", "0ms"), 1000); } // stagger only applies to the entrance, not later hovers
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach(el => {
      const idx = Array.from(el.parentElement.children).indexOf(el);
      el.style.setProperty("--d", Math.min(idx, 6) * 70 + "ms");
      obs.observe(el);
    });
  }
  setupReveal();

  /* ---------- LinkedIn placeholder handling ---------- */
  const hasLinkedin = /^https?:\/\//i.test(SETTINGS.linkedinUrl);
  $$("[data-linkedin]").forEach(a => {
    if (hasLinkedin) {
      a.href = SETTINGS.linkedinUrl;
      if (a.tagName === "A" && a.textContent.trim().startsWith("[")) a.textContent = SETTINGS.linkedinUrl.replace(/^https?:\/\/(www\.)?/, "");
    } else {
      // No real URL yet: don't send visitors to a made-up profile.
      a.removeAttribute("target");
      a.setAttribute("href", "#contact");
      a.setAttribute("title", "LinkedIn link coming soon");
    }
  });

  /* ---------- CV button ---------- */
  const cvBtn = $("#cv-btn");
  if (cvBtn) cvBtn.addEventListener("click", e => {
    if (!SETTINGS.cvAvailable) { e.preventDefault(); toast("My CV will be available here soon. Please email me in the meantime."); }
  });

  /* ---------- Toast ---------- */
  function toast(msg) {
    let t = $("#toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "toast"; t.setAttribute("role", "status");
      t.style.cssText = "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:400;max-width:90vw;padding:14px 22px;border-radius:14px;background:#250e2c;color:#fff;box-shadow:0 14px 40px rgba(0,0,0,.35);font-size:.95rem;text-align:center";
      document.body.appendChild(t);
    }
    t.textContent = msg; t.hidden = false;
    clearTimeout(t._h); t._h = setTimeout(() => { t.hidden = true; }, 4500);
  }

  /* ---------- Project filter ---------- */
  const filterBtns = $$(".filter[data-filter]");
  const projects = $$(".project");
  filterBtns.forEach(btn => btn.addEventListener("click", () => {
    filterBtns.forEach(b => { b.classList.toggle("is-active", b === btn); b.setAttribute("aria-pressed", String(b === btn)); });
    const f = btn.dataset.filter;
    projects.forEach(p => {
      const show = f === "all" || p.dataset.category === f;
      p.hidden = !show;
      if (show) p.classList.add("is-visible");
    });
  }));
  filterBtns.forEach(b => b.setAttribute("aria-pressed", String(b.classList.contains("is-active"))));

  /* ---------- Lightbox (supports a set of images with prev/next) ---------- */
  const lb = $("#lightbox"), lbImg = $("#lightbox-img"), lbCap = $("#lightbox-cap"), lbClose = $("#lightbox-close");
  const lbPrev = $("#lightbox-prev"), lbNext = $("#lightbox-next");
  let lastFocus = null, lbSet = [], lbIndex = 0;
  function showLb() {
    const it = lbSet[lbIndex];
    lbImg.src = it.src; lbImg.alt = it.alt || it.caption || "";
    lbCap.textContent = (it.caption || "") + (lbSet.length > 1 ? "  (" + (lbIndex + 1) + " / " + lbSet.length + ")" : "");
    lbPrev.hidden = lbNext.hidden = lbSet.length < 2;
  }
  function openLightbox(set, index) {
    lastFocus = document.activeElement;
    lbSet = set; lbIndex = index || 0; showLb();
    lb.hidden = false; document.body.style.overflow = "hidden";
    lbClose.focus();
  }
  function stepLb(d) { if (lbSet.length > 1) { lbIndex = (lbIndex + d + lbSet.length) % lbSet.length; showLb(); } }
  function closeLightbox() {
    lb.hidden = true; lbImg.removeAttribute("src"); document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  lbClose.addEventListener("click", closeLightbox);
  lbPrev.addEventListener("click", () => stepLb(-1));
  lbNext.addEventListener("click", () => stepLb(1));
  lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lightbox__fig")) closeLightbox(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") stepLb(-1);
    else if (e.key === "ArrowRight") stepLb(1);
    else if (e.key === "Tab") { // keep focus inside the dialog
      const f = [lbClose, lbPrev, lbNext].filter(b => !b.hidden);
      e.preventDefault();
      const i = f.indexOf(document.activeElement);
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });

  /* ---------- Helpers: keep only images that actually load ---------- */
  function esc(s) { const d = document.createElement("div"); d.textContent = s == null ? "" : String(s); return d.innerHTML; }
  function probe(src) {
    return new Promise(res => { if (!src) return res(false); const i = new Image(); i.onload = () => res(true); i.onerror = () => res(false); i.src = src; });
  }
  // Resolves every item to the list of its images that exist; items with none are dropped.
  function withLoadableImages(items, getImages) {
    return Promise.all(items.map(async it => {
      const imgs = getImages(it);
      const ok = await Promise.all(imgs.map(i => probe(i.src)));
      const good = imgs.filter((_, k) => ok[k]);
      return good.length ? Object.assign({}, it, { _imgs: good }) : null;
    })).then(l => l.filter(Boolean));
  }
  function galleryFilters(box, items, onFilter) {
    const cats = Array.from(new Set(items.map(i => i.category).filter(Boolean)));
    if (cats.length < 2) return;
    box.hidden = false; box.innerHTML = "";
    ["All"].concat(cats).forEach((c, idx) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "filter" + (idx === 0 ? " is-active" : ""); b.textContent = c;
      b.setAttribute("aria-pressed", String(idx === 0));
      b.addEventListener("click", () => {
        $$(".filter", box).forEach(x => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-pressed", String(x === b)); });
        onFilter(c);
      });
      box.appendChild(b);
    });
  }

  /* ---------- Certificate & achievement galleries ---------- */
  function buildCards(container, items, isAchv, noReveal) {
    container.innerHTML = "";
    // one flat list for lightbox browsing
    const flat = [];
    items.forEach(it => it._imgs.forEach((im, k) => {
      flat.push({ src: im.src, alt: it.title, caption: [it.title, it.organization || it.issuer].filter(Boolean).join(" – ") });
      if (k === 0) it._flatIndex = flat.length - 1;
    }));
    items.forEach(it => {
      const org = it.organization || it.issuer;
      const card = document.createElement("button");
      card.type = "button"; card.className = "card" + (noReveal ? "" : " reveal"); card.dataset.category = it.category || "";
      card.setAttribute("aria-label", "View " + it.title);
      card.innerHTML =
        '<span class="card__img"><img loading="lazy" decoding="async" src="' + esc(it._imgs[0].src) + '" alt="' + esc(it.title) + '">' +
          (it._imgs.length > 1 ? '<span class="card__more">+' + (it._imgs.length - 1) + " more</span>" : "") + "</span>" +
        '<span class="card__body">' +
          (it.category ? '<span class="card__cat">' + esc(it.category) + "</span>" : "") +
          "<h3>" + esc(it.title) + "</h3>" +
          (org ? '<span class="card__org">' + esc(org) + "</span>" : "") +
          (it.date ? '<span class="card__date">' + esc(it.date) + "</span>" : "") +
          (it.description ? '<span class="card__desc">' + esc(it.description) + "</span>" : "") +
          '<span class="card__view">' + (isAchv ? "View photo" : "View certificate") + " &rarr;</span>" +
        "</span>";
      card.addEventListener("click", () => openLightbox(flat, it._flatIndex));
      container.appendChild(card);
    });
    if (!noReveal) setupReveal(container);
  }
  function setupGallery(data, galleryEl, filterEl, isAchv, emptyEl) {
    const normalize = it => (it.images || (it.image ? [it.image] : [])).map(s => ({ src: s }));
    withLoadableImages(data, normalize).then(items => {
      if (!items.length) { galleryEl.hidden = true; if (emptyEl) emptyEl.hidden = false; return; }
      if (emptyEl) emptyEl.hidden = true;
      buildCards(galleryEl, items, isAchv);
      galleryFilters(filterEl, items, c => $$(".card", galleryEl).forEach(card => {
        const show = c === "All" || card.dataset.category === c; card.hidden = !show; if (show) card.classList.add("is-visible");
      }));
    });
  }
  /* ---------- Certifications: homepage carousel (QA only) + certifications.html (all, by category) ---------- */
  const certImages = it => (it.images || (it.image ? [it.image] : [])).map(s => ({ src: s }));

  function setupCertCarousel() {
    const feature = $("#cert-feature"), track = $("#cert-track"), emptyEl = $("#cert-empty");
    const prev = $("#cert-prev"), next = $("#cert-next"), navBox = $("#cert-nav");
    if (!feature || !track) return;
    withLoadableImages(CERTIFICATES.filter(c => c.category === CERT_HOME_CATEGORY), certImages).then(items => {
      if (!items.length) { feature.hidden = true; if (emptyEl) emptyEl.hidden = false; return; }
      if (emptyEl) emptyEl.hidden = true;
      buildCards(track, items, false, true);
      const gap = () => parseFloat(getComputedStyle(track).columnGap) || 22;
      const stepSize = () => {
        const c = track.querySelector(".card"); if (!c) return track.clientWidth;
        const w = c.getBoundingClientRect().width + gap();
        return Math.max(1, Math.floor((track.clientWidth + gap() / 2) / w)) * w;   // one "page" of cards
      };
      const update = () => {
        const overflow = track.scrollWidth > track.clientWidth + 2;
        navBox.hidden = !overflow;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
      };
      const go = dir => track.scrollBy({ left: dir * stepSize(), behavior: reduceMotion ? "auto" : "smooth" });
      prev.addEventListener("click", () => go(-1));
      next.addEventListener("click", () => go(1));
      track.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      update(); setTimeout(update, 400);
    });
  }

  function setupCertPage() {
    const root = $("#cert-groups"), emptyEl = $("#cert-empty");
    if (!root) return;
    withLoadableImages(CERTIFICATES, certImages).then(items => {
      if (!items.length) { if (emptyEl) emptyEl.hidden = false; return; }
      const missing = CERTIFICATES.filter(c => !items.some(i => i.image === c.image && i.title === c.title)).map(c => c.title);
      if (missing.length) console.warn("Certificates hidden because their image file was not found:", missing);
      const used = new Set();
      const groups = CERT_GROUPS.map(g => ({ title: g.title, list: items.filter(i => { const hit = g.categories.includes(i.category); if (hit) used.add(i); return hit; }) }));
      const rest = items.filter(i => !used.has(i));          // categories not listed in CERT_GROUPS
      Array.from(new Set(rest.map(i => i.category || "Other"))).forEach(c => groups.push({ title: c, list: rest.filter(i => (i.category || "Other") === c) }));
      groups.filter(g => g.list.length).forEach(g => {
        const sec = document.createElement("section");
        sec.className = "cert-group";
        sec.setAttribute("aria-labelledby", "cg-" + g.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase());
        sec.innerHTML = '<header class="cert-group__head"><h2 class="cert-group__title" id="cg-' + g.title.replace(/[^a-z0-9]+/gi, "-").toLowerCase() + '">' + esc(g.title) +
          '</h2><span class="cert-group__n">' + g.list.length + (g.list.length === 1 ? " certificate" : " certificates") + '</span></header><div class="gallery"></div>';
        root.appendChild(sec);
        buildCards($(".gallery", sec), g.list, false);
      });
    });
  }
  setupCertCarousel();
  setupCertPage();
  if ($("#achv-gallery")) setupGallery(ACHIEVEMENTS, $("#achv-gallery"), $("#achv-filters"), true, null);

  /* ---------- Things I've Built ---------- */
  const builtGrid = $("#built-grid");
  const normImgs = list => (list || []).map(i => typeof i === "string" ? { src: i } : i);
  // A document link is shown only if the file really exists (no fake/dead links).
  function fileExists(src) {
    if (!src) return Promise.resolve(false);
    if (location.protocol === "file:") return Promise.resolve(true); // can't probe local files
    return fetch(src, { method: "HEAD" }).then(r => r.ok).catch(() => false);
  }
  const DOC_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8zM14 3v5h5M9 13h6M9 17h6"/></svg>';

  function builtCard(p) {
    const imgs = p._imgs || [];
    const docs = p._docs || [];
    const art = document.createElement("article");
    art.className = "built reveal" + (p.featured ? " built--feature" : "");
    let media = "";
    if (imgs.length) {
      media =
        '<div class="built__media" data-fit="' + esc(imgs[0].fit || "contain") + '">' +
          '<div class="built__stage">' +
            '<button class="built__view" type="button" aria-label="View larger: ' + esc(p.title) + '"><img loading="lazy" decoding="async" src="' + esc(imgs[0].src) + '" alt="' + esc(imgs[0].caption || p.title) + '"></button>' +
            (imgs.length > 1
              ? '<button class="built__nav built__nav--prev" type="button" aria-label="Previous image">&#8249;</button><button class="built__nav built__nav--next" type="button" aria-label="Next image">&#8250;</button><span class="built__count" aria-live="polite">1 / ' + imgs.length + "</span>"
              : "") +
          "</div>" +
          (imgs.length > 1
            ? '<div class="built__thumbs" role="group" aria-label="Project images">' + imgs.map((im, k) =>
                '<button class="built__thumb' + (k === 0 ? " is-active" : "") + '" type="button" aria-label="Show image ' + (k + 1) + ' of ' + imgs.length + '"><img loading="lazy" decoding="async" src="' + esc(im.src) + '" alt=""></button>').join("") + "</div>"
            : "") +
        "</div>";
    }
    const lists = (p.lists || []).map(l =>
      "<details><summary>" + esc(l.title) + "</summary><ul>" + l.items.map(i => "<li>" + esc(i) + "</li>").join("") + "</ul></details>").join("");
    const facts = (p.facts || []).length
      ? '<div class="built__facts">' + p.facts.map(f => "<span><b>" + esc(f.label) + ":</b> " + esc(f.value) + "</span>").join("") + "</div>" : "";
    const docLinks = docs.length
      ? '<div class="built__docs">' + docs.map(d => {
          const isPdf = (d.type || "").toLowerCase() === "pdf" || /\.pdf$/i.test(d.src);
          const label = d.label || (isPdf ? "View Project Report" : "Download Documentation");
          return '<a class="btn btn--primary btn--sm" href="' + esc(d.src) + '"' + (isPdf ? ' target="_blank" rel="noopener noreferrer"' : " download") + ">" + DOC_ICON + esc(label) + "</a>";
        }).join("") + "</div>" : "";
    art.innerHTML = media +
      '<div class="built__body">' +
        '<div class="built__meta"><span class="built__cat">' + esc(p.category) + "</span>" + (p.period ? '<span class="built__period">' + esc(p.period) + "</span>" : "") + "</div>" +
        "<h3>" + esc(p.title) + "</h3>" +
        (p.role ? '<p class="built__role"><b>My Role:</b> ' + esc(p.role) + "</p>" : "") +
        '<div class="built__desc">' + (p.description || []).map(d => "<p>" + esc(d) + "</p>").join("") + "</div>" +
        facts + lists +
        (p.technologies && p.technologies.length ? '<ul class="tags" aria-label="' + esc(p.techLabel || "Technologies") + '">' + p.technologies.map(t => "<li>" + esc(t) + "</li>").join("") + "</ul>" : "") +
        docLinks +
      "</div>";

    if (imgs.length) {
      let cur = 0;
      const mediaEl = $(".built__media", art), imgEl = $(".built__view img", mediaEl), count = $(".built__count", mediaEl);
      const thumbs = $$(".built__thumb", mediaEl);
      const set = imgs.map(i => ({ src: i.src, alt: i.caption || p.title, caption: i.caption ? p.title + " – " + i.caption : p.title }));
      const show = n => {
        cur = (n + imgs.length) % imgs.length;
        imgEl.src = imgs[cur].src; imgEl.alt = imgs[cur].caption || p.title;
        mediaEl.dataset.fit = imgs[cur].fit || "contain";
        if (count) count.textContent = (cur + 1) + " / " + imgs.length;
        thumbs.forEach((t, k) => { t.classList.toggle("is-active", k === cur); if (k === cur) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current"); });
      };
      $(".built__view", mediaEl).addEventListener("click", () => openLightbox(set, cur));
      const pv = $(".built__nav--prev", mediaEl), nx = $(".built__nav--next", mediaEl);
      if (pv) { pv.addEventListener("click", () => show(cur - 1)); nx.addEventListener("click", () => show(cur + 1)); }
      thumbs.forEach((t, k) => t.addEventListener("click", () => show(k)));
    }
    return art;
  }
  // Projects are always shown; only their images and documents are checked for existence.
  if (builtGrid) Promise.all(BUILT_PROJECTS.map(async p => {
    const imgs = normImgs(p.images);
    const okImgs = await Promise.all(imgs.map(i => probe(i.src)));
    const docs = p.documents || [];
    const okDocs = await Promise.all(docs.map(d => fileExists(d.src)));
    return Object.assign({}, p, { _imgs: imgs.filter((_, k) => okImgs[k]), _docs: docs.filter((_, k) => okDocs[k]) });
  })).then(list => {
    list.forEach(p => builtGrid.appendChild(builtCard(p)));
    setupReveal(builtGrid);
  });

  /* ---------- Internship certificate inside the Experience card ---------- */
  (function () {
    const box = $("#exp-cert"), slot = $("#exp-cert-slot");
    if (!box || !slot || !EXPERIENCE_CERTIFICATE || !EXPERIENCE_CERTIFICATE.image) return;
    probe(EXPERIENCE_CERTIFICATE.image).then(ok => {
      if (!ok) return; // file not added yet: nothing is shown
      const c = EXPERIENCE_CERTIFICATE;
      const card = document.createElement("button");
      card.type = "button"; card.className = "card";
      card.setAttribute("aria-label", "View " + c.title);
      card.innerHTML =
        '<span class="card__img"><img loading="lazy" decoding="async" src="' + esc(c.image) + '" alt="' + esc(c.title) + '"></span>' +
        '<span class="card__body"><h3>' + esc(c.title) + "</h3>" +
        (c.issuer ? '<span class="card__org">' + esc(c.issuer) + "</span>" : "") +
        '<span class="card__view">View certificate &rarr;</span></span>';
      card.addEventListener("click", () => openLightbox([{ src: c.image, alt: c.title, caption: c.title + (c.issuer ? " – " + c.issuer : "") }], 0));
      slot.appendChild(card); box.hidden = false;
    });
  })();

  /* ---------- Hero typing line (skipped for reduced motion) ---------- */
  (function () {
    const el = $("#typed"), p = $("#hero-focus");
    if (!el || !p) return;
    const full = el.textContent;
    if (reduceMotion) return; // keep the static text
    p.style.minHeight = p.offsetHeight + "px"; // reserve final height so the layout doesn't jump
    el.textContent = "";
    const caret = document.createElement("span");
    caret.className = "typed-caret"; caret.setAttribute("aria-hidden", "true");
    p.appendChild(caret);
    let i = 0;
    function tick() {
      i++; el.textContent = full.slice(0, i);
      if (i < full.length) setTimeout(tick, 55 + Math.random() * 45);
    }
    setTimeout(tick, 900);
  })();

  /* ---------- Contact form (mailto – works on static hosting) ---------- */
  const form = $("#contact-form");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#cf-name"), email = $("#cf-email"), msg = $("#cf-message");
    let ok = true;
    [name, email, msg].forEach(f => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value.trim()));
      f.classList.toggle("invalid", bad); if (bad) ok = false;
    });
    if (!ok) { $("#cf-note").textContent = "Please fill in all fields with valid details."; return; }
    const subject = "Portfolio message from " + name.value.trim();
    const body = msg.value.trim() + "\n\n— " + name.value.trim() + " (" + email.value.trim() + ")";
    window.location.href = "mailto:" + SETTINGS.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    $("#cf-note").textContent = "Your email app should open with the message ready. If it doesn't, write to " + SETTINGS.email + " directly.";
  });

  /* ---------- Footer year ---------- */
  const y = $("#year"); if (y) y.textContent = new Date().getFullYear();
})();
