import { Anchor } from "../../../components/ui/Anchor";

export function UnderbrewedSlide() {
    return (
        <article className="project-card">
            <div className="project-preview">
                {/* <div className="preview-window">
                    <div className="preview-toolbar">
                        <div className="preview-dots">
                            <span />
                            <span />
                            <span />
                        </div>
                        <p>Underbrewed / OVERVIEW</p>
                        <span className="preview-menu">•••</span>
                    </div>

                    <div className="preview-content">
                        <div className="preview-welcome">
                            <p>WORKSPACE OVERVIEW</p>
                            <span>MONDAY, 09:41</span>
                        </div>

                        <h3>Your business,<br />under control.</h3>

                        <div className="preview-stats">
                            <div>
                                <span>CLIENTS</span>
                                <strong>024</strong>
                            </div>
                            <div>
                                <span>PROJECTS</span>
                                <strong>012</strong>
                            </div>
                            <div>
                                <span>REVENUE</span>
                                <strong>€8.4k</strong>
                            </div>
                        </div>

                        <div className="preview-progress">
                            <div>
                                <span>PROJECT COMPLETION</span>
                                <strong>72%</strong>
                            </div>
                            <div className="progress-track">
                                <span />
                            </div>
                        </div>
                    </div>
                </div> */}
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