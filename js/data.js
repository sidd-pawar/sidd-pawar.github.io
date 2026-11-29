// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit this file to update the site.
//  (Blog posts live in /posts - see README.)
// ─────────────────────────────────────────────────────────────
window.SITE = {
  name: "Siddhesh Pawar",
  email: "siddhesh.pawar.1397@gmail.com",
  github: "https://github.com/sidd-pawar",
  linkedin: "https://www.linkedin.com/in/siddhesh-pawar-5931b61b5/",
  resume: "assets/Siddhesh_Pawar_Resume.pdf",

  // Profile photo = assets/profile.jpg (the full photo opens when someone clicks it).
  //   fit: "whole" → the entire photo fits inside the circle (sides filled with a soft blur)
  //   fit: "face"  → the circle zooms in on your face instead; then set
  //                  x / y = where your face is in the photo (% from left / top), zoom = how close
  photo: { fit: "whole", zoom: 2.4, x: "50%", y: "30%" },

  // The roadmap, oldest first. Add / remove stops freely - both routes redraw themselves.
  //   when  → date range shown on the timeline
  //   node  → short marker on the detailed road (usually the start year)
  //   role / org → shown in full on the hero route and the cards
  //   also  → optional second line (e.g. a job alongside study)
  //   current: true → the pulsing "now" stop
  journey: [
    {
      when: "Aug 2018 - Jun 2022", node: "2018",
      role: "Bachelor of Engineering in Electronics and Telecommunication",
      org: "University of Mumbai",
      headline: "Where it started", place: "Mumbai, India", type: "Education",
      points: [
        "Graduated with a CGPA of 8.97 / 10",
        "Core engineering in signals, communication systems, embedded systems and networks",
        "Alongside the curriculum, built skills in Python, SQL and machine learning",
        "2nd prize, TCS Design Thinking Competition (2021) for a Clean City Challenge solution built with personas, empathy maps and journey maps",
      ],
      tags: ["Python", "SQL", "Machine Learning", "Digital Signal Processing", "Communication Systems", "Microcontrollers & Embedded Systems", "Computer Networks", "Design Thinking"],
      outcome: "An engineer's way of seeing data: signal processing and communication systems taught me to think in sampling, noise and filtering, and Python, SQL and ML turned that into analysis. It's the same instinct I use today to clean data and build models.",
    },
    {
      when: "Nov 2022 - Dec 2022", node: "2022",
      role: "Data Engineering Intern",
      org: "Go Digital Technology Consulting",
      headline: "Learning the craft", place: "Mumbai, India", type: "Internship",
      points: [
        "Built core data-engineering skills: PySpark, MS SQL Server and ETL fundamentals",
        "Practised writing and testing data transformations on real-world style datasets",
      ],
      tags: ["PySpark", "MS SQL Server", "ETL"],
      outcome: "Moved straight into a full-time data-engineering role at Go Digital the following month.",
    },
    {
      when: "Jan 2023 - Mar 2023", node: "2023",
      role: "Associate Software Engineer (Data Engineering)",
      org: "Go Digital Technology Consulting",
      note: "Client: Duke Energy (Fortune 500 US utility)",
      headline: "First production data", place: "Mumbai, India", type: "Work",
      points: [
        "Migrated on-premises data to AWS for an energy-consumption forecasting engagement",
        "Built a SQL-based data-transfer framework to standardise hand-offs between engineering teams",
        "Changed business logic in production PySpark jobs on weather data",
      ],
      tags: ["AWS", "PySpark", "SQL"],
      outcome: "Shipped to production for a US utility, and learned that forecasts are only as good as their hand-offs.",
    },
    {
      when: "Apr 2023 - May 2024", node: "2023",
      role: "Data Analyst",
      org: "NeoGrowth Credit Private Limited",
      note: "Engineering team",
      headline: "Where it got real", place: "Mumbai, India", type: "Work",
      points: [
        "Automated regulatory credit-risk reporting (Historical Static Pool, Expected Credit Loss) with Python and MS SQL Server",
        "Built an NLP + GenAI email-triage tool with OpenAI GPT models; the organisation's point of contact for OpenAI",
        "Migrated reports to Apache Superset, monitored 20+ end-to-end, and wrote SQL data-quality controls for the loan book",
        "Compliance dashboards for the CEO, CTO and Risk VPs; an ML credit-risk model for lending decisions",
        "Explored AutoML for customer selection in loan decisions",
      ],
      tags: ["Python", "MS SQL Server", "Reporting", "Apache Superset", "Data Quality", "Machine Learning", "AutoML", "NLP", "OpenAI GPT"],
      outcome: "Moved the team from manual reporting to automated, ML- and AI-assisted work. Risk reports took fifteen minutes instead of a week (CTO Spot Award), AutoML trials helped select loan customers, and GPT drafted customer-support replies.",
    },
    {
      when: "Jul 2024 - Jun 2026", node: "2024",
      role: "Master of Data Science",
      org: "Monash University",
      also: "Bar Attendant · Delaware North, Melbourne Cricket Ground",
      headline: "Crossed an ocean", place: "Melbourne, VIC", type: "Education",
      points: [
        "GPA 3.438 / 4.00 · WAM 80.125",
        "Coursework: Data Processing for Big Data, Data Analysis for Semi-Structured Data, Data Wrangling, Databases, Data Exploration and Visualisation",
        "Alongside study: Bar Attendant with Delaware North at the Melbourne Cricket Ground (Mar 2025 - May 2026)",
        "Volunteer with Monash Student Association, handling check-in and logistics for 200+ attendee events",
      ],
      tags: ["Apache Kafka", "PySpark", "SQL", "Data Processing", "Data Quality", "Machine Learning", "LLMs", "Statistical Data Modelling", "Data Visualisation", "Data Exploration"],
      outcome: "I can now take data end to end: stream and process it at scale (Kafka, PySpark, SQL), check its quality, model it with statistics, ML and LLMs, then explore and visualise it so people can act on it.",
    },
    {
      when: "Feb 2026 - Present", node: "2026",
      role: "Data Science & Engineering Lead",
      org: "StrideSafe · Monash Industry Experience",
      headline: "Leading the build", place: "Melbourne, VIC", type: "Industry project",
      points: [
        "Data architecture for a heat-safety platform: canopy, buildings, OpenStreetMap, Open-Meteo and microclimate sensors",
        "Per-edge thermal scoring across 76,416 street segments",
        "Cool Routing engine: 54,000+ tree records plus pvlib sun-position building shadows",
        "Heat-risk engine combining simplified WBGT with activity intensity (MET)",
      ],
      tags: ["Geospatial", "pvlib", "OSM", "Routing"],
      outcome: "The coolest walking or cycling route between any two points in the City of Melbourne, in under a second.",
    },
    {
      when: "Nov 2026 - Present", node: "Now", current: true,
      role: "Proof of Concept: Agentic AI in Healthcare",
      org: "Personal project · medical-report-rag",
      headline: "Building now", place: "Melbourne, VIC", type: "Current POC",
      points: [
        "An assistant that helps patients with chronic conditions find, understand and track their own reports and prescriptions (explanation, not diagnosis)",
        "Detects changes across lab results with rules first, then compares against LLM detection (gpt-4o-mini, and MedGemma run locally via Ollama)",
        "Hybrid RAG with per-patient filters, BM25 + embeddings and reranking, evaluated with recall@k and MRR",
        "Tool-calling agent over documents, results, findings and medications, served with FastAPI",
      ],
      tags: ["LLMs", "RAG", "Agents", "FastAPI", "Ollama"],
      outcome: "Design rule: numbers come from tables and code; explanations come from the documents and the LLM.",
    },
  ],

  metrics: [
    { to: 672, suffix: "×", label: "faster risk reporting", sub: "one week → fifteen minutes" },
    { to: 76416, label: "street segments scored", sub: "StrideSafe thermal model" },
    { to: 54000, suffix: "+", label: "tree-canopy records", sub: "fused with building shadows" },
    { to: 65.9, prefix: "$", suffix: "T", dec: 1, label: "global trade analysed", sub: "R Shiny · 25 countries" },
  ],

  projects: [
    {
      area: "Agentic AI · Healthcare", status: "In progress",
      title: "Agentic AI in Healthcare (POC)",
      text: "People with chronic conditions collect dozens of reports and prescriptions. This assistant lets them ask questions in plain words (which report showed what, how a result has changed, whether something is worth raising) and answers with charts and links to the exact source document. It helps patients brief a new doctor quickly and make short appointments count. It explains; it never diagnoses. Built on dummy data.",
      tags: ["Python", "OpenAI API", "gpt-4o-mini", "MedGemma 4B", "Ollama", "RAG", "Embeddings", "Vector Search", "BM25", "Reranking", "Tool Calling", "AI Agents", "FastAPI", "HTML/CSS/JS"], link: "",
    },
    {
      area: "Geospatial · Routing", status: "Industry project",
      title: "StrideSafe: Cool Routing engine",
      text: "Helps people in Melbourne exercise outdoors safely on hot days. It fuses tree canopy, building footprints, OpenStreetMap, Open-Meteo and microclimate sensors into a thermal score for every street segment, then recommends the coolest walking or cycling route in under a second.",
      tags: ["Python", "Geospatial Analysis", "pvlib", "OpenStreetMap", "Open-Meteo API", "Dijkstra Routing", "Precompute Pipeline", "sWBGT Heat Model", "D3.js"], link: "",
    },
    {
      area: "NLP · GenAI", status: "Industry",
      title: "Email triage with GPT",
      text: "At NeoGrowth, customer support was buried in inbound email. This tool extracted the key details from each email, classified it, and used OpenAI GPT models to draft a conversational reply, so the team spent less time triaging and more time resolving.",
      tags: ["Python", "NLP", "Text Classification", "Information Extraction", "OpenAI GPT API", "Prompt Design"], link: "",
    },
    {
      area: "Data Viz · R", status: "Coursework",
      title: "Global Trade & Renewable Energy Dashboard",
      text: "~$65.9T of trade across 25 countries (2000-2024) from UN Comtrade and OECD: choropleth intensity map, animated top-100 export network, tunable k-means clustering and Sankey trade profiles.",
      tags: ["R", "R Shiny", "k-means Clustering", "Network Analysis", "Choropleth Maps", "Sankey Diagrams", "UN Comtrade", "OECD Data"], link: "",
    },
  ],
};
