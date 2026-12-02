/**
 * AISRI — Central Research Data Store
 * Single source of truth for projects, themes, FAQs, team, and publications.
 */
window.AISRI_DATA = {
  initiative: {
    shortName: "AISRI",
    fullName: "AI and Society Research Initiative",
    projectTitle: "Understanding the Impact of Artificial Intelligence on Human Life and Work",
    tagline: "Faculty-led empirical research at IIM Jammu exploring how AI is reshaping classrooms, codebases, startups, and everyday work.",
    contactEmail: "jai@iimj.ac.in",
    ethicsEmail: "jai@iimj.ac.in",
    location: "Indian Institute of Management Jammu (IIM Jammu)"
  },

  subprojects: [
    {
      id: "students",
      number: "Project 1",
      slug: "subprojects/students.html",
      title: "AI and Students",
      shortTitle: "Students",
      color: "#1a73e8",
      tint: "#e8f0fe",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
      targetSummary: "College and high school students",
      introduction: "From late-night exam prep to coding and essay outlines, AI has quickly become an always-on study partner. This project explores when AI sharpens understanding and curiosity—and when quick answers quietly replace deep learning.",
      objectives: [
        "Measure how often and where high school and college students turn to AI tools.",
        "Evaluate how AI affects conceptual understanding, grades, and study efficiency.",
        "Examine the trade-off between convenience and independent critical thinking or problem-solving.",
        "Understand how clear institutional rules feel—and how students view AI's impact on their future careers."
      ],
      eligibility: [
        "Undergraduate, postgraduate, doctoral, or diploma/college students across any discipline.",
        "High school students (Grades 9–12 or equivalent).",
        "Both frequent AI users and students who rarely or never use AI."
      ],
      themes: [
        "AI adoption in education",
        "ChatGPT & Gemini in daily study",
        "Academic performance & speed",
        "Critical thinking & retention",
        "Creativity & problem-solving",
        "Academic integrity & reliance",
        "Career readiness & employability",
        "Student expectations"
      ],
      researchQuestions: [
        "Which study tasks (concept explanations, summarizing, drafting, coding, exam prep) rely most on AI?",
        "How do students tell the difference between helpful scaffolding and over-reliance?",
        "Does regular AI use boost analytical confidence, or make unassisted problem-solving harder?",
        "How clear are school and university AI policies, and how do students expect AI to shape entry-level jobs?"
      ],
      ethicsNote: null,
      privacyStatement: "Participation is voluntary and completely anonymous—no names, roll numbers, or email addresses are collected, and findings are reported only in aggregate.",
      faqs: [
        {
          q: "Do I need technical knowledge of AI to participate?",
          a: "Not at all. Whether you use AI tools daily, occasionally, or never, your perspective helps build an accurate picture."
        },
        {
          q: "Will my school, college, or instructors see my answers?",
          a: "No. We do not collect names, student IDs, or emails, so individual responses cannot be traced."
        },
        {
          q: "How long does the survey take?",
          a: "About 4–5 minutes."
        }
      ]
    },
    {
      id: "school-teachers",
      number: "Project 2",
      slug: "subprojects/school-teachers.html",
      title: "AI and School Teachers",
      shortTitle: "School Teachers",
      color: "#1e8e3e",
      tint: "#e6f4ea",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      targetSummary: "Primary, middle, and high school educators",
      introduction: "K–12 educators are navigating AI on two fronts at once: using it to lighten lesson prep while rethinking homework in a world of instant answers. This project captures what actually works—and what creates extra friction—inside real classrooms.",
      objectives: [
        "Map how teachers use AI for lesson planning, worksheets, rubrics, and differentiated instruction.",
        "Measure whether AI cuts administrative workload or adds new fact-checking overhead.",
        "Identify gaps in formal teacher training and school-level AI guidance.",
        "Understand how educators are adapting homework and assessments as student AI access grows."
      ],
      eligibility: [
        "Practicing primary, middle, secondary, or senior-secondary school teachers (public, private, or international).",
        "Educators across sciences, math, languages, humanities, arts, computing, and special education."
      ],
      themes: [
        "Classroom AI adoption",
        "Lesson planning & rubrics",
        "Teacher workload & time saved",
        "Personalised learning",
        "Assessment redesign",
        "Teacher training & AI literacy",
        "Student dependency concerns",
        "Future of teaching"
      ],
      researchQuestions: [
        "Does AI genuinely save preparation time, or does verifying generated materials offset the gains?",
        "How effectively can AI help tailor lessons for classrooms with diverse learning speeds?",
        "What practical training do teachers need most to evaluate AI outputs confidently?",
        "How are teachers shifting toward in-class, oral, or project assessments in response to AI?"
      ],
      ethicsNote: null,
      privacyStatement: "Responses are strictly anonymous—no personal or school names are requested, and findings are published solely as statistical summaries.",
      faqs: [
        {
          q: "Can teachers who don't use AI in class still participate?",
          a: "Yes. Understanding skepticism, barriers, and institutional gaps is just as valuable as tracking active adoption."
        },
        {
          q: "Does the survey ask for my school's name?",
          a: "No. We only ask broad context such as grade level and primary subject area."
        },
        {
          q: "How will the study findings be shared?",
          a: "Summary reports and insights will be published openly in the Publications section to inform schools and educator training."
        }
      ]
    },
    {
      id: "university-professors",
      number: "Project 3",
      slug: "subprojects/university-professors.html",
      title: "AI and University Professors",
      shortTitle: "University Professors",
      color: "#8430ce",
      tint: "#f3e8fd",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
      targetSummary: "University faculty, lecturers, and academic researchers",
      introduction: "Universities are simultaneously rethinking how courses are taught, how theses are supervised, and how scholarship is produced. This project examines how faculty balance faster research workflows against citation errors, originality, and evolving academic norms.",
      objectives: [
        "Track AI adoption across lecture design, rubric creation, and student supervision.",
        "Assess how AI influences coding, literature synthesis, manuscript drafting, and research speed.",
        "Examine faculty perspectives on scholarly rigor, hallucinated citations, and publishing norms.",
        "Document how departments are redesigning exams, vivas, and curricula for an AI-enabled era."
      ],
      eligibility: [
        "Assistant, associate, and full professors, lecturers, teaching fellows, and postdoctoral researchers.",
        "Faculty across STEM, social sciences, management, law, medicine, and humanities."
      ],
      themes: [
        "AI in teaching & research",
        "Syllabus & exam redesign",
        "Research productivity & writing",
        "Critical thinking & originality",
        "Curriculum integration",
        "Higher-education pedagogy",
        "Publishing & disclosure norms",
        "Future of faculty roles"
      ],
      researchQuestions: [
        "How do faculty weigh efficiency gains in coding and drafting against risks of hallucination and homogenized prose?",
        "Which assessment formats—proctored exams, oral defenses, or process-tracked projects—are gaining ground?",
        "Where do disciplines agree or diverge on disclosing AI assistance in academic publishing?",
        "How do faculty expect teaching and research roles to evolve over the next five years?"
      ],
      ethicsNote: null,
      privacyStatement: "Responses are collected anonymously with no personal or institutional identifiers and analyzed strictly in aggregate.",
      faqs: [
        {
          q: "Are humanities and non-technical faculty eligible?",
          a: "Yes. Comparing perspectives across humanities, social sciences, management, and STEM is a central goal of this project."
        },
        {
          q: "Does the survey separate teaching use from research use?",
          a: "Yes. Separate questions examine classroom pedagogy/assessment and scholarly research workflows."
        },
        {
          q: "Will summary findings be shared openly?",
          a: "Yes. Working papers and summary findings will be published in the Publications section."
        }
      ]
    },
    {
      id: "coders",
      number: "Project 4",
      slug: "subprojects/coders.html",
      title: "AI and Coders / Software Developers",
      shortTitle: "Coders & Developers",
      color: "#007b83",
      tint: "#e4f7fb",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      targetSummary: "Software engineers, programmers, and technical builders",
      introduction: "AI coding assistants and agentic workflows hit software engineering before almost any other field. This project looks past the hype to measure real productivity gains, debugging overhead, code quality risks, and what happens to junior developer growth.",
      objectives: [
        "Measure real-world adoption of AI coding tools across roles and experience levels.",
        "Compare speedups in boilerplate generation against time spent reviewing and debugging AI code.",
        "Examine which engineering skills—architecture, specification, testing—are rising in value.",
        "Track developer views on junior hiring, skill atrophy, and 5-year career resilience."
      ],
      eligibility: [
        "Software engineers, full-stack/backend/frontend developers, data/ML engineers, DevOps/SREs, and QA engineers.",
        "Freelance programmers, open-source contributors, and technical trainees."
      ],
      themes: [
        "AI coding assistants & agents",
        "Net development velocity",
        "Code quality & debugging",
        "Shifting engineering skills",
        "Learning new stacks",
        "Junior hiring & headcount",
        "Reliance on generated code",
        "Developer career outlook"
      ],
      researchQuestions: [
        "After review and debugging overhead, do AI coding tools deliver a large speedup or mostly break even?",
        "Does heavy AI assistance weaken foundational debugging intuition among newer developers?",
        "Which competencies—architecture, domain modeling, security review—matter most now?",
        "How is AI shaping entry-level hiring and team sizing across software organizations?"
      ],
      ethicsNote: null,
      privacyStatement: "No code snippets, repository URLs, or employer names are collected. All responses are completely anonymous.",
      faqs: [
        {
          q: "Does the survey ask for code snippets or company details?",
          a: "No. Questions focus strictly on workflow practices, speed vs. review trade-offs, skill growth, and career outlook."
        },
        {
          q: "Can junior or self-taught developers participate?",
          a: "Yes. Comparing junior, mid-level, and senior engineers is essential for understanding how AI reshapes skill building."
        },
        {
          q: "How long does the developer survey take?",
          a: "About 4–5 minutes."
        }
      ]
    },
    {
      id: "entrepreneurs",
      number: "Project 5",
      slug: "subprojects/entrepreneurs.html",
      title: "AI and Entrepreneurs",
      shortTitle: "Entrepreneurs",
      color: "#b06000",
      tint: "#fef7e0",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>`,
      targetSummary: "Startup founders, SME owners, and business leaders",
      introduction: "Can a five-person startup now ship like a fifty-person company—or do cost, talent, and messy data hold most small businesses back? This project investigates where founders actually see ROI from AI and what barriers keep SMEs on the sidelines.",
      objectives: [
        "Map AI adoption across startups, MSMEs, solo founders, and family businesses.",
        "Measure where AI lowers operating costs or lets lean teams scale output.",
        "Pinpoint practical adoption barriers—cost, talent, data readiness, trust, and unclear ROI.",
        "Examine how AI influences hiring plans, decision-making, and competitive advantage."
      ],
      eligibility: [
        "Startup founders, co-founders, SME owners, solo entrepreneurs, and family-business leaders.",
        "Ventures across technology, retail, manufacturing, services, healthcare, education, and social enterprise."
      ],
      themes: [
        "AI in business operations",
        "Lean teams & scaling output",
        "Cost reduction & ROI",
        "Marketing, finance & support",
        "Strategic decision-making",
        "Adoption barriers in SMEs",
        "Hiring & org structure",
        "Competitive moat"
      ],
      researchQuestions: [
        "Which business functions—marketing, customer support, operations, or finance—deliver the clearest value?",
        "Does AI actually let startups grow revenue without proportional headcount growth?",
        "What keeps traditional SMEs from adopting AI even when off-the-shelf tools are inexpensive?",
        "When everyone has access to the same AI models, what still creates a durable competitive edge?"
      ],
      ethicsNote: null,
      privacyStatement: "No company names, financial statements, or trade secrets are collected. Participation is anonymous and reported strictly in aggregate.",
      faqs: [
        {
          q: "Is this survey only for AI startups?",
          a: "Not at all. Traditional businesses, retail/manufacturing SMEs, and non-AI firms are especially important to include."
        },
        {
          q: "Will revenue or sensitive business metrics be asked?",
          a: "No. We only ask broad indicators like industry sector and approximate team size."
        },
        {
          q: "Are non-adopters welcome to respond?",
          a: "Yes. Understanding why businesses decide not to adopt AI is just as important as studying active adopters."
        }
      ]
    },
    {
      id: "working-professionals",
      number: "Project 6",
      slug: "subprojects/working-professionals.html",
      title: "AI and Working Professionals",
      shortTitle: "Working Professionals",
      color: "#d93025",
      tint: "#fce8e6",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="13" x2="22" y2="13"/></svg>`,
      targetSummary: "Private, public-sector, and government employees",
      introduction: "From drafting memos and summarizing meetings to navigating corporate AI bans, everyday knowledge work is changing fast. This project captures how employees experience AI's real impact on workload intensity, work-life balance, reskilling, and job security.",
      objectives: [
        "Compare workplace AI adoption and rules across private firms, public enterprises, and government agencies.",
        "Test whether time saved on routine tasks improves work-life balance or raises workload expectations.",
        "Measure access to employer-sponsored reskilling versus informal self-learning.",
        "Understand how professionals view accountability, shifting job scopes, and 5-year career security."
      ],
      eligibility: [
        "Employees in private companies, public-sector enterprises, government departments, and non-profits.",
        "Professionals across operations, finance, HR, legal, policy, marketing, healthcare, and analytics."
      ],
      themes: [
        "AI in everyday workflows",
        "Workplace productivity",
        "Workload vs. work-life balance",
        "Corporate & public-sector policies",
        "Reskilling & training gaps",
        "Accountability for AI errors",
        "Job security outlook",
        "Future of knowledge work"
      ],
      researchQuestions: [
        "Does automating routine tasks give employees breathing room—or raise performance expectations?",
        "How sharply do AI access and governance differ between private firms and government agencies?",
        "Are employers investing in structured reskilling, or leaving workers to figure AI out on their own?",
        "Which roles feel augmented by AI versus exposed to displacement pressure?"
      ],
      ethicsNote: null,
      privacyStatement: "No employer names, employee IDs, or personal contact details are collected—ensuring candid responses remain completely anonymous.",
      faqs: [
        {
          q: "I work in a government or regulated office where AI is restricted—should I participate?",
          a: "Yes. Capturing where AI is restricted or blocked is essential for comparing sectors accurately."
        },
        {
          q: "Can my employer trace my responses?",
          a: "No. No personal or employer-identifying metadata is collected with your answers."
        },
        {
          q: "What kinds of professions are included?",
          a: "Any salaried or contracted professional across private, public, non-profit, or government organizations."
        }
      ]
    }
  ],

  team: [
    {
      role: "Principal Investigator (Economics & Future of Work)",
      name: "Dr. Jai Kamal",
      affiliation: "Assistant Professor, Economics & Business Environment — IIM Jammu",
      education: "Ph.D. (Economics), IIM Lucknow • MBA, University of Delhi • B.Tech. (CS), SASTRA University",
      focus: "Assistant Professor in the Economics area at IIM Jammu working at the intersection of data science and economics. His research examines the economics of education, labor economics, and the effect of government policies on educational and labor market outcomes, with publications in Public Choice and the Journal of Human Capital. Previously served as a Junior Research Fellow at UNESCO-MGIEP on the Inclusive Wealth Report.",
      email: "jai@iimj.ac.in",
      photo: "assets/img/team/jai-kamal.jpg",
      profileUrl: "https://www.iimj.ac.in/faculty-data1715.php?n=MTA2"
    },
    {
      role: "Co-Investigator (Education & Pedagogy)",
      name: "Dr. Manu Bansal",
      affiliation: "Assistant Professor, Economics & Business Environment — IIM Jammu",
      education: "Ph.D. (Economics & Social Science), IIM Bangalore • PGDM (RM), XIMB • B.Tech. (ECE)",
      focus: "Assistant Professor in Economics & Business Environment at IIM Jammu and recipient of the Mirae Assets Scholar Award (2019). Holding a Ph.D. from IIM Bangalore, his expertise spans econometric modeling, panel data analysis (R, STATA, QGIS), development economics, intellectual property rights, and empirical research on employment and economic uncertainty.",
      email: "manu@iimj.ac.in",
      photo: "assets/img/team/manu-bansal.jpg",
      profileUrl: "https://www.iimj.ac.in/faculty-data7f71.php?n=Nzg="
    },
    {
      role: "Co-Investigator (Technology & Software Systems)",
      name: "Dr. Naveen Goyal",
      affiliation: "Assistant Professor, Business Policy, Strategy & Entrepreneurship — IIM Jammu",
      education: "Ph.D. (Strategic Management), IIM Calcutta • B.Tech. (Chemical Engineering), IIT Roorkee",
      focus: "Assistant Professor in Business Policy, Strategy & Entrepreneurship at IIM Jammu with a Ph.D. from IIM Calcutta and a B.Tech. from IIT Roorkee. His research applies a strategy-as-practice lens to frontline practitioners, material arrangements, and organizational work, informed by prior industry engineering experience in Gurugram and Den Haag.",
      email: "naveen@iimj.ac.in",
      photo: "assets/img/team/naveen-goyal.jpg",
      profileUrl: "https://www.iimj.ac.in/faculty-databfc3.php?n=MTE4"
    },
    {
      role: "Co-Investigator (Entrepreneurship)",
      name: "Dr. Ramswarup Bhaskar",
      affiliation: "Assistant Professor, Business Policy, Strategy & Entrepreneurship — IIM Jammu",
      education: "Ph.D., IIT Kanpur • M.Tech., IIT Kanpur",
      focus: "Assistant Professor in Business Policy, Strategy & Entrepreneurship at IIM Jammu with master's and doctoral degrees in Entrepreneurship from IIT Kanpur. With over nine years in entrepreneurship research, education, and mentoring—including policy work for CSTUP, AKTU, NSTEDB-DST, and MSDE—his interests focus on startup financing, knowledge partnerships, and technology commercialization.",
      email: "rbhaskar@iimj.ac.in",
      photo: "assets/img/team/ramswarup-bhaskar.jpg",
      profileUrl: "https://www.iimj.ac.in/faculty-data8819.php?n=MTI3"
    }
  ],

  publications: [
    {
      category: "Working Papers",
      title: "Multi-Cohort Framework for Measuring AI Adoption Across Education and Work",
      status: "Protocol Stage",
      date: "2026",
      summary: "Conceptual architecture explaining why separate survey instruments across six populations improve empirical validity over one-size-fits-all AI polls."
    },
    {
      category: "Project Updates",
      title: "AISRI Platform Launch & Instrument Review Phase",
      status: "Current Milestone",
      date: "December 2026",
      summary: "Central research portal launched at IIM Jammu with six live project surveys spanning classrooms, coding teams, startups, and workplaces."
    }
  ]
};
