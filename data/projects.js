/* ===== PROJECTS =====
   One block per project, shown on the 3D ring in this order.
   To add a project: copy a block, edit it, drop its image in assets/projects/.
   name       title                         status    small label above the title
   image      path to screenshot ("" = numbered placeholder)
   summary    1-2 sentence description      stack     tech line
   highlights bullet list in the drawer     workflow  steps, shown as a chain in the drawer
   note       honest scope note             role      OPTIONAL, your part     link  OPTIONAL, live demo
   ===================================================== */
const PROJECTS=[
  {
    name: "NASA RAG chatbot",
    status: "Generative AI · RAG",
    image: "assets/projects/01-nasa-rag-chatbot.jpg",
    summary: "Question-answering assistant over NASA mission data: it retrieves relevant passages first, then answers from them.",
    stack: "RAG pipeline · NASA mission data · LLM",
    highlights: [
      "Natural-language questions about NASA missions",
      "Retrieval kept separate from generation",
      "Focused conversational interface"
    ],
    workflow: ["Question", "Search mission data", "Pass context to model", "Grounded answer"],
    note: "Framework, vector store and model aren’t specified yet. Add them from the repo before publishing."
  },
  {
    name: "Zetsuboteki",
    status: "Live · TinkerHub Useless Projects",
    image: "assets/projects/02-zetsuboteki.jpg",
    summary: "An intentionally absurd browser Python IDE: a Mongolian weather gate, a one-second code wipe on syntax errors, and execution only while you scream.",
    stack: "React 19 · TypeScript · Vite 6 · Tailwind v4 · Web Audio API",
    highlights: [
      "Weather check locks and unlocks the editor",
      "Mic scream gate with live decibel tracking",
      "Calculus panic buffer earns up to 5s per solve",
      "Custom in-browser Python step parser, no real interpreter"
    ],
    workflow: ["Weather gate", "Write code", "Syntax error arms wipe", "Solve calculus", "Scream to run"],
    note: "Team Vae Victis. Runs entirely in the browser and needs a microphone.",
    role: "Team lead, code and design, with Goutham Sankar on ideation and testing",
    link: "https://zetsuboteki.vercel.app/"
  },
  {
    name: "TinkerPookalam",
    status: "Working",
    image: "assets/projects/03-tinkerpookalam.jpg",
    summary: "Showcase and submission site for TinkerHub’s pookalam competition, with procedural canvas art, a winners podium and an admin panel.",
    stack: "React 19 · Vite · Tailwind v4 · Canvas · Express · JWT",
    highlights: [
      "Procedural canvas pookalams and winners podium",
      "Admin login with edit, delete and winner management",
      "Public likes and views with IP rate limiting",
      "Confetti, sound effects and a Core Team page"
    ],
    workflow: ["Visitor", "React app", "Express API", "JSON database"],
    note: "One shared admin passcode and JSON-file storage: right for event traffic, not heavy concurrency."
  },
  {
    name: "Attendly",
    status: "Working core",
    image: "assets/projects/04-attendly.jpg",
    summary: "Tells you whether you can skip today’s classes without dropping below your attendance requirement: YES, NO or RISKY.",
    stack: "HTML · CSS · JS · FastAPI · SQLAlchemy · SQLite · JWT",
    highlights: [
      "Baseline, semester dates and weekly timetable setup",
      "Per-subject attendance and safe-skip counts",
      "Today view with a Can Skip verdict"
    ],
    workflow: ["Baseline", "Timetable", "Calendar maths", "Dashboard", "Today verdict"],
    note: "Saving semester settings and marking missed future classes aren’t wired up yet."
  },
  {
    name: "HOTSPOT",
    status: "Prototype",
    image: "assets/projects/05-hotspot.jpg",
    summary: "Go beyond the map: community-powered travel discovery ranked by time, weather, budget, distance and safety context.",
    stack: "React Native · Expo · TypeScript · Supabase · PostGIS",
    highlights: [
      "Perfect for Right Now, You Almost Missed This, I Have 2 Hours",
      "Community submissions with verification and freshness",
      "Explorer profiles and a digital travel passport"
    ],
    workflow: ["Preferences", "Geospatial candidates", "Context", "Ranking", "Short list or itinerary"],
    note: "Product concept and prototype. Live data integrations are planned."
  },
  {
    name: "FIXIGO",
    status: "Concept",
    image: "assets/projects/06-fixigo.jpg",
    summary: "AI-powered local workforce platform connecting skilled workers with the people and organisations who need work done.",
    stack: "React Native · Expo · Next.js · Supabase · PostGIS · RLS",
    highlights: [
      "Separate customer and worker apps plus admin dashboard",
      "Voice or text job descriptions",
      "Worker profiles, skills and reputation signals"
    ],
    workflow: ["Describe job", "Match skill", "Nearby workers", "Book", "Live status"],
    note: "Concept and proposed architecture. AI matching, payments and disputes are roadmap."
  },
  {
    name: "MediNova",
    status: "Prototype",
    image: "assets/projects/07-medinova.jpg",
    summary: "Connected care: a patient health vault, consent-based record sharing and assistive AI that explains reports in plain language.",
    stack: "React Native · Next.js · FastAPI · PostgreSQL · Redis · pgvector",
    highlights: [
      "Patient, doctor and admin workspaces",
      "Health vault for reports and prescriptions",
      "Consent-based sharing and medication screening for review"
    ],
    workflow: ["Patient app", "Auth and consent", "Secure storage", "Provider workspaces"],
    note: "AI is assistive, not diagnostic. Clinical validation and hospital integrations remain to be built."
  },
  {
    name: "AEGIS",
    status: "Working prototype",
    image: "assets/projects/08-aegis.jpg",
    summary: "Learns how equipment normally behaves and flags contextual anomalies early, with explainable signals for operators.",
    stack: "Next.js 15 · FastAPI · XGBoost · SHAP · PostgreSQL · Recharts",
    highlights: [
      "Expected-energy model per chiller",
      "Abnormal periods ranked by magnitude, duration and recurrence",
      "SHAP contributing-factor views",
      "Gap-aware preprocessing"
    ],
    workflow: ["CSV telemetry", "Validate", "Expected-energy model", "Residuals", "Anomaly timeline"],
    note: "Prototype-reported: 25,003 rows, R² 0.88, MAE 4.75 kWh, 325 abnormal periods. Not independent validation."
  },
  {
    name: "EDULIFT",
    status: "Prototype · hackathon",
    image: "assets/projects/09-edulift.jpg",
    summary: "Privacy-preserving adaptive learning for rural, low-connectivity students: assessment runs on the device and requests are masked.",
    stack: "PWA · Service Workers · IndexedDB · Web Crypto · Python",
    highlights: [
      "Local assessment and adaptive decisions",
      "Masked content requests",
      "Offline-first caching with later sync",
      "Aligned with SDG 4 and SDG 10"
    ],
    workflow: ["Study locally", "Device scores", "Masked request", "Cache content", "Sync later"],
    note: "Not a formal zero-knowledge proof system."
  },
  {
    name: "HireSense",
    status: "Built",
    image: "assets/projects/10-hiresense.jpg",
    summary: "Compares a resume to a job description, flags missing skills and weak bullets, and streams stronger rewrites with a live PDF preview.",
    stack: "FastAPI · Pydantic · Gemini API · Vanilla JS · Streaming",
    highlights: [
      "Two-pass analysis: alignment, then rewrites",
      "Structured JSON for predictable UI",
      "Streaming suggestions and PDF preview"
    ],
    workflow: ["Resume and JD", "Alignment pass", "Rewrite pass", "Stream", "PDF preview"],
    note: "Verify the exact Gemini model identifier before publishing."
  },
  {
    name: "TRIGR",
    status: "Prototype",
    image: "assets/projects/11-trigr.jpg",
    summary: "A cyberpunk shooter you play with your hand: aim, fire and reload through a webcam.",
    stack: "OpenCV · MediaPipe Hands · FastAPI · WebSockets · Canvas",
    highlights: [
      "Closed fist fires, open palm reloads",
      "Server-authoritative targets, hits and score",
      "Combos, leaderboard, radar and particle effects"
    ],
    workflow: ["Webcam", "Landmarks", "Gesture", "FastAPI state", "WebSocket", "Canvas"],
    note: "Developed interactive prototype."
  },
  {
    name: "Chess AI",
    status: "Built",
    image: "assets/projects/12-chess-ai.jpg",
    summary: "Pygame chess with local two-player mode and four AI difficulty levels.",
    stack: "Python · Pygame · Minimax · Alpha-Beta",
    highlights: [
      "Alpha-beta pruning with iterative deepening",
      "Move ordering and a transposition table",
      "Evaluation: material, piece-square tables, king safety, mobility, pawns"
    ],
    workflow: ["Move", "Generate and order", "Minimax with pruning", "Evaluate", "Render"],
    note: "No engine rating is claimed."
  },
  {
    name: "GEOMETRA",
    status: "Concept",
    image: "assets/projects/13-geometra.jpg",
    summary: "Engineering Graphics concept: AI reads the question, a deterministic geometry engine builds the 3D object and its projections.",
    stack: "Next.js · Three.js · FastAPI · PostgreSQL · NumPy",
    highlights: [
      "Extracts dimensions, angles and planes from text",
      "Animated construction with virtual drafting tools",
      "Multilingual narration"
    ],
    workflow: ["Question", "Structured extraction", "Geometry engine", "3D and 2D views", "Narration"],
    note: "Proposed architecture from the pitch deck, not a finished build."
  },
  {
    name: "Insurance Management System",
    status: "Academic",
    image: "assets/projects/14-ims.jpg",
    summary: "Tkinter and MySQL desktop app with role-based dashboards and a claims approve/reject workflow.",
    stack: "Python · Tkinter · MySQL",
    highlights: [
      "Admin, agent and user dashboards",
      "Policy and claim management",
      "Query modules kept separate from the UI"
    ],
    workflow: ["Login", "Role dashboard", "Query modules", "MySQL"],
    note: "Confirm the connector and password hashing in the final code before listing them as implemented."
  }
];

/* Adapter: maps the friendly keys above to the short keys the ring + drawer code reads. Don't edit. */
const PR=PROJECTS.map(p=>({n:p.name,a:p.status,img:p.image,d:p.summary,k:p.stack,f:p.highlights,w:p.workflow.join("→"),x:p.note,r:p.role,u:p.link}));
