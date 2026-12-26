import { Anchor } from "../../../components/ui/Anchor";
import artwork from "../../../assets/riibirth_placeholder_ai_artwork.png"
// import styles from "./Slide.module.css";

export function RiibirthSlide() {
    return (
        <article className="project-card">
            <div className="project-preview">
                <img className="preview-artwork" src={artwork}></img>
                <span className="artwork-disclaimer">AI-generated artwork - not representative of the final game. Just for shamelessly generating attention.</span>
            </div>

            <div className="project-information">
                <div className="project-meta">
                    <span>01 / METROIDVANIA</span>
                    <span className="project-status">
                        <span className="availability-dot" />
                        IN DEVELOPMENT
                    </span>
                </div>

                <div>
                    <p className="meta-label">FEATURED PROJECT</p>
                    <h3>Riibirth<span>.</span></h3>
                </div>

                <p className="project-description">
                    A 2D metroidvania style game inspired by games such as
                    Hollow Knight, Dead Cells and Souls-likes. Dive into a world
                    rich with lore and challenging combat presented in hand-drawn
                    pixel-art.
                </p>

                <div className="project-tags">
                    <span>GODOT</span>
                    <span>GAME DESIGN</span>
                    <span>GAME DEVELOPMENT</span>
                    <span>PIXEL ART</span>
                    <span>STROY WRITING</span>
                </div>

                {/* <a className="text-link" href="#contact">
                    Follow the project <span aria-hidden="true">↗</span>
                </a> */}
                <Anchor target="_blank" href="https://github.com/Mercuriin/Project_Riibirth" rel="noopener noreferrer">
                    Follow the project ↗
                </Anchor>
            </div>
        </article>
    )
}