export interface ProjectLink {
    label: string;
    url: string;
}

export interface Project {
    id: string;
    title: string;
    note?: string;
    image: string;
    imageAlt: string;
    imageLink: string;
    description: string[];
    code?: string;
    links: ProjectLink[];
}

export interface SmallProject {
    name: string;
    url: string;
    description: string;
    image?: string;
    imageAlt?: string;
}

export const projects: Project[] = [
    {
        id: 'buddy-playtesting',
        title: 'Off-the-Shelf Autonomous Agents for Game Playtesting',
        note: 'arXiv 2026',
        image: '/projects/buddy.webp',
        imageAlt: 'The Buddy agent talking to the mayor in the 3D RPG it was tested on',
        imageLink: 'https://arxiv.org/abs/2611.31570',
        description: [
            'With Eryk Banatt at Riot Games (equal contribution). Buddy is a playtesting agent built only from off-the-shelf LLMs and coding-agent harnesses, with no training and no walkthrough. Dropped into a 3D RPG it has never seen, it explored and finished the whole main quest in 12 of 14 runs. The median finished run took 34 minutes and the longest 155, and four of the five models had a median cost under $1 per run.',
            'We also built BugGym, 48 quest families with and without planted bugs, to measure how well agents notice defects and file bug tickets. Successful runs are turned into scripted task networks for regression testing.',
        ],
        links: [
            { label: 'Paper', url: 'https://arxiv.org/abs/2611.31570' },
        ],
    },
    {
        id: 'mindcraft-embodied-reasoning',
        title: 'Collaborating Action by Action: A Multi-agent LLM Framework for Embodied Reasoning',
        note: 'arXiv 2025',
        image: '/projects/mindcraft.webp',
        imageAlt: 'Title card of the Mindcraft collaboration video',
        imageLink: 'https://youtu.be/jFIWlEv6ZXo',
        description: [
            'My MS research with Prof. Lianhui Qin at UCSD. We put several LLM agents in Minecraft and gave them tasks they can only finish together: sharing resources, splitting up skills, passing along information. The agents act through custom function-calling tools, and we compare how well current models collaborate across the tasks.',
            'A related paper, “Blocks, Bots, and Bottlenecks: Studying Real-time and Adaptive Multi-Agent LLM Collaboration”, was a poster at the LAW workshop at NeurIPS 2025.',
        ],
        links: [
            { label: 'Paper', url: 'https://arxiv.org/abs/2504.17950' },
            { label: 'Workshop poster', url: 'https://neurips.cc/virtual/2025/137194' },
            { label: 'Code', url: 'https://github.com/kolbytn/mindcraft' },
            { label: 'Video', url: 'https://youtu.be/jFIWlEv6ZXo' },
        ],
    },
    {
        id: 'powerpoint-mcp-server',
        title: 'PowerPoint MCP server',
        image: '/projects/powerpoint-mcp.webp',
        imageAlt: 'Thumbnail of the PowerPoint MCP demo video',
        imageLink: 'https://youtu.be/5p24Vr36py8',
        description: [
            'An open-source MCP server that lets AI assistants like Claude read and edit a PowerPoint deck while it is open. It works with existing templates, renders LaTeX equations, handles formatting and animations, and can look at slides as images as well as text.',
        ],
        code: 'claude mcp add powerpoint -- uvx powerpoint-mcp',
        links: [
            { label: 'Code', url: 'https://github.com/Ayushmaniar/powerpoint-mcp' },
            { label: 'Video', url: 'https://youtu.be/5p24Vr36py8' },
        ],
    },
];

export const smallProjects: SmallProject[] = [
    {
        name: 'Jev voice computer use',
        url: 'https://github.com/Ayushmaniar/jev-voice-computer-use',
        description: 'Hold a key, say what you want, and it operates your apps.',
        image: '/projects/jev.webp',
        imageAlt: 'Jev changing Windows to light mode after a spoken request',
    },
    {
        name: 'Glimpse',
        url: 'https://github.com/Ayushmaniar/glimpse',
        description: 'Search your Windows PC by meaning, locally, with a multimodal model.',
        image: '/projects/glimpse.webp',
        imageAlt: 'Glimpse search results for the word temple',
    },
    {
        name: '3D accurate hands',
        url: 'https://github.com/Ayushmaniar/3d-accurate-hands',
        description: 'Anatomically constrained 3D hands that agents can pose, for code-made video.',
        image: '/projects/hands.webp',
        imageAlt: 'Rendered 3D hands in realistic and toon styles across skin tones',
    },
    {
        name: 'Claude explainer skills',
        url: 'https://github.com/Ayushmaniar/claude-explainer-skills',
        description: 'Claude Code skills that make narrated, hand-drawn whiteboard explainer videos, with free local text-to-speech.',
        image: '/projects/explainer.webp',
        imageAlt: 'A frame from a whiteboard explainer about multi-head attention',
    },
    {
        name: 'Claude mods',
        url: 'https://github.com/Ayushmaniar/claude-mods',
        description: 'A context-window bar and download progress bars for Claude Code.',
    },
];
