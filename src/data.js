export const profile = {
  name: "Neel Bhandari",
  title: "Senior React Native developer and AI engineer",
  intro:
    "I build Android and iOS apps for airlines, banks and live events, and AI agents that read documents, call tools and check their own work.",
  recent: "Most recently on the IndiGo app and IRIS by YES BANK, at StatusNeo.",
  location: "Mumbai, India",
  phone: "+91 78881 51018",
  phoneHref: "tel:+917888151018",
  email: "turbo.neel@gmail.com",
  linkedin: "https://www.linkedin.com/in/neel-bhandari-a2495115a",
  github: "https://github.com/neel-turbo",
  education:
    "B.E. in Computer Science, Dr. D.Y. Patil College of Engineering, Pune (2014–2018)",
};

// Words for the 3D ring in the hero. Outer ring: mobile. Inner ring: AI.
export const ringOuter = [
  "React Native",
  "TypeScript",
  "Kotlin",
  "Swift",
  "Expo",
  "Reanimated",
  "TurboModules",
  "Fabric",
  "Jetpack Compose",
  "SwiftUI",
  "Re.Pack",
  "Redux Toolkit",
  "Firebase",
  "Java",
  "Zustand",
];
export const ringInner = [
  "LangGraph",
  "RAG",
  "MCP",
  "A2A",
  "Ollama",
  "PyTorch",
  "LoRA",
  "ChromaDB",
  "FAISS",
  "LangChain",
  "Hugging Face",
];

export const practice = [
  {
    id: "mobile",
    name: "Mobile",
    lead: "Six years of React Native in production, down to the native layer.",
    body: "I write native modules in Kotlin, Java and Swift when JavaScript is not the right tool, and I own the release side too: CI/CD for Dev, QA, UAT and Prod, OTA fixes without a store review, and App Store and Play Store launches.",
    proof: [
      {
        k: "10+",
        t: "worked & developed multiple features & apps with React Native for iOS and Android ",
      },

      {
        k: "5",
        t: "native iOS apps I migrated to React Native on my own, from scratch to store release",
      },
      {
        k: "4",
        t: "build environments (Dev, QA, UAT, Prod) on iOS and Android that I ran CI/CD for at StatusNeo",
      },
    ],
  },
  {
    id: "ai",
    name: "AI",
    lead: "Agents that read, reason, call tools and check each other.",
    body: "LangGraph multi-agent systems, retrieval with page citations, MCP servers and A2A messaging, on hosted models or fully local ones through Ollama. I also fine-tune smaller models with LoRA when a prompt is not enough.",
    proof: [
      {
        k: "6",
        t: "specialist agents working in parallel under a supervisor in my finance assistant",
      },
      {
        k: "2,600",
        t: "pages of Indian tax and investor PDFs searchable with page-level citations",
      },
      {
        k: "~1%",
        t: "of DistilBERT’s parameters trained with LoRA, compared against full fine-tuning of 67M",
      },
    ],
  },
];

