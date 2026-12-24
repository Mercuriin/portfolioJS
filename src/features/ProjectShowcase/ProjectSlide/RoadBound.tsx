import { Anchor } from "../../../components/ui/Anchor";
import artwork from "../../../assets/roadbound_ai_placeholder.png";

export function RoadBoundSlide() {
    return (
        <article className="project-card">
            <div className="project-preview">
                <img className="preview-artwork" src={artwork}></img>
                <span className="artwork-disclaimer">AI-generated artwork - not representative of the final game. Just for shamelessly generating attention.</span>
            </div>

            <div className="project-information">
                <div className="project-meta">
                    <span>01 / COZY GAME</span>
                    <span className="project-status">
                        <span className="availability-dot" />
                        PAUSED
                    </span>
                </div>

                <div>
                    <p className="meta-label">FEATURED PROJECT</p>
                    <h3>RoadBound<span>.</span></h3>
                </div>

                <p className="project-description">
                    A cozy, laid-back game about traveling from town to town.
                    Help citizens with mundane tasks, solve quests or exploit them.
                    Every choice comes with consequences that will be 
                    felt throughout generations to come.
                </p>

                <div className="project-tags">
                    <span>GODOT</span>
                    <span>GAME DESIGN</span>
                    <span>PROCEDURAL GENERATION</span>
                    <span>PIXEL ART</span>
                    <span>SHADERS</span>
                </div>

                <Anchor target="_blank" href="https://github.com/Mercuriin/roadbound-gamejam" rel="noopener noreferrer">
                    Follow the project <span aria-hidden="true">↗</span>
                </Anchor>
            </div>
        </article>
    )
}