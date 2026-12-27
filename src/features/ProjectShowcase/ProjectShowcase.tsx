import styles from "./ProjectShowcase.module.css";
import { Carousel } from "../../components/ui/Carousel/Carousel";
import { ProjectSlide } from "./components/ProjectSlide";
import { projects } from "./data/projects";



export function ProjectShowcase() {
    const featuredProjects = projects.filter(
        (project) => project.featured
    );

    return(
        <section className={styles.projectShowcase}>
            <div className={styles.showcaseHeader}>
                <p className={styles.eyebrow}>
                    <span className={styles.eyebrowLine}/>Quest log
                </p>
                <h2>Featured Projects</h2>
            </div>

            {/* <ProjectSlide project={projects[1]}/> */}
            <Carousel>
                {featuredProjects.map((project => (
                    <ProjectSlide key={project.id} project={project}/>
                )))}
            </Carousel>
        </section>
    )
}