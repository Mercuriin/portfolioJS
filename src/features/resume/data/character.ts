export type CharacterAttributes = {
    id: string;
    label: string;
    abbreviation: string;
    value: number;
};

export type Character = {
    name: string;
    class: string;
    specialization: string;
    level: number;
    status: string;
    focus: string[];
    objective: string;
};

export const character: Character = {
    name: "Jannick Sickel",
    class: "Web Developer",
    specialization: "Frontend Engineering",
    level: 4,
    status: "Available",
    focus: ["React", "TypeScript", "JavaScript"],
    objective: "Building a professional portfolio and expanding my full-stack skills.",
}

export const attributes: CharacterAttributes[] = [
    {
        id: "problem-solving",
        label: "Problem Solving",
        abbreviation: "INT",
        value: 80,
    },
    {
        id: "creativity",
        label: "Creativity",
        abbreviation: "CRE",
        value: 80,
    },
    {
        id: "technical-knowledge",
        label: "Technical Knowledge",
        abbreviation: "TEC",
        value: 75,
    },
    {
        id: "communication",
        label: "Communication",
        abbreviation: "COM",
        value: 80,
    },
    {
        id: "analytical-thinking",
        label: "Analytical Thinking",
        abbreviation: "ANA",
        value: 80,
    }
]