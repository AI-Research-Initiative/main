/**
 * AISRI — Central Research Data Store
 * Single source of truth for the 9 projects, investigators, and publications.
 */
window.AISRI_DATA = {
  initiative: {
    shortName: "AISRI",
    fullName: "AI and Society Research Initiative",
    projectTitle: "Understanding the Impact of Artificial Intelligence on Human Life and Work",
    tagline: "Faculty-led empirical research at IIM Jammu exploring how AI is reshaping learning, work, leadership, and policy.",
    contactEmail: "jai@iimj.ac.in",
    ethicsEmail: "jai@iimj.ac.in",
    location: "Indian Institute of Management Jammu (IIM Jammu)"
  },

  phases: [
    {
      id: "phase-1",
      label: "Phase 1",
      title: "Academia",
      subtitle: "Students, educators, and academic staff shaping how AI transforms schools and universities."
    },
    {
      id: "phase-2",
      label: "Phase 2",
      title: "Industry",
      subtitle: "Employees, business leaders, founders, and engineers reshaping modern work."
    },
    {
      id: "phase-3",
      label: "Phase 3",
      title: "Policy & Society",
      subtitle: "Regulators and AI non-users shaping governance, access, and public trust."
    }
  ],

  subprojects: [
    {
      id: "students",
      phaseId: "phase-1",
      phaseLabel: "Phase 1: Academia",
      number: "Project 1",
      slug: "subprojects/students.html",
      title: "Students & Learners",
      shortTitle: "Students & Learners",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
      targetSummary: "High school and college students",
      introduction: "How students use AI for study, writing, and exam prep—and when quick answers replace deep learning.",
      objectives: [
        "Measure how often high school and college students turn to AI tools.",
        "Evaluate impacts on comprehension, study speed, and retention.",
        "Examine student views on academic rules and career readiness."
      ],
      eligibility: [
        "High school students (Grades 9–12) and college, postgraduate, or doctoral learners.",
        "Both regular AI users and students who rarely or never use AI."
      ],
      themes: [
        "Study workflows",
        "Conceptual retention",
        "Critical thinking",
        "Academic integrity",
        "Career readiness"
      ],
      researchQuestions: [
        "Which study tasks rely most heavily on AI assistance?",
        "Does regular AI use sharpen understanding or make unassisted work harder?",
        "How do students expect AI to shape entry-level careers?"
      ],
      privacyStatement: "Voluntary and anonymous—no names, roll numbers, or emails are collected.",
      faqs: [
        {
          q: "Which student survey should I choose?",
          a: "Select the College & University Students survey for undergraduate, postgraduate, doctoral, or diploma programs, or the High School Students survey for Grades 9–12."
        },
        {
          q: "Do I need technical knowledge of AI to participate?",
          a: "No. Both daily AI users and non-users are equally welcome."
        },
        {
          q: "Will my school or instructors see my answers?",
          a: "No. Individual responses are never linked to names or student IDs."
        }
      ]
    },
    {
      id: "educators",
      phaseId: "phase-1",
      phaseLabel: "Phase 1: Academia",
      number: "Project 2",
      slug: "subprojects/educators.html",
      title: "Educators",
      shortTitle: "Educators",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>`,
      targetSummary: "University professors and school teachers",
      introduction: "How teachers and faculty balance lesson prep and research speed against verification overhead and exam redesign.",
      objectives: [
        "Track AI adoption in lesson design, rubrics, grading, and academic research.",
        "Measure time saved versus time spent fact-checking AI outputs.",
        "Document how classrooms and universities are rethinking assessments."
      ],
      eligibility: [
        "Primary, middle, and high school teachers across all subjects.",
        "University professors, lecturers, and postdoctoral researchers."
      ],
      themes: [
        "Lesson & course prep",
        "Research workflows",
        "Assessment redesign",
        "Faculty training",
        "Student reliance"
      ],
      researchQuestions: [
        "Does AI genuinely reduce educator workload after verification?",
        "Which exam formats—oral, in-class, or project-based—are replacing take-home work?",
        "What practical training do schools and universities lack most?"
      ],
      privacyStatement: "Strictly anonymous—no personal or institutional names are requested.",
      faqs: [
        {
          q: "Which survey should I choose?",
          a: "Use the School Teachers link if you teach K–12, or the University Professors link for higher education."
        },
        {
          q: "Can educators who don't use AI participate?",
          a: "Yes. Understanding barriers and skepticism is central to this study."
        }
      ]
    },
    {
      id: "academic-staff",
      phaseId: "phase-1",
      phaseLabel: "Phase 1: Academia",
      number: "Project 3",
      slug: "subprojects/academic-staff.html",
      title: "Academic Staff",
      shortTitle: "Academic Staff",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      targetSummary: "Lab staff, librarians, TAs, and academic administrators",
      introduction: "How academic support staff—from lab coordinators and librarians to registrars and teaching assistants—use AI behind the scenes.",
      objectives: [
        "Measure AI adoption across academic administration, libraries, labs, and student support.",
        "Evaluate impacts on routine paperwork, scheduling, and research-support speed.",
        "Identify training needs and institutional guidelines for campus staff."
      ],
      eligibility: [
        "Academic coordinators, lab instructors, librarians, teaching/research assistants, and exam-office staff.",
        "Support personnel across schools, colleges, and universities."
      ],
      themes: [
        "Campus administration",
        "Library & research support",
        "Lab & TA workflows",
        "Staff training",
        "Workload balance"
      ],
      researchQuestions: [
        "Where does AI save the most time in academic operations and student support?",
        "Are campus staff receiving practical AI training alongside faculty?",
        "How do institutional rules govern AI use in admissions, records, and libraries?"
      ],
      privacyStatement: "Voluntary and anonymous—no personal names, staff IDs, or institution names are collected.",
      faqs: [
        {
          q: "Who is included in Academic Staff?",
          a: "Non-teaching and instructional-support personnel in schools and universities—including librarians, lab staff, TAs, and academic administrators."
        },
        {
          q: "When does this survey open?",
          a: "The questionnaire is being finalized and will launch shortly."
        }
      ]
    },
    {
      id: "employees",
      phaseId: "phase-2",
      phaseLabel: "Phase 2: Industry",
      number: "Project 4",
      slug: "subprojects/employees.html",
      title: "Employees",
      shortTitle: "Employees",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="2" y1="13" x2="22" y2="13"/></svg>`,
      targetSummary: "Private, public-sector, and government staff",
      introduction: "How workplace AI affects daily speed, workload pressure, work-life balance, reskilling, and job security.",
      objectives: [
        "Compare AI usage and workplace rules across private and public organizations.",
        "Test whether time saved improves work-life balance or raises output demands.",
        "Measure access to employer-led reskilling versus self-learning."
      ],
      eligibility: [
        "Salaried or contracted employees across private, public, government, and non-profit workplaces.",
        "Professionals in operations, finance, HR, legal, policy, marketing, or services."
      ],
      themes: [
        "Daily workflows",
        "Workload intensity",
        "Workplace policies",
        "Reskilling gaps",
        "Job security"
      ],
      researchQuestions: [
        "Does AI give employees breathing room or raise expectations?",
        "How sharply do rules differ between private firms and government offices?",
        "Are employers funding structured AI training?"
      ],
      privacyStatement: "No employer names, employee IDs, or emails are collected.",
      faqs: [
        {
          q: "What if AI tools are blocked at my workplace?",
          a: "Your response is essential—capturing restricted environments is a key goal."
        },
        {
          q: "Can my employer trace my answers?",
          a: "No. No personal or company identifiers are stored."
        }
      ]
    },
    {
      id: "business-leaders",
      phaseId: "phase-2",
      phaseLabel: "Phase 2: Industry",
      number: "Project 5",
      slug: "subprojects/business-leaders.html",
      title: "Business Leaders",
      shortTitle: "Business Leaders",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21h18"/><path d="M5 21V7l8-4v18"/><path d="M19 21V11l-6-4"/><path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01"/></svg>`,
      targetSummary: "Executives, directors, and senior managers",
      introduction: "How organizational leaders evaluate AI ROI, restructure teams, manage risk, and plan long-term talent strategy.",
      objectives: [
        "Examine how senior leaders prioritize AI investments versus governance risks.",
        "Measure shifts in team structure, outsourcing, and hiring criteria.",
        "Identify why enterprise AI pilots succeed or stall in practice."
      ],
      eligibility: [
        "C-suite executives, VPs, department heads, and senior decision-makers.",
        "Leaders across enterprise, mid-market, and public-sector institutions."
      ],
      themes: [
        "Executive strategy",
        "Enterprise ROI",
        "Workforce planning",
        "Risk & governance",
        "Change management"
      ],
      researchQuestions: [
        "Where do leaders see measurable ROI versus inflated vendor promises?",
        "How is AI changing hiring ratios between junior and senior talent?",
        "What organizational bottlenecks slow enterprise adoption most?"
      ],
      privacyStatement: "No organization names or confidential financial metrics are collected.",
      faqs: [
        {
          q: "How is this different from the Entrepreneurs project?",
          a: "Business Leaders focuses on established organizations and management strategy, while Entrepreneurs focuses on founders and SMEs."
        },
        {
          q: "When does this survey open?",
          a: "The questionnaire is being finalized and will launch shortly."
        }
      ]
    },
    {
      id: "entrepreneurs",
      phaseId: "phase-2",
      phaseLabel: "Phase 2: Industry",
      number: "Project 6",
      slug: "subprojects/entrepreneurs.html",
      title: "Entrepreneurs",
      shortTitle: "Entrepreneurs",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>`,
      targetSummary: "Startup founders and SME owners",
      introduction: "How founders and small businesses use AI to stay lean—and what keeps traditional SMEs on the sidelines.",
      objectives: [
        "Map AI adoption across startups, MSMEs, and family-run businesses.",
        "Measure cost savings and output scaling without extra headcount.",
        "Pinpoint barriers around cost, talent, data readiness, and customer trust."
      ],
      eligibility: [
        "Startup founders, co-founders, solo builders, and SME owners.",
        "Ventures across tech, retail, manufacturing, services, and social impact."
      ],
      themes: [
        "Lean operations",
        "SME adoption barriers",
        "Cost & ROI",
        "Hiring plans",
        "Competitive edge"
      ],
      researchQuestions: [
        "Which functions—marketing, support, ops, or finance—deliver the fastest value?",
        "Does AI enable smaller teams to scale without proportional hiring?",
        "When everyone accesses the same AI models, what builds a durable moat?"
      ],
      privacyStatement: "No company names, revenue figures, or trade secrets are requested.",
      faqs: [
        {
          q: "Is this only for AI startups?",
          a: "No—traditional businesses and non-AI SMEs are especially important to include."
        },
        {
          q: "Are non-adopters welcome?",
          a: "Yes. Understanding why firms choose not to adopt AI is equally valuable."
        }
      ]
    },
    {
      id: "technology-professionals",
      phaseId: "phase-2",
      phaseLabel: "Phase 2: Industry",
      number: "Project 7",
      slug: "subprojects/technology-professionals.html",
      title: "Technology Professionals",
      shortTitle: "Tech Professionals",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
      targetSummary: "Developers, engineers, and technical builders",
      introduction: "Measuring real coding speedups, debugging overhead, code quality risks, and junior talent pathways.",
      objectives: [
        "Compare AI code-generation speed against review and debugging overhead.",
        "Identify rising engineering competencies—architecture, testing, and specification.",
        "Assess developer views on junior hiring and 5-year career resilience."
      ],
      eligibility: [
        "Software developers, data/ML engineers, DevOps/SREs, and QA engineers.",
        "Freelance programmers, open-source contributors, and technical trainees."
      ],
      themes: [
        "Coding assistants",
        "Net velocity vs. review",
        "Code quality & debt",
        "Rising skills",
        "Junior hiring"
      ],
      researchQuestions: [
        "After review and debugging time, how large is the net speedup from AI coding tools?",
        "Does heavy reliance weaken debugging intuition among early-career engineers?",
        "How is AI changing entry-level software hiring?"
      ],
      privacyStatement: "No code snippets, repo URLs, or employer names are collected.",
      faqs: [
        {
          q: "Does the survey ask for code or company details?",
          a: "No. Questions focus strictly on workflows, quality trade-offs, and career outlook."
        },
        {
          q: "Can junior or self-taught developers participate?",
          a: "Yes. Comparing junior, mid-level, and senior engineers is central to this study."
        }
      ]
    },
    {
      id: "policymakers",
      phaseId: "phase-3",
      phaseLabel: "Phase 3: Policy & Society",
      number: "Project 8",
      slug: "subprojects/policymakers.html",
      title: "Policymakers & Regulators",
      shortTitle: "Policymakers",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>`,
      targetSummary: "Government officials, regulators, and policy analysts",
      introduction: "How public institutions balance innovation, workforce transition, public-sector adoption, and practical AI regulation.",
      objectives: [
        "Assess institutional readiness for drafting and enforcing AI standards.",
        "Examine how regulators balance innovation speed against public accountability.",
        "Identify evidence gaps where policymakers need grounded academic data."
      ],
      eligibility: [
        "Civil servants, regulatory officials, public policy analysts, and legislative advisors.",
        "Think-tank researchers and governance specialists working on technology or labor policy."
      ],
      themes: [
        "Regulatory readiness",
        "Public-sector AI",
        "Workforce transition",
        "Standards & compliance",
        "Evidence gaps"
      ],
      researchQuestions: [
        "Which sectors—education, labor, finance, or healthcare—pose the toughest regulatory trade-offs?",
        "What empirical evidence do policymakers lack most when designing AI rules?",
        "How prepared are public agencies to deploy AI safely inside government?"
      ],
      privacyStatement: "No personal names, official titles, or agency identifiers are collected.",
      faqs: [
        {
          q: "Do I need to work exclusively on AI policy to participate?",
          a: "No. Officials working on education, labor, commerce, or public administration are equally relevant."
        },
        {
          q: "When does this survey open?",
          a: "The questionnaire is being finalized and will launch shortly."
        }
      ]
    },
    {
      id: "ai-non-users",
      phaseId: "phase-3",
      phaseLabel: "Phase 3: Policy & Society",
      number: "Project 9",
      slug: "subprojects/ai-non-users.html",
      title: "AI Non-Users",
      shortTitle: "AI Non-Users",
      color: "#0071e3",
      tint: "#f5f5f7",
      icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>`,
      targetSummary: "People who rarely or never use AI tools",
      introduction: "Most AI research ignores the people opting out. This project examines why millions choose not to use AI—by choice, access, trust, or relevance.",
      objectives: [
        "Distinguish deliberate non-use (trust, skill pride, privacy) from access or training barriers.",
        "Measure whether non-users face growing social or workplace pressure to adopt AI.",
        "Capture perspectives on human craft, autonomy, and everyday life without AI."
      ],
      eligibility: [
        "Adults across any occupation, age group, or background who rarely or never use AI tools.",
        "Both intentional opt-outs and people who simply haven't found AI useful or accessible."
      ],
      themes: [
        "Reasons for opting out",
        "Trust & reliability",
        "Access & cost barriers",
        "Social/work pressure",
        "Value of human craft"
      ],
      researchQuestions: [
        "How much non-use stems from deliberate choice versus lack of access or training?",
        "Do non-users experience career penalties or pressure from peers and employers?",
        "What would need to change—if anything—for non-users to consider AI helpful?"
      ],
      privacyStatement: "Voluntary and anonymous—no names, emails, or personal identifiers are collected.",
      faqs: [
        {
          q: "What counts as an AI non-user?",
          a: "Anyone who never uses generative AI tools—or tried them briefly and decided not to continue."
        },
        {
          q: "When does this survey open?",
          a: "The questionnaire is being finalized and will launch shortly."
        }
      ]
    }
  ],

  team: [
    {
      role: "Investigator (Economics & Future of Work)",
      name: "Dr. Jai Kamal",
      affiliation: "Assistant Professor, Economics & Business Environment — IIM Jammu",
      education: "Ph.D. (Economics), IIM Lucknow • MBA, University of Delhi • B.Tech. (CS), SASTRA",
      focus: "Studies economics of education, labor economics, policy evaluation, and data science.",
      email: "jai@iimj.ac.in",
      photo: "assets/img/team/jai-kamal.jpg",
      profileUrl: "https://www.iimj.ac.in/faculty-data1715.php?n=MTA2"
    },
    {
      role: "Investigator (Education & Pedagogy)",
      name: "Dr. Manu Bansal",
      affiliation: "Assistant Professor, Economics & Business Environment — IIM Jammu",
      education: "Ph.D., IIM Bangalore • PGDM (RM), XIMB • B.Tech. (ECE)",
      focus: "Specializes in econometric modeling, panel data analysis, development economics, and employment.",
      email: "manu@iimj.ac.in",
      photo: "assets/img/team/manu-bansal.jpg",
      profileUrl: "https://www.iimj.ac.in/faculty-data7f71.php?n=Nzg="
    },
    {
      role: "Investigator (Technology & Software Systems)",
      name: "Dr. Naveen Goyal",
      affiliation: "Assistant Professor, Business Policy, Strategy & Entrepreneurship — IIM Jammu",
      education: "Ph.D. (Strategic Management), IIM Calcutta • B.Tech., IIT Roorkee",
      focus: "Researches strategic management, strategy-as-practice, and organizational workflows.",
      email: "naveen@iimj.ac.in",
      photo: "assets/img/team/naveen-goyal.jpg",
      profileUrl: "https://www.iimj.ac.in/faculty-databfc3.php?n=MTE4"
    },
    {
      role: "Investigator (Entrepreneurship)",
      name: "Dr. Ramswarup Bhaskar",
      affiliation: "Assistant Professor, Business Policy, Strategy & Entrepreneurship — IIM Jammu",
      education: "Ph.D., IIT Kanpur • M.Tech., IIT Kanpur",
      focus: "Focuses on startup financing, entrepreneurship education, and technology commercialization.",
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
      summary: "Why separate population-specific surveys yield sharper evidence than generic AI polls."
    },
    {
      category: "Project Updates",
      title: "AISRI Platform Launch & Wave 1 Surveys",
      status: "Current Milestone",
      date: "December 2026",
      summary: "Research portal launched at IIM Jammu with nine projects across three phases: Academia, Industry, and Policy & Society."
    }
  ]
};
