import { Anchor } from "../../../components/ui/Anchor";
import artwork from "../../../assets/the_light_must_never_fade_ai_placeholder.png";

export function LighthouseKeeperSlide() {
    return (
        <article className="project-card">
            <div className="project-preview">
                <img className="preview-artwork" src={artwork}></img>
                <span className="artwork-disclaimer">AI-generated artwork - not representative of the final game. Just for shamelessly generating attention.</span>
            </div>

            <div className="project-information">
                <div className="project-meta">
                    <span>01 / HORROR GAME</span>
                    <span className="project-status">
                        <span className="availability-dot" />
                        IN DEVELOPMENT
                    </span>
                </div>

                <div>
                    <p className="meta-label">FEATURED PROJECT</p>
                    <h3>Lighthouse Keeper<span>.</span></h3>
                </div>

                <p className="project-description">
                    A game about maintaining a Lighthouse. Tend to the light,
                    log traveling vessels and manage your resources. But beware,
                    the night and fog hide secrets that might better be avoided.
                    Can you hold on or will madness consume you?
                </p>

                <div className="project-tags">
                    <span>GODOT</span>
                    <span>3D MODELING</span>
                    <span>GAME DESIGN</span>
                    <span>SYSTEM DESIGN</span>
                    <span>SHADERS</span>
                </div>

                <Anchor href="#contact">
                    Follow the project <span aria-hidden="true">↗</span>
                </Anchor>
            </div>
        </article>
    )
}