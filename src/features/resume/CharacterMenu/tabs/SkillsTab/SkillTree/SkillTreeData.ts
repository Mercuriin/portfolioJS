import type { Skill, SkillConnection, SkillPosition } from "../skillsData";

export const skills: Skill[] = [
    {
        id: "programming",
        name: "Programming",
        profession: "web",
        proficiency: "mastered",
        description: "",
        icon: "ant-design:code-outlined",
        relatedProjects: [],
        nodeType: "skill"
    },
    {
        id: "webdev",
        name: "Web-Development",
        profession: "web",
        proficiency: "mastered",
        description: "",
        icon: "codicon:code",
        relatedProjects: [],
        nodeType: "category"
    },
    {
        id: "gamedesign",
        name: "Game Design",
        profession: "game",
        proficiency: "mastered",
        description: "",
        icon: "iconoven:gamepad",
        relatedProjects: [],
        nodeType: "category"
    },
    {
        id: "combatdesign",
        name: "Combat Design",
        profession: "game",
        proficiency: "mastered",
        description: "",
        icon: "streamline-ultimate:martial-arts-swords-bold",
        relatedProjects: [],
        nodeType: "skill"
    },
    {
        id: "leveldesign",
        name: "Level Design",
        profession: "game",
        proficiency: "mastered",
        description: "",
        icon: "material-symbols:landscape-2-edit",
        relatedProjects: [],
        nodeType: "skill"
    },
    {
        id: "wireframing",
        name: "Wireframing",
        profession: "web",
        proficiency: "mastered",
        description: "",
        icon: "nodo:wireframe",
        relatedProjects: [],
        nodeType: "skill"
    },
    {
        id: "design",
        name: "Design",
        profession: "creative",
        proficiency: "mastered",
        description: "",
        icon: "at-icons:palette",
        relatedProjects: [],
        nodeType: "category"
    },
    {
        id: "pixelart",
        name: "Pixel Art",
        profession: "creative",
        proficiency: "mastered",
        description: "",
        icon: "pixelarticons:pen-square",
        relatedProjects: [],
        nodeType: "skill"
    },
    {
        id: "coding",
        name: "Coding",
        profession: "game",
        proficiency: "mastered",
        nodeType: "perk",
        description: "",
        icon: "",
        relatedProjects: []
    },
    {
        id: "criticalThinking",
        name: "Critical Thinking",
        profession: "game",
        proficiency: "mastered",
        nodeType: "perk",
        description: "",
        icon: "",
        relatedProjects: []
    }
]

export const skillConnections: SkillConnection[] = [
    { from: "character", to: "webdev" },
    { from: "character", to: "gamedesign" },
    { from: "character", to: "design" },
    {
        from: "gamedesign",
        to: "leveldesign"
    },
    {
        from: "gamedesign",
        to: "combatdesign"
    },
    {
        from: "webdev",
        to: "wireframing"
    },
    {
        from: "design",
        to: "pixelart"
    },
    {
        from: "programming",
        to: "webdev"
    }
]

export const skillPositions: SkillPosition[] = [
    // Character — root
    { id: "character", x: 0, y: -200 },

    // Web Development — left branch
    { id: "webdev", x: -220, y: -100 },
    { id: "programming", x: -420, y: 80 },
    { id: "wireframing", x: -420, y: -100 },

    // Game Development — middle branch
    { id: "gamedesign", x: 0, y: 0 },
    { id: "combatdesign", x: -130, y: 200 },
    { id: "leveldesign", x: 130, y: 200 },

    // Creative Design — right branch
    { id: "design", x: 220, y: -100 },
    { id: "pixelart", x: 420, y: 80 },
    
    // Perks
    // { id: "coding", x: 80, y: -210 },
    // { id: "criticalThinking", x: -80, y: -210 },
];

export type CharacterNodeData = {
    id: string;
    name: string;
    title: string;
    icon: string;
};

export const characterData: CharacterNodeData = {
    id: "character",
    name: "Player",
    title: "Developer & Creative",
    icon: "mdi:account-circle",
};