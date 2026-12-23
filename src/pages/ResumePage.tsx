import { CharacterHero } from "../features/resume/CharacterHero";
import { SiteHeader } from "../components/layout/SiteHeader";
import { SiteFooter } from "../components/layout/SiteFooter";
import { CharacterMenu } from "../features/resume/CharacterMenu/CharacterMenu";

export function ResumePage() {
    return(
        <main className="site-shell">
            <SiteHeader/>
            <CharacterHero/>
            <CharacterMenu></CharacterMenu>
            <SiteFooter/>
        </main>
    )
}