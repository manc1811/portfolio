export interface Contact {
  email: string;
  github: string;
  linkedin: string;
}

export interface Profile {
  name: string;
  role: string;
  location: string;
  contact: Contact;
  bio: string;
  resumeLink: string;
}

export interface Skills {
  llm_ops: string[];
  languages_tools: string[];
  infrastructure: string[];
  frontend_backend: string[];
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  highlights: string[];
  topics?: string[];
}

export interface Project {
  title: string;
  tech: string[];
  description: string;
  link?: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface PortfolioData {
  profile: Profile;
  skills: Skills;
  experience: Experience[];
  projects: Project[];
  education: Education;
}

export const portfolioData: PortfolioData = {
  profile: {
    name: "Mansi Rawat",
    role: "AI Engineer",
    location: "Tokyo, Japan",
    contact: {
      email: "officialmansi12@gmail.com",
      github: "github.com/manc1811",
      linkedin: "linkedin.com/in/mansi-rawat"
    },
    bio: "I taught myself AI while studying in Goa, then moved to Tokyo. Today I train Japanese language models and build assistants used by 10,000+ people.",
    resumeLink: "https://drive.google.com/file/d/1k5dz3TDPEh_LG6ZNxKmuZFWvf8QiwS80/view?usp=sharing"
  },
  skills: {
    llm_ops: ["PyTorch", "Transformers", "Axolotl", "verl", "SFT", "DPO", "ORPO", "PPO", "DeepEval", "Langfuse"],
    languages_tools: ["Python", "C++", "SQL", "Git", "Linux", "Bash", "Docker"],
    infrastructure: ["vLLM", "LiteLLM", "H100/H200 clusters", "Prometheus", "Loki", "Grafana"],
    frontend_backend: ["FastAPI", "PostgreSQL", "Elasticsearch", "LangGraph", "MCP", "Whisper"]
  },
  experience: [
    {
      company: "Otsuka Shokai",
      role: "AI Engineer · Advanced AI Research Division",
      location: "Tokyo, Japan",
      period: "Oct 2023 – Present",
      topics: ["Japanese language models", "Search agents", "Model serving", "Weekly evaluations", "Sales briefings", "Knowledge retrieval", "Live translation", "Sales coaching · in progress"],
      highlights: [
        "I adapted 7B–72B Qwen, Swallow and Gemma models to Japanese company data. I used Axolotl for continued pretraining, supervised fine-tuning and preference optimization with DPO and ORPO.",
        "I led reinforcement learning for a Qwen2.5-3B search agent using PPO. On Japanese retrieval tests, it beat basic RAG by 14.7 points in precision and 5.2 in F1 while passing about half as many documents.",
        "I deployed and maintained 20+ models up to 122B parameters on H100 and H200 clusters. I tuned tensor parallelism, KV cache and quantization in vLLM behind a LiteLLM gateway.",
        "For assistants serving 10,000+ employees, I built a weekly regression check using MT-Bench-JA, TruthfulQA and 198 in-house questions, scored with DeepEval and Langfuse.",
        "I turned 22.8 million visit reports across 962,000 companies into pre-meeting briefs for 3,000+ salespeople. SQL computes the facts and each generated claim is checked against its source row.",
        "I built a platform that turned 376,000 Teams threads into 170,000 curated Q&A pairs to replace around 60 chatbots. I also connected assistants to Elasticsearch through custom MCP tools.",
        "I built real-time English–Japanese speech translation. Streaming Whisper transcribes speech, then a fine-tuned Qwen 8B model translates it one batch of sentences at a time.",
        "I’m building an assistant that retrieves relevant passages from company speeches, drafts advice and checks its quality before a QLoRA-tuned Qwen2.5-32B model rewrites it in the speaker’s voice."
      ]
    },
    {
      company: "CrawlQ.ai",
      role: "Generative AI Intern",
      location: "Netherlands (Remote)",
      period: "Oct 2022 – Jan 2023",
      highlights: ["Built image generation pipelines for brand campaigns using DALL·E, Stable Diffusion and Midjourney."]
    },
    {
      company: "Otsuka Shokai",
      role: "AI Research Intern",
      location: "Tokyo, Japan (Remote)",
      period: "Jun 2022 – Jul 2022",
      highlights: ["Built a sales chatbot with BERT to classify requests, identify product names and search by meaning."]
    }
  ],
  projects: [
    {
      title: "Toolwright",
      tech: ["Python", "SQLite", "GRPO", "TRL"],
      description: "A training environment for agents that answer questions in English and Japanese using SQL. A verifier checks answers against the database, with 42 tests for ways an agent could game the reward.",
      link: "https://github.com/manc1811/toolwright"
    },
    {
      title: "Data Augmentor",
      tech: ["Python", "Docker", "Azure", "Streamlit"],
      description: "Turns Japanese documents into training data. Concurrent agents generate and validate conversations, then introduce controlled errors to create preference pairs for DPO and ORPO.",
      link: "https://github.com/manc1811/data-augmentation-pipeline"
    },
    {
      title: "Screen Translator",
      tech: ["Python", "PyQt6", "EasyOCR", "Qwen3-VL"],
      description: "Translates Japanese and English directly on screen. A hotkey captures text and displays the translation in a transparent overlay without switching apps.",
      link: "https://github.com/manc1811/screen-translator"
    }
  ],
  education: {
    institution: "Indian Institute of Technology Goa",
    degree: "B.Tech, Mechanical Engineering",
    period: "2019 - 2023"
  }
};

export const writing = {
  blog: {
    name: "Attention Is All She Needs",
    url: "https://payattentiongirl.substack.com/",
    featured: {
      title: "How big is your KV cache, actually?",
      url: "https://payattentiongirl.substack.com/p/how-big-is-your-kv-cache-actually",
    },
  },
  roles: [
    { company: "2021.AI", role: "Technical Writer", period: "May 2023 – Jan 2024" },
    { company: "MarkTechPost", role: "Technical Content Writer", period: "Jan 2022 – Nov 2022" },
  ],
  archive: "https://www.marktechpost.com/author/mansirawat/",
};
