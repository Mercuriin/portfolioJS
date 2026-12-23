import { Anchor } from "../../../components/ui/Anchor";

export function ClientFlowSlide() {
    return (
        <article className="project-card">
            <div className="project-preview">
                <div className="preview-window">
                    <div className="preview-toolbar">
                        <div className="preview-dots">
                            <span />
                            <span />
                            <span />
                        </div>
                        <p>CLIENTFLOW / OVERVIEW</p>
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
                </div>
            </div>

            <div className="project-information">
                <div className="project-meta">
                    <span>01 / BUSINESS APPLICATION</span>
                    <span className="project-status">
                        <span className="availability-dot" />
                        IN DEVELOPMENT
                    </span>
                </div>

                <div>
                    <p className="meta-label">FEATURED PROJECT</p>
                    <h3>ClientFlow<span>.</span></h3>
                </div>

                <p className="project-description">
                    A lightweight business management application
                    designed to make client relationships and everyday
                    workflows easier to manage. No feature overhead, 
                    just sticking of the basic needs of small businesses.
                </p>

                <div className="project-tags">
                    <span>REACT</span>
                    <span>TYPESCRIPT</span>
                    <span>PRODUCT DESIGN</span>
                </div>
                <Anchor href="#contact">
                    Follow the project <span aria-hidden="true">↗</span>
                </Anchor>
            </div>
        </article>
    )
}