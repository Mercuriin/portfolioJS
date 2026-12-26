import type { LucideIcon } from "lucide-react";

export type LogType = "work" | "education" | "personal"

export type LogFilterOption = {
    id: LogType | "all",
    label: string,
    icon?: LucideIcon,
}

export type LogEntry = {
    id: string;
    institute: string,
    title: string;
    description: string;
    taskList: string[];
    type: LogType;
    relatedSkills: string[];
    from: Date,
    to?: Date,
};

export const logData : LogEntry[] = [
    {
        id: "sonapro",
        institute: "Sonapro",
        title: "Sonapro",
        description: "",
        type: "work",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: [
            "Lead Developer for a Gantt-Diagram with TS based on Frappe Gantt",
            "Integrate Gantt-Diagram in Microsoft Business Central",
            "Lead Developer for an Intergration Service to connect smartPROJECT with DevOps and Zendesk",
            "Conceptualize, Implement, deploy and maintain the Integration Service based on Next.js",
            "Develop and Maintain Features of time-tracking SaaS timePLUS using Angular, TS, Tailwind, SQL und Docker"
        ]
    },
    {
        id: "hsmw",
        institute: "Hochschule Mittweida",
        title: "Data Science",
        description: "",
        type: "work",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: [
            "Implement web-crawler to collect news",
            "Format and cleanup using python",
            "Analyse data with natural language processing using python"
        ]
    },
    {
        id: "exxeta02",
        institute: "Exxeta",
        title: "Software/App Developer",
        description: "",
        type: "work",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: [
            "Research about Augmented Reality (AR), Indoor Positioning Systems (IPS) and Gamification",
            "Develop gamified AR-Prototype App for an augmented shopping experience",
        ]
    },
    {
        id: "exxeta01",
        institute: "Exxeta",
        title: "Frontend Developer",
        description: "",
        type: "work",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: []
    },
    {
        id: "master",
        institute: "Hochschule Mittweida",
        title: "Master of Science",
        description: "",
        type: "education",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: []
    },
    {
        id: "bachelor",
        institute: "Hochschule Mittweida",
        title: "Bachelor of Science",
        description: "",
        type: "education",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: []
    },
    {
        id: "gamedev",
        title: "Game Developer",
        institute: "Personal Project",
        description: "",
        type: "personal",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: []
    },
    {
        id: "pokodot",
        institute: "Pokodot",
        title: "Game Developer",
        description: "",
        type: "personal",
        relatedSkills: [],
        from: new Date("01-01-2024"),
        to: new Date("01-01-2025"),
        taskList: []
    },
]