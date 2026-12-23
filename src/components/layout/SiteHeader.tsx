import { Link } from "react-router";
import { Anchor } from "../ui/Anchor";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Home">
        JS<span>.</span>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        <Anchor variant='muted' href="#work">Projects</Anchor>
        <Anchor href="#about">About</Anchor>
        <Anchor href="#contact">Contact</Anchor>
      </nav>

      <a className="availability" href="#contact">
        <span className="availability-dot" />
        <span>Available for work</span>
      </a>
    </header>
  )
}