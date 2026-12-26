import type { LucideIcon } from "lucide-react";

export type QuestStatus = "active" | "planned" | "completed";

export type QuestFilterOption = {
    id: QuestStatus | "all",
    label: string,
    icon?: LucideIcon,
}

export type QuestObjective = {
    id: string,
    description: string,
    completed: boolean,
};

export type Quest = {
    id: string;
    title: string;
    description: string;
    category: string;
    status: QuestStatus;
    objectives: QuestObjective[];
    relatedSkills: string[];
};

export const questData: Quest[] = [
    {
        id: "portfolio",
        title: "Build a Developer Portfolio",
        description:
            "Create an evolving portfolio to showcase projects, technical skills and professional experience.",
        category: "Personal Development",
        status: "active",
        objectives: [
            {
                id: "portfolio-1",
                description: "Set up React and TypeScript",
                completed: true,
            },
            {
                id: "portfolio-2",
                description: "Build reusable UI components",
                completed: true,
            },
            {
                id: "portfolio-3",
                description: "Complete the resume interface",
                completed: false,
            },
            {
                id: "portfolio-4",
                description: "Deploy the portfolio",
                completed: false,
            },
        ],
        relatedSkills: ["React", "TypeScript", "CSS", "Git"],
    },
    {
        id: "react",
        title: "Learn React",
        description:
            "Get experience with react and it's concepts",
        category: "Personal Development",
        status: "active",
        objectives: [
            {
                id: "react-1",
                description: "Set up React and TypeScript",
                completed: true,
            },
            {
                id: "react-2",
                description: "Build reusable UI components",
                completed: true,
            },
            {
                id: "react-3",
                description: "Understand Hooks",
                completed: false,
            },
        ],
        relatedSkills: ["React", "TypeScript", "CSS", "Git"],
    },
    {
        id: "angular",
        title: "Learn Angular",
        description:
            "Get experience with Angular and it's concepts",
        category: "Personal Development",
        status: "planned",
        objectives: [
            {
                id: "angular-1",
                description: "Set up Angular and TypeScript",
                completed: true,
            },
            {
                id: "angular-2",
                description: "Build reusable UI components",
                completed: true,
            },
        ],
        relatedSkills: ["React", "TypeScript", "CSS", "Git"],
    },
    {
        id: "gdscript",
        title: "Learn GDScript",
        description:
            "Get experience with GDScript and it's concepts",
        category: "Personal Development",
        status: "completed",
        objectives: [
            {
                id: "gdscript-1",
                description: "Set up Godot with GDScript",
                completed: true,
            },
            {
                id: "gdscript-2",
                description: "Build Game Mechanics",
                completed: true,
            },
        ],
        relatedSkills: ["Godot", "GDScript", "Game Design", "Git"],
    },
];