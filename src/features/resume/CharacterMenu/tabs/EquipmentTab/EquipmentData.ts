import type { LucideIcon } from "lucide-react";

export type EquipmentCategory = "development" | "design" | "workflow" | "infrastructure";
export type EquipmentExperience = "mastered" | "proficient" | "practiced" | "familiar" | "learning";

export type CategoryOption = {
    id: EquipmentCategory | "all",
    label: string,
    icon?: LucideIcon,
}

export type EquipmentItem = {
    id: string;
    name: string;
    description: string;
    experience: EquipmentExperience;
    category: EquipmentCategory;
}

export const equipmentItems : EquipmentItem[] = [
    {
        id: "react",
        name: "React",
        description: "A JavaScript library used to build component-based user interfaces",
        experience: "familiar",
        category: "development",
    },
    {
        id: "typescript",
        name: "TypeScript",
        description: "An extension for JavaScript enforcing strong typing",
        experience: "familiar",
        category: "development",
    },
    {
        id: "c#",
        name: "C#",
        description: "C#",
        experience: "proficient",
        category: "development",
    },
    {
        id: "aseprite",
        name: "Aseprite",
        description: "A digital painting software specialized on creating Pixel-Art",
        experience: "proficient",
        category: "design",
    },
    {
        id: "git",
        name: "Git",
        description: "Git",
        experience: "practiced",
        category: "workflow",
    },
    {
        id: "godot",
        name: "Godot",
        description: "Godot",
        experience: "proficient",
        category: "development",
    },
    {
        id: "figma",
        name: "Figma",
        description: "Figma",
        experience: "familiar",
        category: "design",
    },
    {
        id: "sql",
        name: "SQL",
        description: "SQL",
        experience: "learning",
        category: "infrastructure",
    },
]