import { Anchor } from "../../../components/ui/Anchor";
import artwork from "../../../assets/elemates_thumbnail.jpg"

export function ElematesSlide() {
    return (
        <article className="project-card">
            <div className="project-preview">
                <img className="preview-artwork" src={artwork}></img>
            </div>

            <div className="project-information">
                <div className="project-meta">
                    <span>01 / ADVENTURE GAME</span>
                    <span className="project-status">
                        <span className="availability-dot" />
                        RELEASED
                    </span>
                </div>

                <div>
                    <p className="meta-label">FEATURED PROJECT</p>
                    <h3>Elemates<span>.</span></h3>
                </div>

                <p className="project-description">
                    An adventure game about a girl and her loyal dog.
                    Control both characters simultaniously to solve puzzles
                    and traverse levels. Create powerful elemental attacks to 
                    fight enemies and clear obstacles.
                </p>

                <div className="project-tags">
                    <span>UNITY</span>
                    <span>LEVEL DESIGN</span>
                    <span>GAME PROGRAMMING</span>
                    <span>COMBAT DESIGN</span>
                </div>
                <Anchor target="_blank" href="https://store.steampowered.com/app/2063110/Elemates/" rel="noopener noreferrer">
                    Get the Game on Steam <span aria-hidden="true">↗</span>
                </Anchor>
            </div>
        </article>
    )
}