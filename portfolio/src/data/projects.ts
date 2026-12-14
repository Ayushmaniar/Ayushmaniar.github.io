export interface ProjectLink {
    label: string;
    url: string;
}

export interface Project {
    id: string;
    title: string;
    note?: string;
    description: string[];
    code?: string;
    links: ProjectLink[];
}

export interface SmallProject {
    name: string;
    url: string;
    description: string;
}

export const projects: Project[] = [
    {
        id: 'mindcraft-embodied-reasoning',
        title: 'Collaborating Action by Action: A Multi-agent LLM Framework for Embodied Reasoning',
        note: 'NeurIPS 2025',
        description: [
            'My MS research with Prof. Lianhui Qin at UCSD. We put several LLM agents in Minecraft and gave them tasks they can only finish together: sharing resources, splitting up skills, passing along information. The agents act through custom function-calling tools, and we compare how well current models collaborate across the tasks.',
        ],
        links: [
            { label: 'Paper', url: 'https://arxiv.org/abs/2504.17950' },
            { label: 'Code', url: 'https://github.com/kolbytn/mindcraft' },
            { label: 'Video', url: 'https://youtu.be/jFIWlEv6ZXo' },
        ],
    },
    {
        id: 'powerpoint-mcp-server',
        title: 'PowerPoint MCP server',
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
        name: 'Jev',
        url: 'https://github.com/Ayushmaniar/jev-voice-computer-use',
        description: 'Hold a key, say what you want, and it operates your apps.',
    },
    {
        name: 'Glimpse',
        url: 'https://github.com/Ayushmaniar/glimpse',
        description: 'Search your Windows PC by meaning, locally, with a multimodal model.',
    },
    {
        name: '3D accurate hands',
        url: 'https://github.com/Ayushmaniar/3d-accurate-hands',
        description: 'Anatomically constrained 3D hands that agents can pose, for code-made video.',
    },
    {
        name: 'Claude explainer skills',
        url: 'https://github.com/Ayushmaniar/claude-explainer-skills',
        description: 'Hand-drawn whiteboard explainer videos and free local text-to-speech for Claude Code.',
    },
    {
        name: 'Claude mods',
        url: 'https://github.com/Ayushmaniar/claude-mods',
        description: 'A context-window bar and download progress bars for Claude Code.',
    },
];
