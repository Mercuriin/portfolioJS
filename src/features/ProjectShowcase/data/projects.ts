import type { Project } from "./project";
import riibirthTitleArtwork from "../../../assets/riibirth_placeholder_ai_artwork.png";
import roadboundTitleArtwork from "../../../assets/Roadbound_ai_inspo.png";
import lighthouseTitleArtwork from "../../../assets/the_light_must_never_fade_ai_placeholder.png";
import underbrewedTitleArtwork from "../../../assets/underbrewed_ai_placeholder.png";

export const projects: Project[] = [
    {
        id: "riibirth",
        title: "Riibirth",
        category: "game-development",
        status: "in-development",
        description:
            "A 2D metroidvania inspired by games such as Hollow Knight, Dead Cells and Souls-likes. " +
            "Explore a world rich with lore and challenging combat, presented in hand-drawn pixel art.",
        artwork: riibirthTitleArtwork,
        tags: [
            "Godot",
            "Game Design",
            "Game Development",
            "Pixel Art",
            "Story Writing",
        ],
        featured: true,
        links: {
            github: "https://github.com/Mercuriin/Project_Riibirth",
        },
        disclaimer: "AI-generated artwork - not representative of the final game. Just for shamelessly generating attention."
    },
    {
        id: "roadbound",
        title: "Roadbound",
        category: "game-development",
        status: "in-development",
        description:
            "A cozy, laid-back game about traveling from town to town." +
            "Help citizens with mundane tasks, solve quests or exploit them." +
            "Every choice comes with consequences that will be felt throughout generations to come.",
        artwork: roadboundTitleArtwork,
        tags: [
            "Godot",
            "Game Design",
            "Game Development",
            "Pixel Art",
            "Procedural Generation",
        ],
        featured: true,
        links: {
            github: "https://github.com/Mercuriin/roadbound-gamejam",
        },
        disclaimer: "AI-generated artwork - not representative of the final game. Just for shamelessly generating attention."
    },
    {
        id: "underbrewed",
        title: "Underbrewed",
        category: "game-development",
        status: "paused",
        description:
            "A chaotic multiplayer game about brewing potions and surviving enemy waves." +
            "Beware that you are anything but alchemists, so your potions might" +
            "come with unpredictable side-effects.",
        artwork: underbrewedTitleArtwork,
        tags: [
            "Godot",
            "Game Design",
            "Game Development",
            "Pixel Art",
            "Multiplayer",
        ],
        featured: true,
        links: {
            // github: "https://github.com/Mercuriin/roadbound-gamejam",
        },
        disclaimer: "AI-generated artwork - not representative of the final game. Just for shamelessly generating attention."
    },
    {
        id: "lighthouse",
        title: "The Light must never fade",
        category: "game-development",
        status: "paused",
        description:
            "A game about maintaining a Lighthouse. Tend to the light, log traveling vessels and manage your resources." +
            "But beware, the night and fog hide secrets that might better be avoided." +
            "Can you hold on or will madness consume you?",
        artwork: lighthouseTitleArtwork,
        tags: [
            "Godot",
            "Game Design",
            "Game Development",
            "3D",
            "Shaders",
        ],
        featured: true,
        links: {
            // github: "https://github.com/Mercuriin/roadbound-gamejam",
        },
        disclaimer: "AI-generated artwork - not representative of the final game. Just for shamelessly generating attention."
    },
]