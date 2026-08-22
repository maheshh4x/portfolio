// src/seedFirestore.js
// ONE-TIME seed script: run this to populate Firestore with your portfolio data.
// After seeding, you can remove the <SeedButton /> from App.jsx.
import { db } from './firebase';
import { collection, doc, setDoc } from 'firebase/firestore';

const projectsSeedData = [
  {
    id: "mental-health-bot",
    order: 1,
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
      "Bot: 'I hear you. It\u2019s completely normal to feel overwhelmed sometimes. Remember to take deep breaths. How can I support you right now?'"
    ],
    link: ""
    ,status: "published"
  },
  {
    id: "fake-news-detection",
    order: 2,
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
    link: "https://fake-news-detection-jsmi4swwhhopuxsyregqbv.streamlit.app"
    ,status: "published"
  }
];

const certificationsSeedData = [
  {
    id: "ai-essentials",
    order: 1,
    title: "Career Essentials in Generative AI",
    issuer: "Microsoft and LinkedIn",
    date: "2023",
    skills: ["Generative AI", "Ethics", "Prompt Engineering"],
    gradient: "linear-gradient(135deg, #0078D4, #00a4ef)",
    image: ""
    ,status: "published"
  },
  {
    id: "ai-google",
    order: 2,
    title: "Generative AI",
    issuer: "Google Cloud Skill Boost",
    date: "2023",
    skills: ["Cloud Computing", "LLMs", "Vertex AI"],
    gradient: "linear-gradient(135deg, #1ea362, #4285F4)",
    image: ""
    ,status: "published"
  },
  {
    id: "business-analytics",
    order: 3,
    title: "Business Analytics with Excel",
    issuer: "Educational Institution",
    date: "2022",
    skills: ["Data Analysis", "Excel", "Reporting"],
    gradient: "linear-gradient(135deg, #107c41, #185c37)",
    image: ""
    ,status: "published"
  }
];

export async function seedFirestore() {
  try {
    // Seed projects
    for (const project of projectsSeedData) {
      await setDoc(doc(collection(db, 'projects'), project.id), project);
      console.log(`✅ Seeded project: ${project.title}`);
    }

    // Seed certifications
    for (const cert of certificationsSeedData) {
      await setDoc(doc(collection(db, 'certifications'), cert.id), cert);
      console.log(`✅ Seeded certification: ${cert.title}`);
    }

    console.log('🎉 Firestore seeding complete!');
    return true;
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    throw err;
  }
}
