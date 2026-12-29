import styles from "./ProjectsPage.module.css";
import { projects } from "../features/ProjectShowcase/data/projects";
import type { ProjectStatus } from "../features/ProjectShowcase/data/project";
import { ProjectsArchive } from "../features/ProjectsArchive/ProjectsArchive";

export function ProjectsPage() {
    const statusSections = [
        { status: "in-development", title: "Active" },
        { status: "completed", title: "Completed" },
        { status: "paused", title: "Paused" },
        { status: "experimental", title: "Experiments" },
        { status: "planned", title: "Planned" },
    ] satisfies { status: ProjectStatus; title: string }[];

    return (
        <main className={styles.projectsPage}>
            <header className={styles.pageIntro}>
                <p className={styles.eyebrow}>
                    Project Archive
                </p>
                <h1 className={styles.pageTitle}>
                    Selected Work & Experiments
                </h1>
                <p className={styles.pageDescription}>
                    A collection of games, applications, experiments
                    and other projects I've worked on.
                </p>
            </header>
            <div className={styles.archiveSections}>
                {
                    statusSections.map((currentStatus) => {
                        const filteredProjects = projects.filter(
                            (project) => project.status === currentStatus.status
                        );
                        if (filteredProjects.length === 0) {
                            return null;
                        }
                        return (
                            <ProjectsArchive
                                key={currentStatus.status}
                                title={currentStatus.title}
                                status={currentStatus.status}
                                projects={filteredProjects}
                            />
                        )
                    })
                }
            </div>
        </main>
    )
}