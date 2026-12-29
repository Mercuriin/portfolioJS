import type { Project, ProjectStatus } from "../ProjectShowcase/data/project";
import { ProjectCard } from "./ProjectCard/ProjectCard";
import { ProjectInfoPanel } from "./ProjectInfoPanel/ProjectInfoPanel";
import styles from "./ProjectsArchive.module.css";

type ProjectsArchiveProps = {
    title: string;
    status: ProjectStatus;
    projects: Project[];
}

export function ProjectsArchive({
    title,
    // status,
    projects
}: ProjectsArchiveProps) {
    return (
        <section className={styles.projectSection}>
            <header className={styles.sectionHeader}>
                <h2>{title}</h2>
                <span>{projects.length} Projects</span>
            </header>

            <div className={styles.projectGrid}>
                {projects.map((project, index) => (
                    <ProjectShowcaseItem
                        key={project.id}
                        project={project}
                        index={index}
                    />
                ))}
            </div>
        </section>
    )
}

type ProjectShowcaseItemProps = {
    project: Project;
    index: number;
};

export function ProjectShowcaseItem({
    project,
    index
}: ProjectShowcaseItemProps) {
    const reversed = index % 2 !== 0;

    return (
        <article className={`${styles.archiveItem} ${reversed ? styles.reversed : ""}`}>
            <ProjectCard project={project} />
            <ProjectInfoPanel project={project} />
        </article>
    );
}