export const experience = [
  {
    period: "Mar 2024 – May 2026",
    company: "StatusNeo",
    role: "Senior Consultant, React Native",
    place: "Mumbai, hybrid",
    summary: "IndiGo Super App and IRIS by YES BANK.",
    points: [
      "Worked on the IndiGo Super App with Module Federation (Re.Pack, Webpack), so mini-apps deploy independently",
      "Helped reduce IndiGo app costs by integrating custom notification libraries through native bridging on Android and iOS",
      "Built core banking features for IRIS by YES BANK with React Native, Hooks, Redux and Redux-Saga",
      "Appreciated by YES BANK several times for fixing multiple production issues at once",
      "Set up OTA updates (CodePush, EAS Update) and dynamic config to ship urgent fixes without store review",
      "Ran CI/CD pipelines for Dev, QA, UAT and Prod builds on iOS and Android",
    ],
  },
  {
    period: "Dec 2021 – Jul 2023",
    company: "Yapsody",
    role: "React Native Developer",
    place: "Mumbai, hybrid",
    summary: "Ticketing apps, and five iOS apps moved to React Native.",
    points: [
      "Migrated 5 native iOS apps to React Native on my own, from scratch to App Store and Play Store release",
      "Built the YapTickets and Quick Scan QR ticketing apps, with real-time camera image processing and deep linking",
      "Integrated Google SSO and managed state with Redux and Context API in strict TypeScript",
      "Used Firebase Analytics and Crashlytics to debug live issues and keep the crash-free rate high",
      "Implemented WebViews with JavaScript injection for third-party content",
    ],
  },
  {
    period: "Sep 2021 – Dec 2021",
    company: "Brainium Information Technologies",
    role: "React Native Developer",
    place: "Remote",
    summary: "Construction and ride-hailing apps for clients.",
    points: [
      "Built cross-platform UIs to client specifications for construction and ride-hailing apps",
      "Integrated REST APIs and built multi-user session flows with the team",
    ],
  },
  {
    period: "Dec 2020 – Jun 2021",
    company: "WovV Technologies",
    role: "React Native Developer",
    place: "Mumbai",
    summary: "Apps on the Builder.ai platform.",
    points: [
      "Built React Native apps in TypeScript on the Builder.ai platform for e-commerce and data management clients",
    ],
  },
  {
    period: "Oct 2019 – Apr 2020",
    company: "Syndria Business Solutions",
    role: "Android Developer",
    place: "Pune",
    summary: "Native Android in Java.",
    points: [
      "Built native Android apps in Java, including a food delivery app with separate portals for users, drivers and clients",
      "Integrated the Paytm payment gateway, REST APIs and login flows for e-sports and education apps",
    ],
  },
];

const gh = (r) => `https://github.com/neel-turbo/${r}`;

// Featured case studies, shown as stacking panels
export const featured = [
  {
    id: "threed",
    title: "ThreeD",
    kind: "Mobile and AI, personal project",
    line: "Take photos on a phone, get a 3D model back from a Mac on the same desk.",
    built: [
      "Signed OTA mini apps in a Module Federation monorepo",
      "A C++ TurboModule that checks photos, with Apple Vision and ML Kit cutouts",
      "A Fastify gateway running Hunyuan3D in ComfyUI, Apple Object Capture, and Qwen through Ollama",
      "About 400 Jest tests, plus Detox end-to-end tests",
    ],
    stack: [
      "React Native",
      "C++",
      "Swift",
      "Kotlin",
      "Fastify",
      "ComfyUI",
      "Ollama",
    ],
    visual: "threed",
    link: "https://github.com/neel-turbo",
    linkText: "See my GitHub",
  },
  {
    id: "finance",
    title: "Multi-agent finance assistant",
    kind: "AI, personal project",
    line: "Ask a tax or investing question; six specialist agents answer it together, with sources.",
    built: [
      "A supervisor agent splits each question across 6 specialists running in parallel, then reviews their answers",
      "Retrieval over 2,600 pages of Indian tax and investor PDFs, with page citations",
      "Zod-typed tools and LangSmith tracing",
      "Runs on Gemini, Claude, GPT or Ollama, with fallback between them",
    ],
    stack: ["LangGraph.js", "ChromaDB", "React", "Zod", "LangSmith"],
    visual: "agents",
    link: gh("multi-agent-langraph-rag-finance-app"),
    linkText: "View the code",
  },
  {
    id: "voice",
    title: "Voice customer service assistant",
    kind: "AI, personal project",
    line: "A support line that listens, answers from a local model, speaks back and takes notes on the call.",
    built: [
      "Speech to text with Whisper",
      "Answers from a local Qwen 3.5 model through Ollama, replied with text to speech",
      "Each call analysed for the customer’s needs, mood and follow-ups",
    ],
    stack: ["Python", "Whisper", "Ollama", "Streamlit"],
    visual: "voice",
    link: gh("ai-llm-audio-bot"),
    linkText: "View the code",
  },
  {
    id: "client",
    title: "Apps for IndiGo, YES BANK and Yapsody",
    kind: "Client work",
    line: "Production apps in aviation, banking and event ticketing. The code is private; here is what I did.",
    built: [
      "IndiGo Super App: Module Federation so mini-apps deploy on their own, and native notification libraries that reduced costs",
      "IRIS by YES BANK: core banking features, OTA hotfixes and CI/CD across four environments",
      "Yapsody: the YapTickets and Quick Scan QR apps, with real-time camera processing",
    ],
    stack: ["React Native", "Re.Pack", "Redux-Saga", "CodePush", "Firebase"],
    visual: "client",
  },
];

