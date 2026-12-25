export type Profession = "web" | "game" | "creative";
export type Proficiency = "mastered" | "proficient" | "practicing" | "beginner" | "planned";
export type SkillNodeType = "category" | "skill" | "perk"

export type Skill = {
    id: string,
    name: string,
    profession: Profession,
    proficiency: Proficiency,
    nodeType: SkillNodeType,
    description: string,
    icon: string,
    relatedProjects: string[],
}

export type SkillConnection = {
    from : string;
    to : string;
}

export type SkillPosition = {
    id : string;
    x : number;
    y : number;
}