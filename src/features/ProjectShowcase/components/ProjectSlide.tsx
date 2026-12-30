import styles from "./ProjectSlide.module.css";
import { Anchor } from "../../../components/ui/Anchor";
import type { Project } from "../data/project";

type ProjectSlideProps = {
    project: Project;
};

export function ProjectSlide({
    project
}: ProjectSlideProps) {
    return (
        <article className={styles.projectSlide}>
            <div className={styles.projectPreview}>
                <img
                    className={styles.previewArtwork}
                    src={project.artwork}
                    alt={`${project.title} artwork`}
                />
                {project.disclaimer && (
                    <span className={styles.artworkDisclaimer}>
                        {project.disclaimer}
                    </span>
                )}
            </div>

            <div className={styles.projectInformation}>
                <div className={styles.projectMeta}>
                    <span>{project.category}</span>
                    <span className={styles.projectStatus}>
                        <span className={styles.statusIndicator} aria-hidden="true" />
                        {project.status}
                    </span>
                </div>

                <div>
                    <p className={styles.metaLabel}>Featured Project</p>
                    <h3>{project.title}</h3>
                    <p className={styles.projectDescription}>{project.description}</p>
                </div>

                <div className={styles.projectTags}>
                    {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                    ))}
                </div>

                {project.links?.github && (
                    <Anchor
                        className={styles.projectLink}
                        target="_blank"
                        href={project.links.github}
                        rel="noopener noreferrer"
                    >
                        Follow the project ↗
                    </Anchor>
                )}
                {project.links?.steam && (
                    <a
                        href={project.links.steam}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.projectLink}
                    >
                        Get the Game on Steam!
                    </a>
                )}
                {!project.links && (
                    <span className={styles.projectLinkEmpty}>
                        Stay tuned for updates!
                    </span>
                )}
            </div>
        </article>
    );
}