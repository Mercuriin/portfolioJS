import { ChevronLeft } from 'lucide-react';
import styles from './ProjectCard.module.css';
import type { Project } from '../../ProjectShowcase/data/project';
import React from 'react';
import { Badge } from '../../../components/ui/Badge';

type ProjectCardProps = {
    project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
    const [isFlipped, setIsFlipped] = React.useState(false);
    const [rotation, setRotation] = React.useState({
        x: 0,
        y: 0,
    });

    function handleMouseMove(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
        const card = event.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        setRotation({
            x: (0.5 - y) * 5,
            y: (x - 0.5) * 5,
        });
    }

    function handleMouseLeave() {
        setRotation({ x: 0, y: 0 });
    }

    return (
        <article
            className={styles.projectCard}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div
                className={`${styles.cardInner} ${isFlipped ? styles.flipped : ""}`}
                style={{
                    transform: isFlipped
                        ? "rotateX(180deg)"
                        : `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
                }}
            >
                {/* Front of the card */}
                <button
                    type="button"
                    className={styles.front}
                    onClick={() => setIsFlipped(true)}
                    aria-label={`View details for ${project.title}`}
                    aria-hidden={isFlipped}
                    tabIndex={isFlipped ? -1 : 0}
                >
                    <img
                        src={project.artwork}
                        alt={project.title}
                        className={styles.projectArtwork}
                    />
                    {project.disclaimer && (
                        <span className={styles.disclaimer}>{project.disclaimer}</span>
                    )}
                </button>

                {/* Back of the card */}
                <div
                    className={styles.back}
                    aria-hidden={!isFlipped}
                    inert={!isFlipped}
                // tabIndex={isFlipped ? 0 : -1}
                >
                    <div className={styles.header}>
                        <button
                            type="button"
                            className={styles.backButton}
                            aria-label="Flip back to front"
                            tabIndex={isFlipped ? 0 : -1}
                            onClick={() => setIsFlipped(false)}
                        >
                            <ChevronLeft className={styles.backButtonIcon} />
                            Back to Front
                        </button>
                        <div className={styles.projectInfo}>
                            <span>{project.category}</span>
                            <span>Project / {project.id}</span>
                        </div>
                    </div>
                    <div className={styles.backContent}>
                        <h3 className={styles.projectTitle}>{project.title}</h3>
                        <p className={styles.projectDescription}>{project.longDescription}</p>
                        <div className={styles.projectTags}>
                            {project.tags.map((tag) => (
                                <Badge key={tag} className={styles.tag}>
                                    {tag}
                                </Badge>
                            ))}
                        </div>
                    </div>

                    <div className={styles.projectLinks}>
                        {project.links?.github && (
                            <a
                                href={project.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.projectLink}
                            >
                                View Project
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
                                Get the Game on Steam!
                            </a>
                        )}
                        {!project.links && (
                            <span className={styles.projectLinkEmpty}>
                                Stay tuned for updates!
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </article>
    );
}