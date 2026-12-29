import type { Project } from "./project";
import riibirthTitleArtwork from "../../../assets/riibirth_placeholder_ai_artwork.png";
import roadboundTitleArtwork from "../../../assets/roadbound_ai_placeholder.png";
import lighthouseTitleArtwork from "../../../assets/the_light_must_never_fade_ai_placeholder.png";
import underbrewedTitleArtwork from "../../../assets/underbrewed_ai_placeholder.png";
import portfolioJSScreenshot from "../../../assets/portfolioJS_placeholder_art.png";
import elematesTitleArtwork from "../../../assets/elemates_thumbnail.jpg";

export const projects: Project[] = [
    {
        id: "riibirth",
        title: "Riibirth",
        category: "game-development",
        status: "in-development",
        description:
            "A 2D metroidvania inspired by games such as Hollow Knight, Dead Cells and Souls-likes. " +
            "Explore a world rich with lore and challenging combat, presented in hand-drawn pixel art.",
        longDescription:
            "Riibirth is an upcoming 2D metroidvania game that draws inspiration from classics like Hollow Knight, Dead Cells, and various Souls-likes. " + 
            "Dive into a postapocalyptic world that has been reclaimed by nature, where you will uncover the mysteries of a fallen civilization. " +
            "Uncover the mysterious energy called Life-Force, which has the power to both create and destroy, and learn about the tragic events that led to the downfall of this once-thriving world. " +
            "Engage in challenging combat wielding different weapons, explore intricate environments, and experience a rich narrative that unfolds through environmental storytelling and remnants of the past. " +
            "With hand-drawn pixel art and a captivating soundtrack, Riibirth aims to deliver an immersive gaming experience to be remembered.",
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
        longDescription:
            "Roadbound is a cozy, laid-back game that invites players to embark on a journey through a series of charming towns. " +
            "As you travel from town to town, you'll encounter a variety of citizens, each with their own stories and needs. " +
            "Navigate the world and make choices that will shape the fate of these communities. " +
            "Help citizens with mundane tasks, solve quests, or exploit them for your own gain. " +
            "Every choice you make will have consequences that ripple through the generations, shaping your legacy along the way. " +
            "With its relaxing gameplay, Roadbound offers a unique experience that encourages players to explore, connect, and reflect on the impact of their actions.",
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
        longDescription:
            "Underbrewed is a chaotic multiplayer game that challenges players to brew potions and survive waves of enemies. " +
            "In this game, players take on the role of amateur alchemists, but beware - you are anything but skilled in the art of potion-making. " +
            "Every potion you create comes with unpredictable side-effects that can either help or hinder your progress. " +
            "With its fast-paced gameplay and strategic depth, Underbrewed offers a unique experience that will test your skills as an alchemist.",
        artwork: underbrewedTitleArtwork,
        tags: [
            "Godot",
            "Game Design",
            "Game Development",
            "Pixel Art",
            "Multiplayer",
        ],
        featured: true,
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
        disclaimer: "AI-generated artwork - not representative of the final game. Just for shamelessly generating attention."
    },
    {
        id: "portfolioJS",
        title: "portfolioJS",
        category: "web-development",
        status: "in-development",
        description:
            "You're looking at it right now, it's my very own Portfolio. " + 
            "What are you waiting for? " +
            "Go on and explore whatever you can! Who knows, " +
            "there might be some secret interactions and hidden features.",
        artwork: portfolioJSScreenshot,
        tags: [
            "React",
            "TypeScript",
            "CSS",
        ],
        featured: true,
        links: {
            github: "https://github.com/Mercuriin/portfolioJS",
        },
        //disclaimer: "AI-generated artwork - not representative of the final game. Just for shamelessly generating attention."
    },
    {
        id: "elemates",
        title: "Elemates",
        category: "game-development",
        status: "completed",
        description:
            "Elemates is an action-adventure game about a rebellious girl out to prove her worth in the heroic trials of her tribe. " + 
            "There, she finds an unlikely ally in her grumpy guide. " +
            "As a team, prevail through the mighty god Quetzal's temple and use the Band of Humility to unleash powerful, elemental spells.",
        longDescription:
            "As the young girl Mayha breaks with the traditions of her tribe and supersedes her brother in the mystical trial of their god, Quetzal. " +
            "She doesn’t expect to meet the banished god of death, Xol. " +
            "She wants to prove her worth to the tribe. He wants to finally leave his prison and break free again. " + 
            "While they are as different as day and night, the unlikely duo has to work together to reach their goals: " +
            "Finish the trial of Quetzal and face the wicked god. " +
            "Join the fantastic adventure of Elemates and accompany Xol and Mayha on their journey as they become friends and teammates during their difficult quest.",
        artwork: elematesTitleArtwork,
        tags: [
            "Unity",
            "Combat Design",
            "Level Design",
        ],
        featured: true,
        links: {
            steam: "https://store.steampowered.com/app/2063110/Elemates/",
        },
        disclaimer: "AI-generated artwork - not representative of the final game. Just for shamelessly generating attention."
    },
]