export const more = [
  {
    title: "DistilBERT emotion classifier",
    what: "Frozen features vs full fine-tuning vs LoRA, on 20K tweets and 6 emotions",
    stack: "PyTorch, Hugging Face, PEFT",
    link: gh("fine-tuning-distilbert-emotion-classification"),
  },
  {
    title: "MCP graph plotter",
    what: "An MCP server with 4 chart tools that a local Ollama model calls to draw and save graphs",
    stack: "MCP, Ollama, Python",
    link: gh("mcp-graph-plotter-local-llm"),
  },
  {
    title: "Product review agent",
    what: "A LangChain ReAct agent over a FAISS index, with Tavily web search as fallback",
    stack: "LangChain, FAISS, Tavily",
    link: gh("local-llm-ai-agent-tools-vectordb"),
  },
  {
    title: "GPS app, legacy architecture",
    what: "A React Native GPS app built on the bridge-based architecture",
    stack: "React Native, TypeScript",
    link: gh("GPSAppLegacyArchitecture"),
  },
];

export const stack = [
  {
    group: "Mobile",
    items:
      "React Native (New Architecture, Fabric, TurboModules, Codegen), TypeScript, JavaScript, Expo, Expo Router, React Navigation, Reanimated, Redux Toolkit, Zustand, Redux-Saga, Context API",
  },
  {
    group: "Native",
    items: "Kotlin, Java, Swift, SwiftUI, Jetpack Compose, native bridging",
  },
  {
    group: "Delivery and testing",
    items:
      "Module Federation (Re.Pack, Webpack), CodePush, EAS Update, CI/CD, Jest, React Native Testing Library, Detox, App Store and Google Play releases, Git",
  },
  {
    group: "Integrations",
    items:
      "Firebase Analytics, Crashlytics, push notifications, deep linking, Google SSO, QR scanning, Paytm, REST APIs",
  },
  { group: "Web", items: "MongoDB, Express.js, React.js, Node.js" },
  {
    group: "AI and LLMs",
    items:
      "Python, LangGraph, LangChain, RAG, AI agents, multi-agent systems, A2A, tool calling, MCP, prompt engineering, embeddings, ChromaDB, FAISS",
  },
  {
    group: "ML and platforms",
    items:
      "PyTorch, Hugging Face Transformers, LoRA and PEFT, LangSmith, OpenAI, Claude, Gemini, Ollama, Streamlit",
  },
];

export const notes = [
  {
    t: "Keep animations off the JS thread",
    d: "Reanimated worklets run on the UI thread, so a busy JS thread doesn’t drop frames.",
  },
  {
    t: "Chatty native calls belong on JSI",
    d: "TurboModules call native code directly through C++, with no JSON round trip per call.",
  },
  {
    t: "OTA is for JavaScript only",
    d: "CodePush or EAS Update can ship a JS fix in minutes. Anything native still needs a store release.",
  },
  {
    t: "Fix retrieval before swapping models",
    d: "In RAG, better chunking and citations usually help more than a bigger model.",
  },
  {
    t: "Trace every agent run",
    d: "In a multi-agent graph, tracing shows which step went wrong instead of leaving you to guess.",
  },
  {
    t: "Try LoRA before full fine-tuning",
    d: "Training a small slice of the weights is cheaper, and often close enough.",
  },
];
