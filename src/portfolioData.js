export const heroData = {
  name: "Yaralagadda Mahesh",
  lastName: "Chandra Bose",
  subtitle: "Computer Science Engineering Student passionate about",
  highlights: ["Machine Learning", "AI", "Web Development"],
  photo: "/mahi.jpeg",
  resumeLink: "#"
};

export const projectsData = [
  {
    id: "mental-health-bot",
    title: "Mental Health Chat Bot Using LLM",
    description: "Developed an AI-based chatbot using Large Language Model to provide supportive responses using Natural Language Processing.",
    tags: ["Python", "LLM", "NLP", "AI"],
    gradient: "linear-gradient(135deg, #ff007f, #8a2be2)",
    logs: [
      "Initializing LLM weights...",
      "Loading NLP tokenizer...",
      "Connecting to model backend...",
      "Chatbot is ready. Simulating user prompt...",
      "User: 'I feel a bit overwhelmed today.'",
      "Bot: 'I hear you. It's completely normal to feel overwhelmed sometimes. Remember to take deep breaths. How can I support you right now?'"
    ],
    link: "#"
  },
  {
    id: "fake-news-detection",
    title: "Fake News Detection using ML & DL",
    description: "Built a model to classify news as real or fake using text preprocessing and machine learning algorithms.",
    tags: ["Python", "Machine Learning", "Deep Learning", "Data Processing"],
    gradient: "linear-gradient(135deg, #00e5ff, #0077ff)",
    logs: [
      "Loading dataset (news.csv)...",
      "Performing text preprocessing (stopwords removal, lemmatization)...",
      "Building tf-idf vectors...",
      "Initializing ML classifier network...",
      "Simulating prediction on sample text...",
      "Text: 'Alien spaceship lands in central park!'",
      "Prediction: FAKE (Confidence: 98.7%)",
      "Text: 'Global markets see slight shift due to interest policies.'",
      "Prediction: REAL (Confidence: 94.2%)"
    ],
    link: "#"
  }
];

export const certificationsData = [
  {
    id: "ai-essentials",
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft and LinkedIn",
    date: "2023",
    skills: ["Generative AI", "Ethics", "Prompt Engineering"],
    gradient: "linear-gradient(135deg, #0078D4, #00a4ef)",
    image: ""
  },
  {
    id: "ai-google",
    title: "Generative AI",
    issuer: "Google Cloud Skill Boost",
    date: "2023",
    skills: ["Cloud Computing", "LLMs", "Vertex AI"],
    gradient: "linear-gradient(135deg, #1ea362, #4285F4)",
    image: ""
  },
  {
    id: "business-analytics",
    title: "Business Analytics with Excel",
    issuer: "Educational Institution",
    date: "2022",
    skills: ["Data Analysis", "Excel", "Reporting"],
    gradient: "linear-gradient(135deg, #107c41, #185c37)",
    image: ""
  }
];
