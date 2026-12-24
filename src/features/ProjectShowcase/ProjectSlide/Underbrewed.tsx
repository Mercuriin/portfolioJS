import { Anchor } from "../../../components/ui/Anchor";
import artwork from "../../../assets/underbrewed_ai_placeholder.png";

export function UnderbrewedSlide() {
    return (
        <article className="project-card">
            <div className="project-preview">
                    <img className="preview-artwork" src={artwork}></img>
                    <span className="artwork-disclaimer">AI-generated artwork - not representative of the final game. Just for shamelessly generating attention.</span>
            </div>

            <div className="project-information">
                <div className="project-meta">
                    <span>01 / MULTIPLAYER PARTY GAME</span>
                    <span className="project-status">
                        <span className="availability-dot" />
                        PAUSED
                    </span>
                </div>

                <div>
                    <p className="meta-label">FEATURED PROJECT</p>
                    <h3>Underbrewed<span>.</span></h3>
                </div>

                <p className="project-description">
                    A chaotic multiplayer game about brewing potions and surviving enemy waves.
                    Beware that you are anything but alchemists, so your potions might
                    come with unpredictable side-effects.
                </p>

                <div className="project-tags">
                    <span>GODOT</span>
                    <span>GAME DESIGN</span>
                    <span>GAME DEVELOPMENT</span>
                    <span>PIXEL ART</span>
                    <span>COMBAT DESIGN</span>
                </div>

                <Anchor href="#contact">
                    Follow the project <span aria-hidden="true">↗</span>
                </Anchor>
            </div>
        </article>
    )
}