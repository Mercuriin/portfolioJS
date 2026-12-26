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
            "A JavaScript library for building dynamic and interactive user interfaces through reusable components. " +
            "It provides a flexible way to manage application state and organize complex interfaces into smaller, maintainable pieces. " +
            "I use React to develop modular web applications with responsive and interactive user experiences.",
        experience: "familiar",
        category: "development",
        icon: "devicon:react",
    },
    {
        id: "typescript",
        name: "TypeScript",
        description:
            "A strongly typed programming language built on top of JavaScript that helps catch errors early and improve code reliability. " +
            "Its type system makes working with larger codebases more predictable and easier to maintain. " +
            "I use TypeScript to write cleaner, safer, and more structured applications.",
        experience: "familiar",
        category: "development",
        icon: "logos:typescript-icon",
    },
    {
        id: "c#",
        name: "C#",
        description:
            "A versatile, object-oriented programming language developed by Microsoft. " +
            "It provides a strong foundation for building desktop applications, backend services, and interactive games. " +
            "I use C# to develop structured applications and implement complex programming logic.",
        experience: "proficient",
        category: "development",
        icon: "devicon:csharp",
    },
    {
        id: "aseprite",
        name: "Aseprite",
        description:
            "A pixel art editor specifically designed for creating sprites, animations, and other pixel-based artwork. " +
            "It offers specialized tools for working with color palettes, animation frames, and sprite sheets. " +
            "I use Aseprite to create and refine visual assets like Pixel-Art and animations, particularly for game development.",
        experience: "proficient",
        category: "design",
        icon: "vscode-icons:file-type-aseprite",
    },
    {
        id: "git",
        name: "Git",
        description:
            "A distributed version control system that helps track changes in source code and manage development workflows. " +
            "It makes collaboration easier through branching, merging, and maintaining different versions of a project. " +
            "I use Git to organize my work, track changes, and maintain a reliable development history.",
        experience: "practiced",
        category: "workflow",
        icon: "devicon:git",
    },
    {
        id: "godot",
        name: "Godot",
        description:
            "An open-source game engine designed for developing both 2D and 3D games. " +
            "It features a flexible scene system, a node-based architecture, and support for scripting with GDScript and C#. " +
            "I use Godot to build interactive game experiences, implement gameplay mechanics, and bring creative ideas to life.",
        experience: "proficient",
        category: "development",
        icon: "devicon:godot",
    },
    {
        id: "figma",
        name: "Figma",
        description:
            "A collaborative design tool used for creating user interfaces, wireframes, and interactive prototypes. " +
            "It provides a shared workspace for exploring layouts, refining visual concepts, and designing consistent user experiences. " +
            "I use Figma to plan interfaces and develop design ideas before bringing them into code.",
        experience: "familiar",
        category: "design",
        icon: "devicon:figma",
    },
    {
        id: "sql",
        name: "SQL",
        description:
            "A language used to communicate with relational databases and manage structured data. " +
            "It allows information to be retrieved, filtered, inserted, and modified through queries. " +
            "I'm currently learning SQL and exploring how databases can be used to store and organize application data.",
        experience: "learning",
        category: "infrastructure",
        icon: "griddy-icons:sql",
    },
    {
        id: "docker",
        name: "Docker",
        description:
            "A platform for developing, packaging, and running applications inside isolated containers. " +
            "It helps ensure consistent environments across development machines, testing systems, and production servers. " +
            "I'm currently learning how to containerize applications and simplify deployment and development workflows.",
        experience: "learning",
        category: "infrastructure",
        icon: "devicon:docker",
    },
    {
        id: "unity",
        name: "Unity",
        description:
            "A cross-platform game engine used to develop interactive 2D and 3D experiences. " +
            "It provides a comprehensive set of tools for physics, animation, rendering, and gameplay programming, primarily using C#. " +
            "I used Unity and its development workflow for leveldesign, small gamified apps and full game prototypes",
        experience: "proficient",
        category: "development",
        icon: "devicon:unity",
    },
    {
        id: "photoshop",
        name: "Photoshop",
        description:
            "An image editing and digital graphics application developed by Adobe. " +
            "It offers extensive tools for photo manipulation, digital painting, compositing, and creating visual assets. " +
            "I'm currently learning its tools and exploring different approaches to digital image editing and graphic design.",
        experience: "learning",
        category: "design",
        icon: "devicon:photoshop",
    },
    {
        id: "python",
        name: "Python",
        description:
            "A versatile, high-level programming language known for its readable syntax and broad range of applications. " +
            "It is commonly used for scripting, automation, data processing, and backend development. " +
            "I use Python to explore programming concepts and develop smaller applications and scripts.",
        experience: "familiar",
        category: "development",
        icon: "devicon:python",
    },
    {
        id: "zendesk",
        name: "Zendesk",
        description:
            "A customer service and support platform designed to manage customer interactions across different communication channels. " +
            "It provides tools for handling support tickets, organizing inquiries, and maintaining customer relationships. " +
            "I'm currently familiarizing myself with its features and workflows for managing support requests.",
        experience: "learning",
        category: "workflow",
        icon: "logos:zendesk-icon",
    },
    {
        id: "devops",
        name: "DevOps",
        description:
            "A collection of practices and tools that bring software development and IT operations closer together. " +
            "It focuses on automating workflows, streamlining deployments, and maintaining reliable application environments. " +
            "I'm currently exploring DevOps concepts and tools to better understand application delivery and infrastructure management.",
        experience: "learning",
        category: "infrastructure",
        icon: "selfhst:azure-devops",
    },
    {
        id: "javascript",
        name: "JavaScript",
        description:
            "A versatile programming language that powers interactive behavior across modern websites and applications. " +
            "It runs directly in web browsers and can also be used on servers through environments such as Node.js. " +
            "I use JavaScript to implement application logic, build interactive interfaces, and develop web-based functionality.",
        experience: "proficient",
        category: "development",
        icon: "devicon:javascript",
    },
    {
        id: "angular",
        name: "Angular",
        description:
            "A comprehensive frontend framework developed by Google for building structured and scalable web applications. " +
            "It provides features such as component-based architecture, dependency injection, routing, and reactive forms. " +
            "I'm currently exploring Angular and its approach to organizing larger frontend applications.",
        experience: "learning",
        category: "development",
        icon: "devicon:angular",
    },
    {
        id: "svelte",
        name: "Svelte",
        description:
            "A modern frontend framework that uses a compiler to transform component-based code into efficient JavaScript. " +
            "It offers a concise development experience with built-in reactivity and a relatively lightweight approach to building interfaces. " +
            "I'm currently exploring Svelte as an alternative approach to developing interactive web applications.",
        experience: "learning",
        category: "development",
        icon: "devicon:svelte",
    },
    {
        id: "nodejs",
        name: "Node.js",
        description:
            "A JavaScript runtime environment that allows JavaScript code to run outside the browser. " +
            "It is commonly used for building backend services, REST APIs, command-line tools, and server-side applications. " +
            "I'm currently learning how to use Node.js to build server-side functionality and connect frontend applications with backend systems.",
        experience: "learning",
        category: "development",
        icon: "devicon:nodejs",
    },
    {
        id: "nextjs",
        name: "Next.js",
        description:
            "A React-based framework for building full-stack web applications with support for server-side rendering, static generation, and server-side functionality. " +
            "It provides features such as file-based routing, optimized assets, and flexible rendering strategies. " +
            "I'm currently exploring Next.js to better understand modern web application architecture and rendering techniques.",
        experience: "learning",
        category: "development",
        icon: "devicon:nextjs",
    },
    {
        id: "trello",
        name: "Trello",
        description:
            "A visual project management tool that organizes tasks and workflows using boards, lists, and cards. " +
            "It provides a simple way to track progress, prioritize responsibilities, and coordinate work across projects. " +
            "I use Trello to structure tasks, keep track of ongoing work, and organize project-related activities.",
        experience: "proficient",
        category: "workflow",
        icon: "devicon:trello",
    },
    {
        id: "blender",
        name: "Blender",
        description:
            "An open-source 3D creation suite covering modeling, sculpting, texturing, animation, and rendering. " +
            "It provides a comprehensive set of tools for creating everything from individual 3D assets to complete animated scenes. " +
            "I use Blender to create and experiment with 3D models and visual assets, particularly for creative projects and game development.",
        experience: "practiced",
        category: "design",
        icon: "devicon:blender",
    },
    {
        id: "houdini",
        name: "Houdini",
        description:
            "A procedural 3D creation and visual effects application developed by SideFX. " +
            "It specializes in node-based workflows that allow complex models, animations, simulations, and effects to be generated through reusable procedural systems. " +
            "I'm exploring Houdini to understand procedural modeling and experiment with more advanced 3D workflows.",
        experience: "familiar",
        category: "design",
        icon: "thesvg-color:houdini",
    },
    {
        id: "vscode",
        name: "Visual Studio Code",
        description:
            "A lightweight yet powerful source code editor developed by Microsoft. " +
            "It offers extensive language support, debugging tools, integrated terminals, and a large ecosystem of extensions for customizing the development environment. " +
            "I use Visual Studio Code as my primary editor for writing, debugging, and managing code across different projects.",
        experience: "proficient",
        category: "development",
        icon: "devicon:vscode",
    },
    {
        id: "github",
        name: "GitHub",
        description:
            "A platform for hosting Git repositories and collaborating on software development projects. " +
            "It provides tools for version control, code reviews, issue tracking, and project management, as well as automation through GitHub Actions. " +
            "I use GitHub to host my projects, manage repositories, track changes, and collaborate on development.",
        experience: "proficient",
        category: "workflow",
        icon: "devicon:github",
    },
    {
        id: "rest-apis",
        name: "REST APIs",
        description:
            "An architectural approach for designing interfaces that allow different applications and services to communicate over HTTP. " +
            "REST APIs typically use standardized methods and structured data formats such as JSON to exchange information between systems. " +
            "I use REST APIs to connect applications, retrieve and process data, and build communication between frontend and backend services.",
        experience: "practiced",
        category: "development",
        icon: "carbon:api",
    },
    {
        id: "postman",
        name: "Postman",
        description:
            "An API development and testing platform designed to simplify working with HTTP requests and web services. " +
            "It provides tools for sending requests, inspecting responses, organizing API collections, and documenting endpoints. " +
            "I use Postman to test API functionality, inspect exchanged data, and troubleshoot communication between different services.",
        experience: "practiced",
        category: "development",
        icon: "devicon:postman",
    },
    {
        id: "vercel",
        name: "Vercel",
        description:
            "A cloud platform for deploying, hosting, and scaling modern web applications. " +
            "It integrates with Git repositories to automate builds and deployments, while providing features such as preview environments, custom domains, and serverless functionality. " +
            "I'm familiarizing myself with Vercel to deploy web projects and simplify the process of making applications publicly accessible.",
        experience: "familiar",
        category: "infrastructure",
        icon: "devicon:vercel",
    },
];
