export const siteContent = {
  meta: {
    name: "Arnava Singh",
    title: "Arnava Singh | Strategy and data in fintech",
    description:
      "Imperial MSc FinTech (Distinction, Dean's List) with nearly three years in fintech strategy and data. Open to Strategy and Operations, Founder's Associate, and data or AI analyst roles in London.",
    email: "arnav28singh01@gmail.com",
    location: "London, UK",
  },

  hero: {
    name: "Arnava Singh",
    tagline: "Strategy and data, used to make commercial decisions.",
    description:
      "Imperial MSc FinTech (Distinction, Dean's List) with nearly three years in fintech. I was the first hire at a YC-backed payments company, led a team of eight, and later co-founded a consumer product that reached 15,000 users.",
    status: "Open to opportunities",
    metrics: [
      { value: 15000, label: "Users at VibeCheck", prefix: "", suffix: "+" },
      { value: 825, label: "Monthly transactions analysed", prefix: "$", suffix: "K+" },
      { value: 80, label: "Lower reporting latency", prefix: "", suffix: "%" },
      { value: 8, label: "Team led at Terrafin", prefix: "", suffix: "" },
    ],
    cta: {
      primary: { text: "Get in touch", href: "mailto:arnav28singh01@gmail.com" },
      linkedin: "https://www.linkedin.com/in/arnavasingh",
      github: "https://github.com/Arnava115",
    },
  },

  projects: [
    {
      id: "vibecheck",
      title: "VibeCheck",
      subtitle: "Live venue discovery",
      category: "Co-founder · Consumer technology",
      description:
        "Hyperlocal venue discovery built around what is happening right now: crowd levels, music, waiting times and live updates. Grew to 15,000 users.",
      problem: "Finding the right venue for tonight without walking around or guessing.",
      approach: "Real-time crowd data, music tracking and live updates in a mobile-first experience.",
      result: "15,000 users discovering venues based on live atmosphere.",
      stack: ["Flutter", "Spring Boot", "MongoDB", "Product and growth"],
      links: [{ text: "Visit site", href: "https://www.livevibecheck.in/" }],
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      id: "city-pulse",
      title: "City Pulse",
      subtitle: "Marketplace analytics",
      category: "Analytics · Marketplace economics",
      description:
        "An end-to-end marketplace analytics command centre built from 43.1 million Uber and Lyft trips in New York (1 April to 31 May 2026). Tested SQL marts and KPI layers cover take rate, supply and demand, wait times and driver economics.",
      problem: "Understanding the economics of a two-sided marketplace across tens of millions of trips.",
      approach:
        "Python, SQL, DuckDB and Streamlit, with tested marts and a KPI layer that ties pricing, supply-demand and driver economics to operations.",
      result:
        "Turned 163 bps of week-on-week take-rate compression into concrete operational recommendations.",
      stack: ["Python", "SQL", "DuckDB", "Streamlit"],
      links: [
        { text: "Visit site", href: "https://dataanalytics-arnava.streamlit.app/" },
        { text: "GitHub", href: "https://github.com/Arnava115/city-pulse" },
      ],
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      id: "annual-report-rag",
      title: "Annual-Report RAG Assistant",
      subtitle: "Financial intelligence",
      category: "Applied AI · Financial intelligence",
      description:
        "A question-answering assistant over 1,297 pages of 2025 Barclays, HSBC and NatWest annual reports, with page citations and refusal when the evidence is insufficient.",
      problem: "Extracting a precise answer from hundreds of pages of bank reports, without hallucinating.",
      approach:
        "Retrieval-augmented generation with BGE embeddings, Chroma, LlamaIndex and GPT-4o-mini, comparing baseline retrieval with sentence-window retrieval.",
      result:
        "All 6 unanswerable questions in a 30-question benchmark were refused. Holdout Hit@5 was 62.5% on 8 answerable queries (small sample). Uses pretrained models, with no training.",
      stack: ["Python", "PyMuPDF", "BGE embeddings", "Chroma", "LlamaIndex", "GPT-4o-mini", "Streamlit"],
      details:
        "Built with PyMuPDF, BGE embeddings, Chroma, LlamaIndex and GPT-4o-mini. Compared baseline retrieval with sentence-window retrieval on a 30-question development and holdout set, including six unanswerable questions. All six were refused. Holdout Hit@5 was 62.5% across eight answerable queries. The sample is small, and the models are pretrained.",
      links: [{ text: "GitHub", href: "https://github.com/Arnava115/annual-report-rag" }],
      color: "from-emerald-500/20 to-teal-500/20",
    },
    {
      id: "wti-forecasting",
      title: "WTI Return Forecasting",
      subtitle: "Statistical forecasting",
      category: "Imperial coursework · Commodities",
      description:
        "A LASSO-regularised model of weekly front-month WTI log returns, reducing 25 candidate predictors to seven, then evaluated with expanding-window out-of-sample backtests.",
      problem: "Forecasting weekly crude oil returns with a disciplined, out-of-sample test.",
      approach:
        "LASSO selection from 25 predictors down to 7, with ARIMAX and OLS models and expanding-window backtests over 307 weeks.",
      result:
        "55.7% directional hit rate, a Sharpe ratio of 0.56, and 18.6% a year before transaction costs.",
      stack: ["Python", "LASSO", "ARIMAX", "Time series"],
      details:
        "Imperial College group coursework. Weekly front-month WTI log returns, 1,534 observations, with expanding-window out-of-sample evaluation over 307 weeks. Figures are before transaction costs.",
      links: [
        { text: "GitHub", href: "https://github.com/Arnava115/wti-futures-return-forecasting" },
      ],
      color: "from-orange-500/20 to-amber-500/20",
    },
    {
      id: "worst-purchase",
      title: "Worst Purchase This Year",
      subtitle: "Bad purchases. Great stories.",
      category: "Independent build · Social product",
      description:
        "A confession site for buyer's remorse, with Google sign-in, public handles, anonymous posts and moderation, taken from the initial idea through to deployment.",
      problem: "A public place to share buyer's remorse, with the option to stay anonymous.",
      approach: "Built authentication, public handles, anonymous posting and moderation, then shipped the site.",
      result: "Live at worstpurchasethisyear.com.",
      stack: ["Full-stack", "Google Auth", "Moderation"],
      links: [{ text: "Visit site", href: "https://worstpurchasethisyear.com" }],
      color: "from-rose-500/20 to-red-500/20",
    },
    {
      id: "insurance-risk",
      title: "Insurance Risk and Valuation",
      subtitle: "Life insurance economics",
      category: "Academic project · Risk and valuation",
      description:
        "An analysis of pricing guarantees, pooling and separating equilibria, solvency capital, and EV/MCEV frameworks for life insurers.",
      problem: "How life insurers should price guarantees and hold capital under different information and risk settings.",
      approach:
        "Worked through pooling and separating equilibria, solvency capital and embedded-value / market-consistent embedded-value frameworks.",
      result: "A structured view of pricing, capital and valuation choices in life insurance.",
      stack: ["Financial modelling", "Risk", "Valuation"],
      links: [],
      color: "from-slate-500/20 to-zinc-500/20",
    },
  ],

  experience: [
    {
      company: "VibeCheck",
      role: "Co-founder, Business, Product and Growth Strategy",
      period: "Apr 2025 to Aug 2025",
      description:
        "Consumer technology startup, pre-seed funded. Worked across product, engineering and commercial priorities in Bengaluru.",
      highlights: [
        "Built forecasting and scenario models in Python to estimate adoption, stress-test growth and support resource allocation.",
        "Developed unit economics and affiliate models projecting 25% margin expansion, informing commercial and market-expansion decisions.",
        "Used regression and sensitivity analysis on user-level data to identify adoption drivers and refine CAC/LTV assumptions.",
      ],
    },
    {
      company: "Terrafin Solutions (YC W23)",
      role: "Head of Business Development and Data Strategist",
      period: "Jul 2022 to Mar 2025",
      description:
        "Fintech infrastructure company behind CheqUPI. Joined as the first employee and grew with the company to a team of 30. Led a cross-functional team of 8.",
      highlights: [
        "Designed regression-based analysis to identify performance drivers, informing capital reallocation that increased growth by 28% while reducing costs by 92%.",
        "Built predictive models in Python and SQL across $825K+ in monthly transactions to surface trends, risks and commercial opportunities.",
        "Automated production reporting with Python and SQL, reducing latency by 80% and enabling near-real-time decisions.",
      ],
    },
  ],

  education: [
    {
      institution: "Imperial College Business School",
      degree: "MSc Financial Technology",
      period: "Sep 2025 to Jul 2026",
      distinction: "Distinction · Dean's List (top 10% of the cohort)",
    },
    {
      institution: "University of Delhi",
      degree: "BSc Physics (Honours)",
      period: "Jul 2019 to Jul 2022",
      distinction: "University topper · 9.635 / 10",
    },
  ],

  honours: [
    "Stanford SERGE Scholar (selected among the top 3% globally)",
    "INSPIRE Scholar (top 1% of science students nationally in India)",
    "Founder of a university astronomy club",
    "Six years of national-level badminton",
  ],

  research: [
    {
      title:
        "Experimental realization of the Deutsch Algorithm using a Mach-Zehnder interferometer",
      year: "2020",
      authorship: "Sole author",
      field: "Quantum computing",
      description:
        "A quantum computing paper demonstrating the Deutsch algorithm optically with a Mach-Zehnder interferometer.",
      href: "https://www.researchgate.net/publication/345984487_Experimental_realization_of_the_Deutsch_Algorithm_using_a_Mach-Zehnder_interferometer",
    },
  ],

  skills: {
    technical: [
      "Python (NumPy, Pandas, scikit-learn)",
      "SQL",
      "DuckDB",
      "Excel (advanced, VBA)",
      "Streamlit",
      "LlamaIndex, Chroma, OpenAI",
      "Flutter",
      "Spring Boot",
      "MongoDB",
    ],
    domains: [
      "Commercial analysis",
      "Financial modelling",
      "Forecasting and scenario analysis",
      "Unit economics and CAC/LTV",
      "Product and growth strategy",
      "Applied AI (RAG)",
      "Fintech operations",
    ],
  },

  about: {
    content:
      "I started in physics, moved into fintech, and found that I enjoy the same thing in both: understanding how a system works, then making it work better.\n\nMy work spans Python and SQL analysis, financial modelling, applied AI and building products. I like owning the problem all the way through to something useful.\n\nOutside work: badminton, the golf range, country music and a good book.",
  },

  contact: {
    headline: "Happy to talk about roles in London.",
    subheadline:
      "Open to Strategy and Operations, Founder's Associate, and data or AI analyst roles in fintech.",
    email: "arnav28singh01@gmail.com",
    linkedin: "https://www.linkedin.com/in/arnavasingh",
    github: "https://github.com/Arnava115",
  },
} as const;

export type SiteContent = typeof siteContent;
