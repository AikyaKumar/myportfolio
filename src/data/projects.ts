import type { Project } from '../types';

/**
 * All project content lives here. Add a project by copying an object and
 * giving it a unique `id`. `big`/`bl` are the headline number and its label,
 * `flow` feeds the animated pipeline in the case-study pop-up, and
 * `flagship: true` makes a card wide with a FLAGSHIP badge.
 */
export const projects: Project[] = [
 {
  "id": "thesis",
  "dig": "A good score on familiar airports wasn't enough. I tested on a held-out season with unseen airports, then removed hubs to see what breaks.",
  "short": "Network & Demand GNN",
  "dom": "air",
  "tag": "Master thesis · Lufthansa Groups",
  "n": "Airline Network & Passenger Demand Analytics",
  "d": "Joined global flight schedules with ticketing data into one heterogeneous graph and trained an inductive GraphSAGE model to forecast passenger demand.",
  "big": "0.846",
  "bl": "R² on a held-out season, unseen airports included",
  "flagship": true,
  "hl": [
   "R² of 0.846 on a held-out season, generalising to unseen airports",
   "Edge-aware GraphSAGE in PyTorch Geometric",
   "Node-removal simulations expose critical hubs and suggest reroutes",
   "Presented to Lufthansa’s network planning team"
  ],
  "sk": [
   "gnn",
   "ml"
  ],
  "ch": [
   "PyTorch Geometric",
   "PySpark",
   "GraphSAGE",
   "IATA DDS",
   "NetworkX"
  ],
  "flow": [
   {
    "n": "Ingest",
    "c": [
     "OAG schedules",
     "IATA DDS tickets",
     "PySpark ETL"
    ]
   },
   {
    "n": "Graph modelling",
    "c": [
     "Heterogeneous graph (PyG)",
     "Airport projection",
     "Airport removal simulation"
    ]
   },
   {
    "n": "Model learning",
    "c": [
     "GraphSAGE, inductive",
     "Edge-aware convolution",
     "Neighbourhood sampling",
     "Hub failure tolerance",
     "Alternative route scoring"
    ]
   },
   {
    "n": "Deliver",
    "c": [
     "!R² 0.846 on held-out season",
     "Generalises to unseen airports",
     "Reroute options for network planning",
     "Use case: sales impact of an airport closure"
    ]
   }
  ],
  "link": {
   "label": "Request methodology",
   "href": "#contact"
  }
 },
 {
  "id": "acs",
  "dig": "I removed leakage, benchmarked several models and put a deployment gate in place before anything shipped.",
  "short": "ACS MLOps",
  "dom": "air",
  "tag": "Internship · Lufthansa Group",
  "n": "Production MLOps & Passenger Segmentation",
  "d": "Replaced manual quarterly batch jobs with a governed Azure ML pipeline that classifies corporate vs. leisure travellers across ~300M booking records.",
  "big": "−60%",
  "bl": "compute cost per run (up to), and ~30% faster",
  "flagship": true,
  "hl": [
   "~30% faster and up to 60% lower compute cost",
   "Databricks, Delta Lake and Unity Catalog at ~300M-record scale",
   "40% relative error reduction vs. baselines",
   "GDPR and AI-policy compliant, handed off with documentation"
  ],
  "sk": [
   "mlops",
   "ml"
  ],
  "ch": [
   "Azure ML",
   "Databricks",
   "XGBoost",
   "FLAML",
   "Unity Catalog"
  ],
  "flow": [
   {
    "n": "Ingest",
    "c": [
     "Teradata",
     "Azure Blob · Parquet",
     "Orchestrated by ADF"
    ]
   },
   {
    "n": "Prepare",
    "c": [
     "Databricks",
     "Delta Lake",
     "Unity Catalog",
     "Leakage removed",
     "Stratified split"
    ]
   },
   {
    "n": "Benchmark",
    "c": [
     "Azure ML AutoML",
     "Random Forest",
     "XGBoost",
     "!ROC AUC 99.5%",
     "Deployment gate"
    ]
   },
   {
    "n": "Deploy",
    "c": [
     "ONNX export",
     "Teradata batch scoring",
     "MLflow registry",
     "Audit trail",
     "GDPR compliant"
    ]
   }
  ],
  "link": {
   "label": "Discuss architecture",
   "href": "#contact"
  }
 },
 {
  "id": "fare",
  "dig": "I set a linear baseline first, so the Random Forest had to earn its place. It cut the error by about 83%.",
  "short": "Fare Prediction",
  "dom": "air",
  "tag": "Machine learning · Airline pricing",
  "n": "Flight Fare Prediction",
  "d": "Random Forest regressor that predicts airline fares across India’s top six metro cities, deployed as a Streamlit app.",
  "big": "0.99",
  "bl": "R² on 300K+ fare options",
  "hl": [
   "R² of 0.99 and MAE of about ₹790 on 300K+ EaseMyTrip booking options",
   "Error cut by about 83% against a linear regression baseline (₹793 vs ₹4,622 MAE)",
   "Non-linear fare patterns across airline, route, class, stops, timing and days to departure"
  ],
  "sk": [
   "ml"
  ],
  "ch": [
   "Random Forest",
   "scikit-learn",
   "Pandas",
   "Streamlit"
  ],
  "flow": [
   {
    "n": "Data",
    "c": [
     "EaseMyTrip bookings",
     "300K+ options",
     "Top 6 metro cities",
     "Airline, route, class, stops, timing, days to departure"
    ]
   },
   {
    "n": "Prepare",
    "c": [
     "Cleaned data",
     "Encoded categories"
    ]
   },
   {
    "n": "Model",
    "c": [
     "Linear regression baseline: MAE ₹4,622",
     "Random Forest regressor",
     "!R² 0.99 · MAE ≈ ₹790"
    ]
   },
   {
    "n": "Deploy",
    "c": [
     "Streamlit app",
     "Demo video",
     "Airline pricing prototype"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/Flight-Fare-Prediction"
  }
 },
 {
  "id": "airdig",
  "dig": "Tracking clicks was only half of it. Events are also filtered by what each user consented to.",
  "short": "Airline Analytics",
  "dom": "air",
  "tag": "Web analytics · Nov 2026",
  "n": "Airline Digital Analytics",
  "d": "Simulated airline booking site with a JavaScript data layer, Google Tag Manager triggers and consent-based event filtering, plus Pandas analysis of campaign performance.",
  "big": "4",
  "bl": "campaign KPIs scored: CTR, conversion, CPA, ROAS",
  "hl": [
   "JavaScript data layer and GTM custom-event triggers and variables on a simulated booking site",
   "Essential, analytics and marketing events filtered by user consent",
   "Pandas workflows score synthetic campaigns on CTR, conversion rate, CPA and ROAS"
  ],
  "sk": [
   "de"
  ],
  "ch": [
   "JavaScript",
   "Google Tag Manager",
   "Python",
   "Pandas"
  ],
  "flow": [
   {
    "n": "Track",
    "c": [
     "Simulated booking site",
     "JavaScript event tracking",
     "window.dataLayer"
    ]
   },
   {
    "n": "Tag",
    "c": [
     "Google Tag Manager",
     "Variables: origin, destination, passengers",
     "Custom trigger: flight_search"
    ]
   },
   {
    "n": "Consent",
    "c": [
     "User consent preferences",
     "Python consent simulation",
     "Purpose-based filtering",
     "!Essential · analytics · marketing events"
    ]
   },
   {
    "n": "Analyse",
    "c": [
     "Synthetic campaign dataset",
     "Python + Pandas",
     "!CTR · conversion rate · CPA · ROAS"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/Airline_Digital_Analytics"
  }
 },
 {
  "id": "pharma",
  "dig": "Reading text with OCR wasn't the finish line. I worked on giving those numbers the context of what they mean.",
  "short": "AI Agents 4 Pharma",
  "dom": "life",
  "tag": "Open source · GenAI",
  "n": "AI Agents 4 Pharma",
  "d": "Contributed to a multi-agent framework that reads scientific papers. Added bioRxiv and medRxiv sources and a multimodal pipeline with NVIDIA NeMo Retriever and PaddleOCR.",
  "big": "6–8",
  "bl": "papers used to verify the extraction pipeline",
  "hl": [
   "Wrote the extraction pipeline from scratch and verified it on 6–8 papers",
   "Text inside tables, charts and infographics extracted and answered via GPT-4o mini",
   "Worked on giving OCR’d numbers the context of what they mean"
  ],
  "sk": [
   "genai"
  ],
  "ch": [
   "LLM agents",
   "PaddleOCR",
   "NeMo Retriever",
   "GPT-4o mini"
  ],
  "flow": [
   {
    "n": "Sources",
    "c": [
     "Scientific papers",
     "!Added bioRxiv and medRxiv sources"
    ]
   },
   {
    "n": "Extraction",
    "c": [
     "!Pipeline written from scratch",
     "PaddleOCR",
     "NVIDIA NeMo Retriever",
     "Text from tables, charts and infographics"
    ]
   },
   {
    "n": "Agent",
    "c": [
     "Open-source multi-agent framework",
     "GPT-4o mini answers questions"
    ]
   },
   {
    "n": "Verification",
    "c": [
     "Tested on 6–8 papers",
     "Focus: context for OCR numbers"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/VirtualPatientEngine/AIAgents4Pharma"
  }
 },
 {
  "id": "credit",
  "dig": "99.2% accuracy looked great. An ablation showed it was target leakage, so I reported the honest 0.082.",
  "short": "Credit-Risk Audit",
  "dom": "rai",
  "tag": "Independent research · EU AI Act",
  "n": "Responsible AI Credit-Risk Audit",
  "d": "End-to-end trustworthy-AI audit of a credit-risk model on 10,127 bank customers: leakage diagnosis, fairness, explainability and red-teaming.",
  "big": "0.082",
  "bl": "honest PR-AUC once target leakage was removed",
  "hl": [
   "Caught target leakage: 99.2% accuracy fell to a PR-AUC of 0.082 on the leakage-free set (4.6% base rate)",
   "Fairness audit with bootstrap confidence intervals, explained with SHAP and LIME",
   "Red-teamed with feature perturbation and label poisoning, then added a defence",
   "EU AI Act conformity assessment, model card and risk register"
  ],
  "sk": [
   "rai",
   "ml"
  ],
  "ch": [
   "scikit-learn",
   "SHAP",
   "LIME",
   "Fairness",
   "EU AI Act"
  ],
  "flow": [
   {
    "n": "Leakage audit",
    "c": [
     "Naive MLP: 99.2% accuracy",
     "Leakage found by ablation",
     "Strict split before resampling",
     "!Honest PR-AUC 0.082"
    ]
   },
   {
    "n": "Fairness audit",
    "c": [
     "Income and education slices",
     "Demographic parity ratio",
     "Bootstrapped 95% CIs",
     "Small-sample risks flagged"
    ]
   },
   {
    "n": "Explain & red team",
    "c": [
     "SHAP & LIME",
     "Perturbations flip up to 6.7%",
     "Label poisoning at 5% and 10%",
     "Filtering defence"
    ]
   },
   {
    "n": "Governance",
    "c": [
     "EU AI Act Annex III",
     "Articles 10 and 13",
     "Model card",
     "Risk register",
     "Incident playbook"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/responsible-ai-credit-risk"
  }
 },
 {
  "id": "hetio",
  "dig": "A 97% AUROC looked great until I hid whole diseases. Shuffling who treats what flipped the gain over popularity from +0.12 to −0.12.",
  "short": "Drug Repurposing",
  "dom": "life",
  "tag": "Independent research · Nov–Dec 2026",
  "n": "Drug Repurposing on a Biomedical Knowledge Graph",
  "d": "An honest test bench for finding new uses for existing drugs on Hetionet (47,031 nodes, 2.25M edges), showing how the usual headline accuracy drops sharply on diseases the model has never seen.",
  "big": "33%",
  "bl": "true drug in the top 10 on unseen diseases, vs 21% for a popularity baseline",
  "hl": [
    "Leakage-safe, path-based pipeline (a simplified take on Project Rephetio) with 17 automated tests",
    "Found and fixed a subtle leak: one feature saw its own answer in training (mean 1.84 on train vs 1.33 on test pairs). After the fix both matched (1.31 vs 1.34)",
    "Random split: true drug in the top 100 of 1,552 for 83% of held-out pairs, against 46% for popularity. On 77 unseen diseases the top-10 gain over popularity is about +0.12 (95% interval 0.04 to 0.20)",
    "Shuffled-label control flips that gain to −0.12, so the signal is real. Compounds with no known treatment (38% of cases) stay close to chance",
    "Ranked candidates for 60 diseases with no known treatment, each with a confidence tier and evidence trail. 11 of 22 sampled picks had literature or trial support",
    "Everything is a hypothesis for expert review, not a clinical recommendation. A GraphSAGE model I also tried did not beat the simple baselines, so it is not in the results"
  ],
  "sk": [
    "ml",
    "gnn",
    "rai"
  ],
  "ch": [
    "Python",
    "scikit-learn",
    "SciPy",
    "PyTorch Geometric",
    "pytest"
  ],
  "flow": [
    {
      "n": "Graph & task",
      "c": [
        "Hetionet: 47,031 nodes, 2.25M edges",
        "755 known treatments",
        "212,624 drug–disease pairs"
      ]
    },
    {
      "n": "Leakage-safe features",
      "c": [
        "Path-based features, Rephetio-style",
        "17 automated tests",
        "!Self-answer leak found and fixed"
      ]
    },
    {
      "n": "Three evaluations",
      "c": [
        "Random split",
        "Whole diseases held out",
        "!Shuffled-label control",
        "Popularity baseline"
      ]
    },
    {
      "n": "Findings & candidates",
      "c": [
        "!Top-10: 33% vs 21% on unseen diseases",
        "Fails on compounds with no known use",
        "60 diseases ranked with evidence trail",
        "11 of 22 sampled picks supported"
      ]
    }
  ],
  "link": {
    "label": "GitHub repository",
    "href": "https://github.com/AikyaKumar/hetionet-drug-repurposing"
  }
 },
 {
  "id": "orbit",
  "dig": "A plot isn't proof. I added GEO-stability and Galileo-period checks, plus flags for stale data.",
  "short": "Orbit Explorer",
  "dom": "space",
  "tag": "Space Career Week 2026 · Nov 2026",
  "n": "Satellite Orbit Exploration",
  "d": "Python tool that propagates LEO, MEO, GEO and IGSO orbits from CelesTrak data in a single run, with 24 h ground tracks and speed profiles.",
  "big": "4",
  "bl": "orbit classes in one run: LEO, MEO, GEO, IGSO",
  "hl": [
   "24 h ground tracks and speed profiles for LEO, MEO, GEO and IGSO satellites",
   "KML export for 3D, time-animated tracks in Google Earth",
   "Automated checks (GEO stability, Galileo period) and stale-data flags for reliable results"
  ],
  "sk": [],
  "ch": [
   "Python",
   "CelesTrak",
   "Kepler",
   "KML"
  ],
  "flow": [
   {
    "n": "Ingest",
    "c": [
     "CelesTrak GP data (OMM JSON)",
     "Config: 1 day, 30 s step"
    ]
   },
   {
    "n": "Extract",
    "c": [
     "Read JSON, one dict per satellite",
     "Epoch, mean motion, eccentricity",
     "Inclination, RAAN, arg. of pericentre"
    ]
   },
   {
    "n": "Propagate",
    "c": [
     "Kepler’s equation (Newton)",
     "True anomaly → ECI",
     "ECI → ECEF → geodetic"
    ]
   },
   {
    "n": "Deliver",
    "c": [
     "Report (.txt) and figures (.png)",
     "!KML for Google Earth",
     "GEO stability and Galileo period checks",
     "Stale-data flags"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/satellite-orbit-exploration"
  }
 },
 {
  "id": "exo",
  "dig": "I audited the data before modelling, then built a dashboard so anyone can retrain the classifier.",
  "short": "Exoplanet Classifier",
  "dom": "space",
  "tag": "NASA Space Apps Challenge 2025 · Global hackathon",
  "n": "Exoplanet Classifier",
  "d": "Decision-tree and ensemble classifiers on NASA Kepler transit data, with a web tool to retrain interactively.",
  "big": "3",
  "bl": "outputs: confirmed, candidate or false positive",
  "hl": [
   "Trained on the Kepler cumulative archive: orbital period, transit depth, SNR and stellar properties",
   "Three outputs: confirmed planet, planetary candidate or false positive",
   "Streamlit dashboard with file upload to retrain the model"
  ],
  "sk": [
   "ml"
  ],
  "ch": [
   "Kepler",
   "Streamlit",
   "scikit-learn"
  ],
  "flow": [
   {
    "n": "Ingest",
    "c": [
     "Kepler cumulative archive",
     "Orbital period",
     "Transit depth",
     "SNR",
     "Stellar specs"
    ]
   },
   {
    "n": "Prepare",
    "c": [
     "Data audit",
     "Standard scaler",
     "Stratified split",
     "Correlation check"
    ]
   },
   {
    "n": "Classify",
    "c": [
     "Decision tree & ensembles",
     "Tuned hyperparameters",
     "Feature importance",
     "Confirmed planet",
     "Planetary candidate",
     "False positive"
    ]
   },
   {
    "n": "Deploy",
    "c": [
     "Streamlit dashboard",
     "Retrain from file upload",
     "Confidence badges",
     "Performance evaluation"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/Kepler-Exoplanet-Classifier"
  }
 },
 {
  "id": "sat",
  "dig": "I checked class balance and pixel intensities first, and let that guide the augmentation and network depth.",
  "short": "Satellite Images",
  "dom": "space",
  "tag": "Computer vision · Earth observation",
  "n": "Satellite Image Classification",
  "d": "Custom CNN that sorts satellite images into four land-cover classes, as an alternative to manual labelling for urban planning and environmental monitoring.",
  "big": "80–90%",
  "bl": "validation accuracy on ~5,600 images",
  "hl": [
   "About 80–90% validation accuracy on ~5,600 images: cloudy, desert, green area and water",
   "Rotation, flip, zoom and shift augmentation plus dropout to generalise across terrains and lighting",
   "Class balance and pixel-intensity checks guided augmentation and network depth"
  ],
  "sk": [
   "ml"
  ],
  "ch": [
   "TensorFlow",
   "Keras",
   "CNN",
   "Data augmentation"
  ],
  "flow": [
   {
    "n": "Data",
    "c": [
     "~5,600 satellite images",
     "4 land-cover classes"
    ]
   },
   {
    "n": "Inspect",
    "c": [
     "Class balance check",
     "Pixel-intensity distributions"
    ]
   },
   {
    "n": "Train",
    "c": [
     "Custom CNN",
     "Rotation, flip, zoom, shift",
     "Dropout"
    ]
   },
   {
    "n": "Evaluate",
    "c": [
     "Loss and accuracy curves",
     "Confusion matrix",
     "!~80–90% validation accuracy"
    ]
   }
  ],
  "link": {
   "label": "Request methodology",
   "href": "#contact"
  }
 },
 {
  "id": "felicia",
  "dig": "A game that only says you failed teaches nothing. Ours explains why the design fails.",
  "short": "FELICIA",
  "dom": "space",
  "tag": "NASA Space Apps Challenge 2026 · Global hackathon",
  "n": "FELICIA: Space Mission Game",
  "d": "A space mission game built in 48 hours: a 3D Unity simulator combined with a web mission-design lab.",
  "big": "48 h",
  "bl": "from idea to a playable space mission game",
  "hl": [
   "3 mission types (Earth orbit, Moon landing, rover science) at 3 difficulty levels",
   "Live flight telemetry and a mass, power, budget and data dashboard that explains why a design fails",
   "Working demo with 3 international teammates, earning NASA’s “Galactic Problem Solver” certificate"
  ],
  "sk": [],
  "ch": [
   "Unity",
   "Web mission lab",
   "Telemetry",
   "Hackathon"
  ],
  "flow": [
   {
    "n": "Team",
    "c": [
     "48-hour hackathon",
     "3 international teammates",
     "Work split by strengths"
    ]
   },
   {
    "n": "Build",
    "c": [
     "3D Unity simulator",
     "Web mission-design lab",
     "Rocket assembly and launch checks"
    ]
   },
   {
    "n": "Play",
    "c": [
     "Earth orbit",
     "Moon landing",
     "Rover science",
     "3 difficulty levels"
    ]
   },
   {
    "n": "Learn",
    "c": [
     "Live telemetry: altitude, speed, fuel, Δv",
     "Mass, power, budget and data dashboard",
     "Scoring rules explain why a design fails",
     "!NASA “Galactic Problem Solver” certificate"
    ]
   }
  ],
  "link": {
   "label": "Ask about this project",
   "href": "#contact"
  }
 },
 {
  "id": "nyc",
  "dig": "I didn't stop at loading the data. The transformations are modelled as dbt marts behind the dashboards.",
  "short": "NYC Taxi ELT",
  "dom": "data",
  "tag": "Data engineering · GCP",
  "n": "NYC Taxi Demand & Weather ELT",
  "d": "ELT pipeline joining 1M+ taxi trips with weather logs, dbt marts and Tableau dashboards.",
  "big": "1M+",
  "bl": "taxi trips joined with weather logs",
  "hl": [
   "1M+ taxi trips joined with weather logs in BigQuery",
   "Transformations modelled as dbt marts",
   "Tableau dashboards for demand and weather"
  ],
  "sk": [
   "de"
  ],
  "ch": [
   "BigQuery",
   "dbt",
   "Tableau"
  ],
  "flow": [
   {
    "n": "Sources",
    "c": [
     "NYC taxi trips (static)",
     "Open-Meteo weather (dynamic)"
    ]
   },
   {
    "n": "Ingest",
    "c": [
     "Python",
     "Pub/Sub",
     "Cloud Storage"
    ]
   },
   {
    "n": "Process",
    "c": [
     "Cloud Run",
     "Cloud Functions",
     "PySpark",
     "Cloud Scheduler"
    ]
   },
   {
    "n": "Warehouse",
    "c": [
     "BigQuery",
     "dbt transformations"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/NYC-Taxi-Demand-with-Weather-Impact"
  }
 },
 {
  "id": "event",
  "dig": "Streaming gets messy, so each request carries a session ID that keeps stale messages out.",
  "short": "EventCast",
  "dom": "data",
  "tag": "Streaming · Team project of three",
  "n": "EventCast Real-Time Streaming",
  "d": "Kafka pipeline that combines Open-Meteo weather and Ticketmaster events for 300+ German cities, stores them in MongoDB and shows the matches on a live map in a Dockerised Streamlit app.",
  "big": "300+",
  "bl": "German cities in the live event stream",
  "hl": [
   "Pick a city, radius, dates and weather preference to see matching cities and events",
   "Five Kafka topics with retention policies; a session ID per request keeps stale messages out",
   "Kafka Connect sinks the weather, city and event streams into MongoDB"
  ],
  "sk": [
   "de"
  ],
  "ch": [
   "Kafka",
   "Kafka Connect",
   "MongoDB",
   "Docker",
   "Streamlit"
  ],
  "flow": [
   {
    "n": "Request",
    "c": [
     "User in browser",
     "Streamlit app",
     "City, radius, dates, weather",
     "Session ID per request"
    ]
   },
   {
    "n": "Produce",
    "c": [
     "fetch_cities",
     "weather_producer (Open-Meteo)",
     "event_producer (Ticketmaster)"
    ]
   },
   {
    "n": "Stream",
    "c": [
     "!Five Kafka topics",
     "Retention policy per topic",
     "Stale messages filtered by session ID"
    ]
   },
   {
    "n": "Store & show",
    "c": [
     "Kafka Connect",
     "MongoDB",
     "Folium map in Streamlit",
     "Docker"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/SunCafe"
  }
 },
 {
  "id": "dbank",
  "dig": "I looked from both sides: detecting risky installs, then attacking a chatbot with prompt injection.",
  "short": "GenAI Security",
  "dom": "data",
  "tag": "Deutsche Bank AI Workshop · Cybersecurity",
  "n": "Deutsche Bank AI Workshop: GenAI & Security",
  "d": "Hands-on workshop project: found risky library usage in pip install logs, then attacked a GenAI chatbot with prompt injection.",
  "big": "1M+",
  "bl": "pip-install records screened for risk",
  "hl": [
   "Detected hardcoded passwords, direct-file pip installs and unapproved repositories, with JFrog Artifactory as the approved reference",
   "Built a chatbot in Vertex AI Studio and attacked it with prompt injection in a prompt-hacking challenge",
   "Learned how the EU AI Act, GDPR and BaFin guidelines apply to secure, compliant AI"
  ],
  "sk": [
   "genai",
   "de"
  ],
  "ch": [
   "BigQuery",
   "Vertex AI",
   "JFrog Artifactory",
   "SQL",
   "Python"
  ],
  "flow": [
   {
    "n": "Collect",
    "c": [
     "pip install logs",
     "1M+ activity records",
     "BigQuery",
     "JFrog Artifactory as approved reference"
    ]
   },
   {
    "n": "Detect",
    "c": [
     "SQL in BigQuery",
     "Python in Vertex AI Notebooks",
     "Hardcoded passwords",
     "Direct-file pip installs",
     "Unapproved repositories",
     "!Vulnerable library usage found"
    ]
   },
   {
    "n": "Attack",
    "c": [
     "Chatbot in Vertex AI Studio",
     "Prompt-injection techniques",
     "Prompt-hacking challenge"
    ]
   },
   {
    "n": "Comply",
    "c": [
     "EU AI Act",
     "GDPR",
     "BaFin guidelines"
    ]
   }
  ],
  "link": {
   "label": "GitHub repository",
   "href": "https://github.com/AikyaKumar/Fraud-Detection-BigQuery"
  }
 },
 {
  "id": "sports",
  "dig": "46% isn't a trophy number, and I can say why: class imbalance was the main limitation.",
  "short": "Sports NLP",
  "dom": "nlp",
  "tag": "NLP · Deep learning",
  "n": "Sports Analytics NLP Simulator",
  "d": "Fine-tuned RoBERTa on 5,000+ transcripts despite class imbalance, with t-SNE topic clusters and a GPT-2 Q&A assistant in Streamlit.",
  "big": "46%",
  "bl": "accuracy vs a 33% random baseline",
  "hl": [
   "NFL, NBA and NHL interview transcripts sorted into 8 categories, from game strategy to injury updates",
   "Early stopping and learning-rate scheduling; class imbalance was the main limitation",
   "Sentence embeddings and t-SNE reveal 20+ topic clusters"
  ],
  "sk": [
   "genai",
   "ml"
  ],
  "ch": [
   "RoBERTa",
   "HuggingFace",
   "PyTorch",
   "Streamlit"
  ],
  "flow": [
   {
    "n": "Data",
    "c": [
     "NFL, NBA and NHL interviews",
     "5,000+ transcripts",
     "8 categories"
    ]
   },
   {
    "n": "Fine-tune",
    "c": [
     "RoBERTa (Hugging Face, PyTorch)",
     "Early stopping",
     "Learning-rate scheduling",
     "!46% accuracy vs 33% baseline"
    ]
   },
   {
    "n": "Cluster",
    "c": [
     "Sentence embeddings",
     "Cosine similarity",
     "t-SNE",
     "20+ topic clusters"
    ]
   },
   {
    "n": "Serve",
    "c": [
     "Streamlit app",
     "Transcript classification",
     "GPT-2 Q&A assistant",
     "t-SNE view"
    ]
   }
  ],
  "link": {
   "label": "Request methodology",
   "href": "#contact"
  }
 }
];
