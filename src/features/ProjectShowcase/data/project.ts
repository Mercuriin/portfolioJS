export type ProjectCategory = 
    "web-development" |
    "game-development" |
    "creative" |
    "software-development"

export type ProjectStatus = 
    "in-development" |
    "paused" |
    "completed" |
    "experimental" |
    "planned"

export type Project = {
    id: string,
    title: string,
    description: string,
    longDescription?: string,
    category: ProjectCategory,
    status: ProjectStatus,
    artwork: string,
    tags: string[],
    featured: boolean,
    links?: {
        github?: string,
        demo?: string,
        steam?: string,
        website?: string
    };
    disclaimer?: string
};