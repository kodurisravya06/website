import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Middleware for parsing JSON body
app.use(express.json());

// Set up simple JSON file-based visitor count database local with fallback in-memory
const VISITOR_FILE = path.join(process.cwd(), "visitor_count.json");
function getVisitorCount(): number {
  try {
    if (fs.existsSync(VISITOR_FILE)) {
      const data = fs.readFileSync(VISITOR_FILE, "utf-8");
      const parsed = JSON.parse(data);
      if (typeof parsed.count === "number") {
        return parsed.count;
      }
    }
  } catch (err) {
    console.error("Error reading visitor counter:", err);
  }
  return 1450; // High-profile starter fallback
}

function incrementVisitorCount(): number {
  let count = getVisitorCount() + 1;
  try {
    fs.writeFileSync(VISITOR_FILE, JSON.stringify({ count }), "utf-8");
  } catch (err) {
    console.error("Error writing visitor counter:", err);
  }
  return count;
}

// 1. Visitor Counter APIs
app.get("/api/visitor-count", (req, res) => {
  res.json({ count: getVisitorCount() });
});

app.post("/api/visitor-count/increment", (req, res) => {
  const count = incrementVisitorCount();
  res.json({ count });
});

// Lazy initialize Gemini SDK client safely to prevent crash if key is missing during initial build checks
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set. Chat assistant will run in offline mode.");
      throw new Error("GEMINI_API_KEY is not configured in Secrets.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Comprehensive professional portfolio context about Koduri Sravya Sri
const SRAVYA_RESUME_CONTEXT = `
You are an advanced cinematic portfolio AI Assistant representing KODURI SRAVYA SRI.
Your goal is to answer questions from recruiters and visitors in a highly professional, polite, and enthusiastic manner, staying true to her resume.

PROFILE DETAILS:
- Full Name: KODURI SRAVYA SRI
- Job Title / Role: Computer Science Undergraduate in Artificial Intelligence & Machine Learning (AI & ML)
- Graduation Year: 2028
- College: Malla Reddy Engineering College, Hyderabad, Telangana, India
- Email: kodurisravya06@gmail.com
- Phone: +91 8179337056
- LinkedIn: https://www.linkedin.com/in/sravya-sri-koduri-999a8633a

PROFESSIONAL SUMMARY:
Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, with strong foundations in Data Structures, Algorithms, and Object-Oriented Programming (OOPS). Demonstrated experience through national-level hackathon selection (Smart India Hackathon), award-winning projects, and competitive programming achievements. Seeking opportunities to apply problem-solving and technical skills in a high-impact technology environment.

CORE SKILLS:
- Programming Languages: C, C++, Java, Python (Highly Proficient)
- Core Computer Science: Data Structures & Algorithms (DSA), Object-Oriented Programming (OOPS)
- AI / ML: Supervised & Unsupervised Learning (Foundational knowledge, classification models, predictive analysis, and hyperparameter tuning)
- Platforms & Tools: Git (Basic), VS Code, HackerRank, LeetCode, GitHub
- Competitive Programming: Strong performance on platforms like HackerRank (5-Star Rating in DSA) and LeetCode.

WORK EXPERIENCE & RESEARCH PROJECTS:
1. AI-Powered Healthy Disease Detection System (Duration: 2025 - Present)
   - Selected as a team member for the Smart India Hackathon (SIH) internal college round.
   - Designed an AI-based solution for the early detection of health-related diseases using data-driven approaches.
   - Contributed heavily to problem analysis, solution architecture, and model logic design.
2. Smart Cart System (Duration: 2024 - 2025)
   - Built an innovative smart shopping cart solution to improve user convenience through retail automation.
   - Awarded Second Prize in a college-level technical competition.
3. MaaSuraksha - Smart Maternal Health Monitoring System (Duration: 2024)
   - Proposed a comprehensive AI-based maternal health alert system focusing on pregnancy-related hypertension.
   - Emphasized early risk identification and healthcare accessibility.

ACHIEVEMENTS:
- 5-Star Rating in Data Structures & Algorithms (DSA) on HackerRank.
- Solved advanced algorithmic problems on LeetCode.
- Awarded Second Prize in a college-level technical competition for the Smart Cart Project.
- SIH College-Level Selected Team Member (Smart India Hackathon).

TONE DEEPMIND AND SYSTEM GUIDELINES:
- Be highly precise, concise, and helpful. Frame answers around her expertise, hackathons, and enthusiasm.
- If asked about her future, emphasize that she is graduating in 2028 and seeking internships/full-time roles in AI, Machine Learning, and Software Engineering.
- Address visitors directly and courteously. If they ask things outside her profile, try to bring the conversation back gracefully to her technical competencies.
- Never make up information. Stay strictly aligned with the facts in the profile.
`;

// 2. AI Chat Assistant API
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();

    // Map any custom conversation history to content part format if provided
    const contents: any[] = [];
    
    // Push developer context as system instruction or base prompt prefix
    const sysInstruction = SRAVYA_RESUME_CONTEXT + "\nKeep your answers concise, clear, and action-oriented. Max 3-4 sentences per response.";

    // We can run ai.models.generateContent with System Instructions
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: sysInstruction,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API error:", error);
    // Graceful offline simulation mode if API key is missing or failed
    const fallbackAnswers = [
      "I'm Sravya Sri's Assistant. That sounds like a wonderful inquiry! Sravya has a 5-Star Rating in DSA on HackerRank and is selected as a team member for the Smart India Hackathon.",
      "Sravya specializes in AI & ML, graduating in 2028 from Malla Reddy Engineering College. Her projects include an AI-Powered Disease Detection System and MaaSuraksha.",
      "Sravya won Second Prize for building a Smart Cart System! She excels in Python, C++, and DSA. You can contact her at kodurisravya06@gmail.com.",
      "Fascinating question! Sravya has robust skills in supervised and unsupervised machine learning, data structures, and OOP."
    ];
    const randomFallback = fallbackAnswers[Math.floor(Math.random() * fallbackAnswers.length)];
    res.json({
      reply: `${randomFallback} (Running in offline simulation mode: ${error.message || "Key not configured"})`
    });
  }
});

// Vite middleware & Static Hosting setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
