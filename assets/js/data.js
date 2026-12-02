/**
 * AISRI — Central Research Data Store
 * Single source of truth for sub-projects, themes, FAQs, team, and publications.
 */
window.AISRI_DATA = {
  initiative: {
    shortName: "AISRI",
    fullName: "AI and Society Research Initiative",
    projectTitle: "Understanding the Impact of Artificial Intelligence on Human Life and Work",
    tagline: "An interdisciplinary academic research initiative at the intersection of economics, education, technology, and the future of work.",
    contactEmail: "jai@iimj.ac.in",
    ethicsEmail: "jai@iimj.ac.in",
    location: "Indian Institute of Management Jammu (IIM Jammu)"
  },

  subprojects: [
    {
      id: "students",
      number: "Sub-Project 1",
      slug: "subprojects/students.html",
      title: "AI and Students",
      shortTitle: "Students",
      color: "#1a73e8",
      tint: "#e8f0fe",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
      targetSummary: "College and high school students",
      introduction: "This study investigates how secondary and higher-education students integrate generative AI and intelligent study tools into daily learning, coursework, exam preparation, and career planning. Rather than assuming AI either helps or harms learning, we examine when AI acts as a cognitive scaffold versus when it substitutes for foundational skill formation.",
      objectives: [
        "Measure the prevalence, frequency, and contexts of AI tool adoption across high school and university cohorts.",
        "Evaluate how AI usage relates to academic performance, conceptual understanding, and study efficiency.",
        "Examine potential trade-offs between convenience and independent critical thinking, writing, and problem-solving.",
        "Assess student awareness of academic integrity standards, citation norms, and future employability expectations."
      ],
      eligibility: [
        "Currently enrolled full-time or part-time undergraduate, postgraduate, or diploma/college students.",
        "High school students (Grades 9–12 or equivalent) with verified parental or legal guardian consent prior to participation.",
        "Students across all academic disciplines (STEM, social sciences, humanities, commerce, arts, and vocational tracks)."
      ],
      themes: [
        "AI adoption in education",
        "Use of ChatGPT and other AI tools for learning",
        "Impact on academic performance and productivity",
        "Critical thinking and independent learning",
        "Creativity and problem-solving",
        "Academic integrity and AI dependency",
        "Career aspirations and future employability",
        "Perceptions of AI in education"
      ],
      researchQuestions: [
        "Which academic tasks (concept explanation, drafting, coding, summarizing, test prep) most frequently involve AI assistance?",
        "How do students distinguish between productive learning support and over-reliance on automated outputs?",
        "Does regular AI use correlate with changes in self-reported analytical confidence and creative problem-solving?",
        "How clear are institutional policies on acceptable AI usage, and how do students view AI's impact on their career readiness?"
      ],
      ethicsNote: "Special Protection for Minor Respondents: High school participants under the age of majority (typically under 18) must obtain explicit parental or legal guardian consent before accessing the survey. No names, school IDs, IP addresses, or sensitive personal identifiers are collected.",
      privacyStatement: "Participation is completely voluntary and anonymous. Responses are aggregated solely for peer-reviewed academic analysis and policy research. You may skip non-mandatory demographic items or exit the survey at any point before final submission without consequence.",
      faqs: [
        {
          q: "Do I need advanced technical knowledge of AI to participate?",
          a: "No. The survey is designed for all students, whether you use AI tools daily, occasionally, or not at all. Non-users provide equally important baseline evidence."
        },
        {
          q: "Will my college, school, or instructors see my individual answers?",
          a: "No. We do not collect names, roll numbers, or personal email addresses, and results are reported strictly in aggregate form."
        },
        {
          q: "What are the consent rules for high school students?",
          a: "Students under 18 must review the study notice with a parent or guardian and confirm guardian consent prior to completing the questionnaire."
        }
      ]
    },
    {
      id: "school-teachers",
      number: "Sub-Project 2",
      slug: "subprojects/school-teachers.html",
      title: "AI and School Teachers",
      shortTitle: "School Teachers",
      color: "#1e8e3e",
      tint: "#e6f4ea",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      targetSummary: "Primary, middle, and high school educators",
      introduction: "School teachers stand at the front line of technological change in foundational education. This sub-project gathers empirical evidence from K–12 educators on how AI tools are reshaping lesson design, differentiated instruction, grading workloads, classroom integrity, and long-term teacher roles.",
      objectives: [
        "Document classroom adoption of AI tools for lesson planning, worksheet creation, and formative assessment.",
        "Measure perceived changes in teacher administrative workload, preparation time, and instructional quality.",
        "Identify gaps in formal teacher training, institutional AI literacy, and school-level policy support.",
        "Analyze educators' perspectives on student AI dependency, assessment integrity, and evolving pedagogical methods."
      ],
      eligibility: [
        "Currently practicing primary, middle, secondary, or senior-secondary school teachers across public, private, or international schools.",
        "Subject educators across sciences, mathematics, languages, humanities, arts, and special education."
      ],
      themes: [
        "Adoption of AI in classroom teaching",
        "AI-assisted lesson planning and assessment",
        "Teacher productivity and workload",
        "Personalised learning",
        "Impact on teaching methodologies",
        "Teacher training and AI literacy",
        "Concerns regarding student dependency and academic integrity",
        "Future of the teaching profession"
      ],
      researchQuestions: [
        "To what extent do AI tools reduce routine preparation and grading time versus introducing new verification overhead?",
        "How effectively can AI-generated materials support differentiated and personalised learning in diverse classrooms?",
        "What forms of professional development do teachers need to evaluate AI outputs critically and guide students responsibly?",
        "How are teachers adapting homework, classroom exercises, and oral/project assessments in response to student AI access?"
      ],
      ethicsNote: null,
      privacyStatement: "All teacher responses remain strictly anonymous and confidential. Individual school names are not required, and findings are published only as statistical summaries to inform educational policy and teacher training frameworks.",
      faqs: [
        {
          q: "Can teachers who do not use AI in class still participate?",
          a: "Yes. Understanding barriers to adoption, skepticism, and institutional constraints is central to balanced academic evidence."
        },
        {
          q: "Does the survey ask for my school's name?",
          a: "No. We only ask general contextual descriptors (such as grade level taught, subject area, and school type) to analyze patterns across settings."
        },
        {
          q: "How will the study findings help educators?",
          a: "Summary reports and policy briefs will be openly published on this platform to guide school administrators and teacher-training programs."
        }
      ]
    },
    {
      id: "university-professors",
      number: "Sub-Project 3",
      slug: "subprojects/university-professors.html",
      title: "AI and University Professors",
      shortTitle: "University Professors",
      color: "#8430ce",
      tint: "#f3e8fd",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
      targetSummary: "University faculty, lecturers, and academic researchers",
      introduction: "Higher education faces simultaneous shifts in pedagogy, assessment, and scholarly knowledge production. This sub-project examines how university professors and researchers use AI across teaching, curriculum design, literature synthesis, data analysis, and academic publishing—while assessing concerns over scholarly rigor and research ethics.",
      objectives: [
        "Map AI adoption across undergraduate/postgraduate teaching, rubric design, and academic evaluation.",
        "Evaluate how AI influences research productivity, manuscript preparation, coding, and literature review workflows.",
        "Assess faculty concerns regarding scholarly independence, peer-review integrity, and student critical thinking.",
        "Explore curriculum redesign efforts and long-term expectations for university faculty roles."
      ],
      eligibility: [
        "Assistant, associate, and full professors, lecturers, teaching fellows, and postdoctoral researchers at universities or colleges.",
        "Faculty across all disciplines, including natural sciences, engineering, social sciences, management, law, and humanities."
      ],
      themes: [
        "AI in teaching and academic research",
        "AI-assisted content creation and evaluation",
        "Research productivity and academic writing",
        "Impact on critical thinking and scholarly independence",
        "AI in curriculum development",
        "Changes in higher education pedagogy",
        "Academic integrity and research ethics",
        "Future of universities and faculty roles"
      ],
      researchQuestions: [
        "How do faculty balance efficiency gains in research drafting and coding against risks of citation hallucination and homogenized scholarship?",
        "What changes have professors introduced in syllabus design, take-home exams, and dissertation supervision?",
        "Where do disciplines diverge regarding ethical disclosure and acceptable AI assistance in academic publishing?",
        "How do senior and early-career faculty differ in their expectations for the future of university instruction?"
      ],
      ethicsNote: null,
      privacyStatement: "Responses are collected without personal or institutional identifiers unless a faculty member voluntarily opts into follow-up correspondence through a separate channel. Data are stored securely and analyzed exclusively in aggregate.",
      faqs: [
        {
          q: "Are humanities and non-technical faculty eligible?",
          a: "Yes. Capturing disciplinary variation across humanities, social sciences, business, and STEM is a core objective of this sub-project."
        },
        {
          q: "Does the survey distinguish between AI use in teaching versus research?",
          a: "Yes. Separate question blocks examine classroom pedagogy/assessment and scholarly research/publishing practices."
        },
        {
          q: "Will anonymized summary tables be shared with academic communities?",
          a: "Yes. Working papers and summary findings will be released in the Publications & Findings section of this platform."
        }
      ]
    },
    {
      id: "coders",
      number: "Sub-Project 4",
      slug: "subprojects/coders.html",
      title: "AI and Coders / Software Developers",
      shortTitle: "Coders & Developers",
      color: "#007b83",
      tint: "#e4f7fb",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      targetSummary: "Software engineers, programmers, and technical builders",
      introduction: "Software development is among the earliest knowledge domains transformed by AI coding assistants and agentic workflows. This sub-project investigates how developers use AI tools for code generation, refactoring, testing, and debugging—examining both productivity gains and emerging risks around code quality, technical debt, skill atrophy, and entry-level career pathways.",
      objectives: [
        "Measure real-world adoption of AI coding assistants across roles, experience levels, and tech stacks.",
        "Evaluate impacts on coding velocity, debugging efficiency, documentation, and defect rates.",
        "Examine shifts in core technical skill requirements, system design emphasis, and reliance on AI-generated code.",
        "Investigate developer perceptions of hiring trends, junior-developer training, and long-term career resilience."
      ],
      eligibility: [
        "Professional software engineers, full-stack/backend/frontend developers, data engineers, DevOps/SRE specialists, and QA engineers.",
        "Independent open-source contributors, freelance programmers, and technical trainees actively writing production or project code."
      ],
      themes: [
        "Adoption of AI coding assistants",
        "Changes in software development productivity",
        "Code quality, debugging, and problem-solving",
        "Changes in technical skill requirements",
        "Learning and professional development",
        "Job displacement and employment opportunities",
        "Dependence on AI-generated code",
        "Future of software development careers"
      ],
      researchQuestions: [
        "How do productivity gains from AI code generation compare with time spent reviewing, debugging, and validating AI-written output?",
        "Does heavy reliance on coding assistants hinder foundational debugging intuition among early-career programmers?",
        "Which software engineering competencies (architecture, security review, domain modeling, specification) are becoming more valuable?",
        "How do developers perceive AI's net effect on team headcount, junior hiring, and compensation trajectories?"
      ],
      ethicsNote: null,
      privacyStatement: "No proprietary code, repository URLs, employer names, or personal identifiers are requested. All data are anonymous and used solely for empirical academic analysis of software work.",
      faqs: [
        {
          q: "Does the survey ask me to share code snippets or company details?",
          a: "No. All questions focus on workflow practices, perceived productivity, code quality, skill development, and career outlook."
        },
        {
          q: "Can junior developers or self-taught coders participate?",
          a: "Yes. Comparing experiences across junior, mid-level, and senior engineers is essential for understanding how AI reshapes skill acquisition."
        },
        {
          q: "How long does the developer survey take?",
          a: "Approximately 10–12 minutes."
        }
      ]
    },
    {
      id: "entrepreneurs",
      number: "Sub-Project 5",
      slug: "subprojects/entrepreneurs.html",
      title: "AI and Entrepreneurs",
      shortTitle: "Entrepreneurs",
      color: "#b06000",
      tint: "#fef7e0",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>`,
      targetSummary: "Startup founders, SME owners, and business leaders",
      introduction: "AI is altering the cost structure, team sizing, and competitive dynamics of new ventures and small-to-medium enterprises. This sub-project explores how entrepreneurs deploy AI across operations, marketing, finance, customer service, and strategic decision-making—while uncovering adoption barriers, capital constraints, and organizational restructuring.",
      objectives: [
        "Examine operational adoption of AI across early-stage startups, MSMEs, and growth-stage ventures.",
        "Quantify perceived impacts on operating costs, speed to market, and cross-functional productivity.",
        "Identify structural barriers to AI adoption (cost, talent, data readiness, regulatory uncertainty, customer trust).",
        "Assess how AI influences hiring decisions, lean team structures, and competitive positioning."
      ],
      eligibility: [
        "Startup founders, co-founders, small and medium enterprise (SME) owners, solo entrepreneurs, and family-business leaders.",
        "Ventures across technology, retail, manufacturing, services, healthcare, fintech, education, and social enterprise."
      ],
      themes: [
        "AI adoption in business operations",
        "AI-driven innovation and entrepreneurship",
        "Cost reduction and productivity improvements",
        "AI in marketing, finance, and customer service",
        "Business decision-making",
        "Barriers to AI adoption",
        "Impact on employment and organisational structure",
        "Competitive advantage and future business opportunities"
      ],
      researchQuestions: [
        "In which business functions (marketing, customer support, financial forecasting, operations) do entrepreneurs realize the fastest measurable value?",
        "Does AI enable smaller founding teams to scale revenue without proportional headcount growth?",
        "What non-technical barriers—such as trust, compliance, integration effort, or employee readiness—limit SME adoption?",
        "How durable is AI-derived competitive advantage when foundational tools are widely accessible?"
      ],
      ethicsNote: null,
      privacyStatement: "No company financial statements, trade secrets, or venture names are collected. Participation is anonymous and analyzed strictly in aggregate across industry sectors and firm sizes.",
      faqs: [
        {
          q: "Is this survey only for AI startups?",
          a: "Not at all. We specifically seek traditional businesses, service firms, retail/manufacturing SMEs, and non-AI startups to avoid selection bias."
        },
        {
          q: "Will sensitive business metrics or revenue figures be disclosed?",
          a: "No. Any size or stage indicators use broad ranges without identifying your firm."
        },
        {
          q: "Are non-adopters welcome to respond?",
          a: "Yes. Understanding why certain businesses choose not to adopt AI is equally valuable for economic research."
        }
      ]
    },
    {
      id: "working-professionals",
      number: "Sub-Project 6",
      slug: "subprojects/working-professionals.html",
      title: "AI and Working Professionals",
      shortTitle: "Working Professionals",
      color: "#d93025",
      tint: "#fce8e6",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="13" x2="22" y2="13"/></svg>`,
      targetSummary: "Private, public-sector, and government employees",
      introduction: "Across corporate offices, public-sector institutions, and government departments, AI tools are rapidly entering everyday workflows—from drafting reports and summarizing meetings to supporting analytical decisions. This sub-project captures the lived experience of working professionals regarding task automation, changing job scopes, reskilling needs, work-life balance, and job security.",
      objectives: [
        "Assess how AI tools are integrated into day-to-day workflows across private, public, and government organizations.",
        "Evaluate impacts on routine task automation, output quality, and perceived workplace productivity.",
        "Examine evolving skill demands, access to employer-sponsored reskilling, and changes in job responsibilities.",
        "Analyze employee perceptions of work-life balance, workplace autonomy, job security, and career expectations."
      ],
      eligibility: [
        "Individuals employed in private companies, public-sector enterprises, government departments, non-profits, and institutional settings.",
        "Professionals across administration, finance, HR, legal, policy, operations, healthcare, consulting, communications, and analytics."
      ],
      themes: [
        "AI adoption in everyday professional activities",
        "Changes in workplace productivity",
        "Automation of routine tasks",
        "Changes in job responsibilities",
        "Skill requirements and reskilling",
        "Job security and employment concerns",
        "Work-life balance",
        "Future of work and career expectations"
      ],
      researchQuestions: [
        "Does automating routine tasks translate into better work-life balance, or does it raise output expectations and workload intensity?",
        "How do adoption rates and workplace governance differ between private corporations and public-sector/government agencies?",
        "Are organizations providing structured reskilling programs, or are employees learning AI tools informally on their own?",
        "Which professional roles report heightened job anxiety versus expanded strategic responsibilities?"
      ],
      ethicsNote: null,
      privacyStatement: "Responses are completely anonymous. We do not collect employer names, employee IDs, or contact details, ensuring participants can share candid perspectives on workplace policies and job security.",
      faqs: [
        {
          q: "I work in a government or public-sector department with restricted AI access—should I participate?",
          a: "Yes. Documenting institutional restrictions, compliance rules, and public-sector realities is a key aim of this study."
        },
        {
          q: "Can my employer trace my responses?",
          a: "No. No personal or employer-identifying metadata is collected or stored with survey answers."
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
      summary: "Central research portal established with six dedicated sub-project landing pages prior to opening Wave 1 Google Form data collection."
    }
  ]
};
