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
    icon: string;
}

export const equipmentItems: EquipmentItem[] = [
    {
        id: "react",
        name: "React",
        description:
            "A JavaScript library for building dynamic and interactive user interfaces through reusable components. It makes it easier to manage complex application states and structure projects into smaller, maintainable pieces. I use React to create responsive and modular web applications.",
        experience: "familiar",
        category: "development",
        icon: "devicon:react",
    },
    {
        id: "typescript",
        name: "TypeScript",
        description:
            "A strongly typed programming language built on top of JavaScript that helps catch errors early and improve code reliability. Its type system makes working with larger codebases more predictable and easier to maintain. I use TypeScript to write cleaner, safer, and more structured applications.",
        experience: "familiar",
        category: "development",
        icon: "logos:typescript-icon",
    },
    {
        id: "c#",
        name: "C#",
        description:
            "A versatile, object-oriented programming language developed by Microsoft. It offers a strong foundation for building everything from desktop applications and backend services to interactive games. I use C# to develop structured applications and implement more complex programming logic.",
        experience: "proficient",
        category: "development",
        icon: "devicon:csharp",
    },
    {
        id: "aseprite",
        name: "Aseprite",
        description:
            "A pixel art editor specifically designed for creating sprites, animations, and other pixel-based artwork. It provides specialized tools for working with color palettes, animation frames, and sprite sheets. I use Aseprite to create and refine visual assets, particularly for game development.",
        experience: "proficient",
        category: "design",
        icon: "vscode-icons:file-type-aseprite",
    },
    {
        id: "git",
        name: "Git",
        description:
            "A distributed version control system that helps track changes in source code and manage development workflows. It makes collaboration easier through branching, merging, and maintaining different versions of a project. I use Git to organize my work, keep track of changes, and manage project development.",
        experience: "practiced",
        category: "workflow",
        icon: "devicon:git",
    },
    {
        id: "godot",
        name: "Godot",
        description:
            "An open-source game engine designed for developing both 2D and 3D games. It features a flexible scene system, a node-based architecture, and support for scripting with GDScript and C#. I use Godot to build interactive game experiences, implement gameplay mechanics, and bring creative ideas to life.",
        experience: "proficient",
        category: "development",
        icon: "devicon:godot",
    },
    {
        id: "figma",
        name: "Figma",
        description:
            "A collaborative design tool used for creating user interfaces, wireframes, and interactive prototypes. It provides a shared workspace for exploring layouts, refining visual concepts, and designing consistent user experiences. I use Figma to plan interfaces and develop design ideas before bringing them into code.",
        experience: "familiar",
        category: "design",
        icon: "devicon:figma",
    },
    {
        id: "sql",
        name: "SQL",
        description:
            "A language used to communicate with relational databases and manage structured data. It allows you to retrieve, filter, insert, and modify information using queries. I'm currently learning SQL and exploring how databases can be used to store and organize application data.",
        experience: "learning",
        category: "infrastructure",
        icon: "griddy-icons:sql",
    },
];