export interface ExperienceItem {
    years: string;
    organization: string;
    role: string;
}

export interface AboutData {
    paragraphs: string[];
    experience: ExperienceItem[];
}

export const aboutData: AboutData = {
    paragraphs: [
        "I'm a Research Scientist in Generative AI at Riot Games. Right now I work on agents that playtest games: they explore a game they have never seen, finish its quests, and file bug reports for what they run into. Our first paper on this came out in November 2026.",
        "Before that I did a Master's in Computer Science at UC San Diego (AI specialization, 2024–2026). My research there was about how several LLM agents can reason and work together, and part of it was presented at a NeurIPS 2025 workshop. I also interned at Riot in summer 2025, building a two-agent story-writing engine, a pipeline that turns stories into code for game quests, and a comic book generator for Valorant match reports.",
        "Earlier I spent three years as a data scientist at Walmart Global Tech (Sam's Club), working on transit-time forecasting (U.S. provisional patent application filed in 2024), delivery-delay prediction and optimization with mixed-integer programming. At IIT Madras I co-founded Eye In The Sky, a small computer-vision startup that used drones for disaster response; we won Microsoft Codefundo++ 2019 and a Microsoft AI for Earth grant.",
    ],
    experience: [
        { years: '2026–', organization: 'Riot Games', role: 'Research Scientist, Generative AI' },
        { years: '2025', organization: 'Riot Games', role: 'Research Scientist Intern, Generative AI' },
        { years: '2024–26', organization: 'UC San Diego', role: 'MS, Computer Science (AI)' },
        { years: '2021–24', organization: 'Walmart Global Tech', role: 'Data Scientist III' },
        { years: '2019', organization: 'HyperVerge', role: 'Intern' },
        { years: '2017–21', organization: 'IIT Madras', role: 'B.Tech, Electrical Engineering' },
    ],
};
