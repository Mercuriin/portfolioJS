import { Icon } from "@iconify/react";
import { Badge } from "../../../components/ui/Badge";
import type { Project } from "../../ProjectShowcase/data/project";
import styles from "./ProjectInfoPanel.module.css";

type ProjectInfoPanelProps = {
    project: Project,
}

export function ProjectInfoPanel({
    project
}: ProjectInfoPanelProps) {
    return (
        <article className={styles.projectInfoPanel}>

            <header className={styles.header}>
                <span>{project.category}</span>
                <span>Project / {project.title}</span>
            </header>

            <div className={styles.body}>
                <h2 className={styles.title}>
                    {project.title}
                </h2>
                <p className={styles.description}>
                    {project.description}
                </p>
                <div className={styles.projectTags}>
                    {project.tags.map((tag) => (
                        <Badge key={tag} className={styles.tag}>
                            {tag}
                        </Badge>
                    ))}
                </div>
            </div>

            <footer className={styles.footer}>
                <div className={styles.projectLinks}>
                    {project.links?.github && (
                        <a
                            href={project.links.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.projectLink}
                        >
                            <Icon icon="cib:github" width={20} height={20}/>
                            Follow the Project 
                        </a>
                    )}
                    {project.links?.demo && (
                        <a
                            href={project.links.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.projectLink}
                        >
                            View Demo
                        </a>
                    )}
                    {project.links?.website && (
                        <a
                            href={project.links.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.projectLink}
                        >
                            View Website
                        </a>
                    )}
                    {project.links?.steam && (
                        <a
                            href={project.links.steam}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.projectLink}
                        >
                            <Icon icon={"cib:steam"} width={20} height={20}/>
                            Get the game!
                        </a>
                    )}
                    {!project.links && (
                        <span className={styles.projectLinkEmpty}>
                            Stay tuned for updates!
                        </span>
                    )}
                </div>
            </footer>
        </article>
    )
}